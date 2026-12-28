import { TreeMotionEngine } from "./tree-video-and-cv.js";
import { TreeSculpture3D } from "./three-sculpture-and-export.js";

const videoCanvas = document.getElementById("video-canvas");
const overlayCanvas = document.getElementById("cv-overlay-canvas");
const threeContainer = document.getElementById("three-container");
const stageGrid = document.getElementById("stage-grid");
const paneCv = document.getElementById("pane-cv");
const pane3d = document.getElementById("pane-3d");
const lblPane1 = document.getElementById("lbl-pane-1");
const lblPane2 = document.getElementById("lbl-pane-2");

const mTracks = document.getElementById("m-tracks");
const mLinks = document.getElementById("m-links");
const mTris = document.getElementById("m-tris");
const mFps = document.getElementById("m-fps");
const telemetrySrc = document.getElementById("telemetry-src");

const state = {
  view: "overlay", // 'overlay' | '3d' | 'split' | 'cv'
  showVideo: true,
  showBoxes: true,
  showIds: true,
  showWeb: true,
  autoRotate: true,
  paused: false,
  windGain: 1.1,
  tubeRadius: 0.020,
  linkDistance: 0.50,
  palettes: ["google", "thornscrub", "lidar"],
  paletteIdx: 0
};

const motion = new TreeMotionEngine(videoCanvas, overlayCanvas);
const sculpture = new TreeSculpture3D(threeContainer);

function syncLayout() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  stageGrid.className = `stage-grid mode-${state.view}`;

  if (state.view === "overlay") {
    lblPane1.textContent = "01 // CANOPY MOTION + 3D SCULPTURE OVERLAY";
    lblPane1.style.display = "block";
    lblPane2.style.display = "none";
    sculpture.setOverlayMode(true);
  } else if (state.view === "3d") {
    lblPane1.style.display = "none";
    lblPane2.textContent = "02 // 3D SCULPTURAL VOLUME (ARBOREAL FORM)";
    lblPane2.style.display = "block";
    sculpture.setOverlayMode(false);
  } else if (state.view === "split") {
    lblPane1.textContent = "01 // INPUT & TRACKING OVERLAY";
    lblPane1.style.display = "block";
    lblPane2.textContent = "02 // 3D SCULPTURAL VOLUME";
    lblPane2.style.display = "block";
    sculpture.setOverlayMode(false);
  } else if (state.view === "cv") {
    lblPane1.textContent = "01 // LIVE CV MOTION TRACKER";
    lblPane1.style.display = "block";
    lblPane2.style.display = "none";
    sculpture.setOverlayMode(false);
  }

  requestAnimationFrame(() => {
    const cvRect = paneCv.getBoundingClientRect();
    if (cvRect.width > 0 && cvRect.height > 0) {
      motion.resize(cvRect.width, cvRect.height, dpr);
    }
    const thRect = pane3d.getBoundingClientRect();
    if (thRect.width > 0 && thRect.height > 0) {
      sculpture.resize(thRect.width, thRect.height, dpr);
    }
  });
}

window.addEventListener("resize", syncLayout);

// View mode buttons
document.querySelectorAll("[data-view]").forEach(btn => {
  btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b === btn));
    syncLayout();
  });
});

// URL param override for automated QA testing (?view=3d | split | cv | overlay & ?species=ebony)
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get("view") && ["overlay", "3d", "split", "cv"].includes(urlParams.get("view"))) {
  state.view = urlParams.get("view");
  document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === state.view));
}
if (urlParams.get("species") && ["mesquite", "ebony", "cypress", "anacua"].includes(urlParams.get("species"))) {
  motion.setSpecies(urlParams.get("species"));
  document.querySelectorAll("[data-species]").forEach(b => b.classList.toggle("active", b.dataset.species === urlParams.get("species")));
}

// Species buttons
document.querySelectorAll("[data-species]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-species], .cam-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    motion.setSpecies(btn.dataset.species);
    sculpture.clearTrails();
    telemetrySrc.textContent = `SRC: ${motion.sourceName || (btn.dataset.species.toUpperCase() + "_WIND.SIM")}`;
  });
});

// Live Camera button
const btnLiveCam = document.getElementById("btn-live-cam");
btnLiveCam.addEventListener("click", async () => {
  try {
    await motion.startLiveCamera();
    document.querySelectorAll("[data-species], .cam-btn").forEach(b => b.classList.remove("active"));
    btnLiveCam.classList.add("active");
    sculpture.clearTrails();
    telemetrySrc.textContent = `SRC: ${motion.sourceName || "IPHONE_LIVE_CAM.RAW"}`;
  } catch (err) {
    alert("Camera permission needed to track live trees — or tap .MP4 to load a video clip from your phone!");
  }
});

