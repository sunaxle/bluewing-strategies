/**
 * RGV 23 Local Native Trees — Three.js 3D Volumetric Botanical & 8-Beat Growth Engine
 * South Texas Native Architecture & Botanical Engine
 *
 * Inspired by Romain Briaux's Dreamscape 3D botanical silhouette reels + Quinta Mazatlán's
 * 19 Indigenous Trees of McAllen collection.
 *
 * Features:
 *   - True 3D flared root-buttress & multi-order tapered bark skeleton (CatmullRomCurve3)
 *   - Species-authentic procedural bark textures (peeling Chapote silver, Retama green bark,
 *     Hackberry corky warts, Sabal Palm cross-hatched boot-jacks, Montezuma fluted buttresses)
 *   - Species-specific 512x512 alpha-cutout compound/simple leaf-spray textures instanced in 3D
 *     with 3-zone Dreamscape volumetric canopy shading (sunlit shoot tips, mid-crown, deep AO)
 *   - Real-time lacy leaf-cutout shadows projected onto a 1m x 1m architectural studio grid
 *   - 8-Beat 100-Year Growth Timeline (Yr 1 Sapling -> Yr 100 Heritage)
 *   - 3 Visual Modes: Dreamscape 3D Studio, Quinta Mazatlán Olive-Shirt Screenprint, Botanical Ink
 */
