/**
 * TreeMotionEngine — Dual-canvas botanical wind simulation, real video / live camera
 * frame-difference feature tracker, and crisp CV overlay renderer.
 *
 * Pure dependency-free browser ES module.
 */

const SPECIES_CONFIGS = {
  mesquite: {
    key: 'mesquite',
    label: 'HONEY MESQUITE // WIND SWAY',
    skyTop: '#16243d',
    skyMid: '#58485a',
    skyHorizon: '#e59a54',
    sunColor: 'rgba(255, 214, 138, 0.85)',
    sunPos: [0.76, 0.34],
    groundTop: '#2c2419',
    groundBottom: '#120e09',
    barkDark: '#261a14',
    barkLight: '#493326',
    foliagePalette: ['#5f7c33', '#789840', '#96b14b', '#4b6528'],
    accentColor: '#c9b35b',
    arch: 'mesquite',
    windBase: { freq: 1.05, amp: 1.0, swirl: 0.72, gustiness: 0.65 },
  },
  ebony: {
    key: 'ebony',
    label: 'TEXAS EBONY // THORNSCRUB CROWN',
    skyTop: '#0f1c2e',
    skyMid: '#28455c',
    skyHorizon: '#b97e57',
    sunColor: 'rgba(255, 198, 138, 0.65)',
    sunPos: [0.22, 0.3],
    groundTop: '#1f2319',
    groundBottom: '#0d100a',
    barkDark: '#1b1615',
    barkLight: '#362c29',
    foliagePalette: ['#174a2c', '#20633b', '#2d7d4b', '#0f3820'],
    accentColor: '#3b2c1e',
    arch: 'ebony',
    windBase: { freq: 1.32, amp: 0.84, swirl: 0.88, gustiness: 0.82 },
  },
  cypress: {
    key: 'cypress',
    label: 'MONTEZUMA CYPRESS // SABINO',
    skyTop: '#1d3242',
    skyMid: '#517684',
    skyHorizon: '#c9d9d5',
    sunColor: 'rgba(244, 249, 236, 0.75)',
    sunPos: [0.7, 0.24],
    groundTop: '#233638',
    groundBottom: '#101d21',
    barkDark: '#3c2f28',
    barkLight: '#685549',
    foliagePalette: ['#4a7446', '#629058', '#7aa76b', '#385936'],
    accentColor: '#8eb87c',
    arch: 'cypress',
    windBase: { freq: 0.78, amp: 1.12, swirl: 0.62, gustiness: 0.5 },
  },
  anacua: {
    key: 'anacua',
    label: 'ANACUA // CANOPY VORTEX',
    skyTop: '#1b4a72',
    skyMid: '#528cb5',
    skyHorizon: '#d7e6e0',
    sunColor: 'rgba(255, 246, 204, 0.9)',
    sunPos: [0.28, 0.22],
    groundTop: '#2b3320',
    groundBottom: '#12180d',
    barkDark: '#38322c',
    barkLight: '#61574c',
    foliagePalette: ['#2f6f36', '#468c48', '#68ad5c', '#1f5227'],
    accentColor: '#98c973',
    arch: 'anacua',
    windBase: { freq: 1.18, amp: 0.96, swirl: 1.05, gustiness: 0.74 },
  },
};

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function seededNoise(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function formatTrackId(index) {
  const num = index + 1;
  return num < 10 ? `T_00${num}` : num < 100 ? `T_0${num}` : `T_${num}`;
}

export class TreeMotionEngine {
  /**
   * @param {HTMLCanvasElement} videoCanvas
   * @param {HTMLCanvasElement} overlayCanvas
   */
  constructor(videoCanvas, overlayCanvas) {
    if (!videoCanvas || !overlayCanvas) {
      throw new Error('TreeMotionEngine requires both videoCanvas and overlayCanvas.');
    }

    this.videoCanvas = videoCanvas;
    this.overlayCanvas = overlayCanvas;
    this.videoCtx = videoCanvas.getContext('2d', { alpha: true });
    this.overlayCtx = overlayCanvas.getContext('2d', { alpha: true });

    this.width = videoCanvas.clientWidth || videoCanvas.width || 640;
    this.height = videoCanvas.clientHeight || videoCanvas.height || 480;
    this.dpr = 1;

    this.mode = 'sim'; // 'sim' | 'video' | 'camera'
    this.speciesKey = 'mesquite';
    this.sourceName = 'MESQUITE_WIND.SIM';
    this.speciesLabel = SPECIES_CONFIGS.mesquite.label;

    this.time = 0;
    this._mediaStream = null;
    this._videoObjectUrl = null;
    this._videoEl = null;

    // Offscreen low-res analysis buffers for optical-flow / frame-difference tracking
    this._procW = 160;
    this._procH = 120;
    this._procCanvas = document.createElement('canvas');
    this._procCanvas.width = this._procW;
    this._procCanvas.height = this._procH;
    this._procCtx = this._procCanvas.getContext('2d', { willReadFrequently: true });
    this._prevLuma = new Float32Array(this._procW * this._procH);
    this._currLuma = new Float32Array(this._procW * this._procH);
    this._salience = new Float32Array(this._procW * this._procH);
    this._hasPrevFrame = false;

    this._videoTracks = [];
    this._maxVideoTracks = 22;

    this._simNodes = [];
    this._simSegments = [];
    this._simClusters = [];
    this._simDust = [];
    this._trackedIndices = [];
    this._triEdges = [];

    this._initDust();
    this._buildSpeciesTree('mesquite');
    this.resize(this.width, this.height, 1);
  }

  /**
   * Resize both canvases cleanly while preserving crisp HiDPI rendering.
   * @param {number} w
   * @param {number} h
   * @param {number} [dpr=1]
   */
  resize(w, h, dpr = 1) {
    const safeW = Math.max(1, Math.round(w));
    const safeH = Math.max(1, Math.round(h));
    const safeDpr = Math.max(1, Math.min(3, dpr || 1));

    this.width = safeW;
    this.height = safeH;
    this.dpr = safeDpr;

    for (const canvas of [this.videoCanvas, this.overlayCanvas]) {
      canvas.width = Math.round(safeW * safeDpr);
      canvas.height = Math.round(safeH * safeDpr);
      if (canvas.style) {
        canvas.style.width = `${safeW}px`;
        canvas.style.height = `${safeH}px`;
      }
    }
  }

  /**
   * Switch to one of the 4 procedural botanical wind-sway species.
   * Cleanly stops any active camera stream or uploaded video.
   * @param {'mesquite'|'ebony'|'cypress'|'anacua'} speciesKey
   */
  setSpecies(speciesKey) {
    const key = SPECIES_CONFIGS[speciesKey] ? speciesKey : 'mesquite';
    this._stopMediaSource();
    this.mode = 'sim';
    this.speciesKey = key;
    this.sourceName = `${key.toUpperCase()}_WIND.SIM`;
    this.speciesLabel = SPECIES_CONFIGS[key].label;
    this._buildSpeciesTree(key);
  }

  /**
   * Load an uploaded video File into a looped muted HTMLVideoElement and
   * activate real-time frame-difference + corner centroid tracking.
   * @param {File} file
   * @returns {Promise<void>}
   */
  async loadVideoFile(file) {
    if (!file) {
      throw new Error('No video file provided.');
    }

    this._stopMediaSource();
    const video = this._ensureVideoElement();
    video.loop = true;
    video.muted = true;
    video.playsInline = true;

    const url = URL.createObjectURL(file);
    this._videoObjectUrl = url;
    video.srcObject = null;
    video.src = url;

    await new Promise((resolve, reject) => {
      const onLoaded = () => {
        cleanup();
        resolve();
      };
      const onErr = () => {
        cleanup();
        reject(new Error(`Unable to decode video file: ${file.name}`));
      };
      const cleanup = () => {
        video.removeEventListener('loadeddata', onLoaded);
        video.removeEventListener('error', onErr);
      };
      video.addEventListener('loadeddata', onLoaded);
      video.addEventListener('error', onErr);
      video.load();
    });

    try {
      await video.play();
    } catch {
      // Autoplay policies rarely block muted playsInline, but continue safely if deferred.
    }

    this.mode = 'video';
    this.sourceName = (file.name || 'UPLOADED_VIDEO.MP4').toUpperCase();
    this.speciesLabel = `VIDEO FEED // ${this.sourceName}`;
    this._resetVideoTracker();
  }

  /**
   * Start rear-facing live camera tracking via MediaDevices.getUserMedia.
   * @returns {Promise<void>}
   */
  async startLiveCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Camera access (getUserMedia) is unavailable in this browser.');
    }

    this._stopMediaSource();

    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: 'environment' },
        width: { ideal: 640 },
        height: { ideal: 480 },
      },
      audio: false,
    });

    const video = this._ensureVideoElement();
    video.loop = false;
    video.muted = true;
    video.playsInline = true;
    video.src = '';
    video.srcObject = stream;
    this._mediaStream = stream;

    await new Promise((resolve) => {
      if (video.readyState >= 2) {
        resolve();
        return;
      }
      const onReady = () => {
        video.removeEventListener('loadedmetadata', onReady);
        resolve();
      };
      video.addEventListener('loadedmetadata', onReady);
    });

    try {
      await video.play();
    } catch {
      // Continue safely if browser awaits user gesture.
    }

    this.mode = 'camera';
    this.sourceName = 'IPHONE_LIVE_CAM.RAW';
    this.speciesLabel = 'LIVE CAMERA // MOTION TRACKER';
    this._resetVideoTracker();
  }

  /**
   * Advance simulation or video tracker, render videoCanvas & overlayCanvas,
   * and return active normalized track objects.
   * @param {number} dt
   * @param {object} [opts]
   * @returns {Array<{id:string,index:number,nx:number,ny:number,nz:number,speed:number,group:'trunk'|'limb'|'canopy',screenX:number,screenY:number}>}
   */
  update(dt, opts = {}) {
    const {
      windGain = 1.0,
      showVideo = true,
      showBoxes = true,
      showIds = true,
      paused = false,
    } = opts;

    const safeDt = clamp(Number.isFinite(dt) ? dt : 1 / 60, 0.001, 0.06);

    if (!paused) {
      this.time += safeDt;
    }

    let tracks;
    if (this.mode === 'sim') {
      if (!paused) {
        this._stepSimulation(safeDt, windGain);
      }
      if (showVideo) {
        this._renderSimulationCanvas();
      } else {
        this._clearCanvas(this.videoCtx);
      }
      tracks = this._extractSimTracks();
    } else {
      if (!paused) {
        this._stepVideoTracker(safeDt, windGain);
      }
      if (showVideo) {
        this._renderMediaCanvas();
      } else {
        this._clearCanvas(this.videoCtx);
      }
      tracks = this._extractVideoTracks();
    }

    this._renderOverlay(tracks, { showBoxes, showIds });
    return tracks;
  }

  /**
   * Stop active streams/object URLs if caller tears down engine.
   */
  destroy() {
    this._stopMediaSource();
  }

  /* -------------------------------------------------------------------------- */
  /* Media Lifecycle                                                            */
  /* -------------------------------------------------------------------------- */

  _ensureVideoElement() {
    if (!this._videoEl) {
      const v = document.createElement('video');
      v.muted = true;
      v.playsInline = true;
      v.setAttribute('playsinline', '');
      v.setAttribute('muted', '');
      this._videoEl = v;
    }
    return this._videoEl;
  }

  _stopMediaSource() {
    if (this._mediaStream) {
      for (const track of this._mediaStream.getTracks()) {
        try {
          track.stop();
        } catch {
          // Ignore track stop errors during cleanup.
        }
      }
      this._mediaStream = null;
    }

    if (this._videoEl) {
      try {
        this._videoEl.pause();
      } catch {
        // Ignore pause error.
      }
      this._videoEl.srcObject = null;
      this._videoEl.removeAttribute('src');
    }

    if (this._videoObjectUrl) {
      try {
        URL.revokeObjectURL(this._videoObjectUrl);
      } catch {
        // Ignore revoke error.
      }
      this._videoObjectUrl = null;
    }

    this._hasPrevFrame = false;
  }

  /* -------------------------------------------------------------------------- */
  /* Procedural Botanical Tree Architecture & Wind Physics                      */
  /* -------------------------------------------------------------------------- */

  _initDust() {
    this._simDust = [];
    for (let i = 0; i < 36; i++) {
      this._simDust.push({
        x: seededNoise(i * 3.1 + 1) * 2 - 1,
        y: seededNoise(i * 7.3 + 2) * 1.8 - 0.85,
        z: seededNoise(i * 11.7 + 3) * 1.4 - 0.7,
        size: 1.0 + seededNoise(i * 5.9 + 4) * 2.2,
        phase: seededNoise(i * 13.3 + 5) * Math.PI * 2,
        speed: 0.4 + seededNoise(i * 17.1 + 6) * 0.8,
      });
    }
  }

  _buildSpeciesTree(key) {
    const nodes = [];
    const segments = [];
    const clusters = [];

    const addNode = ({
      parent = -1,
      x = 0,
      y = 0,
      z = 0,
      radius = 0.04,
      group = 'limb',
      flex = 0.5,
      freq = 1.0,
      phase = 0,
      tracked = false,
      leafScale = 1.0,
      leafDroop = 0,
    }) => {
      const idx = nodes.length;
      nodes.push({
        index: idx,
        parent,
        bx: x,
        by: y,
        bz: z,
        x,
        y,
        z,
        px: x,
        py: y,
        pz: z,
        vx: 0,
        vy: 0,
        vz: 0,
        screenX: 0,
        screenY: 0,
        prevScreenX: 0,
        prevScreenY: 0,
        projScale: 1,
        radius,
        group,
        flex,
        freq,
        phase,
        tracked,
        leafScale,
        leafDroop,
        speed: 0,
      });
      if (parent >= 0) {
        segments.push({ a: parent, b: idx, r0: nodes[parent].radius, r1: radius });
      }
      return idx;
    };

    const addLeafCluster = (nodeIdx, count, spread, seedOffset, style) => {
      for (let i = 0; i < count; i++) {
        const s = seedOffset + i * 19.37;
        const a = seededNoise(s) * Math.PI * 2;
        const r = (0.25 + seededNoise(s + 1.7) * 0.75) * spread;
        const dy = (seededNoise(s + 3.1) - 0.45) * spread * 0.75;
        const dz = (seededNoise(s + 5.3) - 0.5) * spread * 0.9;
        clusters.push({
          nodeIdx,
          ox: Math.cos(a) * r,
          oy: dy,
          oz: dz,
          size: (0.045 + seededNoise(s + 7.9) * 0.055) * (nodes[nodeIdx].leafScale || 1),
          angle: seededNoise(s + 11.1) * Math.PI * 2,
          tone: Math.floor(seededNoise(s + 13.7) * 4),
          phase: seededNoise(s + 17.3) * Math.PI * 2,
          style,
        });
      }
    };

    if (key === 'mesquite') {
      // Twisting multi-stem Prosopis glandulosa with drooping feathery limbs
      const root = addNode({ parent: -1, x: 0, y: -0.92, z: 0, radius: 0.075, group: 'trunk', flex: 0.02, freq: 0.6, phase: 0, tracked: true });
      const fork = addNode({ parent: root, x: 0.03, y: -0.58, z: 0.02, radius: 0.058, group: 'trunk', flex: 0.08, freq: 0.7, phase: 0.4, tracked: true });
      const trunkTop = addNode({ parent: fork, x: -0.02, y: -0.25, z: -0.03, radius: 0.045, group: 'trunk', flex: 0.16, freq: 0.85, phase: 0.9, tracked: true });

      const limbSpecs = [
        // [parent, dx, dy, dz, r, flex, tracked]
        [fork, -0.34, 0.28, 0.18, 0.034, 0.34, true],
        [fork, 0.36, 0.24, -0.16, 0.033, 0.36, true],
        [trunkTop, -0.28, 0.36, -0.22, 0.03, 0.42, true],
        [trunkTop, 0.29, 0.34, 0.24, 0.03, 0.44, true],
        [trunkTop, -0.05, 0.42, 0.05, 0.028, 0.46, true],
        [fork, -0.16, 0.2, -0.32, 0.026, 0.38, true],
        [trunkTop, 0.18, 0.28, -0.28, 0.025, 0.45, true],
      ];

      const limbIndices = limbSpecs.map((spec, i) => {
        const p = nodes[spec[0]];
        return addNode({
          parent: spec[0],
          x: p.bx + spec[1],
          y: p.by + spec[2],
          z: p.bz + spec[3],
          radius: spec[4],
          group: 'limb',
          flex: spec[5],
          freq: 0.95 + i * 0.11,
          phase: i * 0.85,
          tracked: spec[6],
        });
      });

      // 14 feathery drooping canopy tips -> total 3 + 7 + 14 = 24 tracked points
      const tipOffsets = [
        [limbIndices[0], -0.32, 0.12, 0.18, 1.05],
        [limbIndices[0], -0.22, 0.26, -0.14, 0.95],
        [limbIndices[1], 0.34, 0.14, -0.16, 1.08],
        [limbIndices[1], 0.24, 0.28, 0.18, 0.96],
        [limbIndices[2], -0.28, 0.22, -0.18, 1.02],
        [limbIndices[2], -0.1, 0.32, -0.24, 0.94],
        [limbIndices[3], 0.28, 0.22, 0.2, 1.04],
        [limbIndices[3], 0.12, 0.32, 0.26, 0.95],
        [limbIndices[4], -0.18, 0.28, 0.16, 1.0],
        [limbIndices[4], 0.18, 0.28, -0.14, 1.0],
        [limbIndices[5], -0.26, 0.18, -0.22, 0.92],
        [limbIndices[5], -0.08, 0.25, -0.28, 0.9],
        [limbIndices[6], 0.25, 0.2, -0.22, 0.95],
        [limbIndices[6], 0.08, 0.28, -0.18, 0.9],
      ];

      tipOffsets.forEach(([parentIdx, dx, dy, dz, lScale], i) => {
        const p = nodes[parentIdx];
        const tipIdx = addNode({
          parent: parentIdx,
          x: p.bx + dx,
          y: p.by + dy,
          z: p.bz + dz,
          radius: 0.012,
          group: 'canopy',
          flex: 0.85 + (i % 3) * 0.12,
          freq: 1.25 + (i % 5) * 0.18,
          phase: i * 0.67 + 0.5,
          tracked: true,
          leafScale: lScale,
          leafDroop: 0.08,
        });
        addLeafCluster(tipIdx, 9, 0.24, i * 41 + 3, 'feathery');
      });
    } else if (key === 'ebony') {
      // Dense architectural zig-zagging thornscrub crown with emerald canopy pods
      const root = addNode({ parent: -1, x: -0.02, y: -0.92, z: 0, radius: 0.085, group: 'trunk', flex: 0.02, freq: 0.7, phase: 0, tracked: true });
      const mid = addNode({ parent: root, x: 0.05, y: -0.54, z: 0.03, radius: 0.064, group: 'trunk', flex: 0.07, freq: 0.8, phase: 0.5, tracked: true });
      const crownBase = addNode({ parent: mid, x: -0.04, y: -0.22, z: -0.02, radius: 0.05, group: 'trunk', flex: 0.13, freq: 0.95, phase: 1.1, tracked: true });

      const limbSpecs = [
        [mid, -0.3, 0.22, 0.12, 0.036, 0.28],
        [mid, 0.32, 0.24, -0.14, 0.035, 0.28],
        [crownBase, -0.26, 0.26, -0.2, 0.032, 0.34],
        [crownBase, 0.28, 0.28, 0.18, 0.032, 0.34],
        [crownBase, -0.06, 0.34, 0.24, 0.029, 0.36],
        [crownBase, 0.08, 0.36, -0.24, 0.029, 0.36],
        [crownBase, 0.0, 0.4, 0.02, 0.03, 0.38],
      ];

      const limbIndices = limbSpecs.map((spec, i) => {
        const p = nodes[spec[0]];
        return addNode({
          parent: spec[0],
          x: p.bx + spec[1],
          y: p.by + spec[2],
          z: p.bz + spec[3],
          radius: spec[4],
          group: 'limb',
          flex: spec[5],
          freq: 1.15 + i * 0.13,
          phase: i * 1.12,
          tracked: true,
        });
      });

      const tipOffsets = [
        [limbIndices[0], -0.26, 0.18, 0.14, 1.12],
        [limbIndices[0], -0.16, 0.28, -0.1, 1.04],
        [limbIndices[1], 0.28, 0.18, -0.12, 1.1],
        [limbIndices[1], 0.18, 0.28, 0.14, 1.05],
        [limbIndices[2], -0.24, 0.2, -0.16, 1.06],
        [limbIndices[2], -0.08, 0.26, -0.2, 0.98],
        [limbIndices[3], 0.24, 0.2, 0.18, 1.06],
        [limbIndices[3], 0.1, 0.28, 0.22, 0.98],
        [limbIndices[4], -0.16, 0.22, 0.2, 1.02],
        [limbIndices[4], 0.14, 0.24, 0.22, 1.02],
        [limbIndices[5], -0.14, 0.22, -0.2, 1.0],
        [limbIndices[5], 0.16, 0.24, -0.2, 1.0],
        [limbIndices[6], -0.14, 0.26, 0.04, 1.08],
        [limbIndices[6], 0.15, 0.25, -0.04, 1.08],
      ];

      tipOffsets.forEach(([parentIdx, dx, dy, dz, lScale], i) => {
        const p = nodes[parentIdx];
        const tipIdx = addNode({
          parent: parentIdx,
          x: p.bx + dx,
          y: p.by + dy,
          z: p.bz + dz,
          radius: 0.014,
          group: 'canopy',
          flex: 0.68 + (i % 4) * 0.09,
          freq: 1.4 + (i % 5) * 0.22,
          phase: i * 0.93,
          tracked: true,
          leafScale: lScale,
        });
        addLeafCluster(tipIdx, 11, 0.22, i * 37 + 9, 'dense');
      });
    } else if (key === 'cypress') {
      // Monumental fluted trunk, wide horizontal limbs, weeping feathery curtains
      const root = addNode({ parent: -1, x: 0, y: -0.94, z: 0, radius: 0.115, group: 'trunk', flex: 0.01, freq: 0.45, phase: 0, tracked: true });
      const mid = addNode({ parent: root, x: -0.01, y: -0.46, z: 0, radius: 0.075, group: 'trunk', flex: 0.05, freq: 0.55, phase: 0.3, tracked: true });
      const spire = addNode({ parent: mid, x: 0.01, y: 0.05, z: 0.01, radius: 0.046, group: 'trunk', flex: 0.14, freq: 0.72, phase: 0.7, tracked: true });

      const limbSpecs = [
        [mid, -0.44, 0.1, 0.14, 0.036, 0.3],
        [mid, 0.46, 0.08, -0.14, 0.036, 0.3],
        [spire, -0.38, 0.14, -0.22, 0.03, 0.38],
        [spire, 0.4, 0.12, 0.2, 0.03, 0.38],
        [spire, -0.24, 0.34, 0.2, 0.025, 0.44],
        [spire, 0.26, 0.32, -0.18, 0.025, 0.44],
        [spire, 0.0, 0.48, 0.0, 0.022, 0.5],
      ];

      const limbIndices = limbSpecs.map((spec, i) => {
        const p = nodes[spec[0]];
        return addNode({
          parent: spec[0],
          x: p.bx + spec[1],
          y: p.by + spec[2],
          z: p.bz + spec[3],
          radius: spec[4],
          group: 'limb',
          flex: spec[5],
          freq: 0.78 + i * 0.09,
          phase: i * 0.75,
          tracked: true,
        });
      });

      const tipOffsets = [
        [limbIndices[0], -0.32, -0.12, 0.12, 1.15],
        [limbIndices[0], -0.16, -0.06, -0.18, 1.05],
        [limbIndices[1], 0.34, -0.14, -0.1, 1.15],
        [limbIndices[1], 0.16, -0.05, 0.2, 1.05],
        [limbIndices[2], -0.3, -0.08, -0.18, 1.1],
        [limbIndices[2], -0.12, 0.04, -0.24, 1.0],
        [limbIndices[3], 0.3, -0.09, 0.18, 1.1],
        [limbIndices[3], 0.14, 0.04, 0.24, 1.0],
        [limbIndices[4], -0.22, 0.06, 0.18, 1.02],
        [limbIndices[4], -0.04, 0.18, 0.2, 0.96],
        [limbIndices[5], 0.22, 0.06, -0.18, 1.02],
        [limbIndices[5], 0.06, 0.18, -0.2, 0.96],
        [limbIndices[6], -0.14, 0.22, 0.08, 0.95],
        [limbIndices[6], 0.14, 0.24, -0.08, 0.95],
      ];

      tipOffsets.forEach(([parentIdx, dx, dy, dz, lScale], i) => {
        const p = nodes[parentIdx];
        const tipIdx = addNode({
          parent: parentIdx,
          x: p.bx + dx,
          y: p.by + dy,
          z: p.bz + dz,
          radius: 0.011,
          group: 'canopy',
          flex: 0.92 + (i % 3) * 0.12,
          freq: 0.92 + (i % 4) * 0.14,
          phase: i * 0.58,
          tracked: true,
          leafScale: lScale,
          leafDroop: 0.16,
        });
        addLeafCluster(tipIdx, 10, 0.23, i * 43 + 5, 'weeping');
      });
    } else {
      // 'anacua' — broad dome crown with energetic sunlit leaf clusters in crosswinds
      const root = addNode({ parent: -1, x: 0, y: -0.92, z: 0, radius: 0.082, group: 'trunk', flex: 0.02, freq: 0.65, phase: 0, tracked: true });
      const mid = addNode({ parent: root, x: -0.02, y: -0.52, z: 0.02, radius: 0.062, group: 'trunk', flex: 0.09, freq: 0.8, phase: 0.4, tracked: true });
      const hub = addNode({ parent: mid, x: 0.02, y: -0.18, z: -0.02, radius: 0.048, group: 'trunk', flex: 0.16, freq: 0.95, phase: 0.9, tracked: true });

      const limbSpecs = [
        [hub, -0.35, 0.22, 0.16, 0.034, 0.35],
        [hub, 0.35, 0.24, -0.15, 0.034, 0.35],
        [hub, -0.22, 0.32, -0.28, 0.03, 0.4],
        [hub, 0.24, 0.3, 0.26, 0.03, 0.4],
        [hub, -0.02, 0.4, 0.02, 0.028, 0.44],
        [mid, -0.28, 0.24, -0.18, 0.028, 0.32],
        [mid, 0.28, 0.22, 0.2, 0.028, 0.32],
      ];

      const limbIndices = limbSpecs.map((spec, i) => {
        const p = nodes[spec[0]];
        return addNode({
          parent: spec[0],
          x: p.bx + spec[1],
          y: p.by + spec[2],
          z: p.bz + spec[3],
          radius: spec[4],
          group: 'limb',
          flex: spec[5],
          freq: 1.05 + i * 0.12,
          phase: i * 0.9,
          tracked: true,
        });
      });

      const tipOffsets = [
        [limbIndices[0], -0.28, 0.16, 0.14, 1.08],
        [limbIndices[0], -0.14, 0.28, -0.12, 1.02],
        [limbIndices[1], 0.28, 0.16, -0.14, 1.08],
        [limbIndices[1], 0.14, 0.28, 0.14, 1.02],
        [limbIndices[2], -0.22, 0.22, -0.18, 1.04],
        [limbIndices[2], -0.05, 0.3, -0.22, 0.96],
        [limbIndices[3], 0.22, 0.22, 0.18, 1.04],
        [limbIndices[3], 0.06, 0.3, 0.22, 0.96],
        [limbIndices[4], -0.18, 0.26, 0.14, 1.06],
        [limbIndices[4], 0.18, 0.26, -0.14, 1.06],
        [limbIndices[5], -0.26, 0.18, -0.16, 1.0],
        [limbIndices[5], -0.1, 0.24, -0.22, 0.95],
        [limbIndices[6], 0.26, 0.18, 0.16, 1.0],
        [limbIndices[6], 0.1, 0.24, 0.22, 0.95],
      ];

      tipOffsets.forEach(([parentIdx, dx, dy, dz, lScale], i) => {
        const p = nodes[parentIdx];
        const tipIdx = addNode({
          parent: parentIdx,
          x: p.bx + dx,
          y: p.by + dy,
          z: p.bz + dz,
          radius: 0.013,
          group: 'canopy',
          flex: 0.82 + (i % 3) * 0.11,
          freq: 1.3 + (i % 5) * 0.17,
          phase: i * 0.74,
          tracked: true,
          leafScale: lScale,
        });
        addLeafCluster(tipIdx, 10, 0.24, i * 29 + 7, 'dome');
      });
    }

    this._simNodes = nodes;
    this._simSegments = segments;
    this._simClusters = clusters;
    this._trackedIndices = nodes.filter((n) => n.tracked).map((n) => n.index);

    // Build structural & nearest-neighbor triangulation pairs for crisp 2D CV mesh overlay
    const edges = new Set();
    const pairKey = (a, b) => (a < b ? `${a}:${b}` : `${b}:${a}`);
    for (const seg of segments) {
      if (nodes[seg.a].tracked && nodes[seg.b].tracked) {
        edges.add(pairKey(seg.a, seg.b));
      }
    }
    for (let i = 0; i < this._trackedIndices.length; i++) {
      const aIdx = this._trackedIndices[i];
      const na = nodes[aIdx];
      const dists = [];
      for (let j = 0; j < this._trackedIndices.length; j++) {
        if (i === j) continue;
        const bIdx = this._trackedIndices[j];
        const nb = nodes[bIdx];
        const dx = na.bx - nb.bx;
        const dy = na.by - nb.by;
        const dz = na.bz - nb.bz;
        dists.push({ bIdx, d: dx * dx + dy * dy + dz * dz });
      }
      dists.sort((u, v) => u.d - v.d);
      for (let k = 0; k < Math.min(2, dists.length); k++) {
        edges.add(pairKey(aIdx, dists[k].bIdx));
      }
    }
    this._triEdges = Array.from(edges).map((k) => k.split(':').map(Number));

    // Perform an initial physics & projection pass at t = 0
    this._stepSimulation(1 / 60, 1.0);
  }

  _projectPoint(x, y, z) {
    const camDist = 2.65;
    const fov = 1.48;
    const depth = camDist - z;
    const persp = fov / Math.max(0.75, depth);
    const scale = Math.min(this.width, this.height) * 0.56;

    // Slight upward framing so trunk base sits near bottom 10% and crown fills center
    const sx = this.width * 0.5 + x * persp * scale;
    const sy = this.height * 0.53 - (y + 0.06) * persp * scale;
    return { sx, sy, persp };
  }

  _stepSimulation(dt, windGain) {
    const cfg = SPECIES_CONFIGS[this.speciesKey];
    const wind = cfg.windBase;
    const gain = clamp(windGain, 0, 3.0);
    const t = this.time;

    // Traveling mesoscale wind gust envelope + turbulent cross-eddy
    const macroGust =
      0.55 +
      0.45 * Math.sin(t * 0.62 * wind.freq) +
      0.28 * Math.sin(t * 1.43 * wind.freq + 1.2) * wind.gustiness;

    for (let i = 0; i < this._simNodes.length; i++) {
      const node = this._simNodes[i];
      node.px = node.x;
      node.py = node.y;
      node.pz = node.z;
      node.prevScreenX = node.screenX;
      node.prevScreenY = node.screenY;

      let parentDx = 0;
      let parentDy = 0;
      let parentDz = 0;
      if (node.parent >= 0) {
        const p = this._simNodes[node.parent];
        parentDx = p.x - p.bx;
        parentDy = p.y - p.by;
        parentDz = p.z - p.bz;
      }

      const w = (1.45 + node.freq * 0.65) * wind.freq;
      const spatialDelay = node.bx * 1.65 + node.bz * 1.25 - node.by * 0.8;
      const phase = t * w + node.phase - spatialDelay;

      // Figure-8 wind sway + upward helical vortex eddies for sculptural 3D ribbons
      const amp = (0.06 + node.flex * 0.34) * wind.amp * gain * (0.48 + 0.52 * macroGust);
      const swirl = wind.swirl;

      const lx =
        Math.sin(phase) * amp +
        Math.cos(phase * 0.57 + 0.8) * amp * 0.55 * swirl +
        macroGust * node.flex * 0.08 * gain;
      const ly =
        Math.sin(phase * 1.85 + 0.5) * amp * 0.52 +
        Math.cos(t * 1.15 + node.phase) * amp * 0.32 * swirl;
      const lz =
        Math.cos(phase * 0.92 + 0.3) * amp * 0.95 * swirl +
        Math.sin(phase * 1.7 + 1.1) * amp * 0.42;

      // Dampen slightly towards target so transitions on windGain changes stay fluid
      const targetX = node.bx + parentDx * 0.86 + lx;
      const targetY = node.by + parentDy * 0.86 + ly;
      const targetZ = node.bz + parentDz * 0.86 + lz;

      const blend = 1 - Math.exp(-dt * 11.5);
      node.x = lerp(node.x, targetX, blend);
      node.y = lerp(node.y, targetY, blend);
      node.z = lerp(node.z, targetZ, blend);

      node.vx = (node.x - node.px) / dt;
      node.vy = (node.y - node.py) / dt;
      node.vz = (node.z - node.pz) / dt;

      const proj = this._projectPoint(node.x, node.y, node.z);
      node.screenX = proj.sx;
      node.screenY = proj.sy;
      node.projScale = proj.persp;

      const speed3d = Math.hypot(node.vx, node.vy, node.vz);
      node.speed = clamp(speed3d * 1.45, 0, 1);
    }

    // Drift atmospheric dust / pollen motes across the scene
    for (const mote of this._simDust) {
      mote.x += dt * (0.12 + 0.18 * gain) * mote.speed;
      mote.y += Math.sin(t * 1.3 + mote.phase) * dt * 0.06;
      if (mote.x > 1.25) {
        mote.x = -1.25;
      }
    }
  }

  _extractSimTracks() {
    return this._trackedIndices.map((nodeIdx, i) => {
      const n = this._simNodes[nodeIdx];
      return {
        id: formatTrackId(i),
        index: i,
        nx: clamp(n.x, -1, 1),
        ny: clamp(n.y, -1, 1),
        nz: clamp(n.z, -1, 1),
        speed: n.speed,
        group: n.group,
        screenX: n.screenX,
        screenY: n.screenY,
        vxScreen: (n.screenX - n.prevScreenX),
        vyScreen: (n.screenY - n.prevScreenY),
        depthScale: n.projScale,
      };
    });
  }

  /* -------------------------------------------------------------------------- */
  /* Procedural Botanical Canvas Renderer                                       */
  /* -------------------------------------------------------------------------- */

  _clearCanvas(ctx) {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.restore();
  }

  _renderSimulationCanvas() {
    const ctx = this.videoCtx;
    const w = this.width;
    const h = this.height;
    const cfg = SPECIES_CONFIGS[this.speciesKey];

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // 1. Atmospheric Sky Gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.82);
    skyGrad.addColorStop(0, cfg.skyTop);
    skyGrad.addColorStop(0.55, cfg.skyMid);
    skyGrad.addColorStop(1, cfg.skyHorizon);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Solar / Atmospheric Halo
    const sunX = w * cfg.sunPos[0];
    const sunY = h * cfg.sunPos[1];
    const sunR = Math.max(w, h) * 0.28;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, sunR);
    sunGlow.addColorStop(0, cfg.sunColor);
    sunGlow.addColorStop(0.35, cfg.sunColor.replace(/[\d.]+\)$/, '0.24)'));
    sunGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, w, h);

    // 3. Distant Horizon Silhouette & Ground Plane
    const horizonY = h * 0.78;
    ctx.fillStyle = 'rgba(18, 20, 18, 0.24)';
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    for (let x = 0; x <= w; x += 28) {
      const ridge = Math.sin(x * 0.008 + (this.speciesKey.length * 1.4)) * 12 + Math.cos(x * 0.021) * 5;
      ctx.lineTo(x, horizonY - 10 + ridge);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    const groundGrad = ctx.createLinearGradient(0, horizonY, 0, h);
    groundGrad.addColorStop(0, cfg.groundTop);
    groundGrad.addColorStop(1, cfg.groundBottom);
    ctx.fillStyle = groundGrad;
    ctx.fillRect(0, horizonY, w, h - horizonY);

    // Subtle river shimmer for Montezuma Cypress
    if (cfg.arch === 'cypress') {
      const waterGrad = ctx.createLinearGradient(0, horizonY + 8, 0, h);
      waterGrad.addColorStop(0, 'rgba(110, 155, 168, 0.28)');
      waterGrad.addColorStop(1, 'rgba(16, 32, 38, 0.55)');
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, horizonY + 8, w, h - horizonY);
    }

    // 4. Depth-sort foliage clusters and wood segments
    const scaleBase = Math.min(w, h) * 0.56;

    // Draw back-layer foliage clusters (z < 0)
    this._drawFoliageLayer(ctx, cfg, scaleBase, -Infinity, 0);

    // Draw trunk & tapered limbs sorted back-to-front
    const sortedSegs = this._simSegments
      .map((seg) => {
        const na = this._simNodes[seg.a];
        const nb = this._simNodes[seg.b];
        return { seg, na, nb, zMid: (na.z + nb.z) * 0.5 };
      })
      .sort((u, v) => u.zMid - v.zMid);

    for (const { seg, na, nb } of sortedSegs) {
      const r0 = Math.max(1.8, seg.r0 * na.projScale * scaleBase * 0.72);
      const r1 = Math.max(1.1, seg.r1 * nb.projScale * scaleBase * 0.72);
      this._drawTaperedBranch(ctx, na.screenX, na.screenY, nb.screenX, nb.screenY, r0, r1, cfg);
    }

    // Draw front-layer foliage clusters (z >= 0)
    this._drawFoliageLayer(ctx, cfg, scaleBase, 0, Infinity);

    // 5. Wind-borne atmospheric motes
    ctx.fillStyle = 'rgba(255, 245, 210, 0.38)';
    for (const mote of this._simDust) {
      const p = this._projectPoint(mote.x, mote.y, mote.z);
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, mote.size * 0.85, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  _drawTaperedBranch(ctx, x0, y0, x1, y1, r0, r1, cfg) {
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const mx = (x0 + x1) * 0.5 + nx * (len * 0.05);
    const my = (y0 + y1) * 0.5 + ny * (len * 0.05);

    const grad = ctx.createLinearGradient(x0 - nx * r0, y0 - ny * r0, x0 + nx * r0, y0 + ny * r0);
    grad.addColorStop(0, cfg.barkDark);
    grad.addColorStop(0.65, cfg.barkLight);
    grad.addColorStop(1, cfg.barkDark);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(x0 - nx * r0, y0 - ny * r0);
    ctx.quadraticCurveTo(mx - nx * ((r0 + r1) * 0.5), my - ny * ((r0 + r1) * 0.5), x1 - nx * r1, y1 - ny * r1);
    ctx.lineTo(x1 + nx * r1, y1 + ny * r1);
    ctx.quadraticCurveTo(mx + nx * ((r0 + r1) * 0.5), my + ny * ((r0 + r1) * 0.5), x0 + nx * r0, y0 + ny * r0);
    ctx.closePath();
    ctx.fill();
  }

  _drawFoliageLayer(ctx, cfg, scaleBase, zMin, zMax) {
    const t = this.time;
    const items = [];

    for (let i = 0; i < this._simClusters.length; i++) {
      const c = this._simClusters[i];
      const node = this._simNodes[c.nodeIdx];
      const wz = node.z + c.oz;
      if (wz < zMin || wz >= zMax) continue;

      const flutter = Math.sin(t * 3.8 + c.phase) * 0.018;
      const wx = node.x + c.ox + flutter;
      const wy = node.y + c.oy - (node.leafDroop || 0) * 0.35 + Math.cos(t * 3.1 + c.phase) * 0.012;
      const p = this._projectPoint(wx, wy, wz);
      items.push({ c, p, wz, node });
    }

    items.sort((a, b) => a.wz - b.wz);

    for (const { c, p, node } of items) {
      const radius = Math.max(4, c.size * p.persp * scaleBase);
      const color = cfg.foliagePalette[c.tone % cfg.foliagePalette.length];
      const rot = c.angle + Math.sin(t * 2.7 + c.phase) * 0.22 + node.vx * 0.12;

      ctx.save();
      ctx.translate(p.sx, p.sy);
      ctx.rotate(rot);

      if (c.style === 'feathery') {
        // Mesquite bipinnate leaf sprays
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.82;
        for (let f = -1; f <= 1; f++) {
          ctx.beginPath();
          ctx.ellipse(f * radius * 0.38, Math.abs(f) * radius * 0.15, radius * 0.65, radius * 0.22, f * 0.32, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (c.style === 'weeping') {
        // Montezuma Cypress hanging needle curtains
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.78;
        for (let s = -1; s <= 1; s++) {
          ctx.beginPath();
          ctx.ellipse(s * radius * 0.32, radius * 0.45, radius * 0.2, radius * 0.85, Math.sin(t * 2.2 + c.phase + s) * 0.18, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (c.style === 'dense') {
        // Texas Ebony layered thornscrub foliage pads
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 0.85, radius * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.beginPath();
        ctx.ellipse(-radius * 0.2, -radius * 0.15, radius * 0.42, radius * 0.25, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Anacua energetic sunlit dome clusters
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.88;
        ctx.beginPath();
        ctx.ellipse(0, 0, radius * 0.78, radius * 0.62, 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = cfg.accentColor;
        ctx.globalAlpha = 0.22;
        ctx.beginPath();
        ctx.ellipse(-radius * 0.15, -radius * 0.18, radius * 0.38, radius * 0.24, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  /* -------------------------------------------------------------------------- */
  /* Real Video / Live Camera Frame-Difference + Corner Centroid Tracker        */
  /* -------------------------------------------------------------------------- */

  _resetVideoTracker() {
    this._videoTracks = [];
    this._hasPrevFrame = false;
    this._prevLuma.fill(0);
    this._currLuma.fill(0);
    this._salience.fill(0);
  }

  _getCoverRect() {
    const video = this._videoEl;
    const vw = (video && video.videoWidth) || this.width;
    const vh = (video && video.videoHeight) || this.height;
    const scale = Math.max(this.width / vw, this.height / vh);
    const dw = vw * scale;
    const dh = vh * scale;
    const dx = (this.width - dw) * 0.5;
    const dy = (this.height - dh) * 0.5;
    return { dx, dy, dw, dh, vw, vh };
  }

  _renderMediaCanvas() {
    const ctx = this.videoCtx;
    const video = this._videoEl;
    this._clearCanvas(ctx);

    if (!video || video.readyState < 2) {
      return;
    }

    const { dx, dy, dw, dh } = this._getCoverRect();
    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.drawImage(video, dx, dy, dw, dh);
    ctx.restore();
  }

  _stepVideoTracker(dt, windGain) {
    const video = this._videoEl;
    if (!video || video.readyState < 2) {
      return;
    }

    const pw = this._procW;
    const ph = this._procH;
    this._procCtx.drawImage(video, 0, 0, pw, ph);
    const imgData = this._procCtx.getImageData(0, 0, pw, ph).data;

    // 1. Compute frame luminance
    for (let i = 0, p = 0; i < pw * ph; i++, p += 4) {
      this._currLuma[i] = (imgData[p] * 0.299 + imgData[p + 1] * 0.587 + imgData[p + 2] * 0.114) / 255;
    }

    if (!this._hasPrevFrame) {
      this._prevLuma.set(this._currLuma);
      this._hasPrevFrame = true;
    }

    // 2. Compute temporal frame-difference + spatial corner/edge contrast salience
    const gain = clamp(windGain, 0.25, 3.0);
    for (let y = 1; y < ph - 1; y++) {
      const row = y * pw;
      for (let x = 1; x < pw - 1; x++) {
        const idx = row + x;
        const motion = Math.abs(this._currLuma[idx] - this._prevLuma[idx]);
        const gx = Math.abs(this._currLuma[idx + 1] - this._currLuma[idx - 1]);
        const gy = Math.abs(this._currLuma[idx + pw] - this._currLuma[idx - pw]);
        const corner = Math.min(gx, gy) * 1.4 + (gx + gy) * 0.35;
        this._salience[idx] = motion * 2.8 * gain + corner * 0.55;
      }
    }

    // 3. Extract top non-maxima suppressed salient feature peaks on a 4x4 grid stride
    const candidates = [];
    const stride = 5;
    for (let y = 6; y < ph - 6; y += stride) {
      for (let x = 6; x < pw - 6; x += stride) {
        let bestX = x;
        let bestY = y;
        let bestVal = 0;
        let sumLuma = 0;
        let count = 0;

        for (let oy = -2; oy <= 2; oy++) {
          const r = (y + oy) * pw;
          for (let ox = -2; ox <= 2; ox++) {
            const val = this._salience[r + x + ox];
            sumLuma += this._currLuma[r + x + ox];
            count++;
            if (val > bestVal) {
              bestVal = val;
              bestX = x + ox;
              bestY = y + oy;
            }
          }
        }

        if (bestVal > 0.14) {
          candidates.push({
            u: bestX / pw,
            v: bestY / ph,
            score: bestVal,
            luma: sumLuma / count,
          });
        }
      }
    }

    candidates.sort((a, b) => b.score - a.score);

    // Enforce spatial separation between selected peaks
    const peaks = [];
    const minDistSq = 0.065 * 0.065;
    for (const c of candidates) {
      let tooClose = false;
      for (const p of peaks) {
        const du = c.u - p.u;
        const dv = c.v - p.v;
        if (du * du + dv * dv < minDistSq) {
          tooClose = true;
          break;
        }
      }
      if (!tooClose) {
        peaks.push(c);
        if (peaks.length >= this._maxVideoTracks) break;
      }
    }

    // 4. Match existing tracks smoothly via nearest neighbor + exponential filter
    const usedPeak = new Uint8Array(peaks.length);
    const alphaPos = 1 - Math.exp(-dt * 12);
    const alphaVel = 1 - Math.exp(-dt * 9);

    for (const tr of this._videoTracks) {
      let bestIdx = -1;
      let bestD2 = 0.14 * 0.14;

      for (let j = 0; j < peaks.length; j++) {
        if (usedPeak[j]) continue;
        const du = peaks[j].u - tr.u;
        const dv = peaks[j].v - tr.v;
        const d2 = du * du + dv * dv;
        if (d2 < bestD2) {
          bestD2 = d2;
          bestIdx = j;
        }
      }

      if (bestIdx >= 0) {
        usedPeak[bestIdx] = 1;
        const pk = peaks[bestIdx];
        const nextU = lerp(tr.u, pk.u, alphaPos);
        const nextV = lerp(tr.v, pk.v, alphaPos);
        const instVu = (nextU - tr.u) / dt;
        const instVv = (nextV - tr.v) / dt;

        tr.vu = lerp(tr.vu, instVu, alphaVel);
        tr.vv = lerp(tr.vv, instVv, alphaVel);
        tr.u = nextU;
        tr.v = nextV;
        tr.luma = lerp(tr.luma, pk.luma, 0.2);
        tr.score = lerp(tr.score, pk.score, 0.25);
        tr.miss = 0;
      } else {
        tr.miss++;
        tr.vu *= 0.85;
        tr.vv *= 0.85;
      }
    }

    // Drop stale tracks
    this._videoTracks = this._videoTracks.filter((tr) => tr.miss < 14);

    // Spawn new tracks on unmatched salient peaks up to _maxVideoTracks
    for (let j = 0; j < peaks.length && this._videoTracks.length < this._maxVideoTracks; j++) {
      if (usedPeak[j]) continue;
      const pk = peaks[j];
      this._videoTracks.push({
        u: pk.u,
        v: pk.v,
        vu: 0,
        vv: 0,
        luma: pk.luma,
        score: pk.score,
        miss: 0,
        zSmooth: this._computePseudoZ(pk.u, pk.v, pk.luma, pk.score),
      });
    }

    // Update pseudo-depth z smoothly
    for (const tr of this._videoTracks) {
      const targetZ = this._computePseudoZ(tr.u, tr.v, tr.luma, tr.score);
      tr.zSmooth = lerp(tr.zSmooth, targetZ, 0.18);
    }

    this._prevLuma.set(this._currLuma);
  }

  _computePseudoZ(u, v, luma, score) {
    // Combine luminance contrast, feature salience scale, and vertical canopy gradient
    const canopyLift = (1 - v) * 0.65 - 0.32;
    const lumaDepth = (luma - 0.5) * 0.9;
    const scaleDepth = clamp(score * 0.4, 0, 0.65) - 0.2;
    const radial = 0.25 - Math.abs(u - 0.5) * 0.7;
    return clamp(lumaDepth + canopyLift * 0.35 + scaleDepth + radial, -1, 1);
  }

  _extractVideoTracks() {
    const { dx, dy, dw, dh } = this._getCoverRect();
    return this._videoTracks.map((tr, i) => {
      const screenX = dx + tr.u * dw;
      const screenY = dy + tr.v * dh;
      const nx = clamp((screenX / Math.max(1, this.width)) * 2 - 1, -1, 1);
      const ny = clamp(1 - (screenY / Math.max(1, this.height)) * 2, -1, 1);
      const speed = clamp(Math.hypot(tr.vu, tr.vv) * 1.15, 0, 1);

      let group = 'canopy';
      if (ny < -0.25 && Math.abs(nx) < 0.35) {
        group = 'trunk';
      } else if (ny < 0.15 && Math.abs(nx) < 0.55) {
        group = 'limb';
      }

      return {
        id: formatTrackId(i),
        index: i,
        nx,
        ny,
        nz: tr.zSmooth,
        speed,
        group,
        screenX,
        screenY,
        vxScreen: tr.vu * dw * 0.035,
        vyScreen: tr.vv * dh * 0.035,
        depthScale: 1 + tr.zSmooth * 0.25,
      };
    });
  }

  /* -------------------------------------------------------------------------- */
  /* Computer Vision Tracking Overlay (overlayCanvas)                           */
  /* -------------------------------------------------------------------------- */

  _renderOverlay(tracks, { showBoxes, showIds }) {
    const ctx = this.overlayCtx;
    this._clearCanvas(ctx);

    if (!showBoxes && !showIds) {
      return;
    }

    ctx.save();
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    // 1. Faint inter-node 2D triangulation / structural lines
    if (showBoxes && tracks.length > 1) {
      ctx.lineWidth = 0.75;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.beginPath();

      if (this.mode === 'sim') {
        const byNode = new Map();
        this._trackedIndices.forEach((nodeIdx, trackIdx) => {
          byNode.set(nodeIdx, tracks[trackIdx]);
        });
        for (const [aNode, bNode] of this._triEdges) {
          const ta = byNode.get(aNode);
          const tb = byNode.get(bNode);
          if (!ta || !tb) continue;
          ctx.moveTo(ta.screenX, ta.screenY);
          ctx.lineTo(tb.screenX, tb.screenY);
        }
      } else {
        // Connect each detected video track to its 2 nearest neighbors
        const maxDistSq = Math.pow(Math.min(this.width, this.height) * 0.32, 2);
        for (let i = 0; i < tracks.length; i++) {
          const a = tracks[i];
          const near = [];
          for (let j = i + 1; j < tracks.length; j++) {
            const b = tracks[j];
            const dx = a.screenX - b.screenX;
            const dy = a.screenY - b.screenY;
            const d2 = dx * dx + dy * dy;
            if (d2 < maxDistSq) {
              near.push({ b, d2 });
            }
          }
          near.sort((u, v) => u.d2 - v.d2);
          for (let k = 0; k < Math.min(2, near.length); k++) {
            ctx.moveTo(a.screenX, a.screenY);
            ctx.lineTo(near[k].b.screenX, near[k].b.screenY);
          }
        }
      }

      ctx.stroke();
    }

    // 2. Motion vectors + crisp white corner-tick bounding boxes + collision-free black pill labels
    const isCompact = this.width < 480;
    ctx.font = `600 ${isCompact ? '8.5px' : '10px'} ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
    ctx.textBaseline = 'middle';
    const placedPills = [];

    for (const tr of tracks) {
      const boxHalf = clamp((tr.group === 'trunk' ? 14 : tr.group === 'limb' ? 12 : 10) * (tr.depthScale || 1) * (isCompact ? 0.82 : 1), 7, 22);
      const x = tr.screenX;
      const y = tr.screenY;

      if (showBoxes) {
        // Hairline 2D motion vector
        const vScale = this.mode === 'sim' ? 6.5 : 1.8;
        const mvx = clamp((tr.vxScreen || 0) * vScale, -32, 32);
        const mvy = clamp((tr.vyScreen || 0) * vScale, -32, 32);
        if (Math.hypot(mvx, mvy) > 1.2) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + mvx, y + mvy);
          ctx.stroke();
        }

        // Center crosshair dot
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fillRect(x - 1, y - 1, 2, 2);

        // Crisp white corner-tick bounding box
        const left = x - boxHalf;
        const right = x + boxHalf;
        const top = y - boxHalf;
        const bottom = y + boxHalf;
        const tick = Math.max(4, Math.round(boxHalf * 0.42));

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        // Top-left
        ctx.moveTo(left, top + tick);
        ctx.lineTo(left, top);
        ctx.lineTo(left + tick, top);
        // Top-right
        ctx.moveTo(right - tick, top);
        ctx.lineTo(right, top);
        ctx.lineTo(right, top + tick);
        // Bottom-right
        ctx.moveTo(right, bottom - tick);
        ctx.lineTo(right, bottom);
        ctx.lineTo(right - tick, bottom);
        // Bottom-left
        ctx.moveTo(left + tick, bottom);
        ctx.lineTo(left, bottom);
        ctx.lineTo(left, bottom - tick);
        ctx.stroke();
      }

      if (showIds) {
        const velVal = (tr.speed * 3.2).toFixed(1);
        const label = isCompact ? tr.id : `${tr.id} v:${velVal}`;
        const textW = ctx.measureText(label).width;
        const pillW = textW + (isCompact ? 6 : 8);
        const pillH = isCompact ? 12 : 14;

        let px = x - boxHalf;
        let py = y - boxHalf - pillH - 2;
        px = clamp(px, 4, Math.max(4, this.width - pillW - 4));
        py = clamp(py, 4, Math.max(4, this.height - pillH - 4));

        const collides = placedPills.some(
          (r) => !(px + pillW + 3 < r.x || px > r.x + r.w + 3 || py + pillH + 2 < r.y || py > r.y + r.h + 2)
        );
        if (!collides) {
          placedPills.push({ x: px, y: py, w: pillW, h: pillH });
          ctx.fillStyle = 'rgba(8, 10, 12, 0.88)';
          this._roundRect(ctx, px, py, pillW, pillH, 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(255, 255, 255, 0.26)';
          ctx.lineWidth = 0.75;
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.fillText(label, px + (isCompact ? 3 : 4), py + pillH * 0.5 + 0.5);
        }
      }
    }

    ctx.restore();
  }

  _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }
}