// Video file upload button
const fileInput = document.getElementById("file-video-input");
const btnUpload = document.getElementById("btn-upload-mp4");
btnUpload.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", async (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  await motion.loadVideoFile(file);
  document.querySelectorAll("[data-species], .cam-btn").forEach(b => b.classList.remove("active"));
  btnUpload.classList.add("active");
  sculpture.clearTrails();
  telemetrySrc.textContent = `SRC: ${(motion.sourceName || file.name).toUpperCase()}`;
});

// Toggles
function bindToggle(id, key) {
  const el = document.getElementById(id);
  el.addEventListener("click", () => {
    state[key] = !state[key];
    el.classList.toggle("on", state[key]);
  });
}
bindToggle("tog-video", "showVideo");
bindToggle("tog-boxes", "showBoxes");
bindToggle("tog-ids", "showIds");
bindToggle("tog-web", "showWeb");
bindToggle("tog-rotate", "autoRotate");

// Palette cycler
const btnPalette = document.getElementById("btn-palette");
btnPalette.addEventListener("click", () => {
  state.paletteIdx = (state.paletteIdx + 1) % state.palettes.length;
  const pName = state.palettes[state.paletteIdx];
  sculpture.setPalette(pName);
  btnPalette.textContent = `PALETTE: ${pName.toUpperCase()}`;
});

// Pause
const btnPause = document.getElementById("btn-pause");
btnPause.addEventListener("click", () => {
  state.paused = !state.paused;
  btnPause.textContent = state.paused ? "RESUME" : "PAUSE";
  btnPause.classList.toggle("on", state.paused);
});

// Sliders
const slWind = document.getElementById("sl-wind");
const valWind = document.getElementById("val-wind");
slWind.addEventListener("input", () => {
  state.windGain = parseFloat(slWind.value);
  valWind.textContent = `${state.windGain.toFixed(1)}x`;
});

const slRadius = document.getElementById("sl-radius");
const valRadius = document.getElementById("val-radius");
slRadius.addEventListener("input", () => {
  state.tubeRadius = parseFloat(slRadius.value);
  valRadius.textContent = state.tubeRadius.toFixed(2);
});

const slLink = document.getElementById("sl-link");
const valLink = document.getElementById("val-link");
slLink.addEventListener("input", () => {
  state.linkDistance = parseFloat(slLink.value);
  valLink.textContent = state.linkDistance.toFixed(2);
});

// Exporters & Reset
document.getElementById("btn-exp-stl").addEventListener("click", () => {
  sculpture.exportSTL("arboreal_motion_sculpture.stl");
});
document.getElementById("btn-exp-obj").addEventListener("click", () => {
  sculpture.exportOBJ("arboreal_motion_sculpture.obj");
});
document.getElementById("btn-exp-png").addEventListener("click", () => {
  if (state.view === "cv") {
    const a = document.createElement("a");
    a.download = "arboreal_cv_tracker.png";
    a.href = videoCanvas.toDataURL("image/png");
    a.click();
  } else {
    sculpture.exportPNG("arboreal_motion_3d.png");
  }
});
document.getElementById("btn-clear").addEventListener("click", () => {
  sculpture.clearTrails();
  sculpture.resetCamera();
});

// Main 60fps Loop
let lastTime = performance.now();
let frames = 0;
let fpsClock = lastTime;

syncLayout();

function tick(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  frames++;
  if (now - fpsClock >= 500) {
    mFps.textContent = String(Math.min(60, Math.round((frames * 1000) / (now - fpsClock))));
    frames = 0;
    fpsClock = now;
  }

  const tracks = motion.update(dt, {
    windGain: state.windGain,
    showVideo: state.showVideo,
    showBoxes: state.showBoxes,
    showIds: state.showIds,
    paused: state.paused
  });

  if (motion.sourceName) {
    telemetrySrc.textContent = `SRC: ${motion.sourceName}`;
  }

  const stats = sculpture.ingestTracks(tracks, {
    tubeRadius: state.tubeRadius,
    linkDistance: state.linkDistance,
    showTubes: state.view !== "cv",
    showWeb: state.showWeb && state.view !== "cv",
    showTrunk: state.view === "3d" || state.view === "split",
    autoRotate: state.autoRotate && state.view !== "overlay",
    paused: state.paused
  });

  if (stats) {
    mTracks.textContent = Number(stats.tracks || tracks.length).toLocaleString();
    mLinks.textContent = Number(stats.links || 0).toLocaleString();
    mTris.textContent = Number(stats.tris || 0).toLocaleString();
  }

  requestAnimationFrame(tick);
}

requestAnimationFrame(tick);
