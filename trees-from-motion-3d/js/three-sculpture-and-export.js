import * as THREE from 'https://esm.sh/three@0.160.0';
import { OrbitControls } from 'https://esm.sh/three@0.160.0/examples/jsm/controls/OrbitControls.js';

const MAX_TRAIL_POINTS = 56;
const MAX_LINK_SEGMENTS = 2400;
const TUBE_SEGMENTS = 36;
const TUBE_RADIAL_SEGMENTS = 7;
const MIN_POINT_STEP = 0.0035;
const EMA_ALPHA = 0.44;
const STALE_FRAME_LIMIT = 45;

const PALETTES = {
  google: ['#EA4335', '#4285F4', '#34A853', '#FBBC04'],
  thornscrub: ['#2D6A4F', '#52B788', '#D97706', '#9C6644'],
  lidar: ['#22D3EE', '#38BDF8', '#A855F7', '#34D399'],
};

const TRUNK_COLORS = {
  google: 0x6b7a90,
  thornscrub: 0x8d6e53,
  lidar: 0x38bdf8,
};

const DEFAULT_CAMERA_POS = new THREE.Vector3(0, 0.28, 3.6);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

/**
 * Deterministic palette index from a track ID (e.g. "T_001".."T_026").
 * @param {string|number} id
 * @param {number} count
 * @returns {number}
 */
function colorIndexForId(id, count) {
  const str = String(id ?? '0');
  const numMatch = str.match(/(\d+)$/);
  if (numMatch) {
    const num = parseInt(numMatch[1], 10);
    return Math.max(0, num - 1) % count;
  }
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % count;
}

/**
 * Extract a 3D coordinate from a track object into `out`.
 * @param {object} track
 * @param {THREE.Vector3} out
 * @returns {boolean}
 */
function readTrackVector(track, out) {
  if (!track || typeof track !== 'object') return false;
  const src = track.pos || track.position || track;
  const hasNorm = src.nx !== undefined && src.ny !== undefined;
  const rawX = hasNorm ? src.nx : src.x;
  const rawY = hasNorm ? src.ny : src.y;
  const rawZ = hasNorm ? (src.nz !== undefined ? src.nz : 0) : (src.z !== undefined ? src.z : 0);
  const scale = hasNorm ? 1.48 : 1.0;
  const x = Number(rawX) * scale;
  const y = Number(rawY) * scale;
  const z = Number(rawZ) * scale;
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
    return false;
  }
  out.set(x, y, z);
  return true;
}

/**
 * Filter consecutive points that are too close so CatmullRomCurve3 never generates NaN frames.
 * @param {THREE.Vector3[]} points
 * @returns {THREE.Vector3[]}
 */
function buildSafeCurvePoints(points) {
  if (points.length === 0) return [];
  const out = [points[0].clone()];
  for (let i = 1; i < points.length; i += 1) {
    if (points[i].distanceToSquared(out[out.length - 1]) > 1e-6) {
      out.push(points[i].clone());
    }
  }
  return out;
}

/**
 * Trigger a browser download for a Blob or data URL.
 * @param {string} url
 * @param {string} filename
 * @param {boolean} revokeAfter
 */
function triggerDownload(url, filename, revokeAfter = false) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (revokeAfter) {
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
}

/**
 * Count triangles in a BufferGeometry.
 * @param {THREE.BufferGeometry|null} geometry
 * @returns {number}
 */
function countTriangles(geometry) {
  if (!geometry) return 0;
  if (geometry.index) {
    return Math.floor(geometry.index.count / 3);
  }
  const pos = geometry.attributes && geometry.attributes.position;
  return pos ? Math.floor(pos.count / 3) : 0;
}

/**
 * 3D Arboreal Wind & Canopy Motion Sculpture renderer and mesh exporter.
 */
