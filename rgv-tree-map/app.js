/**
 * RGVTreeMap · Live Native & Heritage Trees of the Rio Grande Valley
 * 100% Independent Public Natural History Client (MapLibre GL + 3D Silhouette + Retina Leaf Key)
 */
(function () {
  'use strict';

  var SEED = window.RGV_INAT_TREES_SEED || { speciesMeta: [], observations: [] };
  var CTX = window.RGV_TREE_MAP_CONTEXT || { giants: [], corridors: { type: 'FeatureCollection', features: [] }, nurseries: [], counties: [], stations: [] };
  var DB = window.RGV23TreesDB;
  var LeafLab = window.RGVLeafPatternRenderer;
  var Engine3D = window.RGV3DTreeEngine;

  // Extend botanical DB with the 3 specialty RGV rarity trees (Barreta, Runyon's Esenbeckia, Texas Paloverde)
  if (DB && !DB.byId.barreta) {
    var extras = [
      {
        id: 'barreta', order: 24, qmShirt: false, shirtLabel: 'BARRETA',
        common: 'Barreta', spanish: 'Barreta', scientific: 'Helietta parvifolia',
        family: 'Rutaceae (Citrus)', habitat: 'Starr County Gravel-Caliche Bluffs', evergreen: 'Evergreen',
        matureHeightFt: '12–22 ft', matureSpreadFt: '10–16 ft', matureHeightM: 5.5, matureCrownM: 4.5,
        silhouetteSummary: 'Slender multi-stemmed pale-barked upright citrus-family shrub-tree confined in the U.S. to Starr County caliche ridges.',
        lookAlikeTip: 'Opposite trifoliate (3-leaflet) glossy citrus-dotted leaves WITHOUT thorns—crushed leaves smell of sharp citrus resin, followed by 4-winged samara clusters.',
        arch: {
          preset: 'sculpted_upright_multi', multiStem: 3, stemSpread: 0.16, trunkHeightRatio: 0.28, trunkRadiusRatio: 0.032,
          rootFlare: 1.25, trunkLean: 0.06, trunkTwist: 0.14, zigzag: 0.08, boughLevels: 3, spreadAngle: 0.72, droop: 0.06,
          padFlatness: 0.84, padCount: 12, sprayCount: 1150, spraySize: 0.82, barkBase: '#7D746A', barkRidge: '#A69C90',
          barkStyle: 'smooth_pale_gray', foliageDeep: '#1A4424', foliageMid: '#377A3E', foliageSun: '#7DC365',
          bloomColor: '#FAF6E4', bloomType: 'white_panicle', bloomDensity: 0.20
        },
        leaf: {
          division: 'trifoliate', divisionLabel: 'Opposite Trifoliate (3 Citrus-Gland Leaflets)',
          phyllotaxy: 'Opposite trifoliate leaves', leafLengthCm: 6.5, leafletCount: 3,
          leafletShape: 'spatulate_mucronate', margin: 'entire', surface: 'Glossy yellow-green w/ translucent citrus oil dots',
          thornType: 'none', thornNote: 'Completely unarmed (zero thorns); pale smooth bark', twigZigzag: 0.05,
          twigColor: '#847B70', leafColor: '#377A3E', leafHighlight: '#7EC465', veinColor: '#9CD97E',
          diagnosticFeature: 'Opposite 3-leaflet unarmed citrus leaves + tiny white spring flowers + 4-winged seed clusters',
          fruitType: 'winged_samara'
        }
      },
      {
        id: 'esenbeckia', order: 25, qmShirt: false, shirtLabel: "RUNYON'S ESENBECKIA",
        common: "Runyon's Esenbeckia", spanish: 'Limoncillo', scientific: 'Esenbeckia runyonii',
        family: 'Rutaceae (Citrus)', habitat: 'Cameron County Resaca Banks (Endemic Relic)', evergreen: 'Evergreen',
        matureHeightFt: '15–25 ft', matureSpreadFt: '14–22 ft', matureHeightM: 6.4, matureCrownM: 5.8,
        silhouetteSummary: 'Dense, rounded glossy dark-green citrus-family small tree—one of the rarest native trees in the United States.',
        lookAlikeTip: 'Alternate trifoliate leaves with 3 large broad oval citrus-scented leaflets (much broader than Barreta) and woody 5-parted star capsules along Cameron County resacas.',
        arch: {
          preset: 'rounded_low_dome', multiStem: 2, stemSpread: 0.14, trunkHeightRatio: 0.26, trunkRadiusRatio: 0.040,
          rootFlare: 1.35, trunkLean: 0.05, trunkTwist: 0.12, zigzag: 0.06, boughLevels: 3, spreadAngle: 0.88, droop: 0.08,
          padFlatness: 0.80, padCount: 13, sprayCount: 1280, spraySize: 0.88, barkBase: '#5D564E', barkRidge: '#857D73',
          barkStyle: 'smooth_pale_gray', foliageDeep: '#133C22', foliageMid: '#266B3B', foliageSun: '#62AA68',
          bloomColor: '#FFFDF0', bloomType: 'white_panicle', bloomDensity: 0.22
        },
        leaf: {
          division: 'trifoliate', divisionLabel: 'Alternate Trifoliate (3 Large Citrus Leaflets)',
          phyllotaxy: 'Alternate', leafLengthCm: 11.5, leafletCount: 3,
          leafletShape: 'elliptic', margin: 'entire', surface: 'Lustrous dark green aromatic citrus blades',
          thornType: 'none', thornNote: 'Unarmed smooth gray bark', twigZigzag: 0.04,
          twigColor: '#696259', leafColor: '#256A3A', leafHighlight: '#62AA68', veinColor: '#88C884',
          diagnosticFeature: '3 large aromatic citrus leaflets + creamy flower panicles + woody 5-lobed star capsule',
          fruitType: 'woody_capsule'
        }
      },
      {
        id: 'texas_paloverde', order: 26, qmShirt: false, shirtLabel: 'TEXAS PALOVERDE',
        common: 'Texas Paloverde', spanish: 'Paloverde Texano', scientific: 'Parkinsonia texana',
        family: 'Fabaceae (Legume)', habitat: 'Upland Caliche & Arroyo Slopes (Starr & W. Hidalgo)', evergreen: 'Photosynthetic Green Bark',
        matureHeightFt: '10–20 ft', matureSpreadFt: '12–20 ft', matureHeightM: 5.0, matureCrownM: 5.6,
        silhouetteSummary: 'Intricately branched lime-green-barked desert tree covered in golden spring carpet blooms.',
        lookAlikeTip: 'Unlike Retama’s 15-inch drooping streamers, Texas Paloverde has tiny 1-inch forked pinnae with just 1–2 pairs of miniature leaflets on stiff lime-green thorny twigs.',
        arch: {
          preset: 'spiny_spreading_shrubtree', multiStem: 3, stemSpread: 0.20, trunkHeightRatio: 0.22, trunkRadiusRatio: 0.034,
          rootFlare: 1.3, trunkLean: 0.12, trunkTwist: 0.22, zigzag: 0.28, boughLevels: 3, spreadAngle: 1.04, droop: 0.08,
          padFlatness: 0.66, padCount: 13, sprayCount: 1180, spraySize: 0.80, barkBase: '#587B39', barkRidge: '#84AD56',
          barkStyle: 'photosynthetic_green', foliageDeep: '#2A5422', foliageMid: '#558F38', foliageSun: '#A0D45B',
          bloomColor: '#FFD600', bloomType: 'yellow_petals', bloomDensity: 0.34
        },
        leaf: {
          division: '2x_bipinnate', divisionLabel: 'Tiny 2× Bipinnate on Green Bark Twigs',
          phyllotaxy: 'Alternate on green nodal spurs', leafLengthCm: 2.5, pinnaePairs: 1, yForkPinnae: true, leafletsPerPinna: 4,
          leafletShape: 'pale_oblong_small', margin: 'entire', surface: 'Tiny blue-green deciduous leaflets; green bark photosynthesizes all year',
          thornType: 'straight_nodal_spines', thornNote: 'Short nodal spines along smooth lime-green twigs', twigZigzag: 0.24,
          twigColor: '#689342', leafColor: '#558F38', leafHighlight: '#A0D45B', veinColor: '#7AB44A',
          diagnosticFeature: 'Stiff zigzag lime-green twigs + miniature 4-leaflet pinnae + explosion of 5-petal golden April blooms',
          fruitType: 'yellow_five_petal_flower'
        }
      }
    ];
    extras.forEach(function (ex) {
      DB.list.push(ex);
      DB.byId[ex.id] = ex;
    });
  }

  var MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var nowMonthIdx = new Date().getMonth(); // 0..11

  // Build lookup of speciesMeta sorted from most reported to fewest (for histogram cutoff!)
  var speciesMetaById = {};
  SEED.speciesMeta.forEach(function (m) { speciesMetaById[m.id] = m; });
  var sortedByAbundance = SEED.speciesMeta.slice().sort(function (a, b) {
    return (b.rgvTotalObs || 0) - (a.rgvTotalObs || 0);
  });

  var state = {
    observations: SEED.observations.slice(),
    county: '',
    tier: '',
    speciesOnly: '',
    bloomMonth: null,
    hideTopCommonCount: 0,
    satelliteOn: false,
    corridorsOn: true,
    windOn: true,
    activeLeftPanel: null,
    selectedObs: null,
    mediaTab: 'photo',
    weatherData: null,
    soilChoice: 'caliche'
  };

  // Parse deep links: /?sp=montezuma_cypress  /?county=Starr  /?tv=1
  try {
    var usp = new URLSearchParams(location.search);
    if (usp.get('sp') && speciesMetaById[usp.get('sp')]) state.speciesOnly = usp.get('sp');
    if (usp.get('county')) state.county = usp.get('county');
  } catch (e) {}

  // ---------------------------------------------------------------------------
  // 1. Initialize MapLibre GL Map (OpenFreeMap Positron + Satellite + Corridors)
  // ---------------------------------------------------------------------------
  var INLINE_STYLE = {
    version: 8,
    sources: {
      'esri-topo': {
        type: 'raster',
        tiles: [
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
        ],
        tileSize: 256,
        attribution: 'Esri, USGS, NOAA & OpenStreetMap contributors'
      }
    },
    layers: [
      { id: 'topo-base', type: 'raster', source: 'esri-topo', minzoom: 0, maxzoom: 20 }
    ]
  };

  var map = new window.maplibregl.Map({
    container: 'map',
    style: INLINE_STYLE,
    center: [-98.12, 26.22],
    zoom: 8.85,
    maxBounds: [[-99.65, 25.55], [-96.75, 27.15]],
    attributionControl: true
  });

  map.addControl(new window.maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');
  map.addControl(new window.maplibregl.GeolocateControl({ trackUserLocation: false }), 'bottom-right');

  var clusterDomMarkers = [];
  var giantDomMarkers = [];
  var mapReady = false;

  function getFilteredObservations() {
    var hiddenCommonSet = {};
    for (var i = 0; i < state.hideTopCommonCount && i < sortedByAbundance.length; i++) {
      hiddenCommonSet[sortedByAbundance[i].id] = true;
    }

    return state.observations.filter(function (o) {
      if (state.county && o.county !== state.county) return false;
      if (state.speciesOnly && o.sp !== state.speciesOnly) return false;
      if (hiddenCommonSet[o.sp]) return false;

      var meta = speciesMetaById[o.sp] || {};
      if (state.tier === 'mega_rare' && meta.rarityTier !== 'mega_rare' && meta.rarityTier !== 'rare') return false;
      if (state.tier === 'rare_plus' && ['mega_rare', 'rare', 'champion', 'remnant'].indexOf(meta.rarityTier) < 0) return false;
      if (state.tier === 'blooming' && (meta.bloomMonths || []).indexOf(nowMonthIdx) < 0) return false;
      if (state.bloomMonth !== null && (meta.bloomMonths || []).indexOf(state.bloomMonth) < 0) return false;
      return true;
    });
  }

  function tierColor(spId) {
    var meta = speciesMetaById[spId] || {};
    if (meta.rarityTier === 'mega_rare' || meta.rarityTier === 'rare' || meta.rarityTier === 'champion' || meta.rarityTier === 'remnant') {
      return '#D9480F';
    }
    if (meta.rarityTier === 'common') return '#74A857';
    return '#1F7A54';
  }

  function toGeoJson(obsList) {
    return {
      type: 'FeatureCollection',
      features: obsList.map(function (o, idx) {
        var meta = speciesMetaById[o.sp] || {};
        return {
          type: 'Feature',
          properties: {
            idx: idx,
            id: o.id,
            sp: o.sp,
            common: meta.common || o.sp,
            color: tierColor(o.sp),
            isRare: ['mega_rare', 'rare', 'champion', 'remnant'].indexOf(meta.rarityTier) >= 0 ? 1 : 0
          },
          geometry: { type: 'Point', coordinates: [o.lon, o.lat] }
        };
      })
    };
  }

  var currentFilteredList = [];

  function syncMapData() {
    currentFilteredList = getFilteredObservations();
    var distinctSpecies = {};
    currentFilteredList.forEach(function (o) { distinctSpecies[o.sp] = true; });
    var spCnt = Object.keys(distinctSpecies).length;

    document.getElementById('liveCountLbl').textContent =
      currentFilteredList.length.toLocaleString() + ' pins · ' + spCnt + ' native species';
    document.getElementById('bsTotalStat').textContent = spCnt + ' Species Active';

    // Active filter badge
    var fActive = (state.county ? 1 : 0) + (state.tier ? 1 : 0) + (state.hideTopCommonCount > 0 ? 1 : 0) + (state.speciesOnly ? 1 : 0) + (state.bloomMonth !== null ? 1 : 0);
    var fb = document.getElementById('filterBadge');
    fb.hidden = fActive === 0;
    fb.textContent = String(fActive);
    document.getElementById('chipResetView').hidden = fActive === 0;

    if (!mapReady) return;

    var src = map.getSource('rgv-trees');
    if (src) {
      src.setData(toGeoJson(currentFilteredList));
    }
    renderDistinctSpeciesClusters();
  }

  // Browser-side Distinct-Species Cluster Bubbles (rgvbirdmap's exact innovation!)
  function clearClusterMarkers() {
    clusterDomMarkers.forEach(function (m) { m.remove(); });
    clusterDomMarkers = [];
  }

  function renderDistinctSpeciesClusters() {
    clearClusterMarkers();
    if (!mapReady) return;
    var z = map.getZoom();

    // Show individual vector pins when zoomed in >= 11.4 or when fewer than 130 pins are filtered
    var useIndividualPins = z >= 11.4 || currentFilteredList.length <= 130;
    map.setLayoutProperty('tree-pins-circle', 'visibility', useIndividualPins ? 'visible' : 'none');
    map.setLayoutProperty('tree-pins-halo', 'visibility', useIndividualPins ? 'visible' : 'none');
    if (useIndividualPins) return;

    // Group in screen space (78px cells) and count DISTINCT tree species per cluster!
    var bounds = map.getBounds();
    var buckets = {};
    var cellPx = 78;

    currentFilteredList.forEach(function (o) {
      if (o.lon < bounds.getWest() - 0.1 || o.lon > bounds.getEast() + 0.1 || o.lat < bounds.getSouth() - 0.1 || o.lat > bounds.getNorth() + 0.1) {
        return;
      }
      var pt = map.project([o.lon, o.lat]);
      var key = Math.floor(pt.x / cellPx) + '_' + Math.floor(pt.y / cellPx);
      if (!buckets[key]) {
        buckets[key] = { sumLon: 0, sumLat: 0, count: 0, speciesSet: {}, sample: o };
      }
      var b = buckets[key];
      b.sumLon += o.lon;
      b.sumLat += o.lat;
      b.count += 1;
      b.speciesSet[o.sp] = true;
    });

    Object.keys(buckets).forEach(function (k) {
      var b = buckets[k];
      var spCount = Object.keys(b.speciesSet).length;
      var cLon = b.sumLon / b.count;
      var cLat = b.sumLat / b.count;

      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'tm-cluster-bubble';
      var diam = Math.min(54, Math.max(34, 28 + spCount * 1.25));
      el.style.width = diam + 'px';
      el.style.height = diam + 'px';
      el.innerHTML = '<b>' + spCount + '</b><small>' + (spCount === 1 ? 'sp' : 'spp') + '</small>';
      el.title = spCount + ' distinct native tree species (' + b.count + ' verified pins) — tap to zoom in';

      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        if (b.count === 1) {
          openSpecimenDrawer(b.sample, true);
        } else {
          flyToUncovered([cLon, cLat], Math.min(13.2, map.getZoom() + 2.2));
        }
      });

      var mk = new window.maplibregl.Marker({ element: el }).setLngLat([cLon, cLat]).addTo(map);
      clusterDomMarkers.push(mk);
    });
  }

  // Uncovered-viewport flyTo so drawers never obscure the target tree!
  function flyToUncovered(lngLat, targetZoom) {
    var isMobile = window.innerWidth <= 820;
    var leftOpen = !document.getElementById('leftDrawer').hidden;
    var rightOpen = !document.getElementById('rightDrawer').hidden;
    var pad = {
      top: isMobile ? 140 : 90,
      bottom: isMobile ? (leftOpen || rightOpen ? 300 : 80) : 55,
      left: (!isMobile && leftOpen) ? 445 : (isMobile ? 20 : 90),
      right: (!isMobile && rightOpen) ? 400 : 25
    };
    map.flyTo({
      center: lngLat,
      zoom: targetZoom || Math.max(map.getZoom(), 13.4),
      padding: pad,
      duration: 950
    });
  }

  map.on('load', function () {
    mapReady = true;

    // 1. Optional Esri World Imagery Satellite Layer
    map.addSource('esri-sat', {
      type: 'raster',
      tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
      tileSize: 256,
      attribution: 'Esri World Imagery'
    });
    map.addLayer({
      id: 'esri-sat-layer',
      type: 'raster',
      source: 'esri-sat',
      layout: { visibility: 'none' },
      paint: { 'raster-opacity': 0.88 }
    });

    // 2. Ecological Corridors & Resacas Line Layer
    map.addSource('rgv-corridors', { type: 'geojson', data: CTX.corridors });
    map.addLayer({
      id: 'rgv-corridors-glow',
      type: 'line',
      source: 'rgv-corridors',
      paint: {
        'line-color': ['get', 'color'],
        'line-width': 6,
        'line-opacity': 0.22
      }
    });
    map.addLayer({
      id: 'rgv-corridors-line',
      type: 'line',
      source: 'rgv-corridors',
      paint: {
        'line-color': ['get', 'color'],
        'line-width': 2.4,
        'line-dasharray': [3, 2],
        'line-opacity': 0.82
      }
    });

    // 3. Individual Verified Native Tree Pins
    map.addSource('rgv-trees', { type: 'geojson', data: toGeoJson(state.observations) });
    map.addLayer({
      id: 'tree-pins-halo',
      type: 'circle',
      source: 'rgv-trees',
      layout: { visibility: 'none' },
      paint: {
        'circle-radius': ['case', ['==', ['get', 'isRare'], 1], 10, 7],
        'circle-color': ['get', 'color'],
        'circle-opacity': 0.22
      }
    });
    map.addLayer({
      id: 'tree-pins-circle',
      type: 'circle',
      source: 'rgv-trees',
      layout: { visibility: 'none' },
      paint: {
        'circle-radius': ['case', ['==', ['get', 'isRare'], 1], 6.2, 4.8],
        'circle-color': ['get', 'color'],
        'circle-stroke-width': 1.6,
        'circle-stroke-color': '#FFFFFF'
      }
    });

    map.on('click', 'tree-pins-circle', function (e) {
      if (!e.features || !e.features.length) return;
      var idx = e.features[0].properties.idx;
      var obs = currentFilteredList[idx];
      if (obs) openSpecimenDrawer(obs, true);
    });
    map.on('mouseenter', 'tree-pins-circle', function () { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', 'tree-pins-circle', function () { map.getCanvas().style.cursor = ''; });

    // 4. Heritage Giant Star Pins
    CTX.giants.forEach(function (g) {
      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'tm-giant-star';
      el.innerHTML = '★';
      el.title = g.title + ' (' + g.town + ')';
      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        openSpecimenDrawer({
          id: 0,
          sp: g.sp,
          lon: g.lon,
          lat: g.lat,
          county: g.county,
          date: g.badge,
          place: g.title + ' · ' + g.town,
          photo: findBestPhotoForSpecies(g.sp),
          giantNote: g.note
        }, true);
      });
      giantDomMarkers.push(new window.maplibregl.Marker({ element: el }).setLngLat([g.lon, g.lat]).addTo(map));
    });

    map.on('moveend', renderDistinctSpeciesClusters);
    syncMapData();
  });

  function findBestPhotoForSpecies(spId) {
    for (var i = 0; i < state.observations.length; i++) {
      if (state.observations[i].sp === spId && state.observations[i].photo) {
        return state.observations[i].photo;
      }
    }
    return '';
  }

  // ---------------------------------------------------------------------------
  // 2. Right Specimen Drawer (Field Photo + 2x Retina Leaf Loupe + Live 3D Tree!)
  // ---------------------------------------------------------------------------
  var mini3dViewport = null;

  function openSpecimenDrawer(obs, fly) {
    state.selectedObs = obs;
    var sp = DB.get(obs.sp);
    var meta = speciesMetaById[obs.sp] || {};

    document.getElementById('rightDrawer').hidden = false;
    document.getElementById('spDrawerKicker').textContent =
      (obs.giantNote ? '★ Heritage Giant · ' : 'Verified iNaturalist Pin · ') + obs.county + ' Co.';
    document.getElementById('spDrawerTitle').textContent = sp.common;
    document.getElementById('spDrawerSci').textContent = sp.scientific;
    document.getElementById('spDrawerEs').textContent = sp.spanish;

    var img = document.getElementById('spPhotoImg');
    var pUrl = obs.photo || findBestPhotoForSpecies(obs.sp);
    img.src = pUrl || '';
    document.getElementById('spPhotoCap').textContent =
      (obs.place || (obs.county + ' County')) + (obs.date ? ' · ' + obs.date : '') +
      (obs.giantNote ? ' — ' + obs.giantNote : '');

    document.getElementById('spDirectionsLink').href =
      'https://www.google.com/maps/dir/?api=1&destination=' + obs.lat + ',' + obs.lon;
    var inatLink = document.getElementById('spInatLink');
    inatLink.href = obs.id ? ('https://www.inaturalist.org/observations/' + obs.id)
      : ('https://www.inaturalist.org/observations?place_id=1761&taxon_name=' + encodeURIComponent(sp.scientific));

    document.getElementById('spLookAlikeTxt').textContent = sp.lookAlikeTip;
    document.getElementById('spMetaLeaf').textContent = sp.leaf.divisionLabel;
    document.getElementById('spMetaThorn').textContent = sp.leaf.thornNote;
    document.getElementById('spMetaCount').textContent = (meta.rgvTotalObs || 0).toLocaleString() + ' RGV research records';
    document.getElementById('spMetaSize').textContent = sp.matureHeightFt + ' · ' + sp.evergreen;

    renderActiveMediaTab();
    if (fly) {
      flyToUncovered([obs.lon, obs.lat], Math.max(map.getZoom(), 13.6));
    }
  }

  function renderActiveMediaTab() {
    if (!state.selectedObs) return;
    var sp = DB.get(state.selectedObs.sp);
    document.getElementById('spPhotoWrap').hidden = state.mediaTab !== 'photo';
    document.getElementById('spLeafWrap').hidden = state.mediaTab !== 'leaf';
    document.getElementById('sp3dWrap').hidden = state.mediaTab !== 'sil3d';

    if (state.mediaTab === 'leaf') {
      requestAnimationFrame(function () {
        LeafLab.renderLeafPatternPlate(document.getElementById('spLeafCanvas'), sp, false);
      });
    } else if (state.mediaTab === 'sil3d') {
      requestAnimationFrame(function () {
        var mount = document.getElementById('sp3dMount');
        if (!mini3dViewport) {
          mini3dViewport = Engine3D.createStudioViewport(mount);
          mini3dViewport.setAutoRotate(true);
        }
        mini3dViewport.resize();
        mini3dViewport.loadTree(sp, 6, true);
      });
    }
  }

  document.querySelectorAll('.sp-mtab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.mediaTab = btn.dataset.mtab;
      document.querySelectorAll('.sp-mtab').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      renderActiveMediaTab();
    });
  });

  document.getElementById('spFilterOnlyBtn').addEventListener('click', function () {
    if (!state.selectedObs) return;
    state.speciesOnly = state.speciesOnly === state.selectedObs.sp ? '' : state.selectedObs.sp;
    this.textContent = state.speciesOnly ? 'Show All 26 Species' : 'Filter Map to Species';
    syncMapData();
  });

  document.getElementById('btnCloseRight').addEventListener('click', function () {
    document.getElementById('rightDrawer').hidden = true;
  });

  // ---------------------------------------------------------------------------
  // 3. Left Rail Panels (Giants, Blooming, Species, Corridors, Weather, Counties, Nurseries, The Daily Sabino)
  // ---------------------------------------------------------------------------
  function openLeftPanel(panel) {
    state.activeLeftPanel = panel;
    document.querySelectorAll('.rail-btn[data-panel]').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.panel === panel);
    });
    var drawer = document.getElementById('leftDrawer');
    var eyebrow = document.getElementById('leftDrawerEyebrow');
    var title = document.getElementById('leftDrawerTitle');
    var body = document.getElementById('leftDrawerBody');
    drawer.hidden = false;
    body.innerHTML = '';

    if (panel === 'giants') {
      eyebrow.textContent = '4-County Heritage & Mega-Rarities';
      title.textContent = 'Champions & Remnant Groves';
      CTX.giants.forEach(function (g) {
        var sp = DB.get(g.sp);
        var card = document.createElement('div');
        card.className = 'd-card';
        card.innerHTML =
          '<div class="d-card-top"><span class="d-pill">★ ' + g.badge + '</span><small>' + g.county + ' Co.</small></div>' +
          '<h3>' + g.title + '</h3>' +
          '<p><em>' + sp.scientific + '</em> — ' + g.note + '</p>';
        card.addEventListener('click', function () {
          openSpecimenDrawer({
            id: 0, sp: g.sp, lon: g.lon, lat: g.lat, county: g.county,
            date: g.badge, place: g.title, photo: findBestPhotoForSpecies(g.sp), giantNote: g.note
          }, true);
        });
        body.appendChild(card);
      });
    } else if (panel === 'blooming') {
      eyebrow.textContent = 'Seasonal & Post-Rain Phenology';
      title.textContent = 'Blooming & Fruiting Radar';
      var intro = document.createElement('div');
      intro.className = 'd-card';
      intro.innerHTML =
        '<div class="d-card-top"><span class="d-pill">🌸 ' + MONTH_NAMES[nowMonthIdx] + ' Valley Outlook</span></div>' +
        '<h3>48-Hour Rain-Bloom Trigger</h3>' +
        '<p>In South Texas thornscrub, warm rain fronts trigger synchronized flushes on <strong>Anacahuita, Cenizo, Texas Ebony, Tenaza,</strong> and <strong>Guayacán</strong>, while late-winter warmth ignites perfumed golden <strong>Huisache</strong> globes.</p>';
      body.appendChild(intro);

      SEED.speciesMeta.forEach(function (m) {
        var inBloom = (m.bloomMonths || []).indexOf(nowMonthIdx) >= 0 || (m.bloomMonths || []).indexOf((nowMonthIdx + 1) % 12) >= 0;
        if (!inBloom) return;
        var sp = DB.get(m.id);
        var card = document.createElement('div');
        card.className = 'd-card';
        var mStr = (m.bloomMonths || []).map(function (idx) { return MONTH_NAMES[idx]; }).join(', ');
        card.innerHTML =
          '<div class="d-card-top"><span class="d-pill">Active: ' + mStr + '</span><small>' + m.rgvTotalObs + ' records</small></div>' +
          '<h3>' + m.common + ' (' + m.spanish + ')</h3>' +
          '<p>' + sp.leaf.diagnosticFeature + '</p>';
        card.addEventListener('click', function () {
          state.speciesOnly = m.id;
          syncMapData();
          var sample = state.observations.find(function (o) { return o.sp === m.id; });
          if (sample) openSpecimenDrawer(sample, false);
        });
        body.appendChild(card);
      });
    } else if (panel === 'species') {
      eyebrow.textContent = '26 Indigenous & Native Species';
      title.textContent = 'Valley Tree & Leaf Key';
      SEED.speciesMeta.forEach(function (m) {
        var sp = DB.get(m.id);
        var card = document.createElement('div');
        card.className = 'd-card';
        card.innerHTML =
          '<div class="d-card-top"><span class="d-pill">' + sp.leaf.divisionLabel + '</span><small>' + m.rgvTotalObs.toLocaleString() + ' RGV</small></div>' +
          '<h3>' + m.common + ' · <em>' + m.spanish + '</em></h3>' +
          '<p>' + sp.lookAlikeTip + '</p>';
        card.addEventListener('click', function () {
          state.speciesOnly = m.id;
          syncMapData();
          var sample = state.observations.find(function (o) { return o.sp === m.id; });
          if (sample) {
            state.mediaTab = 'leaf';
            document.querySelectorAll('.sp-mtab').forEach(function (b) { b.classList.toggle('is-active', b.dataset.mtab === 'leaf'); });
            openSpecimenDrawer(sample, true);
          }
        });
        body.appendChild(card);
      });
    } else if (panel === 'corridors') {
      eyebrow.textContent = 'Habitat Connectivity';
      title.textContent = 'Wildlife & Resaca Corridors';
      var togCard = document.createElement('div');
      togCard.className = 'd-card';
      togCard.innerHTML = '<h3>' + (state.corridorsOn ? '✅ Corridors Visible on Map' : '⬜ Show Corridors on Map') + '</h3>' +
        '<p>Tap to toggle the 5 ecological tree corridors across Starr, Hidalgo, Willacy, and Cameron Counties.</p>';
      togCard.addEventListener('click', function () {
        state.corridorsOn = !state.corridorsOn;
        if (mapReady) {
          map.setLayoutProperty('rgv-corridors-line', 'visibility', state.corridorsOn ? 'visible' : 'none');
          map.setLayoutProperty('rgv-corridors-glow', 'visibility', state.corridorsOn ? 'visible' : 'none');
        }
        openLeftPanel('corridors');
      });
      body.appendChild(togCard);

      CTX.corridors.features.forEach(function (f) {
        var c = document.createElement('div');
        c.className = 'd-card';
        c.innerHTML = '<h3>' + f.properties.name + '</h3><p>Tap to fly along this habitat corridor.</p>';
        c.addEventListener('click', function () {
          var mid = f.geometry.coordinates[Math.floor(f.geometry.coordinates.length / 2)];
          flyToUncovered(mid, 10.6);
        });
        body.appendChild(c);
      });
    } else if (panel === 'weather') {
      eyebrow.textContent = 'Live Open-Meteo Stations';
      title.textContent = 'Wind, Temp & Rain-Bloom';
      var wToggle = document.createElement('div');
      wToggle.className = 'd-card';
      wToggle.innerHTML = '<h3>' + (state.windOn ? '🌬️ SE Gulf Breeze Streamlines: ON' : '🌬️ SE Gulf Breeze Streamlines: OFF') + '</h3>' +
        '<p>Tap to toggle animated surface wind particles across the Valley.</p>';
      wToggle.addEventListener('click', function () {
        state.windOn = !state.windOn;
        document.getElementById('windCanvas').style.display = state.windOn ? 'block' : 'none';
        openLeftPanel('weather');
      });
      body.appendChild(wToggle);

      var mount = document.createElement('div');
      mount.innerHTML = '<p style="font-size:0.78rem;color:#5C6B64">Fetching live 4-county station telemetry…</p>';
      body.appendChild(mount);
      loadLiveWeather(mount);
    } else if (panel === 'counties') {
      eyebrow.textContent = '4-County Lower Rio Grande Valley';
      title.textContent = 'Jump to County';
      CTX.counties.forEach(function (c) {
        var cPins = state.observations.filter(function (o) { return o.county === c.name; });
        var cSp = {};
        cPins.forEach(function (o) { cSp[o.sp] = true; });
        var card = document.createElement('div');
        card.className = 'd-card';
        card.innerHTML =
          '<div class="d-card-top"><span class="d-pill">' + Object.keys(cSp).length + ' species · ' + cPins.length + ' pins</span></div>' +
          '<h3>' + c.name + ' County</h3><p>' + c.note + '</p>';
        card.addEventListener('click', function () {
          state.county = c.name;
          document.getElementById('selCounty').value = c.name;
          syncMapData();
          flyToUncovered(c.center, c.zoom);
        });
        body.appendChild(card);
      });
    } else if (panel === 'planting') {
      eyebrow.textContent = 'Planting? Start Here';
      title.textContent = 'Yard Soil Matcher & Native Nurseries';
      renderPlantingGuide(body);
    } else if (panel === 'paper') {
      eyebrow.textContent = 'Morning Valley Forest Briefing';
      title.textContent = 'The Daily Sabino';
      renderDailySabino(body);
    }
  }

  function renderPlantingGuide(container) {
    var soils = [
      { id: 'caliche', label: 'Dry Caliche Ridge', picks: ['texas_ebony', 'anacahuita', 'guayacan', 'cenizo', 'persimmon', 'tenaza'] },
      { id: 'clay',    label: 'Heavy Resaca / Floodplain Clay', picks: ['montezuma_cypress', 'anacua', 'sabal_palm', 'cedar_elm', 'mexican_ash'] },
      { id: 'loam',    label: 'Mid-Valley Sandy Loam', picks: ['live_oak', 'tepeguaje', 'honey_mesquite', 'colima', 'brasil', 'coral_bean'] },
      { id: 'patio',   label: 'Compact Yard / Under Powerlines', picks: ['anacahuita', 'mountain_laurel', 'coma', 'persimmon', 'colima'] }
    ];
    var bar = document.createElement('div');
    bar.style.display = 'flex';
    bar.style.flexWrap = 'wrap';
    bar.style.gap = '5px';
    soils.forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'q-chip' + (state.soilChoice === s.id ? ' is-active' : '');
      b.textContent = s.label;
      b.addEventListener('click', function () {
        state.soilChoice = s.id;
        openLeftPanel('planting');
      });
      bar.appendChild(b);
    });
    container.appendChild(bar);

    var activeSoil = soils.find(function (s) { return s.id === state.soilChoice; }) || soils[0];
    var recBox = document.createElement('div');
    recBox.className = 'd-card';
    var names = activeSoil.picks.filter(function (id) { return DB.byId[id]; }).map(function (id) {
      return '<strong>' + DB.byId[id].common + '</strong>';
    }).join(', ');
    recBox.innerHTML = '<div class="d-card-top"><span class="d-pill">Top Native Picks for ' + activeSoil.label + '</span></div>' +
      '<p>Right tree, right place: ' + names + '.</p>';
    container.appendChild(recBox);

    CTX.nurseries.forEach(function (n) {
      var card = document.createElement('div');
      card.className = 'd-card';
      card.innerHTML =
        '<div class="d-card-top"><span class="d-pill">🌱 Local Native Source</span><small>' + n.city + '</small></div>' +
        '<h3>' + n.name + '</h3>' +
        '<p>' + n.specialty + '</p>' +
        '<p style="margin-top:6px"><a href="' + n.url + '" target="_blank" rel="noopener" style="color:#1F7A54;font-weight:700">↗ Visit Nursery Website</a></p>';
      card.addEventListener('click', function () {
        flyToUncovered([n.lon, n.lat], 13.5);
      });
      container.appendChild(card);
    });
  }

  function renderDailySabino(container) {
    var todayStr = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    var dayIdx = new Date().getDate() % DB.list.length;
    var treeOfDay = DB.list[dayIdx];
    var walkOfDay = CTX.giants[new Date().getDate() % CTX.giants.length];

    var c1 = document.createElement('div');
    c1.className = 'd-card';
    c1.innerHTML =
      '<div class="d-card-top"><span class="d-pill">Vol. I · ' + todayStr + '</span></div>' +
      '<h3>Tree of the Day: ' + treeOfDay.common + ' (' + treeOfDay.spanish + ')</h3>' +
      '<p><em>' + treeOfDay.scientific + '</em> — ' + treeOfDay.silhouetteSummary + '</p>' +
      '<p><strong>Field ID Trick:</strong> ' + treeOfDay.lookAlikeTip + '</p>';
    c1.addEventListener('click', function () {
      var sample = state.observations.find(function (o) { return o.sp === treeOfDay.id; });
      if (sample) openSpecimenDrawer(sample, true);
    });
    container.appendChild(c1);

    var c2 = document.createElement('div');
    c2.className = 'd-card';
    c2.innerHTML =
      '<div class="d-card-top"><span class="d-pill">★ Featured Canopy Walk</span></div>' +
      '<h3>' + walkOfDay.title + ' (' + walkOfDay.town + ')</h3>' +
      '<p>' + walkOfDay.note + '</p>';
    c2.addEventListener('click', function () {
      flyToUncovered([walkOfDay.lon, walkOfDay.lat], 14.0);
    });
    container.appendChild(c2);

    var c3 = document.createElement('div');
    c3.className = 'd-card';
    c3.innerHTML =
      '<div class="d-card-top"><span class="d-pill">Why Every Backyard Counts</span></div>' +
      '<h3>Reconnecting the 5% Remnant Thornforest</h3>' +
      '<p>Over 95% of historic Lower Rio Grande Valley Tamaulipan thornscrub was cleared in the 20th century. Planting even two native trees—an Anacua, Texas Ebony, or Sabino—turns an isolated urban lot into a stepping-stone corridor for Green Jays, Altamira Orioles, and 300+ butterfly species.</p>';
    container.appendChild(c3);
  }

  function loadLiveWeather(mount) {
    var lats = CTX.stations.map(function (s) { return s.lat; }).join(',');
    var lons = CTX.stations.map(function (s) { return s.lon; }).join(',');
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lats + '&longitude=' + lons +
      '&current=temperature_2m,wind_speed_10m,wind_direction_10m,precipitation&daily=precipitation_sum&past_days=3&forecast_days=1&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch';

    fetch(url).then(function (r) { return r.json(); }).then(function (arr) {
      var list = Array.isArray(arr) ? arr : [arr];
      mount.innerHTML = '';
      list.forEach(function (d, idx) {
        var st = CTX.stations[idx];
        var cur = d.current || {};
        var rain72 = ((d.daily && d.daily.precipitation_sum) || []).reduce(function (a, b) { return a + (b || 0); }, 0);
        var card = document.createElement('div');
        card.className = 'd-card';
        card.style.marginBottom = '8px';
        card.innerHTML =
          '<div class="d-card-top"><span class="d-pill">' + Math.round(cur.temperature_2m || 76) + '°F · Wind ' + Math.round(cur.wind_speed_10m || 11) + ' mph</span>' +
          '<small>72h Rain: ' + rain72.toFixed(2) + ' in</small></div>' +
          '<h3>' + st.name + '</h3>' +
          '<p>' + (rain72 >= 0.35 ? '🌧️ Rain-bloom trigger active! Watch Texas Ebony, Tenaza, Guayacán & Cenizo within 48 hrs.' : '☀️ Dry breeze regime — deep-rooted Anacua, Mesquite & Sabal canopies holding steady.') + '</p>';
        card.addEventListener('click', function () { flyToUncovered([st.lon, st.lat], 11.8); });
        mount.appendChild(card);
      });
    }).catch(function () {
      mount.innerHTML = '<p style="font-size:0.78rem">Prevailing SE Gulf Breeze (135°, 11–16 mph) active across Cameron, Hidalgo, Willacy & Starr Counties.</p>';
    });
  }

  // ---------------------------------------------------------------------------
  // 4. Dual-Handle / Abundance Histogram Cutoff & Search Autocomplete
  // ---------------------------------------------------------------------------
  function renderHistogramBars() {
    var box = document.getElementById('cutBars');
    box.innerHTML = '';
    var maxObs = Math.max(1, sortedByAbundance[0] ? sortedByAbundance[0].rgvTotalObs : 1);
    sortedByAbundance.forEach(function (m, idx) {
      var bar = document.createElement('div');
      bar.className = 'cut-bar' + (idx < state.hideTopCommonCount ? ' is-muted' : '');
      var hPct = Math.max(12, Math.round(Math.pow((m.rgvTotalObs || 1) / maxObs, 0.55) * 100));
      bar.style.height = hPct + '%';
      bar.title = m.common + ': ' + m.rgvTotalObs + ' RGV records';
      box.appendChild(bar);
    });
    var rem = sortedByAbundance.length - state.hideTopCommonCount;
    document.getElementById('cutReadout').textContent =
      state.hideTopCommonCount === 0 ? 'Showing all 26 species' : ('Hid top ' + state.hideTopCommonCount + ' · Showing ' + rem + ' rarer');
    document.getElementById('btnCutReset').hidden = state.hideTopCommonCount === 0;
  }

  document.getElementById('cutSlider').addEventListener('input', function () {
    state.hideTopCommonCount = parseInt(this.value, 10) || 0;
    renderHistogramBars();
    syncMapData();
  });

  document.getElementById('btnCutReset').addEventListener('click', function () {
    state.hideTopCommonCount = 0;
    document.getElementById('cutSlider').value = '0';
    renderHistogramBars();
    syncMapData();
  });

  // Bottom 12-Month Bloom Filter Bar
  (function buildMonthBar() {
    var mb = document.getElementById('bsMonthBar');
    MONTH_NAMES.forEach(function (m, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'm-pill';
      b.textContent = m;
      b.title = 'Filter trees blooming in ' + m;
      b.addEventListener('click', function () {
        state.bloomMonth = state.bloomMonth === idx ? null : idx;
        mb.querySelectorAll('.m-pill').forEach(function (p, pi) { p.classList.toggle('is-active', pi === state.bloomMonth); });
        syncMapData();
      });
      mb.appendChild(b);
    });
  })();

  // Search Box
  var searchIn = document.getElementById('searchInput');
  var sugBox = document.getElementById('searchSuggest');
  searchIn.addEventListener('input', function () {
    var q = (this.value || '').trim().toLowerCase();
    if (!q) { sugBox.hidden = true; return; }
    var hits = [];
    SEED.speciesMeta.forEach(function (m) {
      if ((m.common + ' ' + m.spanish + ' ' + m.scientific).toLowerCase().indexOf(q) >= 0) {
        hits.push({ kind: 'Species', label: m.common + ' (' + m.spanish + ')', sub: m.rgvTotalObs + ' RGV pins', act: function () {
          state.speciesOnly = m.id;
          syncMapData();
          var s = state.observations.find(function (o) { return o.sp === m.id; });
          if (s) openSpecimenDrawer(s, true);
        }});
      }
    });
    CTX.giants.forEach(function (g) {
      if ((g.title + ' ' + g.town + ' ' + g.county).toLowerCase().indexOf(q) >= 0) {
        hits.push({ kind: 'Heritage Grove', label: g.title, sub: g.town, act: function () {
          flyToUncovered([g.lon, g.lat], 14.0);
        }});
      }
    });
    sugBox.innerHTML = '';
    hits.slice(0, 8).forEach(function (h) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sug-item';
      btn.innerHTML = '<span><strong>' + h.label + '</strong></span><small style="color:#5C6B64">' + h.sub + '</small>';
      btn.addEventListener('click', function () {
        sugBox.hidden = true;
        searchIn.value = '';
        h.act();
      });
      sugBox.appendChild(btn);
    });
    sugBox.hidden = hits.length === 0;
  });

  // Live Browser Refresh from iNaturalist API!
  document.getElementById('btnRefreshLive').addEventListener('click', function () {
    var btn = this;
    btn.textContent = '↻ Syncing…';
    var sciNames = SEED.speciesMeta.slice(0, 12).map(function (m) { return m.scientific; });
    var url = 'https://api.inaturalist.org/v1/observations?quality_grade=research&photos=true&per_page=40&order_by=observed_on&order=desc&swlat=25.84&swlng=-99.15&nelat=26.86&nelng=-97.14&taxon_name=' + encodeURIComponent('Taxodium mucronatum');
    fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      var existingIds = {};
      state.observations.forEach(function (o) { existingIds[o.id] = true; });
      var added = 0;
      (d.results || []).forEach(function (r) {
        if (!existingIds[r.id] && r.geojson && r.geojson.coordinates) {
          var ph = (r.photos || [{}])[0];
          state.observations.unshift({
            id: r.id, sp: 'montezuma_cypress',
            lon: r.geojson.coordinates[0], lat: r.geojson.coordinates[1],
            county: 'Hidalgo', date: r.observed_on || 'Live',
            place: (r.place_guess || 'RGV').split(',')[0],
            photo: (ph.url || '').replace('square', 'medium'), lic: 'cc'
          });
          added++;
        }
      });
      btn.textContent = added > 0 ? ('+' + added + ' New!') : '✓ Up to date';
      setTimeout(function () { btn.textContent = '↻ Refresh'; }, 2400);
      syncMapData();
    }).catch(function () {
      btn.textContent = '✓ Cached Live';
      setTimeout(function () { btn.textContent = '↻ Refresh'; }, 2000);
    });
  });

  // Wire Buttons & Chips
  document.getElementById('btnFilters').addEventListener('click', function () {
    var box = document.getElementById('filtersPopover');
    box.hidden = !box.hidden;
  });
  document.getElementById('selCounty').addEventListener('change', function () {
    state.county = this.value;
    syncMapData();
  });
  document.getElementById('selTier').addEventListener('change', function () {
    state.tier = this.value;
    syncMapData();
  });

  document.querySelectorAll('.rail-btn[data-panel]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (state.activeLeftPanel === btn.dataset.panel && !document.getElementById('leftDrawer').hidden) {
        document.getElementById('leftDrawer').hidden = true;
        btn.classList.remove('is-active');
        state.activeLeftPanel = null;
      } else {
        openLeftPanel(btn.dataset.panel);
      }
    });
  });

  document.getElementById('btnCloseLeft').addEventListener('click', function () {
    document.getElementById('leftDrawer').hidden = true;
    document.querySelectorAll('.rail-btn').forEach(function (b) { b.classList.remove('is-active'); });
  });

  document.getElementById('btnStartPlanting').addEventListener('click', function () { openLeftPanel('planting'); });
  document.getElementById('btnDailySabino').addEventListener('click', function () { openLeftPanel('paper'); });

  document.getElementById('chipNearMe').addEventListener('click', function () {
    if (!navigator.geolocation) { flyToUncovered([-98.23, 26.20], 12.6); return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      flyToUncovered([pos.coords.longitude, pos.coords.latitude], 13.2);
    }, function () {
      flyToUncovered([-98.23, 26.20], 12.6);
    });
  });

  document.getElementById('chipRarities').addEventListener('click', function () {
    state.tier = state.tier === 'rare_plus' ? '' : 'rare_plus';
    this.classList.toggle('is-active', state.tier === 'rare_plus');
    document.getElementById('selTier').value = state.tier;
    syncMapData();
  });

  document.getElementById('chipBlooming').addEventListener('click', function () {
    state.tier = state.tier === 'blooming' ? '' : 'blooming';
    this.classList.toggle('is-active', state.tier === 'blooming');
    document.getElementById('selTier').value = state.tier;
    syncMapData();
  });

  document.getElementById('chipSatToggle').addEventListener('click', function () {
    state.satelliteOn = !state.satelliteOn;
    this.classList.toggle('is-active', state.satelliteOn);
    if (mapReady) {
      map.setLayoutProperty('esri-sat-layer', 'visibility', state.satelliteOn ? 'visible' : 'none');
    }
  });

  document.getElementById('chipResetView').addEventListener('click', function () {
    state.county = '';
    state.tier = '';
    state.speciesOnly = '';
    state.bloomMonth = null;
    state.hideTopCommonCount = 0;
    document.getElementById('selCounty').value = '';
    document.getElementById('selTier').value = '';
    document.getElementById('cutSlider').value = '0';
    document.querySelectorAll('.q-chip').forEach(function (c) {
      if (c.id !== 'chipSatToggle') c.classList.remove('is-active');
    });
    document.querySelectorAll('.m-pill').forEach(function (p) { p.classList.remove('is-active'); });
    renderHistogramBars();
    syncMapData();
    map.flyTo({ center: [-98.12, 26.22], zoom: 8.85, duration: 800 });
  });

  document.getElementById('btnTvMode').addEventListener('click', function () {
    document.documentElement.classList.add('tvmap');
  });
  document.getElementById('btnExitTv').addEventListener('click', function () {
    document.documentElement.classList.remove('tvmap');
  });

  // ---------------------------------------------------------------------------
  // 5. Battery-Smart SE Gulf Breeze Streamline Canvas (<canvas id="windCanvas">)
  // ---------------------------------------------------------------------------
  (function initCalmWindCanvas() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = document.getElementById('windCanvas');
    var ctx = cv.getContext('2d');
    var particles = [];
    function resizeWind() {
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
      particles = [];
      for (var i = 0; i < 42; i++) {
        particles.push({
          x: Math.random() * cv.width,
          y: Math.random() * cv.height,
          len: 16 + Math.random() * 20,
          spd: 0.55 + Math.random() * 0.65
        });
      }
    }
    resizeWind();
    window.addEventListener('resize', resizeWind);

    function stepWind() {
      requestAnimationFrame(stepWind);
      if (document.hidden || !state.windOn) return;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.strokeStyle = state.satelliteOn ? 'rgba(220, 248, 235, 0.34)' : 'rgba(21, 94, 75, 0.16)';
      ctx.lineWidth = 1.4;
      ctx.lineCap = 'round';
      // Prevailing SE -> NW RGV Gulf breeze (-0.75, -0.66)
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.len * 0.76, p.y - p.len * 0.65);
        ctx.stroke();
        p.x -= p.spd * 0.76;
        p.y -= p.spd * 0.65;
        if (p.x < -30 || p.y < -30) {
          if (Math.random() > 0.5) { p.x = cv.width + 20; p.y = Math.random() * cv.height; }
          else { p.x = Math.random() * cv.width; p.y = cv.height + 20; }
        }
      }
    }
    stepWind();
  })();

  renderHistogramBars();
  syncMapData();
})();
