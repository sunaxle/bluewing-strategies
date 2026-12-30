/**
 * RGVTreeMap — Heritage Giants, Ecological Corridors & Native RGV Nurseries
 * 100% Independent Public Natural History Dataset (Cameron, Hidalgo, Starr, Willacy Counties)
 */
(function (window) {
  'use strict';

  var HERITAGE_GIANTS = [
    {
      id: 'giant_abram_sabino',
      title: 'Abram Heritage Montezuma Bald Cypress',
      sp: 'montezuma_cypress',
      county: 'Hidalgo',
      town: 'Abram / Mission',
      lat: 26.1978,
      lon: -98.4115,
      badge: '900+ Yr Historic Lineage',
      note: 'Monumental Rio Grande floodplain Ahuehuete remnant along the historic military road west of Mission—one of the oldest living trees in Texas.'
    },
    {
      id: 'giant_sabal_sanctuary',
      title: 'Sabal Palm Sanctuary Old-Growth Forest',
      sp: 'sabal_palm',
      county: 'Cameron',
      town: 'Brownsville',
      lat: 25.8514,
      lon: -97.4178,
      badge: 'Last Old-Growth Palm Jungle',
      note: '557-acre remnant of the original 40,000-acre Rio Grande delta Sabal mexicana palm forest teamed with old-growth Tepeguaje and Texas Ebony.'
    },
    {
      id: 'giant_santa_ana_ebony',
      title: 'Santa Ana NWR Ancient Ebony & Anacua Motte',
      sp: 'texas_ebony',
      county: 'Hidalgo',
      town: 'Alamo',
      lat: 26.0784,
      lon: -98.1345,
      badge: '2,088-Acre Jewel of the Valley',
      note: 'Cathedral canopy of Spanish-moss-draped Cedar Elm, Anacua, and centuries-old Texas Ebony along historic Rio Grande oxbow resacas.'
    },
    {
      id: 'giant_falcon_barreta',
      title: 'Starr County Caliche Ridge Barreta Stand',
      sp: 'barreta',
      county: 'Starr',
      town: 'Roma / Salineno',
      lat: 26.4982,
      lon: -99.0764,
      badge: 'Mega-Rare U.S. Periphery',
      note: 'Rare U.S. foothold of Helietta parvifolia (citrus family) clinging to high gravel-caliche bluffs overlooking the Rio Grande.'
    },
    {
      id: 'giant_resaca_esenbeckia',
      title: 'Cameron Resaca Runyon’s Esenbeckia Relics',
      sp: 'esenbeckia',
      county: 'Cameron',
      town: 'Los Fresnos / Brownsville',
      lat: 26.0065,
      lon: -97.5262,
      badge: 'Critically Imperiled RGV Endemic',
      note: 'One of the rarest native trees in North America (Esenbeckia runyonii — Limoncillo), restricted in the U.S. solely to Cameron County resaca banks.'
    },
    {
      id: 'giant_quinta_thornforest',
      title: 'Quinta Mazatlán Urban Thornforest Sanctuary',
      sp: 'anacua',
      county: 'Hidalgo',
      town: 'McAllen',
      lat: 26.1811,
      lon: -98.2464,
      badge: '19+ Indigenous Tree Trail',
      note: 'Intact urban Tamaulipan thornforest housing side-by-side mature specimens of Anacua, Texas Ebony, Tepeguaje, Guayacán, Coma, Colima, and Brasil.'
    },
    {
      id: 'giant_estero_cypress',
      title: 'Estero Llano Grande Montezuma Cypress Boardwalk',
      sp: 'montezuma_cypress',
      county: 'Hidalgo',
      town: 'Weslaco',
      lat: 26.1264,
      lon: -97.9585,
      badge: 'Mid-Valley Riparian Grove',
      note: 'Towering Taxodium mucronatum grove shading shallow wetlands and Arroyo Colorado tributaries in southern Weslaco.'
    },
    {
      id: 'giant_bentsen_tepeguaje',
      title: 'Bentsen-RGV State Park Resaca Woodland',
      sp: 'tepeguaje',
      county: 'Hidalgo',
      town: 'Mission',
      lat: 26.1736,
      lon: -98.3831,
      badge: '587-Acre Floodplain Forest',
      note: 'High-canopy Tepeguaje, Cedar Elm, Mexican Ash, and Sugar Hackberry gallery forest curving around LaParita and Resaca Vieja.'
    },
    {
      id: 'giant_loma_coma_guayacan',
      title: 'Laguna Atascosa Clay Loma Coma & Guayacán',
      sp: 'coma',
      county: 'Cameron',
      town: 'Rio Hondo / Laguna Vista',
      lat: 26.2286,
      lon: -97.3485,
      badge: 'Coastal Wind-Sculpted Lomas',
      note: 'Ancient wind-sheared clay-dune brush islands ("lomas") preserving dense gnarled Guayacán, Coma, Texas Ebony, and Colima.'
    },
    {
      id: 'giant_willacy_oak_motte',
      title: 'Willacy Sand-Sheet Live Oak Motte Corridor',
      sp: 'live_oak',
      county: 'Willacy',
      town: 'Raymondville / Norias',
      lat: 26.5820,
      lon: -97.7640,
      badge: 'South Texas Sand Sheet',
      note: 'Deep eolian sand-sheet mottes of broad evergreen Quercus virginiana providing vital migratory songbird fallout shelter.'
    }
  ];

  var CORRIDORS_GEOJSON = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'Lower Rio Grande Riparian Wildlife Corridor', kind: 'riparian', color: '#1E8E68' },
        geometry: {
          type: 'LineString',
          coordinates: [
            [-99.165, 26.545], [-99.015, 26.405], [-98.825, 26.365], [-98.580, 26.250],
            [-98.385, 26.165], [-98.240, 26.095], [-98.134, 26.078], [-97.940, 26.062],
            [-97.745, 26.038], [-97.530, 25.925], [-97.418, 25.852], [-97.155, 25.955]
          ]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Arroyo Colorado & Mid-Valley Resaca Chain', kind: 'resaca', color: '#2B8CBE' },
        geometry: {
          type: 'LineString',
          coordinates: [
            [-98.165, 26.145], [-98.055, 26.158], [-97.958, 26.126], [-97.895, 26.148],
            [-97.765, 26.185], [-97.675, 26.192], [-97.520, 26.265], [-97.345, 26.335]
          ]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Cameron Delta Resaca de la Palma & Lozano Oxbow Belt', kind: 'resaca', color: '#2B8CBE' },
        geometry: {
          type: 'LineString',
          coordinates: [
            [-97.645, 26.025], [-97.562, 25.988], [-97.515, 25.952], [-97.475, 25.915], [-97.415, 25.898]
          ]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Starr Gravel-Caliche Thornscrub Escarpment', kind: 'thornscrub', color: '#C67D24' },
        geometry: {
          type: 'LineString',
          coordinates: [
            [-99.135, 26.615], [-98.985, 26.475], [-98.815, 26.410], [-98.610, 26.325]
          ]
        }
      },
      {
        type: 'Feature',
        properties: { name: 'Northern Hidalgo & Willacy Live Oak Sand Sheet Edge', kind: 'sandsheet', color: '#6A994E' },
        geometry: {
          type: 'LineString',
          coordinates: [
            [-98.420, 26.585], [-98.180, 26.605], [-97.920, 26.595], [-97.720, 26.575], [-97.480, 26.545]
          ]
        }
      }
    ]
  };

  var NATIVE_NURSERIES = [
    {
      name: "Heep's LRGV Native Plant Nursery",
      city: 'Harlingen (Cameron Co.)',
      lat: 26.1745,
      lon: -97.7215,
      specialty: '100% locally wild-sourced RGV native trees & thornscrub species (Montezuma Cypress, Texas Ebony, Anacua, Guayacán, Coma, Colima, Barreta, Sabal Palm).',
      bestFor: ['caliche', 'clay', 'loam', 'patio'],
      url: 'https://www.heepsnursery.com/'
    },
    {
      name: 'Valley Nature Center Native Plant Nursery',
      city: 'Weslaco (Mid-Valley)',
      lat: 26.1568,
      lon: -97.9845,
      specialty: 'Mid-Valley native butterfly/bird understory & thornscrub saplings inside Gibson Park.',
      bestFor: ['loam', 'patio', 'clay'],
      url: 'https://valleynaturecenter.org/'
    },
    {
      name: 'National Butterfly Center Native Nursery',
      city: 'Mission (Hidalgo Co.)',
      lat: 26.1762,
      lon: -98.3665,
      specialty: 'Host trees & nectar shrubs for RGV butterflies (Colima, Wafer Ash, Tenaza, Anacahuita, Retama, Brasil).',
      bestFor: ['caliche', 'loam', 'patio'],
      url: 'https://www.nationalbutterflycenter.org/'
    },
    {
      name: 'Native Plant Project (RGV Handbooks & Seasonal Sales)',
      city: 'San Juan / McAllen',
      lat: 26.1890,
      lon: -98.1550,
      specialty: 'Publishers of "Trees of the Lower Rio Grande Valley" and regional native landscaping guides.',
      bestFor: ['caliche', 'clay', 'loam', 'patio'],
      url: 'https://nativeplantproject.com/'
    }
  ];

  var COUNTIES = [
    { name: 'Hidalgo', center: [-98.21, 26.28], zoom: 9.8, note: 'Santa Ana NWR, Bentsen, Quinta Mazatlán, Estero Llano Grande & Northern Sand Sheet' },
    { name: 'Cameron', center: [-97.54, 26.06], zoom: 9.9, note: 'Sabal Palm Sanctuary, Resaca de la Palma, Laguna Atascosa Lomas & Runyon’s Esenbeckia' },
    { name: 'Starr',   center: [-98.84, 26.47], zoom: 9.7, note: 'Roma Bluffs, Falcon Thornscrub Escarpment, Barreta, Guayacán & Zapata/Starr Rarities' },
    { name: 'Willacy', center: [-97.68, 26.49], zoom: 9.9, note: 'Coastal Sand-Sheet Live Oak Mottes, Mesquite Savannas & East Foundation Rangelands' }
  ];

  var WEATHER_STATIONS = [
    { name: 'McAllen',         lat: 26.176, lon: -98.239 },
    { name: 'Weslaco',         lat: 26.159, lon: -97.991 },
    { name: 'Brownsville',     lat: 25.906, lon: -97.426 },
    { name: 'Harlingen',       lat: 26.228, lon: -97.654 },
    { name: 'Rio Grande City', lat: 26.379, lon: -98.820 },
    { name: 'Raymondville',    lat: 26.481, lon: -97.783 }
  ];

  window.RGV_TREE_MAP_CONTEXT = {
    giants: HERITAGE_GIANTS,
    corridors: CORRIDORS_GEOJSON,
    nurseries: NATIVE_NURSERIES,
    counties: COUNTIES,
    stations: WEATHER_STATIONS
  };
})(window);