export class TreeSculpture3D {
  /**
   * @param {HTMLElement} containerEl
   */
  constructor(containerEl) {
    if (!containerEl) {
      throw new Error('TreeSculpture3D requires a valid container element.');
    }
    this.containerEl = containerEl;
    this._frameCount = 0;
    this._isOverlay = false;
    this._paletteName = 'google';
    this._lastTubeRadius = 0.032;

    const rect = containerEl.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width || containerEl.clientWidth || 640));
    const height = Math.max(1, Math.floor(rect.height || containerEl.clientHeight || 480));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    const canvas = this.renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.touchAction = 'none';
    containerEl.appendChild(canvas);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x05070a);

    this.camera = new THREE.PerspectiveCamera(46, width / height, 0.05, 100);
    this.camera.position.copy(DEFAULT_CAMERA_POS);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.enablePan = true;
    this.controls.enableZoom = true;
    this.controls.enableRotate = true;
    this.controls.minDistance = 0.85;
    this.controls.maxDistance = 12;
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 0.85;
    this.controls.target.copy(DEFAULT_TARGET);
    this.controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN,
    };
    this.controls.update();

    this._setupLighting();
    this._setupGrid();

    this.sculptureGroup = new THREE.Group();
    this.sculptureGroup.name = 'ArborealSculpture';
    this.scene.add(this.sculptureGroup);

    this._paletteColors = PALETTES.google.map((hex) => new THREE.Color(hex));
    this._tubeMaterials = this._paletteColors.map(
      (color) =>
        new THREE.MeshStandardMaterial({
          color: color.clone(),
          emissive: color.clone(),
          emissiveIntensity: 0.16,
          roughness: 0.3,
          metalness: 0.12,
        })
    );

    this._sharedTipGeometry = new THREE.BoxGeometry(1, 1, 1);
    this._tipMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.88,
      roughness: 0.15,
      metalness: 0.05,
    });

    this._trackEntries = new Map();

    // Batched dynamic proximity structural web (LineSegments with vertex colors)
    this._webPositions = new Float32Array(MAX_LINK_SEGMENTS * 2 * 3);
    this._webColors = new Float32Array(MAX_LINK_SEGMENTS * 2 * 3);
    this._webGeometry = new THREE.BufferGeometry();
    this._webPosAttr = new THREE.BufferAttribute(this._webPositions, 3);
    this._webPosAttr.setUsage(THREE.DynamicDrawUsage);
    this._webColAttr = new THREE.BufferAttribute(this._webColors, 3);
    this._webColAttr.setUsage(THREE.DynamicDrawUsage);
    this._webGeometry.setAttribute('position', this._webPosAttr);
    this._webGeometry.setAttribute('color', this._webColAttr);
    this._webGeometry.setDrawRange(0, 0);

    this._webMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });

    this.webLines = new THREE.LineSegments(this._webGeometry, this._webMaterial);
    this.webLines.name = 'ProximityWeb';
    this.webLines.frustumCulled = false;
    this.sculptureGroup.add(this.webLines);

    // Optional ghosted 3D arboreal trunk & primary bough armature
    this._maxTrunkSegments = 96;
    this._trunkPositions = new Float32Array(this._maxTrunkSegments * 2 * 3);
    this._trunkGeometry = new THREE.BufferGeometry();
    this._trunkPosAttr = new THREE.BufferAttribute(this._trunkPositions, 3);
    this._trunkPosAttr.setUsage(THREE.DynamicDrawUsage);
    this._trunkGeometry.setAttribute('position', this._trunkPosAttr);
    this._trunkGeometry.setDrawRange(0, 0);

    this._trunkMaterial = new THREE.LineBasicMaterial({
      color: TRUNK_COLORS.google,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });

    this.trunkLines = new THREE.LineSegments(this._trunkGeometry, this._trunkMaterial);
    this.trunkLines.name = 'ArborealTrunkArmature';
    this.trunkLines.frustumCulled = false;
    this.trunkLines.visible = false;
    this.sculptureGroup.add(this.trunkLines);

    // Reusable scratch vectors to avoid GC pressure at 60fps
    this._tmpVecA = new THREE.Vector3();
    this._tmpVecB = new THREE.Vector3();
    this._tmpColor = new THREE.Color();

    this.setPalette('google');
    this.setOverlayMode(false);
  }

  /**
   * Configure studio lighting for high-contrast sculptural tubes and tip cubes.
   */
  _setupLighting() {
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.58);
    this.scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(3.2, 4.5, 4.0);
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.72);
    fillLight.position.set(-3.6, 1.8, 2.5);
    this.scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xe0f2fe, 0.65);
    rimLight.position.set(0.4, -2.5, -3.8);
    this.scene.add(rimLight);
  }

  /**
   * Configure the toggleable dark technical 3D floor/axis grid.
   */
  _setupGrid() {
    this.gridHelper = new THREE.GridHelper(4.8, 24, 0x2a3950, 0x131a24);
    this.gridHelper.position.set(0, -1.25, 0);
    if (Array.isArray(this.gridHelper.material)) {
      this.gridHelper.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.68;
      });
    } else if (this.gridHelper.material) {
      this.gridHelper.material.transparent = true;
      this.gridHelper.material.opacity = 0.68;
    }
    this.scene.add(this.gridHelper);
  }

  /**
   * Switch the active color palette ('google', 'thornscrub', or 'lidar').
   * @param {string} name
   */
  setPalette(name) {
    const key = PALETTES[name] ? name : 'google';
    this._paletteName = key;
    const hexList = PALETTES[key];

    for (let i = 0; i < hexList.length; i += 1) {
      this._paletteColors[i].set(hexList[i]);
      if (this._tubeMaterials[i]) {
        this._tubeMaterials[i].color.copy(this._paletteColors[i]);
        this._tubeMaterials[i].emissive.copy(this._paletteColors[i]);
      }
    }

    if (this._trunkMaterial) {
      this._trunkMaterial.color.setHex(TRUNK_COLORS[key] || TRUNK_COLORS.google);
    }
  }

  /**
   * Resize renderer and camera projection cleanly.
   * @param {number} w
   * @param {number} h
   * @param {number} [dpr=1]
   */
  resize(w, h, dpr = 1) {
    const width = Math.max(1, Math.floor(w));
    const height = Math.max(1, Math.floor(h));
    const clampedDpr = Math.max(1, Math.min(Number(dpr) || 1, 2));

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(clampedDpr);
    this.renderer.setSize(width, height, false);
  }

  /**
   * Clear all tracked trail buffers and dispose tube geometries cleanly.
   */
  clearTrails() {
    for (const entry of this._trackEntries.values()) {
      this._disposeTrackEntry(entry);
    }
    this._trackEntries.clear();
    this._webGeometry.setDrawRange(0, 0);
    this._trunkGeometry.setDrawRange(0, 0);
    this.renderer.render(this.scene, this.camera);
  }

  /**
   * Remove and dispose GPU resources for a single track entry.
   * @param {object} entry
   */
  _disposeTrackEntry(entry) {
    if (entry.mesh) {
      this.sculptureGroup.remove(entry.mesh);
      if (entry.mesh.geometry) {
        entry.mesh.geometry.dispose();
        entry.mesh.geometry = null;
      }
    }
    if (entry.tipMesh) {
      this.sculptureGroup.remove(entry.tipMesh);
    }
  }

  /**
   * Toggle transparent video-overlay mode vs dark 3D studio mode.
   * @param {boolean} isOverlay
   */
  setOverlayMode(isOverlay) {
    this._isOverlay = Boolean(isOverlay);
    if (this._isOverlay) {
      this.scene.background = null;
      this.renderer.setClearColor(0x000000, 0);
      this.gridHelper.visible = false;
    } else {
      this.scene.background = new THREE.Color(0x05070a);
      this.renderer.setClearColor(0x05070a, 1);
      this.gridHelper.visible = true;
    }
  }

  /**
   * Reset camera and OrbitControls back to initial framing.
   */
  resetCamera() {
    this.camera.position.copy(DEFAULT_CAMERA_POS);
    this.camera.up.set(0, 1, 0);
    this.controls.target.copy(DEFAULT_TARGET);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  /**
   * Ingest tracked canopy motion nodes, update 3D tubes, tip cubes, proximity web,
   * optional trunk armature, and render the scene.
   * @param {Array<object>} tracks
   * @param {object} [opts]
   * @returns {{ tracks: number, links: number, tris: number }}
   */
  ingestTracks(tracks, opts = {}) {
    const {
      tubeRadius = 0.032,
      linkDistance = 0.52,
      showTubes = true,
      showWeb = true,
      showTrunk = false,
      autoRotate = true,
      paused = false,
    } = opts || {};

    this._frameCount += 1;
    const safeRadius = Math.max(0.002, Number(tubeRadius) || 0.032);
    const radiusChanged = Math.abs(safeRadius - this._lastTubeRadius) > 1e-5;
    this._lastTubeRadius = safeRadius;

    this.controls.autoRotate = Boolean(autoRotate);
    this.controls.update();

    const list = Array.isArray(tracks) ? tracks : [];
    const activeEntries = [];
    const seenIds = new Set();

    for (let i = 0; i < list.length; i += 1) {
      const track = list[i];
      if (!track || track.active === false) continue;
      if (!readTrackVector(track, this._tmpVecA)) continue;

      const id = String(track.id ?? `T_${String(i + 1).padStart(3, '0')}`);
      seenIds.add(id);

      let entry = this._trackEntries.get(id);
      if (!entry) {
        const cIdx =
          Number.isInteger(track.colorIndex) && track.colorIndex >= 0
            ? track.colorIndex % this._paletteColors.length
            : colorIndexForId(id, this._paletteColors.length);

        const mesh = new THREE.Mesh(new THREE.BufferGeometry(), this._tubeMaterials[cIdx]);
        mesh.name = `Tube_${id}`;
        mesh.visible = false;
        this.sculptureGroup.add(mesh);

        const tipMesh = new THREE.Mesh(this._sharedTipGeometry, this._tipMaterial);
        tipMesh.name = `Tip_${id}`;
        tipMesh.visible = false;
        this.sculptureGroup.add(tipMesh);

        entry = {
          id,
          colorIndex: cIdx,
          points: [],
          smoothedTip: this._tmpVecA.clone(),
          mesh,
          tipMesh,
          lastActiveFrame: this._frameCount,
          needsRebuild: true,
        };
        entry.points.push(entry.smoothedTip.clone());
        this._trackEntries.set(id, entry);
      } else if (!paused) {
        entry.smoothedTip.lerp(this._tmpVecA, EMA_ALPHA);
        const lastPt = entry.points[entry.points.length - 1];
        if (!lastPt || lastPt.distanceTo(entry.smoothedTip) >= MIN_POINT_STEP) {
          entry.points.push(entry.smoothedTip.clone());
          if (entry.points.length > MAX_TRAIL_POINTS) {
            entry.points.shift();
          }
          entry.needsRebuild = true;
        }
      }

      entry.lastActiveFrame = this._frameCount;
      activeEntries.push(entry);
    }

    // Prune stale tracks when live motion is running so GPU memory stays bounded
    if (!paused) {
      for (const [id, entry] of this._trackEntries.entries()) {
        if (!seenIds.has(id) && this._frameCount - entry.lastActiveFrame > STALE_FRAME_LIMIT) {
          this._disposeTrackEntry(entry);
          this._trackEntries.delete(id);
        }
      }
    } else if (activeEntries.length === 0) {
      for (const entry of this._trackEntries.values()) {
        if (entry.points.length > 0) {
          activeEntries.push(entry);
        }
      }
    }

    let activeCount = 0;
    let triangleCount = 0;
    const tipSize = Math.max(0.015, safeRadius * 2.45);

    for (const entry of this._trackEntries.values()) {
      const isCurrent = seenIds.has(entry.id) || paused;
      if (!isCurrent) {
        entry.mesh.visible = false;
        entry.tipMesh.visible = false;
        continue;
      }

      const hasEnoughPoints = entry.points.length >= 4;
      if (showTubes && hasEnoughPoints) {
        if (entry.needsRebuild || radiusChanged) {
          const safePts = buildSafeCurvePoints(entry.points);
          if (safePts.length >= 4) {
            const curve = new THREE.CatmullRomCurve3(safePts, false, 'centripetal', 0.5);
            const nextGeo = new THREE.TubeGeometry(
              curve,
              TUBE_SEGMENTS,
              safeRadius,
              TUBE_RADIAL_SEGMENTS,
              false
            );
            if (entry.mesh.geometry) {
              entry.mesh.geometry.dispose();
            }
            entry.mesh.geometry = nextGeo;
            entry.needsRebuild = false;
          }
        }

        const tris = countTriangles(entry.mesh.geometry);
        if (tris > 0) {
          entry.mesh.visible = true;
          triangleCount += tris;
          activeCount += 1;

          // Position and orient glowing white tip cube at leading edge
          const pts = entry.points;
          const head = pts[pts.length - 1];
          const prev = pts[pts.length - 2];
          entry.tipMesh.position.copy(head);
          entry.tipMesh.scale.setScalar(tipSize);
          if (prev && head.distanceToSquared(prev) > 1e-8) {
            this._tmpVecB.subVectors(head, prev).normalize();
            entry.tipMesh.quaternion.setFromUnitVectors(
              THREE.Object3D.DEFAULT_UP,
              this._tmpVecB
            );
          }
          entry.tipMesh.visible = true;
          triangleCount += countTriangles(this._sharedTipGeometry);
        } else {
          entry.mesh.visible = false;
          entry.tipMesh.visible = false;
        }
      } else {
        entry.mesh.visible = false;
        entry.tipMesh.visible = false;
        if (hasEnoughPoints) {
          activeCount += 1;
        }
      }
    }

    // Update ghosted arboreal trunk & primary bough armature
    this._updateTrunkArmature(activeEntries, Boolean(showTrunk));

    // Update batched dynamic proximity structural web
    const linkCount = showWeb
      ? this._updateProximityWeb(activeEntries, Math.max(0.01, linkDistance))
      : 0;
    this.webLines.visible = showWeb && linkCount > 0;

    this.renderer.render(this.scene, this.camera);

    return {
      tracks: activeCount,
      links: linkCount,
      tris: triangleCount,
    };
  }

  /**
   * Build subtle ghosted trunk and primary boughs anchoring active canopy trails.
   * @param {Array<object>} activeEntries
   * @param {boolean} visible
   */
  _updateTrunkArmature(activeEntries, visible) {
    this.trunkLines.visible = visible && activeEntries.length > 0;
    if (!this.trunkLines.visible) {
      this._trunkGeometry.setDrawRange(0, 0);
      return;
    }

    let seg = 0;
    const pos = this._trunkPositions;
    const pushSeg = (x1, y1, z1, x2, y2, z2) => {
      if (seg >= this._maxTrunkSegments) return;
      const base = seg * 6;
      pos[base] = x1;
      pos[base + 1] = y1;
      pos[base + 2] = z1;
      pos[base + 3] = x2;
      pos[base + 4] = y2;
      pos[base + 5] = z2;
      seg += 1;
    };

    // Main trunk spine from root plate to primary crown fork
    const rootY = -1.25;
    const forkY = -0.32;
    pushSeg(0, rootY, 0, 0.02, -0.78, 0.01);
    pushSeg(0.02, -0.78, 0.01, 0, forkY, 0);

    // Three primary structural bough hubs derived from canopy quadrant centroids
    const hubs = [
      new THREE.Vector3(-0.42, 0.14, 0.15),
      new THREE.Vector3(0.42, 0.18, -0.12),
      new THREE.Vector3(0.0, 0.34, 0.08),
    ];
    for (let h = 0; h < hubs.length; h += 1) {
      pushSeg(0, forkY, 0, hubs[h].x, hubs[h].y, hubs[h].z);
    }

    // Tether active canopy trail origins softly to nearest primary bough hub
    for (let i = 0; i < activeEntries.length && seg < this._maxTrunkSegments; i += 1) {
      const entry = activeEntries[i];
      if (entry.points.length === 0) continue;
      const anchor = entry.points[0];
      let nearest = hubs[0];
      let minDist = anchor.distanceToSquared(hubs[0]);
      for (let h = 1; h < hubs.length; h += 1) {
        const d = anchor.distanceToSquared(hubs[h]);
        if (d < minDist) {
          minDist = d;
          nearest = hubs[h];
        }
      }
      pushSeg(nearest.x, nearest.y, nearest.z, anchor.x, anchor.y, anchor.z);
    }

    this._trunkGeometry.setDrawRange(0, seg * 2);
    this._trunkPosAttr.needsUpdate = true;
  }

  /**
   * Compute pairwise proximity links across sampled points from different tracks
   * into a single pre-allocated LineSegments BufferGeometry.
   * @param {Array<object>} activeEntries
   * @param {number} maxDist
   * @returns {number} Number of active link segments
   */
  _updateProximityWeb(activeEntries, maxDist) {
    if (activeEntries.length < 2) {
      this._webGeometry.setDrawRange(0, 0);
      return 0;
    }

    const maxDistSq = maxDist * maxDist;
    const sampled = [];

    for (let i = 0; i < activeEntries.length; i += 1) {
      const entry = activeEntries[i];
      const pts = entry.points;
      if (pts.length < 2) continue;

      const stride = pts.length > 24 ? 3 : 2;
      const samplePts = [];
      for (let p = 0; p < pts.length; p += stride) {
        samplePts.push(pts[p]);
      }
      if (samplePts[samplePts.length - 1] !== pts[pts.length - 1]) {
        samplePts.push(pts[pts.length - 1]);
      }
      sampled.push({
        color: this._paletteColors[entry.colorIndex],
        pts: samplePts,
      });
    }

    let linkCount = 0;
    const pos = this._webPositions;
    const col = this._webColors;

    for (let a = 0; a < sampled.length && linkCount < MAX_LINK_SEGMENTS; a += 1) {
      const trackA = sampled[a];
      const ptsA = trackA.pts;
      const colA = trackA.color;

      for (let b = a + 1; b < sampled.length && linkCount < MAX_LINK_SEGMENTS; b += 1) {
        const trackB = sampled[b];
        const ptsB = trackB.pts;
        const colB = trackB.color;

        for (let ia = 0; ia < ptsA.length && linkCount < MAX_LINK_SEGMENTS; ia += 1) {
          const pA = ptsA[ia];
          for (let ib = 0; ib < ptsB.length && linkCount < MAX_LINK_SEGMENTS; ib += 1) {
            const pB = ptsB[ib];
            const dx = pA.x - pB.x;
            const dy = pA.y - pB.y;
            const dz = pA.z - pB.z;
            const distSq = dx * dx + dy * dy + dz * dz;

            if (distSq <= maxDistSq && distSq > 1e-7) {
              const dist = Math.sqrt(distSq);
              const strength = 0.28 + 0.72 * (1 - dist / maxDist);
              const offset = linkCount * 6;

              pos[offset] = pA.x;
              pos[offset + 1] = pA.y;
              pos[offset + 2] = pA.z;
              pos[offset + 3] = pB.x;
              pos[offset + 4] = pB.y;
              pos[offset + 5] = pB.z;

              col[offset] = colA.r * strength;
              col[offset + 1] = colA.g * strength;
              col[offset + 2] = colA.b * strength;
              col[offset + 3] = colB.r * strength;
              col[offset + 4] = colB.g * strength;
              col[offset + 5] = colB.b * strength;

              linkCount += 1;
            }
          }
        }
      }
    }

    this._webGeometry.setDrawRange(0, linkCount * 2);
    this._webPosAttr.needsUpdate = true;
    this._webColAttr.needsUpdate = true;
    return linkCount;
  }

  /**
   * Generate a valid ASCII .stl file from all active TubeGeometry meshes
   * with world matrices applied and trigger a browser download.
   * @param {string} [filename='arboreal_motion_sculpture.stl']
   * @returns {string} Generated ASCII STL content
   */
  exportSTL(filename = 'arboreal_motion_sculpture.stl') {
    this.scene.updateMatrixWorld(true);

    const lines = ['solid arboreal_motion_sculpture'];
    const vA = new THREE.Vector3();
    const vB = new THREE.Vector3();
    const vC = new THREE.Vector3();
    const cb = new THREE.Vector3();
    const ab = new THREE.Vector3();

    const appendTriangle = (ax, ay, az, bx, by, bz, cx, cy, cz, matrixWorld) => {
      vA.set(ax, ay, az).applyMatrix4(matrixWorld);
      vB.set(bx, by, bz).applyMatrix4(matrixWorld);
      vC.set(cx, cy, cz).applyMatrix4(matrixWorld);

      cb.subVectors(vC, vB);
      ab.subVectors(vA, vB);
      cb.cross(ab).normalize();

      if (!Number.isFinite(cb.x) || !Number.isFinite(cb.y) || !Number.isFinite(cb.z)) {
        cb.set(0, 1, 0);
      }

      lines.push(`  facet normal ${cb.x.toFixed(6)} ${cb.y.toFixed(6)} ${cb.z.toFixed(6)}`);
      lines.push('    outer loop');
      lines.push(`      vertex ${vA.x.toFixed(6)} ${vA.y.toFixed(6)} ${vA.z.toFixed(6)}`);
      lines.push(`      vertex ${vB.x.toFixed(6)} ${vB.y.toFixed(6)} ${vB.z.toFixed(6)}`);
      lines.push(`      vertex ${vC.x.toFixed(6)} ${vC.y.toFixed(6)} ${vC.z.toFixed(6)}`);
      lines.push('    endloop');
      lines.push('  endfacet');
    };

    for (const entry of this._trackEntries.values()) {
      const mesh = entry.mesh;
      if (!mesh || !mesh.visible || !mesh.geometry) continue;
      const geo = mesh.geometry;
      const posAttr = geo.attributes && geo.attributes.position;
      if (!posAttr || posAttr.count === 0) continue;

      const mat = mesh.matrixWorld;
      const index = geo.index;

      if (index) {
        const arr = index.array;
        for (let i = 0; i < arr.length; i += 3) {
          const ia = arr[i];
          const ib = arr[i + 1];
          const ic = arr[i + 2];
          appendTriangle(
            posAttr.getX(ia),
            posAttr.getY(ia),
            posAttr.getZ(ia),
            posAttr.getX(ib),
            posAttr.getY(ib),
            posAttr.getZ(ib),
            posAttr.getX(ic),
            posAttr.getY(ic),
            posAttr.getZ(ic),
            mat
          );
        }
      } else {
        for (let i = 0; i < posAttr.count; i += 3) {
          appendTriangle(
            posAttr.getX(i),
            posAttr.getY(i),
            posAttr.getZ(i),
            posAttr.getX(i + 1),
            posAttr.getY(i + 1),
            posAttr.getZ(i + 1),
            posAttr.getX(i + 2),
            posAttr.getY(i + 2),
            posAttr.getZ(i + 2),
            mat
          );
        }
      }
    }

    lines.push('endsolid arboreal_motion_sculpture');
    const stlText = lines.join('\n');
    const blob = new Blob([stlText], { type: 'model/stl' });
    triggerDownload(URL.createObjectURL(blob), filename, true);
    return stlText;
  }

  /**
   * Generate a valid Wavefront .obj file from all active TubeGeometry meshes
   * and visible tip cubes, then trigger a browser download.
   * @param {string} [filename='arboreal_motion_sculpture.obj']
   * @returns {string} Generated OBJ content
   */
  exportOBJ(filename = 'arboreal_motion_sculpture.obj') {
    this.scene.updateMatrixWorld(true);

    const lines = ['# Arboreal Motion Sculpture OBJ Export'];
    const v = new THREE.Vector3();
    const n = new THREE.Vector3();
    const normalMatrix = new THREE.Matrix3();
    let vertexOffset = 1;
    let normalOffset = 1;

    const appendMesh = (mesh, label) => {
      if (!mesh || !mesh.visible || !mesh.geometry) return;
      const geo = mesh.geometry;
      const posAttr = geo.attributes && geo.attributes.position;
      if (!posAttr || posAttr.count === 0) return;

      const normAttr = geo.attributes.normal;
      const mat = mesh.matrixWorld;
      normalMatrix.getNormalMatrix(mat);

      lines.push(`o ${label}`);

      for (let i = 0; i < posAttr.count; i += 1) {
        v.fromBufferAttribute(posAttr, i).applyMatrix4(mat);
        lines.push(`v ${v.x.toFixed(6)} ${v.y.toFixed(6)} ${v.z.toFixed(6)}`);
      }

      const hasNormals = Boolean(normAttr && normAttr.count === posAttr.count);
      if (hasNormals) {
        for (let i = 0; i < normAttr.count; i += 1) {
          n.fromBufferAttribute(normAttr, i).applyMatrix3(normalMatrix).normalize();
          lines.push(`vn ${n.x.toFixed(6)} ${n.y.toFixed(6)} ${n.z.toFixed(6)}`);
        }
      }

      const index = geo.index;
      if (index) {
        const arr = index.array;
        for (let i = 0; i < arr.length; i += 3) {
          const a = arr[i];
          const b = arr[i + 1];
          const c = arr[i + 2];
          if (hasNormals) {
            lines.push(
              `f ${vertexOffset + a}//${normalOffset + a} ${vertexOffset + b}//${normalOffset + b} ${vertexOffset + c}//${normalOffset + c}`
            );
          } else {
            lines.push(`f ${vertexOffset + a} ${vertexOffset + b} ${vertexOffset + c}`);
          }
        }
      } else {
        for (let i = 0; i < posAttr.count; i += 3) {
          if (hasNormals) {
            lines.push(
              `f ${vertexOffset + i}//${normalOffset + i} ${vertexOffset + i + 1}//${normalOffset + i + 1} ${vertexOffset + i + 2}//${normalOffset + i + 2}`
            );
          } else {
            lines.push(`f ${vertexOffset + i} ${vertexOffset + i + 1} ${vertexOffset + i + 2}`);
          }
        }
      }

      vertexOffset += posAttr.count;
      if (hasNormals) {
        normalOffset += normAttr.count;
      }
    };

    for (const entry of this._trackEntries.values()) {
      appendMesh(entry.mesh, `Tube_${entry.id}`);
      appendMesh(entry.tipMesh, `Tip_${entry.id}`);
    }

    const objText = lines.join('\n');
    const blob = new Blob([objText], { type: 'text/plain;charset=utf-8' });
    triggerDownload(URL.createObjectURL(blob), filename, true);
    return objText;
  }

  /**
   * Capture a PNG snapshot of the current WebGL canvas and trigger a browser download.
   * @param {string} [filename='arboreal_motion_3d.png']
   * @returns {string} Data URL of captured PNG
   */
  exportPNG(filename = 'arboreal_motion_3d.png') {
    this.renderer.render(this.scene, this.camera);
    const dataUrl = this.renderer.domElement.toDataURL('image/png');
    triggerDownload(dataUrl, filename, false);
    return dataUrl;
  }

  /**
   * Dispose all Three.js geometries, materials, controls, and renderer resources.
   */
  dispose() {
    this.clearTrails();
    this._sharedTipGeometry.dispose();
    this._tipMaterial.dispose();
    this._webGeometry.dispose();
    this._webMaterial.dispose();
    this._trunkGeometry.dispose();
    this._trunkMaterial.dispose();
    for (const mat of this._tubeMaterials) {
      mat.dispose();
    }
    this.controls.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.containerEl) {
      this.containerEl.removeChild(this.renderer.domElement);
    }
  }
}