(function (window) {
  'use strict';

  var THREE = window.THREE;

  var GROWTH_BEATS = [
    { beat: 1, year: 1,   label: 'Beat 1 · Yr 1 Nursery Sapling',   hScale: 0.18, wScale: 0.15, trunkScale: 0.16, levels: 2, density: 0.24, flareMix: 0.10 },
    { beat: 2, year: 3,   label: 'Beat 2 · Yr 3 Young Whip',        hScale: 0.30, wScale: 0.26, trunkScale: 0.26, levels: 2, density: 0.38, flareMix: 0.20 },
    { beat: 3, year: 7,   label: 'Beat 3 · Yr 7 Juvenile Crown',    hScale: 0.46, wScale: 0.42, trunkScale: 0.40, levels: 3, density: 0.56, flareMix: 0.35 },
    { beat: 4, year: 15,  label: 'Beat 4 · Yr 15 Courtyard Shade', hScale: 0.64, wScale: 0.60, trunkScale: 0.56, levels: 3, density: 0.74, flareMix: 0.52 },
    { beat: 5, year: 25,  label: 'Beat 5 · Yr 25 Established',      hScale: 0.79, wScale: 0.77, trunkScale: 0.72, levels: 4, density: 0.88, flareMix: 0.70 },
    { beat: 6, year: 50,  label: 'Beat 6 · Yr 50 Mature Silhouette',hScale: 0.92, wScale: 0.92, trunkScale: 0.88, levels: 4, density: 0.96, flareMix: 0.86 },
    { beat: 7, year: 75,  label: 'Beat 7 · Yr 75 Veteran Boughs',   hScale: 0.97, wScale: 0.98, trunkScale: 0.95, levels: 5, density: 1.00, flareMix: 0.95 },
    { beat: 8, year: 100, label: 'Beat 8 · Yr 100 Heritage Champion',hScale: 1.00, wScale: 1.04, trunkScale: 1.04, levels: 5, density: 1.00, flareMix: 1.00 }
  ];

  function hashSeed(str) {
    var h = 2166136261 >>> 0;
    var s = String(str || 'rgv_tree');
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function hexToRgb(hex) {
    var c = String(hex || '#2E5A36').replace('#', '');
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    var n = parseInt(c, 16);
    return {
      r: ((n >> 16) & 255) / 255,
      g: ((n >> 8) & 255) / 255,
      b: (n & 255) / 255
    };
  }

  function mixColorHex(hexA, hexB, t) {
    var a = hexToRgb(hexA);
    var b = hexToRgb(hexB);
    return new THREE.Color(
      lerp(a.r, b.r, t),
      lerp(a.g, b.g, t),
      lerp(a.b, b.b, t)
    );
  }

  // ---------------------------------------------------------------------------
  // 1. Procedural Bark & Studio Floor Grid Textures (Cached)
  // ---------------------------------------------------------------------------
  var BARK_TEX_CACHE = {};
  var SPRAY_TEX_CACHE = {};

  function getStudioGridTexture() {
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    var ctx = c.getContext('2d');
    ctx.fillStyle = '#DFE6EC';
    ctx.fillRect(0, 0, 512, 512);

    // 1-meter minor cells (5 cells per 512px tile = 1m each -> tile = 5m x 5m)
    ctx.strokeStyle = 'rgba(155, 173, 188, 0.34)';
    ctx.lineWidth = 1;
    for (var i = 1; i < 5; i++) {
      var p = Math.round((i / 5) * 512) + 0.5;
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 512);
      ctx.moveTo(0, p);
      ctx.lineTo(512, p);
      ctx.stroke();
    }

    // 5-meter major grid lines
    ctx.strokeStyle = 'rgba(124, 145, 162, 0.58)';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(0.5, 0.5, 511, 511);

    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(10, 10); // 50m x 50m grid
    tex.anisotropy = 4;
    return tex;
  }

  function getBarkTexture(sp, visualMode) {
    var key = sp.id + '_' + visualMode;
    if (BARK_TEX_CACHE[key]) return BARK_TEX_CACHE[key];

    var c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    var ctx = c.getContext('2d');
    var rng = mulberry32(hashSeed('bark_' + sp.id));

    if (visualMode === 'shirt') {
      ctx.fillStyle = '#92B646';
      ctx.fillRect(0, 0, 256, 512);
    } else if (visualMode === 'ink') {
      ctx.fillStyle = '#1B241E';
      ctx.fillRect(0, 0, 256, 512);
    } else {
      var base = sp.arch.barkBase || '#4A3B31';
      var ridge = sp.arch.barkRidge || '#705C4E';
      var style = sp.arch.barkStyle || 'furrowed_dark';

      ctx.fillStyle = base;
      ctx.fillRect(0, 0, 256, 512);

      if (style === 'peeling_silver_mottled') {
        // Smooth exfoliating silver, cream & warm-gray patches (Texas Persimmon)
        var patches = ['#C9C4BC', '#E5E1D8', '#989189', '#D6CEC2'];
        for (var p = 0; p < 70; p++) {
          ctx.fillStyle = patches[p % patches.length];
          ctx.globalAlpha = 0.35 + rng() * 0.35;
          ctx.beginPath();
          ctx.ellipse(rng() * 256, rng() * 512, 14 + rng() * 28, 28 + rng() * 64, (rng() - 0.5) * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (style === 'bootjack_crosshatch') {
        // Sabal Palm woven split-petiole boot-jack diamond armor
        ctx.strokeStyle = ridge;
        ctx.lineWidth = 5;
        for (var y = -64; y < 576; y += 26) {
          for (var x = -32; x < 288; x += 36) {
            ctx.fillStyle = (rng() > 0.5) ? ridge : base;
            ctx.globalAlpha = 0.55;
            ctx.beginPath();
            ctx.moveTo(x, y + 13);
            ctx.lineTo(x + 18, y);
            ctx.lineTo(x + 36, y + 13);
            ctx.lineTo(x + 18, y + 26);
            ctx.closePath();
            ctx.fill();
            ctx.globalAlpha = 0.85;
            ctx.strokeStyle = '#3B2D21';
            ctx.lineWidth = 2;
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      } else if (style === 'warty_pale_cork') {
        // Sugar Hackberry pale bark with raised corky wart ridges
        ctx.fillStyle = ridge;
        for (var s = 0; s < 90; s++) {
          ctx.globalAlpha = 0.25 + rng() * 0.25;
          ctx.fillRect(rng() * 256, rng() * 512, 2 + rng() * 4, 24 + rng() * 60);
        }
        for (var w = 0; w < 140; w++) {
          var wx = rng() * 256;
          var wy = rng() * 512;
          ctx.globalAlpha = 0.78;
          ctx.fillStyle = '#5D5A54';
          ctx.beginPath();
          ctx.ellipse(wx, wy, 3 + rng() * 3.5, 6 + rng() * 10, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#C5C3BA';
          ctx.beginPath();
          ctx.ellipse(wx - 1, wy - 1, 1.8 + rng() * 2, 4 + rng() * 6, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (style === 'photosynthetic_green') {
        // Retama smooth lime-olive green bark with subtle pale lenticels
        for (var g = 0; g < 110; g++) {
          ctx.fillStyle = (g % 2 === 0) ? ridge : '#3E5A28';
          ctx.globalAlpha = 0.24 + rng() * 0.22;
          ctx.fillRect(rng() * 256, rng() * 512, 2 + rng() * 5, 45 + rng() * 110);
        }
        ctx.globalAlpha = 1;
      } else {
        // Longitudinal bark furrows & highlights (Oak, Cypress, Ebony, Mesquite, Elm, Ash)
        for (var f = 0; f < 160; f++) {
          var fx = rng() * 256;
          var fy = rng() * 512;
          var fw = 2 + rng() * 6;
          var fh = 38 + rng() * 130;
          ctx.fillStyle = (f % 3 === 0) ? '#1B1410' : ridge;
          ctx.globalAlpha = (f % 3 === 0) ? 0.36 : (0.24 + rng() * 0.28);
          ctx.fillRect(fx, fy, fw, fh);
        }
        ctx.globalAlpha = 1;
      }
    }

    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 3);
    BARK_TEX_CACHE[key] = tex;
    return tex;
  }

  // ---------------------------------------------------------------------------
  // 2. Species-Specific 512x512 Botanical Alpha-Cutout Leaf-Spray Textures
  // ---------------------------------------------------------------------------
  function drawSimpleBlade(ctx, x, y, len, wid, angle, shape, serrated) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    var steps = serrated ? 10 : 16;
    for (var i = 1; i <= steps; i++) {
      var t = i / steps;
      var profile = Math.sin(Math.pow(t, 0.78) * Math.PI);
      if (shape === 'spatulate_mucronate' || shape === 'leathery_obovate_rounded' || shape === 'cuneate_obovate_revolute') {
        profile = Math.sin(Math.pow(t, 1.25) * Math.PI);
      } else if (shape === 'falcate_narrow_lanceolate') {
        profile = Math.sin(Math.pow(t, 0.65) * Math.PI);
      }
      var tooth = (serrated && i < steps && i > 2) ? ((i % 2 === 0) ? 1.13 : 0.88) : 1.0;
      var bend = (shape === 'falcate_narrow_lanceolate') ? (t * t * wid * 0.9) : 0;
      ctx.lineTo(t * len, -profile * wid * 0.5 * tooth + bend);
    }
    for (var j = steps - 1; j >= 0; j--) {
      var t2 = j / steps;
      var prof2 = Math.sin(Math.pow(t2, 0.78) * Math.PI);
      if (shape === 'spatulate_mucronate' || shape === 'leathery_obovate_rounded' || shape === 'cuneate_obovate_revolute') {
        prof2 = Math.sin(Math.pow(t2, 1.25) * Math.PI);
      } else if (shape === 'falcate_narrow_lanceolate') {
        prof2 = Math.sin(Math.pow(t2, 0.65) * Math.PI);
      }
      var asym = (shape === 'asymmetrical_acuminate' && t2 < 0.35) ? 1.28 : 1.0;
      var tooth2 = (serrated && j < steps && j > 2) ? ((j % 2 === 0) ? 1.13 : 0.88) : 1.0;
      var bend2 = (shape === 'falcate_narrow_lanceolate') ? (t2 * t2 * wid * 0.9) : 0;
      ctx.lineTo(t2 * len, prof2 * wid * 0.5 * tooth2 * asym + bend2);
    }
    ctx.closePath();
    ctx.fill();

    // Subtle midrib for crisp close-up leaf pattern definition
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = Math.max(1.2, wid * 0.06);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(len * 0.88, (shape === 'falcate_narrow_lanceolate') ? wid * 0.7 : 0);
    ctx.stroke();
    ctx.restore();
  }

  function getSpeciesSprayTexture(sp) {
    if (SPRAY_TEX_CACHE[sp.id]) return SPRAY_TEX_CACHE[sp.id];

    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    var ctx = c.getContext('2d');
    var rng = mulberry32(hashSeed('spray_' + sp.id));
    var div = sp.leaf.division;

    // Neutral white-tinted luminance spray so Three.js per-instance vertex colors
    // modulate sun-lit tips, mid-chlorophyll, and interior AO accurately!
    function tone(v) {
      var b = Math.round(clamp(v, 0, 255));
      return 'rgb(' + b + ',' + b + ',' + b + ')';
    }

    var cx = 256;
    var cy = 266;

    // Build an organic, asymmetrical multi-layered botanical foliage tuft (NO symmetric wagon-wheel spokes!)
    // Dense overlapping core + feathered organic outer leaves matching each species' true leaf shape.
    var subCenters = [
      { x: 256, y: 262, r: 92 },
      { x: 196 + (rng() - 0.5) * 28, y: 244 + (rng() - 0.5) * 28, r: 78 },
      { x: 314 + (rng() - 0.5) * 28, y: 248 + (rng() - 0.5) * 28, r: 78 },
      { x: 252 + (rng() - 0.5) * 32, y: 204 + (rng() - 0.5) * 24, r: 74 },
      { x: 256 + (rng() - 0.5) * 34, y: 312 + (rng() - 0.5) * 22, r: 70 }
    ];

    if (div === 'retama_streamer') {
      // Retama weeping green ribbon curtains + micro-leaflets
      for (var s = 0; s < 14; s++) {
        var sx = 92 + s * 25 + (rng() - 0.5) * 16;
        var sy = 44 + rng() * 50;
        var sLen = 330 + rng() * 80;
        var sway = (rng() - 0.5) * 48;
        ctx.strokeStyle = tone(212 + rng() * 30);
        ctx.lineWidth = 4.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx + sway * 0.5, sy + sLen * 0.5, sx + sway, sy + sLen);
        ctx.stroke();

        for (var k = 1; k <= 20; k++) {
          var kt = k / 21;
          var kx = sx + sway * kt * kt;
          var ky = sy + sLen * kt;
          ctx.fillStyle = tone(198 + rng() * 54);
          drawSimpleBlade(ctx, kx, ky, 16, 7.2, 0.42 + (rng() - 0.5) * 0.2, 'oblong', false);
          drawSimpleBlade(ctx, kx, ky, 16, 7.2, Math.PI - 0.42 + (rng() - 0.5) * 0.2, 'oblong', false);
        }
      }
    } else if (div === '2x_bipinnate' || div === 'distichous_conifer') {
      // Feathery compound pinnae / weeping cypress feather-sprays layered into a lush irregular cloud tuft
      var pinnaCount = (sp.id === 'tepeguaje' || div === 'distichous_conifer') ? 26 : (sp.leaf.yForkPinnae ? 18 : 22);
      for (var pIdx = 0; pIdx < pinnaCount; pIdx++) {
        var sc = subCenters[pIdx % subCenters.length];
        var pAng = rng() * Math.PI * 2;
        var startR = rng() * sc.r * 0.42;
        var bx = sc.x + Math.cos(pAng) * startR;
        var by = sc.y + Math.sin(pAng) * startR;
        var pLen = (div === 'distichous_conifer' ? 105 : (sp.leaf.yForkPinnae ? 115 : 88)) * (0.72 + rng() * 0.42);

        ctx.strokeStyle = tone(175 + rng() * 30);
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(pAng) * pLen, by + Math.sin(pAng) * pLen);
        ctx.stroke();

        var lCount = div === 'distichous_conifer' ? 15 : clamp(sp.leaf.leafletsPerPinna || 10, 6, 15);
        for (var l = 1; l <= lCount; l++) {
          var lt = l / (lCount + 0.5);
          var lx = bx + Math.cos(pAng) * pLen * lt;
          var ly = by + Math.sin(pAng) * pLen * lt;
          var taper = Math.sin(lt * Math.PI * 0.88 + 0.15);
          var lfLen = (sp.leaf.yForkPinnae ? 30 : (div === 'distichous_conifer' ? 28 : 22)) * taper;
          var lfWid = (sp.leaf.yForkPinnae ? 8.5 : (div === 'distichous_conifer' ? 7.2 : 9.2)) * (0.75 + 0.25 * taper);
          ctx.fillStyle = tone(186 + lt * 35 + rng() * 34);
          drawSimpleBlade(ctx, lx, ly, lfLen, lfWid, pAng + 1.08, 'oblong', false);
          drawSimpleBlade(ctx, lx, ly, lfLen, lfWid, pAng - 1.08, 'oblong', false);
        }
      }
    } else if (div === 'trifoliate') {
      // Coral Bean dense cluster of overlapping 3-arrowhead leaflets
      for (var tr = 0; tr < 24; tr++) {
        var sc3 = subCenters[tr % subCenters.length];
        var tang = rng() * Math.PI * 2;
        var tx = sc3.x + (rng() - 0.5) * sc3.r * 1.1;
        var ty = sc3.y + (rng() - 0.5) * sc3.r * 1.1;
        var sScale = 0.72 + rng() * 0.44;
        ctx.fillStyle = tone(188 + rng() * 64);
        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(tang);
        ctx.scale(sScale, sScale);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(14, -30);
        ctx.lineTo(30, -18);
        ctx.lineTo(68, 0);
        ctx.lineTo(30, 18);
        ctx.lineTo(14, 30);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    } else {
      // Broadleaf & 1x-Pinnate lush organic overlapping leaf tuft (110+ layered botanical blades, dark core -> bright tips!)
      var isWillow = sp.leaf.leafletShape === 'falcate_narrow_lanceolate';
      var isSmallLeaf = (sp.id === 'guayacan' || sp.id === 'colima' || sp.id === 'brasil' || sp.id === 'coma' || sp.id === 'granjeno' || sp.id === 'cedar_elm' || sp.id === 'persimmon');
      var totalBlades = isSmallLeaf ? 135 : (isWillow ? 95 : 82);

      for (var bl = 0; bl < totalBlades; bl++) {
        var layerT = bl / totalBlades; // 0 = inner shaded base, 1 = sunlit outer shoot leaves
        var scB = subCenters[bl % subCenters.length];
        var a = rng() * Math.PI * 2;
        var distR = Math.pow(rng(), 0.65) * scB.r * (0.55 + 0.55 * layerT);
        var lx2 = scB.x + Math.cos(a) * distR;
        var ly2 = scB.y + Math.sin(a) * distR;

        var baseLen = isWillow ? 118 : (isSmallLeaf ? 50 : (sp.id === 'anacahuita' ? 84 : 70));
        var bLen = baseLen * (0.76 + rng() * 0.42);
        var bWid = isWillow ? (bLen * 0.17) : Math.max(14, bLen * (sp.leaf.aspectRatio || 0.54));

        // Outward-pointing natural phyllotaxy angle + organic jitter
        var outAng = Math.atan2(ly2 - cy, lx2 - cx) + (rng() - 0.5) * 0.95;
        if (isWillow) outAng = Math.PI * 0.5 + (rng() - 0.5) * 0.75; // weeping downward!

        ctx.fillStyle = tone(168 + layerT * 56 + rng() * 30);
        drawSimpleBlade(
          ctx,
          lx2 - Math.cos(outAng) * bLen * 0.35,
          ly2 - Math.sin(outAng) * bLen * 0.35,
          bLen,
          bWid,
          outAng,
          sp.leaf.leafletShape || 'elliptic',
          String(sp.leaf.margin || '').indexOf('serrate') >= 0
        );
      }
    }

    var tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    SPRAY_TEX_CACHE[sp.id] = tex;
    return tex;
  }

  // ---------------------------------------------------------------------------
  // 3. Swept Fluted Bark & Recursive Branch Geometry Builder
  // ---------------------------------------------------------------------------
  function appendSweptTube(positions, normals, uvs, indices, curve, rStart, rEnd, segsLen, segsRad, rootFlare, fluteAmp) {
    var baseVertex = positions.length / 3;
    var frames = curve.computeFrenetFrames(segsLen, false);

    for (var i = 0; i <= segsLen; i++) {
      var t = i / segsLen;
      var pt = curve.getPointAt(t);
      var N = frames.normals[i];
      var B = frames.binormals[i];

      var radius = lerp(rStart, rEnd, Math.pow(t, 0.78));
      if (rootFlare > 1.0 && t < 0.28) {
        var ft = 1.0 - (t / 0.28);
        radius *= 1.0 + (rootFlare - 1.0) * ft * ft;
      }

      for (var j = 0; j <= segsRad; j++) {
        var theta = (j / segsRad) * Math.PI * 2;
        var cosT = Math.cos(theta);
        var sinT = Math.sin(theta);

        var flute = 1.0;
        if (fluteAmp > 0 && t < 0.45) {
          flute += fluteAmp * (1.0 - t / 0.45) * Math.cos(theta * 6.0);
        }

        var nx = N.x * cosT + B.x * sinT;
        var ny = N.y * cosT + B.y * sinT;
        var nz = N.z * cosT + B.z * sinT;

        positions.push(
          pt.x + nx * radius * flute,
          pt.y + ny * radius * flute,
          pt.z + nz * radius * flute
        );
        normals.push(nx, ny, nz);
        uvs.push(j / segsRad, t * 2.5);
      }
    }

    var row = segsRad + 1;
    for (var r = 0; r < segsLen; r++) {
      for (var c = 0; c < segsRad; c++) {
        var a = baseVertex + r * row + c;
        var b = a + row;
        var d = a + 1;
        var e = b + 1;
        indices.push(a, b, d);
        indices.push(b, e, d);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 4. Sabal Palm True 3D Costapalmate Arched Pleated Fan-Frond Mesh Builder
  // ---------------------------------------------------------------------------
  function buildSabalPalmCrown(group, sp, beatCfg, visualMode, rng) {
    var H = sp.matureHeightM * beatCfg.hScale;
    var trunkH = H * sp.arch.trunkHeightRatio;
    var baseR = Math.max(0.11, sp.matureHeightM * sp.arch.trunkRadiusRatio * (0.45 + 0.55 * beatCfg.trunkScale));

    // Trunk curve
    var positions = [], normals = [], uvs = [], indices = [];
    var lean = sp.arch.trunkLean * H * 0.4;
    var trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(lean * 0.3, trunkH * 0.35, 0.05),
      new THREE.Vector3(lean * 0.75, trunkH * 0.72, -0.04),
      new THREE.Vector3(lean, trunkH, 0)
    ]);
    appendSweptTube(positions, normals, uvs, indices, trunkCurve, baseR * 1.18, baseR * 0.88, 18, 14, 1.25, 0.03);

    var crownTop = new THREE.Vector3(lean, trunkH, 0);
    var frondCount = Math.round(lerp(14, sp.arch.frondCount || 38, beatCfg.density));
    var frondScale = lerp(0.45, 1.0, beatCfg.wScale);

    // Petiole stalks merged into bark/stalk mesh + pleated 3D fan blades
    var bladePos = [], bladeNorm = [], bladeCol = [], bladeIdx = [];

    var colDeep = visualMode === 'shirt' ? new THREE.Color('#8EB242') : (visualMode === 'ink' ? new THREE.Color('#1B241E') : new THREE.Color(sp.arch.foliageDeep));
    var colMid  = visualMode === 'shirt' ? new THREE.Color('#A4C653') : (visualMode === 'ink' ? new THREE.Color('#1B241E') : new THREE.Color(sp.arch.foliageMid));
    var colSun  = visualMode === 'shirt' ? new THREE.Color('#B5D663') : (visualMode === 'ink' ? new THREE.Color('#1B241E') : new THREE.Color(sp.arch.foliageSun));

    for (var f = 0; f < frondCount; f++) {
      var rankT = f / frondCount; // 0 = young upright crown center, 1 = older lower drooping skirt
      var az = f * 2.39996 + (rng() - 0.5) * 0.14; // golden angle phyllotaxy!
      var pitch = lerp(1.18, -0.58, Math.pow(rankT, 0.85)); // radians from horizontal
      var petioleLen = (1.15 + rng() * 0.25) * frondScale;
      var dirX = Math.cos(az);
      var dirZ = Math.sin(az);
      var cosP = Math.cos(pitch);
      var sinP = Math.sin(pitch);

      var p0 = crownTop.clone().add(new THREE.Vector3(dirX * baseR * 0.5, (0.5 - rankT) * 0.35, dirZ * baseR * 0.5));
      var pMid = p0.clone().add(new THREE.Vector3(dirX * cosP * petioleLen * 0.55, sinP * petioleLen * 0.55 + 0.16, dirZ * cosP * petioleLen * 0.55));
      var pTip = p0.clone().add(new THREE.Vector3(dirX * cosP * petioleLen, sinP * petioleLen - 0.10 * rankT, dirZ * cosP * petioleLen));

      // Costapalmate extension arching into the blade
      var costaTip = pTip.clone().add(new THREE.Vector3(dirX * 0.62 * frondScale, -0.28 * frondScale, dirZ * 0.62 * frondScale));
      appendSweptTube(positions, normals, uvs, indices, new THREE.CatmullRomCurve3([p0, pMid, pTip, costaTip]), 0.045 * frondScale, 0.014 * frondScale, 7, 5, 1.0, 0);

      // Build 18 pleated radial fan fingers around pTip -> costaTip!
      var fingers = 18;
      var bladeRadius = (1.35 + rng() * 0.2) * frondScale;
      var sideX = -dirZ;
      var sideZ = dirX;

      for (var s = 0; s < fingers; s++) {
        var st = (s / (fingers - 1)) * 2 - 1; // -1 .. +1 across fan arc
        var fanAngle = st * 1.42;
        var costaMix = 1.0 - Math.abs(st) * 0.65;
        var hub = pTip.clone().lerp(costaTip, costaMix * 0.68);

        var rayOut = cosP * Math.cos(fanAngle);
        var raySide = Math.sin(fanAngle);
        var droopY = sinP * 0.45 - (0.38 + 0.45 * Math.abs(st) + 0.35 * rankT);

        var fx = dirX * rayOut + sideX * raySide;
        var fz = dirZ * rayOut + sideZ * raySide;
        var fy = droopY;
        var fl = Math.sqrt(fx * fx + fy * fy + fz * fz) || 1;
        fx /= fl; fy /= fl; fz /= fl;

        var segL = bladeRadius * (1.0 - 0.22 * st * st);
        var wHalf = 0.075 * frondScale;
        var pleatY = ((s % 2 === 0) ? 1 : -1) * 0.035 * frondScale;

        var vBase = bladePos.length / 3;
        var midPt = new THREE.Vector3(
          hub.x + fx * segL * 0.55,
          hub.y + fy * segL * 0.55 + 0.14 * frondScale + pleatY,
          hub.z + fz * segL * 0.55
        );
        var tipPt = new THREE.Vector3(
          hub.x + fx * segL,
          hub.y + fy * segL - 0.22 * frondScale,
          hub.z + fz * segL
        );

        bladePos.push(
          hub.x, hub.y, hub.z,
          midPt.x - sideX * wHalf, midPt.y + pleatY, midPt.z - sideZ * wHalf,
          midPt.x + sideX * wHalf, midPt.y - pleatY, midPt.z + sideZ * wHalf,
          tipPt.x, tipPt.y, tipPt.z
        );
        for (var vn = 0; vn < 4; vn++) bladeNorm.push(0, 1, 0);

        var cMix = clamp(1.0 - rankT * 0.85, 0, 1);
        var cFinger = colDeep.clone().lerp(colMid, 0.35 + 0.5 * cMix).lerp(colSun, Math.pow(cMix, 1.5) * 0.65);
        for (var vc = 0; vc < 4; vc++) {
          var tipBoost = vc === 3 ? 1.08 : 1.0;
          bladeCol.push(clamp(cFinger.r * tipBoost, 0, 1), clamp(cFinger.g * tipBoost, 0, 1), clamp(cFinger.b * tipBoost, 0, 1));
        }
        bladeIdx.push(vBase, vBase + 1, vBase + 2);
        bladeIdx.push(vBase + 1, vBase + 3, vBase + 2);
      }
    }

    var trunkGeo = new THREE.BufferGeometry();
    trunkGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    trunkGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    trunkGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    trunkGeo.setIndex(indices);
    trunkGeo.computeVertexNormals();

    var trunkMat = visualMode !== 'realistic'
      ? new THREE.MeshBasicMaterial({ color: visualMode === 'shirt' ? 0x8EB242 : 0x1B241E })
      : new THREE.MeshStandardMaterial({
          map: getBarkTexture(sp, visualMode),
          roughness: 0.9,
          metalness: 0.02
        });
    var trunkMesh = new THREE.Mesh(trunkGeo, trunkMat);
    trunkMesh.castShadow = true;
    trunkMesh.receiveShadow = true;
    group.add(trunkMesh);

    var bladeGeo = new THREE.BufferGeometry();
    bladeGeo.setAttribute('position', new THREE.Float32BufferAttribute(bladePos, 3));
    bladeGeo.setAttribute('normal', new THREE.Float32BufferAttribute(bladeNorm, 3));
    bladeGeo.setAttribute('color', new THREE.Float32BufferAttribute(bladeCol, 3));
    bladeGeo.setIndex(bladeIdx);
    bladeGeo.computeVertexNormals();

    var bladeMat = visualMode !== 'realistic'
      ? new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })
      : new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    var bladeMesh = new THREE.Mesh(bladeGeo, bladeMat);
    bladeMesh.castShadow = true;
    bladeMesh.receiveShadow = true;
    bladeMesh.userData.isFoliage = true;
    group.add(bladeMesh);
  }

  // ---------------------------------------------------------------------------
  // 5. General Broadleaf / Thornforest / Cypress 3D Volumetric Tree Builder
  // ---------------------------------------------------------------------------
  function buildProceduralTreeGroup(sp, beatIdx, visualMode) {
    var beatCfg = GROWTH_BEATS[clamp((beatIdx || 6) - 1, 0, GROWTH_BEATS.length - 1)];
    var rng = mulberry32(hashSeed('tree3d_' + sp.id));
    var group = new THREE.Group();
    group.userData.speciesId = sp.id;
    group.userData.heightM = sp.matureHeightM * beatCfg.hScale;

    if (sp.arch.preset === 'sabal_palm') {
      buildSabalPalmCrown(group, sp, beatCfg, visualMode, rng);
      return group;
    }

    var H = sp.matureHeightM * beatCfg.hScale;
    var W = sp.matureCrownM * beatCfg.wScale;
    var crownRadius = W * 0.5;
    var forkY = H * sp.arch.trunkHeightRatio;
    var baseR = Math.max(0.055, sp.matureHeightM * sp.arch.trunkRadiusRatio * beatCfg.trunkScale);
    var rootFlare = lerp(1.08, sp.arch.rootFlare || 1.5, beatCfg.flareMix);
    var fluteAmp = sp.arch.barkStyle === 'fluted_buttress_fibrous' ? 0.14 * beatCfg.flareMix : 0.04 * beatCfg.flareMix;

    var positions = [], normals = [], uvs = [], indices = [];
    var pads = []; // { center: Vector3, rx, ry, rz, tierT }

    var stems = sp.arch.multiStem || 1;
    var leanVecX = (sp.arch.trunkLean || 0.05) * H * 0.48 * beatCfg.flareMix;
    var preset = sp.arch.preset;

    // 5A. Build Trunk(s) & Scaffold Boughs
    for (var s = 0; s < stems; s++) {
      var stemAz = (s / Math.max(1, stems)) * Math.PI * 2 + 0.4;
      var stemSpread = stems > 1 ? (sp.arch.stemSpread || 0.16) * crownRadius : 0;
      var sx0 = stems > 1 ? Math.cos(stemAz) * baseR * 0.55 : 0;
      var sz0 = stems > 1 ? Math.sin(stemAz) * baseR * 0.55 : 0;

      var sxTop = leanVecX + (stems > 1 ? Math.cos(stemAz) * stemSpread : 0);
      var szTop = (stems > 1 ? Math.sin(stemAz) * stemSpread : 0);
      var stemForkY = preset === 'guayacan_fan_clump' ? H * (0.48 + 0.18 * (s % 2)) : forkY * (0.92 + rng() * 0.16);
      var stemR = baseR / Math.pow(stems, 0.38);

      var twist = (sp.arch.trunkTwist || 0.12) * (s % 2 === 0 ? 1 : -1) * 0.45;
      var p0 = new THREE.Vector3(sx0, 0, sz0);
      var p1 = new THREE.Vector3(lerp(sx0, sxTop, 0.35) + twist * 0.25, stemForkY * 0.36, lerp(sz0, szTop, 0.35) - twist * 0.2);
      var p2 = new THREE.Vector3(lerp(sx0, sxTop, 0.72) - twist * 0.18, stemForkY * 0.72, lerp(sz0, szTop, 0.72) + twist * 0.25);
      var p3 = new THREE.Vector3(sxTop, stemForkY, szTop);

      appendSweptTube(
        positions, normals, uvs, indices,
        new THREE.CatmullRomCurve3([p0, p1, p2, p3]),
        stemR, stemR * 0.66, 12, 10, rootFlare, fluteAmp
      );

      if (preset === 'guayacan_fan_clump') {
        // Guayacán: each crooked stem continues upward into an outer fan bough + upper crown pad
        var gTip = new THREE.Vector3(
          sxTop * 1.65 + (rng() - 0.5) * 0.45,
          H * (0.78 + rng() * 0.18),
          szTop * 1.65 + (rng() - 0.5) * 0.45
        );
        var gMid = p3.clone().lerp(gTip, 0.5).add(new THREE.Vector3((rng() - 0.5) * 0.35, 0, (rng() - 0.5) * 0.35));
        appendSweptTube(positions, normals, uvs, indices, new THREE.CatmullRomCurve3([p3, gMid, gTip]), stemR * 0.64, stemR * 0.18, 8, 7, 1.0, 0);
        pads.push({
          center: gTip.clone(),
          rx: crownRadius * 0.44,
          ry: H * 0.18,
          rz: crownRadius * 0.44,
          tierT: 0.75
        });
        pads.push({
          center: gMid.clone().add(new THREE.Vector3(0, H * 0.08, 0)),
          rx: crownRadius * 0.36,
          ry: H * 0.15,
          rz: crownRadius * 0.36,
          tierT: 0.42
        });
        continue;
      }

      // Continue central leader or split into primary scaffold boughs
      var boughTiers = clamp(sp.arch.boughLevels || 3, 2, beatCfg.levels);
      var boughsPerTier = stems > 1 ? 3 : 4;

      // Central upper leader for tall pyramid/cypress/hackberry/elm/ash trees
      var hasTallLeader = (preset === 'three_tier_pyramid' || preset === 'buttressed_weeping_giant' || preset === 'symmetrical_high_oval' || preset === 'upright_vase_crown');
      var leaderTopY = hasTallLeader ? H * 0.86 : H * 0.74;
      var leaderTop = new THREE.Vector3(
        sxTop + leanVecX * 0.35,
        leaderTopY,
        szTop
      );
      appendSweptTube(
        positions, normals, uvs, indices,
        new THREE.CatmullRomCurve3([
          p3,
          p3.clone().lerp(leaderTop, 0.5).add(new THREE.Vector3((rng() - 0.5) * 0.25, 0, (rng() - 0.5) * 0.25)),
          leaderTop
        ]),
        stemR * 0.64, stemR * 0.20, 10, 8, 1.0, 0
      );

      // Apex crown pad
      pads.push({
        center: leaderTop.clone().add(new THREE.Vector3(0, H * 0.07, 0)),
        rx: crownRadius * (preset === 'three_tier_pyramid' ? 0.44 : (preset === 'high_fern_canopy' ? 0.68 : 0.54)),
        ry: H * (preset === 'high_fern_canopy' ? 0.14 : 0.19),
        rz: crownRadius * (preset === 'three_tier_pyramid' ? 0.44 : (preset === 'high_fern_canopy' ? 0.68 : 0.54)),
        tierT: 1.0
      });

      for (var tier = 0; tier < boughTiers; tier++) {
        var tierFrac = boughTiers === 1 ? 0.5 : (tier / (boughTiers - 1));
        var attachY = lerp(stemForkY * 0.96, leaderTopY * 0.94, tierFrac);
        var attachOrigin = p3.clone().lerp(leaderTop, tierFrac);

        // Silhouette envelope width per tier!
        var tierReach = crownRadius * 0.86;
        if (preset === 'three_tier_pyramid') {
          // Sugar Hackberry: 3 distinct stacked conical/bell tiers tapering upward!
          tierReach = crownRadius * lerp(1.02, 0.52, tierFrac);
        } else if (preset === 'buttressed_weeping_giant') {
          tierReach = crownRadius * lerp(1.04, 0.48, Math.pow(tierFrac, 1.15));
        } else if (preset === 'ebony_fortress' || preset === 'cathedral_wide_oak') {
          tierReach = crownRadius * lerp(1.06, 0.68, tierFrac * 0.85);
        } else if (preset === 'high_fern_canopy') {
          tierReach = crownRadius * lerp(0.65, 1.05, tierFrac);
        } else if (preset === 'upright_vase_crown' || preset === 'weeping_vase') {
          tierReach = crownRadius * lerp(0.62, 0.96, Math.sin(tierFrac * Math.PI * 0.7 + 0.25));
        } else {
          tierReach = crownRadius * Math.sin(lerp(0.28, 0.86, tierFrac) * Math.PI);
        }

        for (var b = 0; b < boughsPerTier; b++) {
          var bAz = stemAz + tier * 1.15 + (b / boughsPerTier) * Math.PI * 2 + (rng() - 0.5) * 0.36;
          var reach = tierReach * (0.82 + rng() * 0.28);
          var zig = (sp.arch.zigzag || 0.08) * 0.45;
          var rise = H * lerp(0.16, 0.08, tierFrac) * (1.22 - (sp.arch.spreadAngle || 0.9) * 0.55);
          var droop = (sp.arch.droop || 0.12) * reach * 0.38;

          var bMid = new THREE.Vector3(
            attachOrigin.x + Math.cos(bAz + zig) * reach * 0.52,
            attachY + rise * 0.72,
            attachOrigin.z + Math.sin(bAz + zig) * reach * 0.52
          );
          var bTip = new THREE.Vector3(
            attachOrigin.x + Math.cos(bAz) * reach,
            Math.max(H * 0.20, attachY + rise - droop),
            attachOrigin.z + Math.sin(bAz) * reach
          );

          var bRad = stemR * lerp(0.46, 0.26, tierFrac);
          appendSweptTube(
            positions, normals, uvs, indices,
            new THREE.CatmullRomCurve3([attachOrigin, bMid, bTip]),
            bRad, bRad * 0.28, 8, 6, 1.0, 0
          );

          // Secondary sub-branches + foliage cloud pad
          for (var sub = -1; sub <= 1; sub += 2) {
            var sAz = bAz + sub * (0.48 + rng() * 0.22);
            var sLen = reach * (0.34 + rng() * 0.14);
            var sOrigin = bMid.clone().lerp(bTip, 0.45);
            var sTip = new THREE.Vector3(
              sOrigin.x + Math.cos(sAz) * sLen,
              Math.max(H * 0.18, sOrigin.y + H * 0.05 - droop * 0.35),
              sOrigin.z + Math.sin(sAz) * sLen
            );
            appendSweptTube(
              positions, normals, uvs, indices,
              new THREE.CatmullRomCurve3([sOrigin, sOrigin.clone().lerp(sTip, 0.5), sTip]),
              bRad * 0.45, bRad * 0.14, 5, 5, 1.0, 0
            );

            pads.push({
              center: sTip.clone(),
              rx: crownRadius * (0.30 + rng() * 0.11),
              ry: H * (0.11 + rng() * 0.04) * (sp.arch.padFlatness || 0.68),
              rz: crownRadius * (0.30 + rng() * 0.11),
              tierT: clamp(tierFrac * 0.85 + 0.15, 0, 1)
            });
          }

          pads.push({
            center: bTip.clone(),
            rx: crownRadius * (0.36 + rng() * 0.12),
            ry: H * (0.13 + rng() * 0.05) * (sp.arch.padFlatness || 0.68),
            rz: crownRadius * (0.36 + rng() * 0.12),
            tierT: tierFrac
          });
        }
      }
    }

    // Build Bark Mesh
    var barkGeo = new THREE.BufferGeometry();
    barkGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    barkGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    barkGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    barkGeo.setIndex(indices);
    barkGeo.computeVertexNormals();

    var barkMat = visualMode !== 'realistic'
      ? new THREE.MeshBasicMaterial({ color: visualMode === 'shirt' ? 0x8EB242 : 0x1B241E })
      : new THREE.MeshStandardMaterial({
          map: getBarkTexture(sp, visualMode),
          roughness: 0.88,
          metalness: 0.02
        });
    var barkMesh = new THREE.Mesh(barkGeo, barkMat);
    barkMesh.castShadow = true;
    barkMesh.receiveShadow = true;
    group.add(barkMesh);

    // 5B. Build Volumetric 3D Instanced Botanical Leaf-Spray Canopy!
    var sprayTex = getSpeciesSprayTexture(sp);
    var totalSprays = Math.max(180, Math.round((sp.arch.sprayCount || 1350) * 1.32 * beatCfg.density));
    var cardScale = (sp.arch.spraySize || 0.92) * 1.15 * lerp(0.55, 1.0, beatCfg.wScale) * clamp(W / 8.2, 0.65, 1.45);
    var isWeeping = (sp.arch.droop || 0) >= 0.34 || sp.leaf.division === 'retama_streamer';

    var planeGeo = new THREE.PlaneGeometry(cardScale, isWeeping ? cardScale * 1.28 : cardScale);
    var foliageMat = visualMode !== 'realistic'
      ? new THREE.MeshBasicMaterial({
          map: sprayTex,
          alphaTest: 0.35,
          color: 0xffffff,
          side: THREE.DoubleSide
        })
      : new THREE.MeshLambertMaterial({
          map: sprayTex,
          alphaTest: 0.33,
          color: 0xffffff,
          side: THREE.DoubleSide
        });

    var instMesh = new THREE.InstancedMesh(planeGeo, foliageMat, totalSprays);
    instMesh.castShadow = true;
    instMesh.receiveShadow = true;
    instMesh.userData.isFoliage = true;

    // Alpha-cutout shadow map material so lacy leaves cast dappled shadows on the 1m grid!
    instMesh.customDepthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: sprayTex,
      alphaTest: 0.34
    });

    var dummy = new THREE.Object3D();
    var cDeep = visualMode === 'shirt' ? '#8EB242' : (visualMode === 'ink' ? '#1B241E' : sp.arch.foliageDeep);
    var cMid  = visualMode === 'shirt' ? '#A4C653' : (visualMode === 'ink' ? '#1B241E' : sp.arch.foliageMid);
    var cSun  = visualMode === 'shirt' ? '#B9DA65' : (visualMode === 'ink' ? '#1B241E' : sp.arch.foliageSun);

    var sunDir = new THREE.Vector3(-0.45, 0.78, 0.42).normalize();
    var crownCenter = new THREE.Vector3(leanVecX * 0.6, lerp(forkY, H, 0.52), 0);

    for (var i = 0; i < totalSprays; i++) {
      var pad = pads[i % pads.length];
      // Biased shell sampling so outer pad silhouettes are crisp while interior stays lush
      var u = rng() * Math.PI * 2;
      var v = Math.acos(2 * rng() - 1);
      var rShell = Math.pow(rng(), 0.52) * 0.88;

      var lx = Math.sin(v) * Math.cos(u) * pad.rx * rShell;
      var ly = Math.cos(v) * pad.ry * rShell;
      var lz = Math.sin(v) * Math.sin(u) * pad.rz * rShell;

      // Flatten bottom of cloud pads slightly on tiered species (Texas Ebony, Hackberry, Cypress, Brasil)
      if ((sp.arch.padFlatness || 0.7) < 0.65 && ly < 0) {
        ly *= 0.55;
      }

      var px = pad.center.x + lx;
      var py = Math.max(H * 0.14, pad.center.y + ly);
      var pz = pad.center.z + lz;

      dummy.position.set(px, py, pz);
      if (isWeeping) {
        // Curtain-hanging orientation with varied azimuth
        dummy.rotation.set((rng() - 0.5) * 0.35, rng() * Math.PI * 2, (rng() - 0.5) * 0.25);
      } else {
        // Outward-facing crossed botanical spray cards
        var outVec = new THREE.Vector3(px - pad.center.x, (py - pad.center.y) * 1.3 + 0.35, pz - pad.center.z).normalize();
        dummy.lookAt(px + outVec.x, py + outVec.y, pz + outVec.z);
        dummy.rotateZ(rng() * Math.PI * 2);
        dummy.rotateX((rng() - 0.5) * 0.85);
      }
      var sVar = 0.76 + rng() * 0.48;
      dummy.scale.set(sVar, sVar, sVar);
      dummy.updateMatrix();
      instMesh.setMatrixAt(i, dummy.matrix);

      // Dreamscape 3-Zone Volumetric Canopy Shading!
      if (visualMode === 'ink') {
        instMesh.setColorAt(i, new THREE.Color(0x1B241E));
      } else {
        var rel = new THREE.Vector3(px - crownCenter.x, py - crownCenter.y, pz - crownCenter.z);
        var relNorm = rel.clone().normalize();
        var sunDot = clamp(relNorm.dot(sunDir) * 0.5 + 0.5, 0, 1);
        var shellExposure = clamp(rShell * 0.65 + (py / Math.max(1, H)) * 0.45, 0, 1);
        var lightFactor = clamp(sunDot * 0.55 + shellExposure * 0.55 + (rng() - 0.5) * 0.14, 0, 1);

        var col;
        if (lightFactor < 0.46) {
          col = mixColorHex(cDeep, cMid, lightFactor / 0.46);
        } else {
          col = mixColorHex(cMid, cSun, Math.pow((lightFactor - 0.46) / 0.54, 0.85));
        }
        instMesh.setColorAt(i, col);
      }
    }

    instMesh.instanceMatrix.needsUpdate = true;
    if (instMesh.instanceColor) instMesh.instanceColor.needsUpdate = true;
    group.add(instMesh);

    // 5C. Subtle Species-Authentic Blossoms / Pods Embedded Directly on Outer Foliage Pads
    if (visualMode === 'realistic' && beatCfg.beat >= 3 && sp.arch.bloomDensity > 0.14) {
      var bloomCount = Math.round(55 * sp.arch.bloomDensity * beatCfg.density * 2.5);
      var bSize = cardScale * (sp.arch.bloomType === 'white_trumpet' || sp.arch.bloomType === 'purple_raceme' || sp.arch.bloomType === 'scarlet_spike' ? 0.085 : 0.055);
      var bloomGeo = (sp.arch.bloomType === 'scarlet_spike' || sp.arch.bloomType === 'yellow_catkin' || sp.arch.bloomType === 'cream_spike' || sp.arch.bloomType === 'purple_raceme')
        ? new THREE.ConeGeometry(bSize * 0.55, bSize * 2.3, 6)
        : new THREE.SphereGeometry(bSize, 7, 6);
      var bloomMat = new THREE.MeshLambertMaterial({ color: new THREE.Color(sp.arch.bloomColor || '#FFF5C0') });
      var bloomInst = new THREE.InstancedMesh(bloomGeo, bloomMat, bloomCount);
      bloomInst.userData.isFoliage = true;

      for (var bi = 0; bi < bloomCount; bi++) {
        var bPad = pads[(bi * 3) % pads.length];
        var bu = rng() * Math.PI * 2;
        var bv = rng() * Math.PI * 0.62;
        dummy.position.set(
          bPad.center.x + Math.sin(bv) * Math.cos(bu) * bPad.rx * 0.78,
          bPad.center.y + Math.cos(bv) * bPad.ry * 0.80,
          bPad.center.z + Math.sin(bv) * Math.sin(bu) * bPad.rz * 0.78
        );
        dummy.rotation.set(
          sp.arch.bloomType === 'purple_raceme' || sp.arch.bloomType === 'yellow_catkin' ? Math.PI : (rng() - 0.5) * 0.5,
          rng() * Math.PI * 2,
          0
        );
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        bloomInst.setMatrixAt(bi, dummy.matrix);
      }
      bloomInst.instanceMatrix.needsUpdate = true;
      group.add(bloomInst);
    }

    return group;
  }

  // ---------------------------------------------------------------------------
  // 6. Human Scale Silhouette Mesh (1.68 m / 5'6" Reference Figure)
  // ---------------------------------------------------------------------------
  function createHumanScaleFigure() {
    var g = new THREE.Group();
    var mat = new THREE.MeshLambertMaterial({ color: 0x627382, transparent: true, opacity: 0.55 });
    var body = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 1.32, 12), mat);
    body.position.y = 0.72;
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), mat);
    head.position.y = 1.54;
    g.add(body);
    g.add(head);
    return g;
  }

  // ---------------------------------------------------------------------------
  // 7. Interactive Studio Viewport Controller + Thumbnail Silhouette Snapshotter
  // ---------------------------------------------------------------------------
  function createStudioViewport(containerEl, opts) {
    opts = opts || {};
    var width = Math.max(280, containerEl.clientWidth || 640);
    var height = Math.max(300, containerEl.clientHeight || 520);

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(0xDFE6EC);
    scene.fog = new THREE.FogExp2(0xDFE6EC, 0.011);

    var camera = new THREE.PerspectiveCamera(34, width / height, 0.2, 160);
    camera.position.set(13, 7.5, 16);

    var renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerEl.innerHTML = '';
    containerEl.appendChild(renderer.domElement);

    var controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.minPolarAngle = 0.12;
    controls.minDistance = 3.5;
    controls.maxDistance = 46;

    // Lights
    var hemi = new THREE.HemisphereLight(0xF0F7FC, 0x6A7A6F, 0.78);
    scene.add(hemi);

    var sun = new THREE.DirectionalLight(0xFFF9EA, 1.15);
    sun.position.set(-11, 19, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 55;
    var d = 14;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    scene.add(sun);

    var rim = new THREE.DirectionalLight(0xC9DFF2, 0.34);
    rim.position.set(12, 8, -11);
    scene.add(rim);

    // 1m x 1m Dreamscape Architectural Grid Floor + Dappled Shadow Plane
    var gridPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(50, 50),
      new THREE.MeshBasicMaterial({ map: getStudioGridTexture() })
    );
    gridPlane.rotation.x = -Math.PI / 2;
    scene.add(gridPlane);

    var shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(50, 50),
      new THREE.ShadowMaterial({ opacity: 0.22 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.01;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    var humanScale = createHumanScaleFigure();
    humanScale.position.set(4.2, 0, 1.2);
    scene.add(humanScale);

    var currentTree = null;
    var currentSpecies = null;
    var currentBeat = 6;
    var visualMode = 'realistic';
    var windEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var autoRotate = false;
    var rafId = null;
    var clockStart = performance.now();

    function applyBackdropMode(mode) {
      if (mode === 'shirt') {
        scene.background = new THREE.Color(0x4E5943); // Quinta Mazatlán Olive Cotton!
        scene.fog = new THREE.FogExp2(0x4E5943, 0.008);
        gridPlane.visible = false;
        shadowPlane.visible = false;
      } else if (mode === 'ink') {
        scene.background = new THREE.Color(0xF6F3EC);
        scene.fog = new THREE.FogExp2(0xF6F3EC, 0.008);
        gridPlane.visible = false;
        shadowPlane.visible = false;
      } else {
        scene.background = new THREE.Color(0xDFE6EC);
        scene.fog = new THREE.FogExp2(0xDFE6EC, 0.011);
        gridPlane.visible = true;
        shadowPlane.visible = true;
      }
    }

    function frameCameraForSpecies(sp, keepAzimuth) {
      var matureH = sp.matureHeightM;
      var matureW = sp.matureCrownM;
      var span = Math.max(matureH * 1.15, matureW * 1.06, 5.8);
      var dist = span * 1.94;
      var targetY = matureH * 0.53;

      controls.target.set(0, targetY, 0);
      if (!keepAzimuth) {
        camera.position.set(dist * 0.44, matureH * 0.55, dist * 0.92);
      } else {
        var dir = camera.position.clone().sub(controls.target).normalize();
        camera.position.copy(controls.target).add(dir.multiplyScalar(dist));
      }
      humanScale.position.set(Math.max(2.6, matureW * 0.54), 0, 0.6);
      controls.update();
    }

    function disposeGroup(grp) {
      if (!grp) return;
      grp.traverse(function (obj) {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material && !obj.material.map) {
          obj.material.dispose();
        }
      });
    }

    function loadTree(sp, beatIdx, reframe) {
      var speciesChanged = !currentSpecies || currentSpecies.id !== sp.id;
      currentSpecies = sp;
      if (typeof beatIdx === 'number') currentBeat = clamp(beatIdx, 1, 8);

      if (currentTree) {
        scene.remove(currentTree);
        disposeGroup(currentTree);
      }
      applyBackdropMode(visualMode);
      currentTree = buildProceduralTreeGroup(sp, currentBeat, visualMode);
      scene.add(currentTree);

      if (reframe || speciesChanged) {
        frameCameraForSpecies(sp, false);
      }
    }

    function animate() {
      rafId = requestAnimationFrame(animate);
      var t = (performance.now() - clockStart) * 0.001;
      if (autoRotate) {
        controls.autoRotate = true;
        controls.autoRotateSpeed = 1.35;
      } else {
        controls.autoRotate = false;
      }
      if (windEnabled && currentTree && visualMode === 'realistic') {
        currentTree.rotation.z = Math.sin(t * 1.15) * 0.007;
        currentTree.rotation.x = Math.cos(t * 0.85) * 0.004;
      } else if (currentTree) {
        currentTree.rotation.set(0, 0, 0);
      }
      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    function resize() {
      var w = Math.max(260, containerEl.clientWidth || 640);
      var h = Math.max(280, containerEl.clientHeight || 480);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }
    window.addEventListener('resize', resize);

    return {
      loadTree: loadTree,
      setGrowthBeat: function (b) {
        if (!currentSpecies) return;
        loadTree(currentSpecies, b, false);
      },
      setVisualMode: function (mode) {
        visualMode = mode || 'realistic';
        if (currentSpecies) loadTree(currentSpecies, currentBeat, false);
      },
      setHumanScaleVisible: function (vis) {
        humanScale.visible = !!vis;
      },
      setAutoRotate: function (rot) {
        autoRotate = !!rot;
      },
      resetCamera: function () {
        if (currentSpecies) frameCameraForSpecies(currentSpecies, false);
      },
      resize: resize,
      getGrowthBeatInfo: function (b) {
        return GROWTH_BEATS[clamp((b || currentBeat) - 1, 0, GROWTH_BEATS.length - 1)];
      },
      destroy: function () {
        cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      }
    };
  }

  // ---------------------------------------------------------------------------
  // 8. Fast Offscreen 2D Silhouette Card Renderer (For the All-23 Shirt Poster!)
  // ---------------------------------------------------------------------------
  function renderSilhouetteCard2D(canvas, sp, styleMode) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cssW = canvas.clientWidth || 180;
    var cssH = canvas.clientHeight || 180;
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    var isShirt = styleMode === 'shirt';
    ctx.fillStyle = isShirt ? '#4E5943' : '#F4F6F8';
    ctx.fillRect(0, 0, cssW, cssH);

    var rng = mulberry32(hashSeed('sil2d_' + sp.id));
    var groundY = cssH * 0.88;
    var cx = cssW * 0.5;
    var scaleM = (cssH * 0.72) / 14.5; // normalized across 23 species or proportional!
    var hPx = clamp(sp.matureHeightM * scaleM * 1.15, cssH * 0.44, cssH * 0.74);
    var wPx = clamp(sp.matureCrownM * scaleM * 1.15, cssW * 0.36, cssW * 0.82);

    var trunkCol = isShirt ? '#95B948' : sp.arch.barkBase;
    var leafDark = isShirt ? '#95B948' : sp.arch.foliageDeep;
    var leafMid  = isShirt ? '#A8CC57' : sp.arch.foliageMid;
    var leafSun  = isShirt ? '#B8DC66' : sp.arch.foliageSun;

    // Ground shadow in studio mode
    if (!isShirt) {
      ctx.fillStyle = 'rgba(35, 52, 66, 0.11)';
      ctx.beginPath();
      ctx.ellipse(cx + 6, groundY + 2, wPx * 0.42, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    var forkY = groundY - hPx * sp.arch.trunkHeightRatio;
    var leanX = (sp.arch.trunkLean || 0) * hPx * 0.38;

    if (sp.arch.preset === 'sabal_palm') {
      // Sabal Palm silhouette
      ctx.strokeStyle = trunkCol;
      ctx.lineWidth = Math.max(5, wPx * 0.085);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, groundY);
      ctx.quadraticCurveTo(cx + 3, groundY - hPx * 0.36, cx + 2, groundY - hPx * 0.66);
      ctx.stroke();

      var topY = groundY - hPx * 0.66;
      for (var f = 0; f < 26; f++) {
        var ang = -Math.PI * 1.15 + (f / 25) * Math.PI * 1.30;
        var flen = wPx * (0.44 + rng() * 0.14);
        ctx.strokeStyle = (f % 3 === 0) ? leafSun : leafMid;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(cx + 2, topY);
        ctx.quadraticCurveTo(
          cx + 2 + Math.cos(ang) * flen * 0.6,
          topY + Math.sin(ang) * flen * 0.6 - 4,
          cx + 2 + Math.cos(ang) * flen,
          topY + Math.sin(ang) * flen + 11
        );
        ctx.stroke();
      }
      return;
    }

    var stems = sp.arch.multiStem || 1;
    for (var s = 0; s < stems; s++) {
      var st = stems === 1 ? 0 : ((s / (stems - 1)) * 2 - 1);
      var sxTop = cx + leanX + st * wPx * (sp.arch.preset === 'guayacan_fan_clump' ? 0.28 : 0.10);
      var syTop = sp.arch.preset === 'guayacan_fan_clump' ? (groundY - hPx * 0.68) : forkY;
      ctx.strokeStyle = trunkCol;
      ctx.lineWidth = Math.max(2.5, (wPx * 0.075) / Math.pow(stems, 0.45));
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + st * 3, groundY);
      ctx.quadraticCurveTo(cx + leanX * 0.4 + st * wPx * 0.06, (groundY + syTop) * 0.5, sxTop, syTop);
      ctx.stroke();
    }

    // Stippled silhouette crown matching species preset!
    var tiers = sp.arch.preset === 'three_tier_pyramid' ? 3 : 4;
    for (var tr = 0; tr < tiers; tr++) {
      var tf = tr / Math.max(1, tiers - 1);
      var cyTier = lerp(forkY - hPx * 0.04, groundY - hPx * 0.86, tf);
      var tierW = wPx * 0.46;
      if (sp.arch.preset === 'three_tier_pyramid') {
        tierW = wPx * lerp(0.50, 0.24, tf);
      } else if (sp.arch.preset === 'high_fern_canopy') {
        cyTier = lerp(groundY - hPx * 0.62, groundY - hPx * 0.90, tf);
        tierW = wPx * lerp(0.32, 0.50, tf);
      } else if (sp.arch.preset === 'guayacan_fan_clump') {
        cyTier = lerp(groundY - hPx * 0.36, groundY - hPx * 0.86, tf);
        tierW = wPx * lerp(0.22, 0.46, tf);
      } else if (sp.arch.preset === 'ebony_fortress' || sp.arch.preset === 'cathedral_wide_oak') {
        tierW = wPx * lerp(0.52, 0.34, tf);
      } else {
        tierW = wPx * 0.5 * Math.sin(lerp(0.24, 0.86, tf) * Math.PI);
      }

      var dots = 115;
      for (var d = 0; d < dots; d++) {
        var dx = (rng() * 2 - 1) * tierW;
        var dy = (rng() * 2 - 1) * hPx * (sp.arch.preset === 'three_tier_pyramid' ? 0.11 : 0.14);
        if ((dx * dx) / (tierW * tierW + 1) + (dy * dy) / (hPx * hPx * 0.022 + 1) > 1.05) continue;
        var px = cx + leanX * (0.5 + 0.5 * tf) + dx;
        var py = cyTier + dy;
        ctx.fillStyle = isShirt ? ((d % 4 === 0) ? leafSun : leafMid) : (dy < -2 ? leafSun : (dy > 3 ? leafDark : leafMid));
        ctx.beginPath();
        ctx.arc(px, py, 1.8 + rng() * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  window.RGV3DTreeEngine = {
    GROWTH_BEATS: GROWTH_BEATS,
    createStudioViewport: createStudioViewport,
    renderSilhouetteCard2D: renderSilhouetteCard2D
  };
})(window);
