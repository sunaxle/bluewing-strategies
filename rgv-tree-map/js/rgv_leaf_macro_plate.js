/**
 * RGV 23 Local Native Trees — Retina Herbarium Leaf-Pattern & Twig Macro Renderer
 * South Texas Native Architecture & Botanical Engine
 *
 * Draws publication-grade 2x Retina botanical specimen plates for every one of the 23 local
 * South Texas native tree species, showcasing:
 *   1. Woody twig morphology (zigzag nodes, corky wings, 90-deg spine spurs, terminal spine twigs,
 *      paired white stipular thorns, recurved tenaza pincer thorns, cat-claw prickles, photosynthetic bark)
 *   2. Exact leaf division & phyllotaxy (Simple, Fascicled, Trifoliate, 1x Odd-Pinnate, 1x Even-Pinnate,
 *      Winged-Rachis Pinnate, 2x Bipinnate 1-pair Y vs 4-14 pairs, Retama Streamer, Costapalmate Fan,
 *      Distichous Feather-Needle Conifer)
 *   3. Signature Flower / Fruit / Pod diagnostic clue
 *   4. 3x Circular Botanist's Magnifying Loupe Inset + True Metric Scale Bar (cm)
 */
(function (window) {
  'use strict';

  function hashSeed(str) {
    var h = 2166136261 >>> 0;
    var s = String(str || 'leaf_plate');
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

  // ---------------------------------------------------------------------------
  // Core Detailed Single Blade / Leaflet Illustrator (With Venation & Margin)
  // ---------------------------------------------------------------------------
  function drawBotanicalLeaflet(ctx, opts) {
    var x = opts.x || 0;
    var y = opts.y || 0;
    var len = opts.len || 60;
    var wid = opts.wid || 30;
    var angle = opts.angle || 0;
    var shape = opts.shape || 'elliptic';
    var margin = opts.margin || 'entire';
    var fill = opts.fill || '#2D6A3E';
    var hi = opts.highlight || '#6EB368';
    var veinCol = opts.veinColor || 'rgba(220, 245, 210, 0.58)';
    var oblique = opts.obliqueBase || 0;
    var threeVeins = !!opts.threeBasalVeins;
    var scabrous = !!opts.scabrousDots;
    var showVeins = opts.showVeins !== false;
    var petiole = opts.petiole || 0;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    if (petiole > 0) {
      ctx.strokeStyle = opts.stemColor || '#5E6E49';
      ctx.lineWidth = Math.max(1.4, wid * 0.075);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(petiole, 0);
      ctx.stroke();
      ctx.translate(petiole, 0);
    }

    // Special hastate/arrowhead shape for Coral Bean
    if (shape === 'hastate_arrowhead') {
      var gradH = ctx.createLinearGradient(0, -wid * 0.6, len, wid * 0.5);
      gradH.addColorStop(0, fill);
      gradH.addColorStop(1, hi);
      ctx.fillStyle = gradH;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.10, -wid * 0.65, len * 0.24, -wid * 0.55);
      ctx.quadraticCurveTo(len * 0.36, -wid * 0.28, len * 0.55, -wid * 0.22);
      ctx.quadraticCurveTo(len * 0.80, -wid * 0.14, len, 0);
      ctx.quadraticCurveTo(len * 0.80, wid * 0.14, len * 0.55, wid * 0.22);
      ctx.quadraticCurveTo(len * 0.36, wid * 0.28, len * 0.24, wid * 0.55);
      ctx.quadraticCurveTo(len * 0.10, wid * 0.65, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(20, 48, 25, 0.42)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      if (showVeins) {
        ctx.strokeStyle = veinCol;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(len * 0.92, 0);
        ctx.moveTo(len * 0.08, 0);
        ctx.lineTo(len * 0.23, -wid * 0.46);
        ctx.moveTo(len * 0.08, 0);
        ctx.lineTo(len * 0.23, wid * 0.46);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    var steps = 28;
    var upperPts = [];
    var lowerPts = [];

    for (var i = 0; i <= steps; i++) {
      var t = i / steps;
      var env;
      if (shape === 'spatulate_mucronate' || shape === 'leathery_obovate_rounded' || shape === 'cuneate_obovate_revolute' || shape === 'obovate_crenulate_notched') {
        env = Math.sin(Math.pow(t, 1.35) * Math.PI);
      } else if (shape === 'broad_ovate_cordate') {
        env = Math.sin(Math.pow(t, 0.68) * Math.PI);
      } else if (shape === 'asymmetrical_acuminate') {
        env = Math.sin(Math.pow(t, 0.58) * Math.PI) * (t > 0.65 ? (1.0 - (t - 0.65) * 0.55) : 1.0);
      } else if (shape === 'falcate_narrow_lanceolate') {
        env = Math.sin(Math.pow(t, 0.62) * Math.PI);
      } else {
        env = Math.sin(Math.pow(t, 0.85) * Math.PI);
      }

      // Margin teeth modulation
      var toothU = 1.0;
      var toothL = 1.0;
      if (margin === 'double_serrate' && t > 0.10 && t < 0.95) {
        toothU = 1.0 + ((i % 2 === 0) ? 0.12 : -0.07) + ((i % 4 === 0) ? 0.06 : 0);
        toothL = toothU;
      } else if (margin === 'upper_half_serrate' && t > 0.46 && t < 0.94) {
        toothU = (i % 2 === 0) ? 1.13 : 0.90;
        toothL = toothU;
      } else if ((margin === 'upper_serrate' || margin === 'finely_serrate') && t > 0.18 && t < 0.95) {
        toothU = (i % 2 === 0) ? 1.07 : 0.94;
        toothL = toothU;
      } else if (margin === 'crenulate_glandular' && t > 0.15 && t < 0.95) {
        toothU = 1.0 + Math.sin(t * Math.PI * 12) * 0.06;
        toothL = toothU;
      }

      // Notched tip on Colima or mucro tip on Brasil
      var notchX = t * len;
      if (shape === 'obovate_crenulate_notched' && i === steps) {
        notchX = len * 0.96;
      }

      var bendY = (shape === 'falcate_narrow_lanceolate') ? (t * t * wid * 1.15) : ((shape === 'asymmetrical_acuminate' && t > 0.7) ? (t - 0.7) * wid * 0.45 : 0);
      var lopsided = (oblique > 0 && t < 0.36) ? (1.0 + oblique * (1.0 - t / 0.36)) : 1.0;

      upperPts.push({ x: notchX, y: -env * wid * 0.5 * toothU + bendY });
      lowerPts.push({ x: notchX, y: env * wid * 0.5 * toothL * lopsided + bendY });
    }

    var grad = ctx.createLinearGradient(0, -wid * 0.5, len, wid * 0.5);
    grad.addColorStop(0, fill);
    grad.addColorStop(0.75, hi);
    grad.addColorStop(1, fill);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(upperPts[0].x, upperPts[0].y);
    for (var u = 1; u < upperPts.length; u++) ctx.lineTo(upperPts[u].x, upperPts[u].y);
    for (var l = lowerPts.length - 1; l >= 0; l--) ctx.lineTo(lowerPts[l].x, lowerPts[l].y);
    ctx.closePath();
    ctx.fill();

    // Revolute rolled-margin rim highlight (Live Oak & Texas Persimmon)
    ctx.strokeStyle = margin === 'revolute_entire' ? 'rgba(235, 245, 228, 0.55)' : 'rgba(18, 44, 24, 0.42)';
    ctx.lineWidth = margin === 'revolute_entire' ? 1.6 : 1.0;
    ctx.stroke();

    // Midrib & Lateral Pinnae Venation
    if (showVeins && wid >= 7) {
      ctx.strokeStyle = veinCol;
      ctx.lineWidth = Math.max(0.9, wid * 0.042);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      var tipBend = (shape === 'falcate_narrow_lanceolate') ? wid * 1.02 : 0;
      ctx.quadraticCurveTo(len * 0.5, tipBend * 0.25, len * 0.93, tipBend);
      ctx.stroke();

      if (threeVeins) {
        // 3 prominent basal veins (Sugar Hackberry & Granjeno!)
        ctx.lineWidth = Math.max(0.8, wid * 0.032);
        ctx.beginPath();
        ctx.moveTo(len * 0.03, 0);
        ctx.quadraticCurveTo(len * 0.28, -wid * 0.26, len * 0.58, -wid * 0.20);
        ctx.moveTo(len * 0.03, 0);
        ctx.quadraticCurveTo(len * 0.28, wid * 0.30, len * 0.58, wid * 0.22);
        ctx.stroke();
      }

      if (wid >= 13) {
        var vPairs = margin === 'double_serrate' ? 8 : 5;
        ctx.lineWidth = Math.max(0.65, wid * 0.024);
        for (var vp = 1; vp <= vPairs; vp++) {
          var vt = 0.14 + (vp / (vPairs + 1)) * 0.74;
          var vx = len * vt;
          var vy = (shape === 'falcate_narrow_lanceolate') ? (vt * vt * wid * 1.1) : 0;
          var vw = Math.sin(vt * Math.PI) * wid * 0.40;
          ctx.beginPath();
          ctx.moveTo(vx, vy);
          ctx.quadraticCurveTo(vx + len * 0.07, vy - vw * 0.65, vx + len * 0.13, vy - vw);
          ctx.moveTo(vx, vy);
          ctx.quadraticCurveTo(vx + len * 0.07, vy + vw * 0.65, vx + len * 0.13, vy + vw);
          ctx.stroke();
        }
      }
    }

    // Scabrous mineral sandpaper bristles (Anacua & Cedar Elm)
    if (scabrous && wid >= 12) {
      ctx.fillStyle = 'rgba(255, 255, 245, 0.45)';
      for (var sd = 0; sd < 34; sd++) {
        var st = 0.12 + ((sd * 37) % 78) / 100;
        var syOff = (((sd * 53) % 100) / 100 - 0.5) * Math.sin(st * Math.PI) * wid * 0.72;
        ctx.beginPath();
        ctx.arc(st * len, syOff, 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // Draw Diagnostic Thorn / Prickle at Twig Node
  // ---------------------------------------------------------------------------
  function drawNodeArmature(ctx, x, y, twigAngle, thornType) {
    if (!thornType || thornType === 'none' || thornType === 'stiff_divaricate_tips') return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(twigAngle);

    if (thornType === 'paired_pale_stipular' || thornType === 'paired_white_straight' || thornType === 'straight_nodal_spines') {
      ctx.strokeStyle = thornType === 'straight_nodal_spines' ? '#8C6E58' : '#EAE6DC';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(13, -15);
      ctx.moveTo(0, 2);
      ctx.lineTo(13, 15);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(40,30,22,0.35)';
      ctx.lineWidth = 0.7;
      ctx.stroke();
    } else if (thornType === 'paired_pincer_tenaza') {
      // Curved blacksmith pincer ("tenaza") paired thorns!
      ctx.strokeStyle = '#4B3E36';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.quadraticCurveTo(8, -14, -3, -15);
      ctx.moveTo(0, 2);
      ctx.quadraticCurveTo(8, 14, -3, 15);
      ctx.stroke();
    } else if (thornType === 'hooked_catclaw_prickles' || thornType === 'recurved_petiole_prickles' || thornType === 'nodal_recurved_spine') {
      ctx.fillStyle = '#52443A';
      ctx.beginPath();
      ctx.moveTo(-3, 2);
      ctx.quadraticCurveTo(2, 11, -7, 13);
      ctx.quadraticCurveTo(-2, 6, 3, 2);
      ctx.closePath();
      ctx.fill();
    } else if (thornType === 'axillary_stout_thorns') {
      ctx.strokeStyle = '#4B443E';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(16, -14);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // Draw Specimen Twig + Leaves Scene (Reusable for Main Plate & 3x Loupe!)
  // ---------------------------------------------------------------------------
  function drawSpecimenScene(ctx, sp, W, H) {
    var lf = sp.leaf;
    var div = lf.division;
    var rng = mulberry32(hashSeed('herbarium_' + sp.id));

    // Safe inner specimen transformation so leaves never overlap top stamp text or frame edges!
    ctx.save();
    ctx.translate(W * 0.08, H * 0.16);
    ctx.scale(0.82, 0.78);

    // Subtle botanical herbarium grid marks
    var twigStart = { x: W * 0.12, y: H * 0.76 };
    var twigEnd   = { x: W * 0.78, y: H * 0.34 };

    if (div === 'costapalmate_fan') {
      // TEXAS SABAL PALM: Smooth unarmed petiole curving deep into a pleated 36-segment costapalmate fan!
      var pBase = { x: W * 0.12, y: H * 0.82 };
      var hastula = { x: W * 0.39, y: H * 0.56 };
      var costaEnd = { x: W * 0.57, y: H * 0.40 };

      var segs = 30;
      var fanR = Math.min(W, H) * 0.44;
      for (var s = 0; s < segs; s++) {
        var st = (s / (segs - 1)) * 2 - 1; // -1 .. 1
        var ang = -0.64 + st * 1.42;
        var hubT = (1.0 - Math.abs(st)) * 0.85;
        var ox = hastula.x + (costaEnd.x - hastula.x) * hubT;
        var oy = hastula.y + (costaEnd.y - hastula.y) * hubT;
        var rLen = fanR * (1.02 - 0.16 * st * st);
        drawBotanicalLeaflet(ctx, {
          x: ox,
          y: oy,
          len: rLen,
          wid: 13,
          angle: ang,
          shape: 'linear_oblong_spaced',
          fill: (s % 2 === 0) ? lf.leafColor : '#215830',
          highlight: lf.leafHighlight,
          veinColor: lf.veinColor,
          showVeins: false
        });
      }

      // Smooth unarmed petiole + arching costa rib!
      ctx.strokeStyle = '#538948';
      ctx.lineWidth = 9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pBase.x, pBase.y);
      ctx.quadraticCurveTo(W * 0.26, H * 0.68, hastula.x, hastula.y);
      ctx.stroke();

      ctx.lineWidth = 5;
      ctx.strokeStyle = '#7BB868';
      ctx.beginPath();
      ctx.moveTo(hastula.x, hastula.y);
      ctx.quadraticCurveTo(W * 0.49, H * 0.48, costaEnd.x, costaEnd.y);
      ctx.stroke();

      ctx.restore();
      return { focusX: W * 0.08 + (hastula.x + 18) * 0.82, focusY: H * 0.16 + (hastula.y - 14) * 0.78 };
    }

    if (div === 'retama_streamer') {
      // RETAMA: Bright green spiny twig + 3 long hanging flattened green streamer rachises + golden 5-petal flower!
      ctx.strokeStyle = lf.twigColor;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(W * 0.14, H * 0.24);
      ctx.quadraticCurveTo(W * 0.46, H * 0.18, W * 0.82, H * 0.26);
      ctx.stroke();

      var nodeX = W * 0.44;
      var nodeY = H * 0.21;
      drawNodeArmature(ctx, nodeX, nodeY, 0.05, 'paired_pale_stipular');

      for (var stIdx = -1; stIdx <= 1; stIdx++) {
        var endX = nodeX + stIdx * W * 0.17 + W * 0.04;
        var endY = H * 0.82;
        var ctrlX = nodeX + stIdx * W * 0.10;
        var ctrlY = H * 0.50;

        // Flattened photosynthetic green streamer rachis
        ctx.strokeStyle = '#68A43E';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(nodeX, nodeY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        ctx.stroke();

        for (var k = 2; k <= 18; k++) {
          var kt = k / 19;
          var inv = 1 - kt;
          var px = inv * inv * nodeX + 2 * inv * kt * ctrlX + kt * kt * endX;
          var py = inv * inv * nodeY + 2 * inv * kt * ctrlY + kt * kt * endY;
          var tang = Math.atan2(endY - nodeY, endX - nodeX);
          drawBotanicalLeaflet(ctx, {
            x: px, y: py, len: 11, wid: 4.8, angle: tang + 1.15,
            fill: lf.leafColor, highlight: lf.leafHighlight, showVeins: false
          });
          drawBotanicalLeaflet(ctx, {
            x: px, y: py, len: 11, wid: 4.8, angle: tang - 1.15,
            fill: lf.leafColor, highlight: lf.leafHighlight, showVeins: false
          });
        }
      }

      // 5-petaled bright yellow Retama blossom w/ orange-spotted banner petal
      var fx = W * 0.72, fy = H * 0.38;
      for (var pet = 0; pet < 5; pet++) {
        var pa = (pet / 5) * Math.PI * 2 - Math.PI / 2;
        ctx.save();
        ctx.translate(fx + Math.cos(pa) * 14, fy + Math.sin(pa) * 14);
        ctx.rotate(pa);
        ctx.fillStyle = pet === 0 ? '#FFB300' : '#FFE01B';
        ctx.beginPath();
        ctx.ellipse(0, 0, 12, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        if (pet === 0) {
          ctx.fillStyle = '#D84315';
          for (var spk = 0; spk < 5; spk++) {
            ctx.beginPath();
            ctx.arc(-3 + spk * 2, (spk % 2 === 0 ? -2 : 2), 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }
      ctx.restore();
      return { focusX: W * 0.08 + (nodeX + 6) * 0.82, focusY: H * 0.16 + (H * 0.42) * 0.78 };
    }

    // Build segmented woody twig with authentic zigzag + corky wings / spine spurs!
    var nodeCount = (div === '2x_bipinnate' || div.indexOf('1x_') === 0 || div === 'trifoliate') ? 3 : 5;
    var nodes = [];
    var dx = twigEnd.x - twigStart.x;
    var dy = twigEnd.y - twigStart.y;
    var baseAng = Math.atan2(dy, dx);
    var perpX = -Math.sin(baseAng);
    var perpY = Math.cos(baseAng);

    for (var n = 0; n <= nodeCount + 1; n++) {
      var nt = n / (nodeCount + 1);
      var zigOff = (n > 0 && n <= nodeCount) ? ((n % 2 === 0 ? 1 : -1) * (lf.twigZigzag || 0.06) * 26) : 0;
      nodes.push({
        x: twigStart.x + dx * nt + perpX * zigOff,
        y: twigStart.y + dy * nt + perpY * zigOff
      });
    }

    // Corky bark wings along Cedar Elm twig!
    if (lf.corkyWings) {
      ctx.strokeStyle = '#9C8368';
      ctx.lineWidth = 12;
      ctx.lineCap = 'butt';
      ctx.beginPath();
      for (var cw = 0; cw < nodes.length - 1; cw++) {
        ctx.moveTo(nodes[cw].x, nodes[cw].y);
        ctx.lineTo(nodes[cw + 1].x, nodes[cw + 1].y);
      }
      ctx.stroke();
    }

    // Draw woody twig
    ctx.strokeStyle = lf.twigColor || '#5C4D42';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(nodes[0].x, nodes[0].y);
    for (var ti = 1; ti < nodes.length; ti++) {
      ctx.lineTo(nodes[ti].x, nodes[ti].y);
    }
    ctx.stroke();

    // Terminal needle-sharp spine twig for Brasil!
    if (lf.thornType === 'terminal_twig_spine') {
      var last = nodes[nodes.length - 1];
      ctx.strokeStyle = '#3F3630';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(last.x, last.y);
      ctx.lineTo(last.x + Math.cos(baseAng) * 32, last.y + Math.sin(baseAng) * 32);
      ctx.stroke();
    }

    var loupeFocus = { x: nodes[2].x, y: nodes[2].y };

    // Attach leaves at each node!
    for (var idx = 1; idx <= nodeCount; idx++) {
      var nd = nodes[idx];
      var sideSign = (idx % 2 === 1) ? -1 : 1;
      drawNodeArmature(ctx, nd.x, nd.y, baseAng, lf.thornType);

      if (div === '2x_bipinnate') {
        // Draw full compound bipinnate leaf (Mesquite Y-fork vs Huisache vs Tepeguaje vs Tenaza vs Texas Ebony)
        if (idx === 2 && nodeCount === 3) continue; // Keep clear breathing room so 2 large bipinnate leaves never crowd!
        var petAng = baseAng + sideSign * 0.98;
        var rachisLen = lf.yForkPinnae ? 28 : clamp(lf.leafLengthCm * 10.5, 76, 155);
        var rxEnd = nd.x + Math.cos(petAng) * rachisLen;
        var ryEnd = nd.y + Math.sin(petAng) * rachisLen;

        ctx.strokeStyle = '#5D7D47';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(nd.x, nd.y);
        ctx.lineTo(rxEnd, ryEnd);
        ctx.stroke();

        var pPairs = clamp(lf.pinnaePairs || 4, 1, 10);
        var lPerPinna = clamp(lf.leafletsPerPinna || 10, 4, 20);
        for (var p = 1; p <= pPairs; p++) {
          var pt = lf.yForkPinnae ? 1.0 : (0.24 + ((p - 1) / Math.max(1, pPairs - 1)) * 0.74);
          var px2 = nd.x + Math.cos(petAng) * rachisLen * pt;
          var py2 = nd.y + Math.sin(petAng) * rachisLen * pt;

          for (var sSide = -1; sSide <= 1; sSide += 2) {
            var pinAng = petAng + sSide * (lf.yForkPinnae ? 0.56 : 1.08);
            var pinLen = lf.yForkPinnae ? 128 : clamp(86 - pPairs * 3.5, 38, 76);
            ctx.strokeStyle = '#6A8D52';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(px2, py2);
            ctx.lineTo(px2 + Math.cos(pinAng) * pinLen, py2 + Math.sin(pinAng) * pinLen);
            ctx.stroke();

            for (var ll = 1; ll <= lPerPinna; ll++) {
              var lt = ll / (lPerPinna + 0.4);
              var lx = px2 + Math.cos(pinAng) * pinLen * lt;
              var ly = py2 + Math.sin(pinAng) * pinLen * lt;
              var lfl = lf.yForkPinnae ? 26 : clamp(pinLen / (lPerPinna * 0.45), 6.5, 16);
              var lfw = lf.yForkPinnae ? 6.2 : clamp(lfl * 0.42, 2.8, 8.5);
              drawBotanicalLeaflet(ctx, {
                x: lx, y: ly, len: lfl, wid: lfw, angle: pinAng + 1.15,
                fill: lf.leafColor, highlight: lf.leafHighlight, showVeins: lfw >= 6
              });
              drawBotanicalLeaflet(ctx, {
                x: lx, y: ly, len: lfl, wid: lfw, angle: pinAng - 1.15,
                fill: lf.leafColor, highlight: lf.leafHighlight, showVeins: lfw >= 6
              });
            }
          }
        }
        if (idx === 1) loupeFocus = { x: nd.x + Math.cos(petAng) * 24, y: nd.y + Math.sin(petAng) * 24 };

        // Diagnostic bloom puffball or catkin at node 2!
        if (sp.id === 'huisache' || sp.id === 'tenaza' || sp.id === 'tepeguaje') {
          var gx = nodes[2].x - 24, gy = nodes[2].y - 34;
          ctx.strokeStyle = '#6A844A';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(nodes[2].x, nodes[2].y);
          ctx.lineTo(gx, gy);
          ctx.stroke();
          var puffCol = sp.id === 'huisache' ? '#FFB300' : '#FAF6E6';
          for (var ray = 0; ray < 28; ray++) {
            var ra = (ray / 28) * Math.PI * 2;
            ctx.strokeStyle = puffCol;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(gx, gy);
            ctx.lineTo(gx + Math.cos(ra) * 16, gy + Math.sin(ra) * 16);
            ctx.stroke();
          }
          ctx.fillStyle = puffCol;
          ctx.beginPath();
          ctx.arc(gx, gy, 9, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (div === 'distichous_conifer') {
        // MONTEZUMA BALD CYPRESS: 2-ranked soft feather-needle branchlets + globose cone
        var brAng = baseAng + sideSign * 0.92;
        var brLen = 148;
        ctx.strokeStyle = '#6B9958';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(nd.x, nd.y);
        ctx.lineTo(nd.x + Math.cos(brAng) * brLen, nd.y + Math.sin(brAng) * brLen);
        ctx.stroke();
        for (var cn = 1; cn <= 22; cn++) {
          var ct = cn / 23;
          var cx2 = nd.x + Math.cos(brAng) * brLen * ct;
          var cy2 = nd.y + Math.sin(brAng) * brLen * ct;
          var nLen = 24 * Math.sin(ct * Math.PI * 0.92 + 0.12);
          drawBotanicalLeaflet(ctx, {
            x: cx2, y: cy2, len: nLen, wid: 4.8, angle: brAng + 1.02,
            fill: lf.leafColor, highlight: lf.leafHighlight, showVeins: false
          });
          drawBotanicalLeaflet(ctx, {
            x: cx2, y: cy2, len: nLen, wid: 4.8, angle: brAng - 1.02,
            fill: lf.leafColor, highlight: lf.leafHighlight, showVeins: false
          });
        }
        loupeFocus = { x: nd.x + Math.cos(brAng) * 65, y: nd.y + Math.sin(brAng) * 65 };
      } else if (div === 'trifoliate') {
        // CORAL BEAN: Long prickly petiole + 3 hastate arrowhead leaflets!
        if (idx === 2) continue;
        var tAng = baseAng + sideSign * 0.95;
        var pLen3 = 72;
        var hubX = nd.x + Math.cos(tAng) * pLen3;
        var hubY = nd.y + Math.sin(tAng) * pLen3;
        ctx.strokeStyle = '#64854B';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(nd.x, nd.y);
        ctx.lineTo(hubX, hubY);
        ctx.stroke();
        drawNodeArmature(ctx, (nd.x + hubX) * 0.5, (nd.y + hubY) * 0.5, tAng, 'recurved_petiole_prickles');

        drawBotanicalLeaflet(ctx, { x: hubX, y: hubY, len: 68, wid: 54, angle: tAng, shape: 'hastate_arrowhead', fill: lf.leafColor, highlight: lf.leafHighlight, veinColor: lf.veinColor, petiole: 10 });
        drawBotanicalLeaflet(ctx, { x: hubX - Math.cos(tAng) * 14, y: hubY - Math.sin(tAng) * 14, len: 56, wid: 44, angle: tAng + 1.15, shape: 'hastate_arrowhead', fill: lf.leafColor, highlight: lf.leafHighlight, veinColor: lf.veinColor, petiole: 7 });
        drawBotanicalLeaflet(ctx, { x: hubX - Math.cos(tAng) * 14, y: hubY - Math.sin(tAng) * 14, len: 56, wid: 44, angle: tAng - 1.15, shape: 'hastate_arrowhead', fill: lf.leafColor, highlight: lf.leafHighlight, veinColor: lf.veinColor, petiole: 7 });
        if (idx === 1) loupeFocus = { x: hubX, y: hubY };
      } else if (div.indexOf('1x_') === 0) {
        // 1x Pinnate (Opposite pairs on Mexican Ash & Guayacán; Alternate on Mountain Laurel & Colima Winged-Rachis!)
        if (idx === 2) continue;
        var sides = lf.oppositeArrangement ? [-1, 1] : [sideSign];
        for (var si = 0; si < sides.length; si++) {
          var pAng1 = baseAng + sides[si] * 1.02;
          var rLen1 = div === '1x_even_pinnate' ? 88 : 138;
          var pairs1 = div === '1x_even_pinnate' ? (lf.leafletPairs || 6) : Math.floor((lf.leafletCount || 7) / 2);
          var hasTerm = div !== '1x_even_pinnate';

          // Leafy-winged rachis segments on Colima!
          if (lf.rachisWinged) {
            for (var ws = 0; ws < pairs1; ws++) {
              var wt0 = (ws + 0.25) / (pairs1 + 0.7);
              var wt1 = (ws + 0.95) / (pairs1 + 0.7);
              drawBotanicalLeaflet(ctx, {
                x: nd.x + Math.cos(pAng1) * rLen1 * wt0,
                y: nd.y + Math.sin(pAng1) * rLen1 * wt0,
                len: rLen1 * (wt1 - wt0),
                wid: 11,
                angle: pAng1,
                fill: lf.leafHighlight,
                highlight: lf.leafColor,
                showVeins: false
              });
            }
          }

          ctx.strokeStyle = '#5B7C48';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(nd.x, nd.y);
          ctx.lineTo(nd.x + Math.cos(pAng1) * rLen1, nd.y + Math.sin(pAng1) * rLen1);
          ctx.stroke();

          for (var pr1 = 1; pr1 <= pairs1; pr1++) {
            var prT = pr1 / (pairs1 + (hasTerm ? 0.85 : 0.2));
            var lx1 = nd.x + Math.cos(pAng1) * rLen1 * prT;
            var ly1 = nd.y + Math.sin(pAng1) * rLen1 * prT;
            var blL = div === '1x_even_pinnate' ? 24 : (lf.rachisWinged ? 32 : 46);
            var blW = div === '1x_even_pinnate' ? 9.5 : (lf.rachisWinged ? 19 : 21);
            drawBotanicalLeaflet(ctx, {
              x: lx1, y: ly1, len: blL, wid: blW, angle: pAng1 + 1.05,
              shape: lf.leafletShape, margin: lf.margin,
              fill: lf.leafColor, highlight: lf.leafHighlight, veinColor: lf.veinColor,
              petiole: sp.id === 'mexican_ash' ? 5 : 0
            });
            drawBotanicalLeaflet(ctx, {
              x: lx1, y: ly1, len: blL, wid: blW, angle: pAng1 - 1.05,
              shape: lf.leafletShape, margin: lf.margin,
              fill: lf.leafColor, highlight: lf.leafHighlight, veinColor: lf.veinColor,
              petiole: sp.id === 'mexican_ash' ? 5 : 0
            });
          }
          if (hasTerm) {
            drawBotanicalLeaflet(ctx, {
              x: nd.x + Math.cos(pAng1) * rLen1 * 0.94,
              y: nd.y + Math.sin(pAng1) * rLen1 * 0.94,
              len: lf.rachisWinged ? 36 : 50,
              wid: lf.rachisWinged ? 21 : 23,
              angle: pAng1,
              shape: lf.leafletShape, margin: lf.margin,
              fill: lf.leafColor, highlight: lf.leafHighlight, veinColor: lf.veinColor,
              petiole: sp.id === 'mexican_ash' ? 6 : 0
            });
          }
          if (idx === 1 && si === 0) {
            loupeFocus = {
              x: nd.x + Math.cos(pAng1) * rLen1 * 0.52,
              y: nd.y + Math.sin(pAng1) * rLen1 * 0.52
            };
          }
        }
      } else if (div === 'simple_fascicled') {
        // BRASIL & COMA: Tight fascicled rosettes of paddle/teardrop leaves on thorny spur shoots!
        var spurAng = baseAng + sideSign * 1.15;
        var spurX = nd.x + Math.cos(spurAng) * 18;
        var spurY = nd.y + Math.sin(spurAng) * 18;
        ctx.strokeStyle = lf.twigColor;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(nd.x, nd.y);
        ctx.lineTo(spurX + Math.cos(spurAng) * (lf.thornType === 'terminal_twig_spine' ? 26 : 6), spurY + Math.sin(spurAng) * (lf.thornType === 'terminal_twig_spine' ? 26 : 6));
        ctx.stroke();

        for (var ros = -2; ros <= 2; ros++) {
          drawBotanicalLeaflet(ctx, {
            x: spurX, y: spurY,
            len: 44, wid: 23,
            angle: spurAng + ros * 0.52,
            shape: lf.leafletShape, margin: lf.margin,
            fill: lf.leafColor, highlight: lf.leafHighlight, veinColor: lf.veinColor,
            petiole: 4
          });
        }
        if (idx === 2) loupeFocus = { x: spurX, y: spurY };
      } else {
        // SIMPLE ALTERNATE LEAVES (Anacua, Live Oak, Cedar Elm, Hackberry, Granjeno, Persimmon, Anacahuita, Black Willow)
        var sAng = baseAng + sideSign * (lf.leafletShape === 'falcate_narrow_lanceolate' ? 0.68 : 0.88);

        // 90-degree spine-tipped spur twig on Granjeno!
        var attachX = nd.x;
        var attachY = nd.y;
        if (lf.thornType === 'right_angle_spine_twigs') {
          var rightAng = baseAng + sideSign * (Math.PI / 2);
          ctx.strokeStyle = lf.twigColor;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(nd.x, nd.y);
          ctx.lineTo(nd.x + Math.cos(rightAng) * 52, nd.y + Math.sin(rightAng) * 52);
          ctx.stroke();
          attachX = nd.x + Math.cos(rightAng) * 20;
          attachY = nd.y + Math.sin(rightAng) * 20;

          // Bright orange Granjeno edible berry!
          if (idx % 2 === 0) {
            ctx.fillStyle = '#FF8C1A';
            ctx.beginPath();
            ctx.arc(attachX + 8, attachY - 8, 6.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Crescent basal stipules on Black Willow!
        if (lf.crescentStipules) {
          ctx.fillStyle = lf.leafHighlight;
          ctx.beginPath();
          ctx.arc(attachX + Math.cos(sAng) * 4, attachY + Math.sin(sAng) * 4, 5.5, sAng, sAng + Math.PI * 1.2);
          ctx.fill();
        }

        var bLength = lf.leafletShape === 'falcate_narrow_lanceolate' ? 142
          : (sp.id === 'anacahuita' ? 112 : (sp.id === 'granjeno' || sp.id === 'cedar_elm' || sp.id === 'persimmon' ? 68 : 96));
        var bWidth = Math.max(15, Math.round(bLength * (lf.aspectRatio || 0.52)));

        drawBotanicalLeaflet(ctx, {
          x: attachX,
          y: attachY,
          len: bLength,
          wid: bWidth,
          angle: sAng,
          shape: lf.leafletShape,
          margin: lf.margin,
          obliqueBase: lf.obliqueBase || 0,
          threeBasalVeins: lf.threeBasalVeins,
          scabrousDots: lf.scabrousDots,
          fill: lf.leafColor,
          highlight: lf.leafHighlight,
          veinColor: lf.veinColor,
          petiole: 10
        });

        if (idx === 2) {
          loupeFocus = {
            x: attachX + Math.cos(sAng) * (bLength * 0.42),
            y: attachY + Math.sin(sAng) * (bLength * 0.42)
          };
        }
      }
    }

    // White 5-lobed golden-throated Anacahuita blossom at tip!
    if (sp.id === 'anacahuita') {
      var bx = twigEnd.x + 8, by = twigEnd.y - 6;
      for (var lobe = 0; lobe < 5; lobe++) {
        var la = (lobe / 5) * Math.PI * 2;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#D6D2C8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(bx + Math.cos(la) * 14, by + Math.sin(la) * 14, 13, 11, la, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = '#F5B81C';
      ctx.beginPath();
      ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    return { focusX: W * 0.08 + loupeFocus.x * 0.82, focusY: H * 0.16 + loupeFocus.y * 0.78 };
  }

  // ---------------------------------------------------------------------------
  // Public Plate Renderer (Main Herbarium View + 3x Botanist Loupe + Scale Bar)
  // ---------------------------------------------------------------------------
  function renderLeafPatternPlate(canvas, sp, compact) {
    if (!canvas || !sp) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cssW = Math.max(220, canvas.clientWidth || (compact ? 260 : 540));
    var cssH = Math.max(180, canvas.clientHeight || (compact ? 200 : 380));
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);

    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Warm archival herbarium vellum background
    ctx.fillStyle = '#FAF8F2';
    ctx.fillRect(0, 0, cssW, cssH);

    // Subtle botanical border rule
    ctx.strokeStyle = '#DFD9CB';
    ctx.lineWidth = 1;
    ctx.strokeRect(6.5, 6.5, cssW - 13, cssH - 13);

    // Faint 1cm herbarium graph ticks
    ctx.strokeStyle = 'rgba(182, 174, 158, 0.22)';
    ctx.lineWidth = 0.75;
    for (var gx = 28; gx < cssW - 12; gx += 28) {
      ctx.beginPath();
      ctx.moveTo(gx, 7);
      ctx.lineTo(gx, cssH - 7);
      ctx.stroke();
    }
    for (var gy = 28; gy < cssH - 12; gy += 28) {
      ctx.beginPath();
      ctx.moveTo(7, gy);
      ctx.lineTo(cssW - 7, gy);
      ctx.stroke();
    }

    // Render specimen onto an offscreen canvas so we can ALSO sample a crisp 2.2x Magnified Botanist Loupe!
    var off = document.createElement('canvas');
    off.width = canvas.width;
    off.height = canvas.height;
    var offCtx = off.getContext('2d');
    offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var focus = drawSpecimenScene(offCtx, sp, cssW, cssH);

    ctx.drawImage(off, 0, 0, cssW, cssH);

    if (!compact) {
      // Top-Left Specimen Herbarium Stamp
      ctx.fillStyle = '#1B4D3E';
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.fillText(sp.leaf.divisionLabel.toUpperCase(), 16, 25);

      ctx.fillStyle = '#5D5A52';
      ctx.font = '400 11.5px "Inter", sans-serif';
      ctx.fillText('Phyllotaxy: ' + sp.leaf.phyllotaxy + '  ·  Leaf length: ~' + sp.leaf.leafLengthCm + ' cm', 16, 42);

      // Bottom-Right 2.2x Botanist's Magnifying Loupe Inset!
      var loupeR = Math.min(58, cssH * 0.165);
      var lx = cssW - loupeR - 18;
      var ly = cssH - loupeR - 22;

      ctx.save();
      ctx.shadowColor = 'rgba(22, 34, 28, 0.18)';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#FFFDF8';
      ctx.beginPath();
      ctx.arc(lx, ly, loupeR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.arc(lx, ly, loupeR - 2, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = '#FFFDF8';
      ctx.fillRect(lx - loupeR, ly - loupeR, loupeR * 2, loupeR * 2);
      var zoom = 1.95;
      var srcR = loupeR / zoom;
      ctx.drawImage(
        off,
        (focus.focusX - srcR) * dpr,
        (focus.focusY - srcR) * dpr,
        srcR * 2 * dpr,
        srcR * 2 * dpr,
        lx - loupeR,
        ly - loupeR,
        loupeR * 2,
        loupeR * 2
      );
      ctx.restore();

      ctx.strokeStyle = '#1B4D3E';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(lx, ly, loupeR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#1B4D3E';
      ctx.font = '600 9.5px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('2× MARGIN & NODE LOUPE', lx, ly + loupeR + 13);
      ctx.textAlign = 'left';
    }

    // Bottom-Left True Metric Scale Bar (5 cm)
    var barW = compact ? 44 : 68;
    var bx = 16;
    var by = cssH - 18;
    ctx.strokeStyle = '#2A2925';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(bx, by - 4);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx + barW, by);
    ctx.lineTo(bx + barW, by - 4);
    ctx.stroke();

    ctx.fillStyle = '#2A2925';
    ctx.font = '500 10px "IBM Plex Mono", monospace';
    ctx.fillText(sp.leaf.division === 'costapalmate_fan' ? '25 cm scale' : '5 cm scale', bx, by - 7);
  }

  window.RGVLeafPatternRenderer = {
    renderLeafPatternPlate: renderLeafPatternPlate
  };
})(window);
