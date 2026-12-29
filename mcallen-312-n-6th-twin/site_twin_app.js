/**
 * 312 N 6th St · McAllen Site-Analysis & 3D Native Canopy Twin
 * Unifies:
 *   1. ShadeMap + SunCalc 3D Solar Ray-Tracer (26.2057° N, -98.2246° W)
 *   2. 70 FEMA 3D Building Extrusions + Official Lot 38 Survey Boundary (0.924 Acres)
 *   3. Multi-Tree 60-FPS 3D Volumetric RGV Botanical Canopy + Interactive 23-Species Planter
 *   4. Ventusky 135° SE Gulf Breeze Streamlines & USGS 1m 3DEP Micro-Drainage Vectors
 *   5. Streetmix N 6th St Parkway Cross-Section & 1-Click AutoCAD (.DXF) / .GeoJSON Exporter
 */
(function () {
  'use strict';

  var THREE = window.THREE;
  var DB = window.RGV23TreesDB;
  var LeafLab = window.RGVLeafPatternRenderer;
  var BUNDLE = window.SITE_312_BUNDLE;

  if (!THREE || !DB || !BUNDLE) return;

  var GROWTH_BEATS = [
    { beat: 1, year: 1,   label: 'Year 1 Sapling',      scale: 0.24 },
    { beat: 2, year: 3,   label: 'Year 3 Whip',         scale: 0.36 },
    { beat: 3, year: 7,   label: 'Year 7 Juvenile',     scale: 0.52 },
    { beat: 4, year: 15,  label: 'Year 15 Courtyard',   scale: 0.70 },
    { beat: 5, year: 25,  label: 'Year 25 Established', scale: 0.84 },
    { beat: 6, year: 50,  label: 'Year 50 Mature',      scale: 0.95 },
    { beat: 7, year: 75,  label: 'Year 75 Veteran',     scale: 1.00 },
    { beat: 8, year: 100, label: 'Year 100 Heritage',   scale: 1.05 }
  ];

  var SEASON_DOY = {
    '08-15': { doy: 227, label: 'Aug 15', tzOffset: -5, peakF: 101 },
    '06-21': { doy: 172, label: 'Jun 21', tzOffset: -5, peakF: 98 },
    '03-20': { doy: 79,  label: 'Mar 20', tzOffset: -5, peakF: 84 },
    '12-21': { doy: 355, label: 'Dec 21', tzOffset: -6, peakF: 72 }
  };

  var state = {
    groundMode: '2026',
    seasonKey: '08-15',
    hourFloat: 15.5, // 3:30 PM peak afternoon heat
    playingSun: false,
    sunTimer: null,
    showSunArc: true,
    showWind: true,
    showDrain: false,
    showHotspots: true,
    showNeighbors: true,
    plantMode: false,
    selectedSpeciesId: 'montezuma_cypress',
    plantedBeat: 5, // Year 25 default preview so newly planted trees immediately show meaningful shade
    plantedTrees: [],
    selectedTreeRecord: null,
    searchQuery: ''
  };

  // ---------------------------------------------------------------------------
  // 1. Astronomical SunCalc Engine for McAllen, TX (26.2057° N, -98.2246° W)
  // ---------------------------------------------------------------------------
  function computeSolarPosition(hourLocal, seasonKey) {
    var cfg = SEASON_DOY[seasonKey] || SEASON_DOY['08-15'];
    var latRad = BUNDLE.site.centerLat * Math.PI / 180;
    var lon = BUNDLE.site.centerLon; // -98.2246

    // Declination angle (Cooper equation)
    var declDeg = 23.45 * Math.sin((2 * Math.PI / 365) * (284 + cfg.doy));
    var decl = declDeg * Math.PI / 180;

    // Equation of time + longitude correction from Central Meridian (tzOffset * 15 deg)
    var B = (2 * Math.PI / 365) * (cfg.doy - 81);
    var eotMin = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    var stdMeridian = cfg.tzOffset * 15.0; // -75 for CDT, -90 for CST
    var solarTimeOffsetHrs = ((lon - stdMeridian) * 4.0 + eotMin) / 60.0;
    var solarTime = hourLocal + solarTimeOffsetHrs;

    var hourAngle = (solarTime - 12.0) * 15.0 * Math.PI / 180;

    var sinAlt = Math.sin(latRad) * Math.sin(decl) + Math.cos(latRad) * Math.cos(decl) * Math.cos(hourAngle);
    var alt = Math.asin(Math.max(-0.2, Math.min(1, sinAlt)));

    var cosAz = (Math.sin(decl) - Math.sin(alt) * Math.sin(latRad)) / (Math.cos(alt) * Math.cos(latRad) + 1e-6);
    var az = Math.acos(Math.max(-1, Math.min(1, cosAz)));
    if (Math.sin(hourAngle) > 0) {
      az = 2 * Math.PI - az; // Afternoon = West (> 180 deg)
    }

    // Convert (alt, az from North clockwise) to Three.js (+X = East, +Y = Up, -Z = North, +Z = South)
    var cosAlt = Math.cos(Math.max(0.06, alt));
    var sx = Math.sin(az) * cosAlt;
    var sy = Math.sin(Math.max(0.06, alt));
    var sz = -Math.cos(az) * cosAlt;

    return {
      altDeg: Math.max(0, alt * 180 / Math.PI),
      azDeg: az * 180 / Math.PI,
      dir: new THREE.Vector3(sx, sy, sz).normalize()
    };
  }

  function compassLabel(azDeg) {
    var dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return dirs[Math.round(azDeg / 22.5) % 16];
  }

  function formatHour(h) {
    var hr = Math.floor(h);
    var min = Math.round((h - hr) * 60);
    if (min === 60) { hr += 1; min = 0; }
    var ampm = hr >= 12 ? 'PM' : 'AM';
    var h12 = hr % 12 || 12;
    return h12 + ':' + (min < 10 ? '0' : '') + min + ' ' + ampm;
  }

  function pointInPolygonXZ(x, z, poly) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], zi = poly[i][1];
      var xj = poly[j][0], zj = poly[j][1];
      if (((zi > z) !== (zj > z)) && (x < (xj - xi) * (z - zi) / (zj - zi + 1e-9) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  }

  // ---------------------------------------------------------------------------
  // 2. Three.js 3D Site Twin Scene Setup
  // ---------------------------------------------------------------------------
  var stageEl = document.getElementById('threeStage');
  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0xD9E3EC);
  scene.fog = new THREE.FogExp2(0xD9E3EC, 0.0028);

  var camera = new THREE.PerspectiveCamera(38, (stageEl.clientWidth || 800) / (stageEl.clientHeight || 560), 0.5, 650);
  camera.position.set(-48, 54, 78);

  var renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(stageEl.clientWidth || 800, stageEl.clientHeight || 560);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  stageEl.appendChild(renderer.domElement);

  var controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.maxPolarAngle = Math.PI * 0.488;
  controls.minDistance = 12;
  controls.maxDistance = 240;
  controls.target.set(-3, 2, -2);

  // Lighting
  var hemiLight = new THREE.HemisphereLight(0xF2F8FF, 0x6B7A6A, 0.68);
  scene.add(hemiLight);

  var sunLight = new THREE.DirectionalLight(0xFFF6E2, 1.25);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 260;
  var sBox = 78;
  sunLight.shadow.camera.left = -sBox;
  sunLight.shadow.camera.right = sBox;
  sunLight.shadow.camera.top = sBox;
  sunLight.shadow.camera.bottom = -sBox;
  sunLight.shadow.bias = -0.0006;
  scene.add(sunLight);

  // Ground Plane (220m x 291.7m registered to 6-inch orthoimagery + CAD Grid option)
  var GW = BUNDLE.site.groundWidthM;
  var GH = BUNDLE.site.groundHeightM;

  function makeCadGridTexture() {
    var c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#E4EAEF';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = 'rgba(130, 150, 168, 0.35)';
    ctx.lineWidth = 1;
    for (var i = 1; i < 5; i++) {
      var p = (i / 5) * 512;
      ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, 512); ctx.moveTo(0, p); ctx.lineTo(512, p); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(100, 122, 140, 0.65)';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(0, 0, 512, 512);
    var t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(22, 29);
    return t;
  }

  var texLoader = new THREE.TextureLoader();
  var groundTextures = {
    '2026': texLoader.load('assets/ground_2024_6in.jpg'),
    '1996': texLoader.load('assets/ground_1996.jpg'),
    'cad': makeCadGridTexture()
  };

  var groundMat = new THREE.MeshLambertMaterial({ map: groundTextures['2026'] });
  var groundMesh = new THREE.Mesh(new THREE.PlaneGeometry(GW, GH), groundMat);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  // Official Gold Survey Boundary of Barrio Antiguo Lot 38 (0.924 Acres)
  var parcelPts3D = BUNDLE.parcelPolygonXZ.map(function (p) {
    return new THREE.Vector3(p[0], 0.22, p[1]);
  });
  var parcelLineGeo = new THREE.BufferGeometry().setFromPoints(parcelPts3D);
  var parcelLine = new THREE.Line(
    parcelLineGeo,
    new THREE.LineBasicMaterial({ color: 0xF5B82E, linewidth: 2 })
  );
  scene.add(parcelLine);

  // Subtle glowing Lot 38 curb ribbon so the 0.924-acre estate pops clearly over aerial imagery
  var borderRibbonGroup = new THREE.Group();
  for (var bi = 0; bi < BUNDLE.parcelPolygonXZ.length - 1; bi++) {
    var a = BUNDLE.parcelPolygonXZ[bi];
    var b = BUNDLE.parcelPolygonXZ[bi + 1];
    var segLen = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (segLen < 0.2) continue;
    var bar = new THREE.Mesh(
      new THREE.BoxGeometry(segLen, 0.22, 0.42),
      new THREE.MeshBasicMaterial({ color: 0xF4B93B })
    );
    bar.position.set((a[0] + b[0]) * 0.5, 0.12, (a[1] + b[1]) * 0.5);
    bar.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    borderRibbonGroup.add(bar);
  }
  scene.add(borderRibbonGroup);

  // ---------------------------------------------------------------------------
  // 3. Extrude All 70 Real FEMA 3D Buildings (Target Home vs 69 Neighbor Roofs)
  // ---------------------------------------------------------------------------
  var targetHouseGroup = new THREE.Group();
  var neighborBuildingsGroup = new THREE.Group();
  var primaryHousePoly = null;

  BUNDLE.buildings.forEach(function (bld) {
    var fp = bld.footprint;
    if (!fp || fp.length < 3) return;
    // THREE.Shape in XY -> extruded along +Z -> rotated X = +PI/2? Careful:
    // If Shape uses (x, -z) and we rotateX(-Math.PI/2), local (x, y_shape, z_extrude) maps to world (x, z_extrude, -y_shape) = (x, H, z)!
    var shape = new THREE.Shape();
    shape.moveTo(fp[0][0], -fp[0][1]);
    for (var i = 1; i < fp.length; i++) {
      shape.lineTo(fp[i][0], -fp[i][1]);
    }
    var extrudeGeo = new THREE.ExtrudeGeometry(shape, { depth: bld.heightM, bevelEnabled: false });
    extrudeGeo.rotateX(-Math.PI / 2);

    if (bld.inTargetLot) {
      primaryHousePoly = fp;
      var houseMat = new THREE.MeshLambertMaterial({ color: 0xEFE3D0 });
      var houseMesh = new THREE.Mesh(extrudeGeo, houseMat);
      houseMesh.castShadow = true;
      houseMesh.receiveShadow = true;
      targetHouseGroup.add(houseMesh);

      // Warm terracotta roof cap on 312 N 6th St residence
      var roofGeo = new THREE.ShapeGeometry(shape);
      roofGeo.rotateX(-Math.PI / 2);
      var roofMesh = new THREE.Mesh(roofGeo, new THREE.MeshLambertMaterial({ color: 0xB66A4B }));
      roofMesh.position.y = bld.heightM + 0.03;
      roofMesh.receiveShadow = true;
      targetHouseGroup.add(roofMesh);
    } else {
      var nbMat = new THREE.MeshLambertMaterial({ color: 0xDCE1E7, transparent: true, opacity: 0.88 });
      var nbMesh = new THREE.Mesh(extrudeGeo, nbMat);
      nbMesh.castShadow = true;
      nbMesh.receiveShadow = true;
      neighborBuildingsGroup.add(nbMesh);
    }
  });
  scene.add(targetHouseGroup);
  scene.add(neighborBuildingsGroup);

  // ---------------------------------------------------------------------------
  // 4. Lightweight 60-FPS Volumetric 3D Lot Tree Generator (Uses 23-Species DB!)
  // ---------------------------------------------------------------------------
  var SPRAY_CACHE = {};
  function getLotSprayTex(sp) {
    if (SPRAY_CACHE[sp.id]) return SPRAY_CACHE[sp.id];
    var c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    var ctx = c.getContext('2d');
    var seed = 17;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

    var isFeather = sp.leaf.division.indexOf('bipinnate') >= 0 || sp.leaf.division === 'distichous_conifer' || sp.leaf.division === 'retama_streamer';
    if (isFeather) {
      for (var p = 0; p < 18; p++) {
        var ang = rnd() * Math.PI * 2;
        var ox = 128 + (rnd() - 0.5) * 65;
        var oy = 128 + (rnd() - 0.5) * 65;
        var plen = 44 + rnd() * 34;
        ctx.strokeStyle = 'rgb(195,195,195)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + Math.cos(ang) * plen, oy + Math.sin(ang) * plen);
        ctx.stroke();
        for (var l = 1; l <= 10; l++) {
          var t = l / 11;
          var lx = ox + Math.cos(ang) * plen * t;
          var ly = oy + Math.sin(ang) * plen * t;
          var v = Math.round(185 + t * 40 + rnd() * 28);
          ctx.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
          ctx.save();
          ctx.translate(lx, ly);
          ctx.rotate(ang + 1.1);
          ctx.beginPath(); ctx.ellipse(5, 0, 6, 2.3, 0, 0, Math.PI * 2); ctx.fill();
          ctx.rotate(-2.2);
          ctx.beginPath(); ctx.ellipse(5, 0, 6, 2.3, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }
    } else {
      for (var b = 0; b < 68; b++) {
        var lt = b / 68;
        var a = rnd() * Math.PI * 2;
        var r = Math.pow(rnd(), 0.6) * 84;
        var bx = 128 + Math.cos(a) * r;
        var by = 128 + Math.sin(a) * r;
        var v2 = Math.round(175 + lt * 52 + rnd() * 26);
        ctx.fillStyle = 'rgb(' + v2 + ',' + v2 + ',' + v2 + ')';
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(a + (rnd() - 0.5));
        ctx.beginPath();
        ctx.ellipse(0, 0, 17 + rnd() * 8, 9 + rnd() * 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    var tex = new THREE.CanvasTexture(c);
    SPRAY_CACHE[sp.id] = tex;
    return tex;
  }

  function buildLotTreeMesh(rec, scaleFactor, isNewPlanting) {
    var sp = DB.get(rec.speciesId);
    var H = Math.max(1.6, (rec.heightM || sp.matureHeightM) * scaleFactor);
    var W = Math.max(1.4, (rec.crownM || sp.matureCrownM * 0.75) * scaleFactor);
    var grp = new THREE.Group();
    grp.position.set(rec.x, 0, rec.z);
    grp.userData.treeRecord = rec;

    var seed = 0;
    for (var k = 0; k < rec.id.length; k++) seed = (seed * 31 + rec.id.charCodeAt(k)) >>> 0;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }

    var trunkH = sp.arch.preset === 'sabal_palm' ? H * 0.72 : H * (sp.arch.trunkHeightRatio || 0.28);
    var trunkR = Math.max(0.08, H * (sp.arch.trunkRadiusRatio || 0.045) * 0.85);
    var trunkMat = new THREE.MeshLambertMaterial({ color: new THREE.Color(sp.arch.barkBase || '#4A3B31') });

    var stems = sp.arch.preset === 'guayacan_fan_clump' ? 4 : (sp.arch.multiStem > 1 ? 2 : 1);
    for (var s = 0; s < stems; s++) {
      var sAng = (s / stems) * Math.PI * 2;
      var tilt = stems > 1 ? 0.18 : (sp.arch.trunkLean || 0.04) * 0.45;
      var cyl = new THREE.Mesh(new THREE.CylinderGeometry(trunkR * 0.62, trunkR * 1.35, trunkH, 8), trunkMat);
      cyl.position.set(Math.cos(sAng) * trunkR * 0.5, trunkH * 0.5, Math.sin(sAng) * trunkR * 0.5);
      cyl.rotation.z = Math.cos(sAng) * tilt;
      cyl.rotation.x = Math.sin(sAng) * tilt;
      cyl.castShadow = true;
      grp.add(cyl);
    }

    // Primary boughs
    if (sp.arch.preset !== 'sabal_palm') {
      for (var br = 0; br < 4; br++) {
        var ba = (br / 4) * Math.PI * 2 + rnd() * 0.5;
        var bLen = W * 0.32;
        var limb = new THREE.Mesh(new THREE.CylinderGeometry(trunkR * 0.22, trunkR * 0.46, bLen, 6), trunkMat);
        limb.position.set(Math.cos(ba) * bLen * 0.35, trunkH + bLen * 0.22, Math.sin(ba) * bLen * 0.35);
        limb.rotation.z = -Math.cos(ba) * 0.78;
        limb.rotation.x = Math.sin(ba) * 0.78;
        limb.castShadow = true;
        grp.add(limb);
      }
    }

    // Volumetric 3D leaf-spray cards
    var tex = getLotSprayTex(sp);
    var cards = sp.arch.preset === 'sabal_palm' ? 75 : 165;
    var cSize = clampVal(W * 0.34, 0.85, 2.75);
    var pGeo = new THREE.PlaneGeometry(cSize, cSize);
    var fMat = new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.33, color: 0xffffff, side: THREE.DoubleSide });
    var inst = new THREE.InstancedMesh(pGeo, fMat, cards);
    inst.castShadow = true;
    inst.receiveShadow = true;
    inst.customDepthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: tex,
      alphaTest: 0.34
    });

    var dummy = new THREE.Object3D();
    var cDeep = new THREE.Color(sp.arch.foliageDeep);
    var cMid  = new THREE.Color(sp.arch.foliageMid);
    var cSun  = new THREE.Color(sp.arch.foliageSun);

    var crownCY = sp.arch.preset === 'sabal_palm' ? H * 0.80 : (trunkH + (H - trunkH) * 0.52);
    var rx = W * 0.5;
    var ry = sp.arch.preset === 'sabal_palm' ? W * 0.38 : (H - trunkH) * 0.54;

    for (var i = 0; i < cards; i++) {
      var u = rnd() * Math.PI * 2;
      var v = Math.acos(2 * rnd() - 1);
      var rad = Math.pow(rnd(), 0.48) * 0.88;
      var px = Math.sin(v) * Math.cos(u) * rx * rad;
      var py = crownCY + Math.cos(v) * ry * rad;
      var pz = Math.sin(v) * Math.sin(u) * rx * rad;

      dummy.position.set(px, Math.max(1.1, py), pz);
      dummy.rotation.set((rnd() - 0.5) * 1.4, rnd() * Math.PI * 2, (rnd() - 0.5) * 0.8);
      var sv = 0.78 + rnd() * 0.45;
      dummy.scale.set(sv, sv, sv);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);

      var sunT = clampVal((py - trunkH) / Math.max(1, H - trunkH) * 0.65 + rad * 0.35, 0, 1);
      var col = cDeep.clone().lerp(cMid, clampVal(sunT * 1.6, 0, 1)).lerp(cSun, Math.pow(sunT, 1.6) * 0.85);
      inst.setColorAt(i, col);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    grp.add(inst);

    // Subtle planted ring marker on newly added yardscaping trees
    if (isNewPlanting) {
      var ring = new THREE.Mesh(
        new THREE.RingGeometry(rx * 0.82, rx * 0.96, 28),
        new THREE.MeshBasicMaterial({ color: 0x39D98A, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.16;
      grp.add(ring);
    }

    // Invisible click hit-sphere for easy mobile tap selection
    var hit = new THREE.Mesh(
      new THREE.SphereGeometry(Math.max(1.8, rx * 0.85), 8, 6),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hit.position.y = crownCY;
    hit.userData.treeRecord = rec;
    grp.add(hit);

    return grp;
  }

  function clampVal(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  var existingTreesGroup = new THREE.Group();
  var plantedTreesGroup = new THREE.Group();
  var clickableTargets = [];

  function rebuildExistingTrees() {
    scene.remove(existingTreesGroup);
    existingTreesGroup = new THREE.Group();
    BUNDLE.existingTrees.forEach(function (t) {
      t.isPlanted = false;
      var m = buildLotTreeMesh(t, 1.0, false);
      existingTreesGroup.add(m);
    });
    scene.add(existingTreesGroup);
    refreshClickableTargets();
  }

  function rebuildPlantedTrees() {
    scene.remove(plantedTreesGroup);
    plantedTreesGroup = new THREE.Group();
    var beatCfg = GROWTH_BEATS[clampVal(state.plantedBeat - 1, 0, 7)];
    state.plantedTrees.forEach(function (t) {
      t.isPlanted = true;
      var m = buildLotTreeMesh(t, beatCfg.scale, true);
      plantedTreesGroup.add(m);
    });
    scene.add(plantedTreesGroup);
    refreshClickableTargets();
    updateTelemetry();
    drawStreetmixSection();
  }

  function refreshClickableTargets() {
    clickableTargets = [];
    [existingTreesGroup, plantedTreesGroup].forEach(function (grp) {
      grp.traverse(function (o) {
        if (o.userData && o.userData.treeRecord && o.geometry && o.geometry.type === 'SphereGeometry') {
          clickableTargets.push(o);
        }
      });
    });
  }

  // ---------------------------------------------------------------------------
  // 5. 3D SunCalc Solar Arc Dome, Ventusky SE Breeze Ribbons, Drainage & Sunny Glades
  // ---------------------------------------------------------------------------
  var sunArcGroup = new THREE.Group();
  var sunOrb = new THREE.Mesh(
    new THREE.SphereGeometry(2.4, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xFFB81C })
  );
  scene.add(sunArcGroup);

  function rebuildSunArc() {
    sunArcGroup.clear();
    var arcRadius = 68;
    var pts = [];
    for (var h = 7.0; h <= 19.25; h += 0.25) {
      var sp = computeSolarPosition(h, state.seasonKey);
      if (sp.altDeg > 1) {
        pts.push(sp.dir.clone().multiplyScalar(arcRadius));
      }
    }
    if (pts.length >= 2) {
      var curve = new THREE.CatmullRomCurve3(pts);
      var tube = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 48, 0.26, 6, false),
        new THREE.MeshBasicMaterial({ color: 0xF5A623, transparent: true, opacity: 0.72 })
      );
      sunArcGroup.add(tube);
    }
    sunArcGroup.add(sunOrb);
    sunArcGroup.visible = state.showSunArc;
  }

  // Ventusky 135 deg SE Gulf Breeze Animated Streamline Arrows
  var windGroup = new THREE.Group();
  var windArrows = [];
  (function buildWindStreamlines() {
    // Wind blows FROM 135° SE (+X, +Z) TOWARD 315° NW (-X, -Z)!
    var lanes = [-24, -12, 0, 12, 24];
    var mat = new THREE.MeshBasicMaterial({ color: 0x22B8CF, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
    lanes.forEach(function (offset, idx) {
      for (var k = 0; k < 4; k++) {
        var cone = new THREE.Mesh(new THREE.ConeGeometry(0.95, 3.2, 5), mat);
        cone.rotation.x = -Math.PI / 2;
        cone.rotation.z = Math.PI * 0.25; // pointing NW (-X, -Z)
        windGroup.add(cone);
        windArrows.push({ mesh: cone, laneOffset: offset, phase: (k / 4) + idx * 0.13 });
      }
    });
    scene.add(windGroup);
  })();

  // USGS 1m 3DEP Stormwater Micro-Drainage Flow Vectors (WNW 115.08 ft -> ESE 113.86 ft)
  var drainGroup = new THREE.Group();
  (function buildDrainageVectors() {
    var dMat = new THREE.MeshBasicMaterial({ color: 0x2B6CB0, transparent: true, opacity: 0.85 });
    for (var z = -22; z <= 14; z += 12) {
      for (var x = -28; x <= 22; x += 13) {
        if (!pointInPolygonXZ(x, z, BUNDLE.parcelPolygonXZ)) continue;
        var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 4.2, 6), dMat);
        shaft.rotation.z = -Math.PI / 2;
        shaft.rotation.y = -0.22; // gentle WNW -> ESE slope
        shaft.position.set(x, 0.25, z);
        var tip = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 6), dMat);
        tip.rotation.z = -Math.PI / 2;
        tip.position.set(x + 2.2, 0.25, z + 0.45);
        drainGroup.add(shaft);
        drainGroup.add(tip);
      }
    }
    drainGroup.visible = false;
    scene.add(drainGroup);
  })();

  // Open Sunny Glade Opportunity Beacons
  var hotspotGroup = new THREE.Group();
  (function buildSunnyGlades() {
    BUNDLE.sunnyPockets.forEach(function (pk) {
      var disc = new THREE.Mesh(
        new THREE.RingGeometry(2.6, 3.3, 32),
        new THREE.MeshBasicMaterial({ color: 0xE8590C, side: THREE.DoubleSide, transparent: true, opacity: 0.82 })
      );
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(pk.x, 0.18, pk.z);
      hotspotGroup.add(disc);
    });
    scene.add(hotspotGroup);
  })();

  // ---------------------------------------------------------------------------
  // 6. Analytic Solar Shadow & Canopy Telemetry Computer
  // ---------------------------------------------------------------------------
  function updateSunAndTelemetry() {
    var sol = computeSolarPosition(state.hourFloat, state.seasonKey);
    var sunDist = 115;
    sunLight.position.copy(sol.dir).multiplyScalar(sunDist);
    sunOrb.position.copy(sol.dir).multiplyScalar(68);

    // Warm golden-hour tint near sunrise/sunset
    var warmT = clampVal((28 - sol.altDeg) / 24, 0, 1);
    sunLight.color.setRGB(1.0, 0.97 - warmT * 0.18, 0.90 - warmT * 0.35);
    sunLight.intensity = sol.altDeg < 3 ? 0.35 : (1.25 - warmT * 0.30);

    updateTelemetry(sol);
  }

  function updateTelemetry(sol) {
    sol = sol || computeSolarPosition(state.hourFloat, state.seasonKey);
    var beatCfg = GROWTH_BEATS[clampVal(state.plantedBeat - 1, 0, 7)];

    // 1. Total Lot Canopy % (Baseline + newly planted non-overlapping tree area)
    var addedAreaM2 = 0;
    state.plantedTrees.forEach(function (pt) {
      var sp = DB.get(pt.speciesId);
      var r = (sp.matureCrownM * 0.5) * beatCfg.scale;
      addedAreaM2 += Math.PI * r * r * 0.72; // 0.72 overlap discount
    });
    var totalCanopyPct = Math.min(89.5, BUNDLE.site.canopyPct2026 + (addedAreaM2 / BUNDLE.site.areaM2) * 100);

    document.getElementById('kpiCanopyPct').textContent = totalCanopyPct.toFixed(1) + '%';
    document.getElementById('kpiTreeCount').textContent =
      BUNDLE.existingTrees.length + ' mature + ' + state.plantedTrees.length + ' planted';

    // 2. Sun Angle & Shadow Ratio
    var timeStr = formatHour(state.hourFloat);
    document.getElementById('kpiClockLbl').textContent = timeStr;
    document.getElementById('kpiSunAngle').textContent =
      Math.round(sol.altDeg) + '° Alt · ' + Math.round(sol.azDeg) + '° ' + compassLabel(sol.azDeg);
    var cot = sol.altDeg > 3 ? (1 / Math.tan(sol.altDeg * Math.PI / 180)).toFixed(2) : '6.5+';
    document.getElementById('kpiShadowRatio').textContent = 'Shadow length ' + cot + '× tree height';

    // Hourly air temp
    var cfg = SEASON_DOY[state.seasonKey] || SEASON_DOY['08-15'];
    var hrIdx = clampVal(Math.round(state.hourFloat), 0, 23);
    var augCurve = BUNDLE.climate.augustHourlyTempF[hrIdx] || 96;
    var airF = Math.round(augCurve - (101 - cfg.peakF));
    document.getElementById('sunTimeReadout').textContent = cfg.label + ' · ' + timeStr + ' · ~' + airF + '°F Air';

    // 3. Ray-cast Home Roof + Courtyard Shade % along sun vector!
    var allTrees = BUNDLE.existingTrees.map(function (t) {
      return { x: t.x, z: t.z, h: t.heightM, r: t.crownM * 0.5 };
    }).concat(state.plantedTrees.map(function (pt) {
      var sp = DB.get(pt.speciesId);
      return { x: pt.x, z: pt.z, h: sp.matureHeightM * beatCfg.scale, r: sp.matureCrownM * 0.5 * beatCfg.scale };
    }));

    var shadedPts = 0;
    var totalPts = 0;
    for (var sx = -16; sx <= 16; sx += 4) {
      for (var sz = -10; sz <= 16; sz += 4) {
        totalPts++;
        var sampleY = (primaryHousePoly && pointInPolygonXZ(sx, sz, primaryHousePoly)) ? 3.8 : 1.2;
        var hitShade = false;
        if (sol.dir.y > 0.08) {
          for (var ti = 0; ti < allTrees.length; ti++) {
            var tr = allTrees[ti];
            var crownY = tr.h * 0.66;
            if (crownY <= sampleY) continue;
            var tRay = (crownY - sampleY) / sol.dir.y;
            var rx = sx + sol.dir.x * tRay;
            var rz = sz + sol.dir.z * tRay;
            if (Math.hypot(rx - tr.x, rz - tr.z) <= tr.r * 1.05) {
              hitShade = true;
              break;
            }
          }
        }
        if (hitShade) shadedPts++;
      }
    }
    var shadePct = Math.round((shadedPts / Math.max(1, totalPts)) * 100);
    var surfaceF = Math.round(airF + 27 * (1 - shadePct / 100) - 4);
    document.getElementById('kpiRoofShade').textContent = shadePct + '%';
    document.getElementById('kpiTempDrop').textContent = 'Courtyard ~' + surfaceF + '°F vs ' + (airF + 27) + '°F unshaded';
  }

  // ---------------------------------------------------------------------------
  // 7. Interactive Click-to-Select Tree OR Click-to-Plant Native Tree
  // ---------------------------------------------------------------------------
  var raycaster = new THREE.Raycaster();
  var pointerNDC = new THREE.Vector2();
  var downPos = { x: 0, y: 0 };

  renderer.domElement.addEventListener('pointerdown', function (ev) {
    downPos.x = ev.clientX;
    downPos.y = ev.clientY;
  });

  renderer.domElement.addEventListener('pointerup', function (ev) {
    if (Math.hypot(ev.clientX - downPos.x, ev.clientY - downPos.y) > 6) return;

    var rect = renderer.domElement.getBoundingClientRect();
    pointerNDC.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);

    if (state.plantMode) {
      var hits = raycaster.intersectObject(groundMesh, false);
      if (hits.length) {
        var pt = hits[0].point;
        plantNewTreeAt(pt.x, pt.z);
      }
      return;
    }

    var treeHits = raycaster.intersectObjects(clickableTargets, false);
    if (treeHits.length && treeHits[0].object.userData.treeRecord) {
      inspectTreeRecord(treeHits[0].object.userData.treeRecord, true);
    }
  });

  function plantNewTreeAt(x, z) {
    var sp = DB.get(state.selectedSpeciesId);
    var rec = {
      id: 'NEW-T' + (state.plantedTrees.length + 1),
      speciesId: sp.id,
      x: Math.round(x * 10) / 10,
      z: Math.round(z * 10) / 10,
      crownM: sp.matureCrownM,
      heightM: sp.matureHeightM,
      zone: pointInPolygonXZ(x, z, BUNDLE.parcelPolygonXZ) ? 'New Lot 38 Native Planting' : 'Parkway Right-of-Way Planting',
      isPlanted: true
    };
    state.plantedTrees.push(rec);
    rebuildPlantedTrees();
    inspectTreeRecord(rec, false);
  }

  function applyOptimal8TreePlan() {
    state.plantedTrees = [
      { id: 'PLAN-01', speciesId: 'montezuma_cypress', x: -3.5,  z: -16.2, crownM: 12.8, heightM: 15.2, zone: 'North-Central Meadow Canopy Anchor', isPlanted: true },
      { id: 'PLAN-02', speciesId: 'live_oak',          x: -26.5, z: -12.8, crownM: 14.0, heightM: 11.2, zone: 'NW Corner N 6th St Heat Shield', isPlanted: true },
      { id: 'PLAN-03', speciesId: 'texas_ebony',       x: -14.5, z: 7.8,   crownM: 10.5, heightM: 9.2,  zone: 'SW West-Sun Residence Shield', isPlanted: true },
      { id: 'PLAN-04', speciesId: 'anacua',            x: -8.2,  z: -7.5,  crownM: 9.4,  heightM: 9.8,  zone: 'Courtyard North Shade & Bird Buffer', isPlanted: true },
      { id: 'PLAN-05', speciesId: 'anacahuita',        x: 20.5,  z: 9.2,   crownM: 6.4,  heightM: 6.2,  zone: 'SE Gulf Breeze Flowering Entry', isPlanted: true },
      { id: 'PLAN-06', speciesId: 'guayacan',          x: 15.2,  z: 11.0,  crownM: 5.0,  heightM: 5.2,  zone: 'SE Breeze Understory Accent', isPlanted: true },
      { id: 'PLAN-07', speciesId: 'tepeguaje',         x: 8.5,   z: -15.5, crownM: 9.8,  heightM: 11.4, zone: 'NE High-Canopy Filtered Fern Shade', isPlanted: true },
      { id: 'PLAN-08', speciesId: 'mountain_laurel',   x: -18.5, z: 1.5,   crownM: 4.6,  heightM: 5.4,  zone: 'West Entry Evergreen Aroma', isPlanted: true }
    ];
    state.plantedBeat = 6; // Show Mature Yr 50 impact!
    document.getElementById('plantedBeatSlider').value = '6';
    document.getElementById('plantedAgeLabel').textContent = GROWTH_BEATS[5].label;
    rebuildPlantedTrees();
  }

  // ---------------------------------------------------------------------------
  // 8. Sidebar Inspector: 23-Species Picker, Specimen Leaf Plate & Streetmix Section
  // ---------------------------------------------------------------------------
  function switchSideTab(tabName) {
    document.querySelectorAll('.st-side-tab').forEach(function (b) {
      var on = b.dataset.panetab === tabName;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.getElementById('panePlanter').hidden = tabName !== 'planter';
    document.getElementById('paneSpecimen').hidden = tabName !== 'specimen';
    document.getElementById('paneSection').hidden = tabName !== 'section';

    if (tabName === 'specimen' && state.selectedTreeRecord) {
      var sp = DB.get(state.selectedTreeRecord.speciesId);
      requestAnimationFrame(function () {
        LeafLab.renderLeafPatternPlate(document.getElementById('specLeafCanvas'), sp, false);
      });
    } else if (tabName === 'section') {
      requestAnimationFrame(drawStreetmixSection);
    }
  }

  function inspectTreeRecord(rec, switchToPane) {
    state.selectedTreeRecord = rec;
    var sp = DB.get(rec.speciesId);
    document.getElementById('specTag').textContent = rec.id + ' · ' + rec.zone;
    document.getElementById('specCommon').textContent = sp.common;
    document.getElementById('specSci').textContent = sp.scientific;
    document.getElementById('specSpanish').textContent = sp.spanish;

    var hFt = Math.round((rec.heightM || sp.matureHeightM) * 3.28084);
    var wFt = Math.round((rec.crownM || sp.matureCrownM) * 3.28084);
    document.getElementById('specDims').textContent = '~' + hFt + ' ft tall × ' + wFt + ' ft crown';
    document.getElementById('specDivision').textContent = sp.leaf.divisionLabel;
    document.getElementById('specThorns').textContent = sp.leaf.thornNote;
    document.getElementById('specHabitat').textContent = sp.evergreen + ' · ' + sp.habitat;
    document.getElementById('specLookAlike').textContent = sp.lookAlikeTip;

    var delBtn = document.getElementById('btnDeleteThisTree');
    delBtn.hidden = !rec.isPlanted;

    if (switchToPane) {
      switchSideTab('specimen');
    } else if (!document.getElementById('paneSpecimen').hidden) {
      LeafLab.renderLeafPatternPlate(document.getElementById('specLeafCanvas'), sp, false);
    }
  }

  function render23SpeciesList() {
    var listEl = document.getElementById('spCardList');
    listEl.innerHTML = '';
    var q = state.searchQuery.trim().toLowerCase();

    DB.list.forEach(function (sp) {
      if (q && (sp.common + ' ' + sp.spanish + ' ' + sp.scientific + ' ' + sp.leaf.divisionLabel).toLowerCase().indexOf(q) < 0) {
        return;
      }
      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'st-sp-row' + (sp.id === state.selectedSpeciesId ? ' is-selected' : '');
      row.innerHTML =
        '<div><strong>#' + (sp.order < 10 ? '0' : '') + sp.order + ' ' + sp.common + '</strong>' +
        '<span>' + sp.spanish + ' · ' + sp.leaf.divisionLabel + '</span></div>' +
        '<span class="st-sp-meta">' + sp.matureHeightFt + '</span>';
      row.addEventListener('click', function () {
        state.selectedSpeciesId = sp.id;
        document.getElementById('plantBannerSpecies').textContent = sp.common;
        render23SpeciesList();
      });
      listEl.appendChild(row);
    });
  }

  function renderSunnyPockets() {
    var el = document.getElementById('sunnyPocketList');
    el.innerHTML = '';
    BUNDLE.sunnyPockets.forEach(function (pk) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'st-pocket-btn';
      btn.innerHTML = '<strong>🌱 ' + pk.name + '</strong><span>Tap to plant selected species here</span>';
      btn.addEventListener('click', function () {
        plantNewTreeAt(pk.x + (Math.random() - 0.5) * 2.5, pk.z + (Math.random() - 0.5) * 2.5);
      });
      el.appendChild(btn);
    });
  }

  function renderEraCanopyBars() {
    var mount = document.getElementById('eraBarsMount');
    mount.innerHTML = '';
    var eras = BUNDLE.site.eraCanopyPct || {};
    Object.keys(eras).forEach(function (yr) {
      var d = document.createElement('div');
      d.className = 'st-era-item';
      d.innerHTML = '<strong>' + eras[yr] + '%</strong><span>' + yr + ' Ortho</span>';
      mount.appendChild(d);
    });
  }

  // Streetmix Cross-Section Illustrator (West N 6th St -> Parkway -> West Tree Buffer -> Courtyard -> 1969 Home)
  function drawStreetmixSection() {
    var cv = document.getElementById('streetmixCanvas');
    if (!cv) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = cv.clientWidth || 360;
    var H = cv.clientHeight || 185;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = '#EEF4F8';
    ctx.fillRect(0, 0, W, H);

    var groundY = H - 34;
    // Ground strata
    ctx.fillStyle = '#DDD5C4';
    ctx.fillRect(0, groundY, W, 34);

    // N 6th St Asphalt (left 24%)
    ctx.fillStyle = '#6C737A';
    ctx.fillRect(10, groundY - 4, W * 0.23, 6);

    // Sidewalk & Parkway Bioswale (24%..37%)
    ctx.fillStyle = '#82A878';
    ctx.fillRect(W * 0.25, groundY - 3, W * 0.12, 5);

    // Lot 38 Courtyard Turf (37%..72%)
    ctx.fillStyle = '#8FB379';
    ctx.fillRect(W * 0.37, groundY - 3, W * 0.35, 5);

    // 1969 Courtyard Home Section (72%..95%, 12.8 ft roof height)
    var houseX = W * 0.71;
    var houseW = W * 0.24;
    var houseH = 44;
    ctx.fillStyle = '#EDE0CC';
    ctx.strokeStyle = '#7C6D5C';
    ctx.lineWidth = 1.4;
    ctx.fillRect(houseX, groundY - houseH, houseW, houseH);
    ctx.strokeRect(houseX, groundY - houseH, houseW, houseH);
    ctx.fillStyle = '#B56648';
    ctx.fillRect(houseX - 4, groundY - houseH - 6, houseW + 8, 6);

    // Existing West N 6th St Buffer Tree
    function drawSecTree(tx, th, tw, col, label) {
      ctx.fillStyle = '#4E3D31';
      ctx.fillRect(tx - 2.5, groundY - th * 0.42, 5, th * 0.42);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(tx, groundY - th * 0.68, tw * 0.5, th * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();
      if (label) {
        ctx.fillStyle = '#1B4D3E';
        ctx.font = '600 9px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(label, tx, groundY - th - 5);
      }
    }

    drawSecTree(W * 0.41, 78, 64, 'rgba(30, 86, 56, 0.88)', 'West Buffer');

    // Newly planted courtyard shield tree if present!
    if (state.plantedTrees.length > 0) {
      var bScale = GROWTH_BEATS[clampVal(state.plantedBeat - 1, 0, 7)].scale;
      drawSecTree(W * 0.58, 92 * bScale, 76 * bScale, 'rgba(54, 132, 72, 0.85)', '+Planted Shade');
    }

    // Afternoon WSW Sun Rays
    ctx.strokeStyle = 'rgba(235, 152, 28, 0.55)';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1.2;
    for (var rx = 24; rx < W - 20; rx += 38) {
      ctx.beginPath();
      ctx.moveTo(rx - 35, 12);
      ctx.lineTo(rx + 25, groundY - 12);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Section Labels
    ctx.fillStyle = '#333A36';
    ctx.font = '600 9.5px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('N 6TH ST', W * 0.13, H - 15);
    ctx.fillText('PARKWAY', W * 0.31, H - 15);
    ctx.fillText('WEST GROVE & GLADE', W * 0.53, H - 15);
    ctx.fillText('312 N 6TH (12.8 FT)', houseX + houseW * 0.5, H - 15);
  }

  // ---------------------------------------------------------------------------
  // 9. Cadmapper-Alternative 1-Click AutoCAD (.DXF) & .GeoJSON Exporters
  // ---------------------------------------------------------------------------
  function downloadBlob(filename, text, mime) {
    var blob = new Blob([text], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 250);
  }

  function exportCadDxf() {
    // Clean AutoCAD R12 ASCII DXF in local meters (East = +X, North = +Y = -Z)
    var lines = ['0', 'SECTION', '2', 'ENTITIES'];

    function addPolyline(pts, layer, closed, elevZ) {
      if (!pts || pts.length < 2) return;
      lines.push('0', 'POLYLINE', '8', layer, '66', '1', '70', closed ? '1' : '0', '30', String(elevZ || 0));
      pts.forEach(function (p) {
        lines.push('0', 'VERTEX', '8', layer, '10', p[0].toFixed(3), '20', (-p[1]).toFixed(3), '30', String(elevZ || 0));
      });
      lines.push('0', 'SEQEND');
    }

    function addCircle(x, z, r, layer, h) {
      lines.push('0', 'CIRCLE', '8', layer, '10', x.toFixed(3), '20', (-z).toFixed(3), '30', (h || 0).toFixed(2), '40', r.toFixed(3));
    }

    // 1. Official Lot 38 Survey Boundary
    addPolyline(BUNDLE.parcelPolygonXZ, 'PARCEL_LOT38_BOUNDARY', true, 0);

    // 2. All 70 FEMA 3D Building Footprints (ground + roof height outline)
    BUNDLE.buildings.forEach(function (b) {
      var lyr = b.inTargetLot ? 'BLDG_312_N_6TH_3D' : 'BLDG_NEIGHBORS_FEMA_3D';
      addPolyline(b.footprint, lyr, true, 0);
      addPolyline(b.footprint, lyr + '_ROOF', true, b.heightM);
    });

    // 3. OSM Street Centerlines
    BUNDLE.streets.forEach(function (st) {
      addPolyline(st.points, 'STREETS_OSM', false, 0);
    });

    // 4. Existing Mature Trees & Newly Planted Native Trees
    BUNDLE.existingTrees.forEach(function (t) {
      addCircle(t.x, t.z, t.crownM * 0.5, 'TREES_EXISTING_6IN_ORTHO', t.heightM);
    });
    state.plantedTrees.forEach(function (pt) {
      addCircle(pt.x, pt.z, pt.crownM * 0.5, 'TREES_PROPOSED_NATIVE', pt.heightM);
    });

    lines.push('0', 'ENDSEC', '0', 'EOF');
    downloadBlob('312_N_6th_St_McAllen_Site_Twin_3D.dxf', lines.join('\n'), 'application/dxf');
  }

  function exportGeoJson() {
    var lonM = 111320 * Math.cos(BUNDLE.site.centerLat * Math.PI / 180);
    var latM = 110790;
    function xzToLL(x, z) {
      return [
        Number((BUNDLE.site.centerLon + x / lonM).toFixed(7)),
        Number((BUNDLE.site.centerLat - z / latM).toFixed(7))
      ];
    }

    var features = [];
    features.push({
      type: 'Feature',
      properties: { layer: 'parcel_lot38', address: BUNDLE.site.address, acres: BUNDLE.site.acres },
      geometry: { type: 'Polygon', coordinates: [BUNDLE.parcelPolygonXZ.map(function (p) { return xzToLL(p[0], p[1]); })] }
    });

    BUNDLE.buildings.forEach(function (b) {
      features.push({
        type: 'Feature',
        properties: { layer: 'building_fema_3d', id: b.id, inTargetLot: b.inTargetLot, heightM: b.heightM, sqft: b.sqft },
        geometry: { type: 'Polygon', coordinates: [b.footprint.map(function (p) { return xzToLL(p[0], p[1]); })] }
      });
    });

    BUNDLE.existingTrees.concat(state.plantedTrees).forEach(function (t) {
      var sp = DB.get(t.speciesId);
      features.push({
        type: 'Feature',
        properties: {
          layer: t.isPlanted ? 'tree_planted' : 'tree_existing',
          id: t.id,
          commonName: sp.common,
          scientificName: sp.scientific,
          crownM: t.crownM,
          heightM: t.heightM,
          zone: t.zone
        },
        geometry: { type: 'Point', coordinates: xzToLL(t.x, t.z) }
      });
    });

    downloadBlob(
      '312_N_6th_St_McAllen_Site_Twin.geojson',
      JSON.stringify({ type: 'FeatureCollection', features: features }, null, 2),
      'application/geo+json'
    );
  }

  // ---------------------------------------------------------------------------
  // 10. Wire UI Controls & Animation Loop
  // ---------------------------------------------------------------------------
  document.querySelectorAll('.st-seg-btn[data-ground]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.groundMode = btn.dataset.ground;
      document.querySelectorAll('.st-seg-btn[data-ground]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      groundMat.map = groundTextures[state.groundMode];
      groundMat.needsUpdate = true;
    });
  });

  function bindToggle(id, prop, onToggle) {
    var el = document.getElementById(id);
    el.addEventListener('click', function () {
      state[prop] = !state[prop];
      el.classList.toggle('is-on', state[prop]);
      el.setAttribute('aria-pressed', state[prop] ? 'true' : 'false');
      onToggle(state[prop]);
    });
  }

  bindToggle('togSunArc', 'showSunArc', function (v) { sunArcGroup.visible = v; });
  bindToggle('togWind', 'showWind', function (v) { windGroup.visible = v; });
  bindToggle('togDrain', 'showDrain', function (v) { drainGroup.visible = v; });
  bindToggle('togHotspots', 'showHotspots', function (v) { hotspotGroup.visible = v; });
  bindToggle('togNeighbors', 'showNeighbors', function (v) { neighborBuildingsGroup.visible = v; });

  document.querySelectorAll('.st-cam-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.st-cam-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      var mode = btn.dataset.cam;
      if (mode === 'top') {
        camera.position.set(0, 118, 0.1);
        controls.target.set(-2, 0, -2);
      } else if (mode === 'corner') {
        // NW N 6th St x North Avenue Corner Perspective!
        camera.position.set(-56, 22, -46);
        controls.target.set(0, 4, 2);
      } else {
        camera.position.set(-48, 54, 78);
        controls.target.set(-3, 2, -2);
      }
      controls.update();
    });
  });

  document.getElementById('sunHourSlider').addEventListener('input', function () {
    state.hourFloat = parseFloat(this.value);
    updateSunAndTelemetry();
  });

  document.querySelectorAll('.st-season-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.seasonKey = btn.dataset.date;
      document.querySelectorAll('.st-season-btn').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      rebuildSunArc();
      updateSunAndTelemetry();
    });
  });

  document.getElementById('btnPlaySun').addEventListener('click', function () {
    if (state.sunTimer) {
      clearInterval(state.sunTimer);
      state.sunTimer = null;
      this.setAttribute('aria-pressed', 'false');
      this.textContent = '▶ Sweep Shadows';
      return;
    }
    this.setAttribute('aria-pressed', 'true');
    this.textContent = '⏸ Sweeping Day...';
    state.sunTimer = setInterval(function () {
      state.hourFloat += 0.18;
      if (state.hourFloat > 19.2) state.hourFloat = 7.2;
      document.getElementById('sunHourSlider').value = String(state.hourFloat);
      updateSunAndTelemetry();
    }, 80);
  });

  document.querySelectorAll('.st-side-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      switchSideTab(tab.dataset.panetab);
    });
  });

  function setPlantMode(on) {
    state.plantMode = !!on;
    var btn = document.getElementById('btnTogglePlantMode');
    btn.setAttribute('aria-pressed', state.plantMode ? 'true' : 'false');
    btn.textContent = state.plantMode ? '🌱 Tap Lot to Place Tree (Active)' : '🌱 + Click Lot to Plant Selected Tree';
    document.getElementById('plantBanner').hidden = !state.plantMode;
    document.getElementById('plantBannerSpecies').textContent = DB.get(state.selectedSpeciesId).common;
    stageEl.classList.toggle('is-planting', state.plantMode);
  }

  document.getElementById('btnTogglePlantMode').addEventListener('click', function () {
    setPlantMode(!state.plantMode);
  });
  document.getElementById('btnExitPlant').addEventListener('click', function () {
    setPlantMode(false);
  });
  document.getElementById('btnClearPlanted').addEventListener('click', function () {
    state.plantedTrees = [];
    rebuildPlantedTrees();
  });
  document.getElementById('btnAutoDesign').addEventListener('click', applyOptimal8TreePlan);

  document.getElementById('plantedBeatSlider').addEventListener('input', function () {
    state.plantedBeat = parseInt(this.value, 10) || 5;
    document.getElementById('plantedAgeLabel').textContent = GROWTH_BEATS[state.plantedBeat - 1].label;
    rebuildPlantedTrees();
  });

  document.getElementById('spSearchInput').addEventListener('input', function () {
    state.searchQuery = this.value || '';
    render23SpeciesList();
  });

  document.getElementById('btnDeleteThisTree').addEventListener('click', function () {
    if (!state.selectedTreeRecord || !state.selectedTreeRecord.isPlanted) return;
    state.plantedTrees = state.plantedTrees.filter(function (t) { return t.id !== state.selectedTreeRecord.id; });
    rebuildPlantedTrees();
    switchSideTab('planter');
  });

  document.getElementById('btnExportDxf').addEventListener('click', exportCadDxf);
  document.getElementById('btnExportGeoJson').addEventListener('click', exportGeoJson);

  window.addEventListener('resize', function () {
    var w = Math.max(280, stageEl.clientWidth || 800);
    var h = Math.max(300, stageEl.clientHeight || 540);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    if (!document.getElementById('paneSection').hidden) drawStreetmixSection();
  });

  // Animation Loop (60 FPS Damping + Ventusky SE Breeze Streamlines)
  var t0 = performance.now();
  function animate() {
    requestAnimationFrame(animate);
    var elapsed = (performance.now() - t0) * 0.001;

    if (state.showWind) {
      for (var i = 0; i < windArrows.length; i++) {
        var wa = windArrows[i];
        var prog = (elapsed * 0.22 + wa.phase) % 1.0; // 0 (SE entry) -> 1 (NW exit)
        var travel = 42 - prog * 84; // +42 -> -42 along SE-NW diagonal
        wa.mesh.position.set(
          travel + wa.laneOffset * 0.7,
          3.4 + Math.sin(prog * Math.PI) * 1.6,
          travel - wa.laneOffset * 0.7
        );
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }

  // Boot Everything!
  document.getElementById('kpiBldCount').textContent = BUNDLE.buildings.length + ' FEMA Roofs';
  renderSunnyPockets();
  render23SpeciesList();
  renderEraCanopyBars();
  rebuildExistingTrees();
  rebuildSunArc();
  updateSunAndTelemetry();
  if (BUNDLE.existingTrees.length) {
    inspectTreeRecord(BUNDLE.existingTrees[0], false);
  }
  animate();
})();
