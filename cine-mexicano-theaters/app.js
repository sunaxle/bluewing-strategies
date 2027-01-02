/* ==========================================================================
   Cartografía del Cine Mexicano en EE. UU. (1920–1960)
   Interactive Historical WebGIS & QGIS Collaboration Workbench
   ========================================================================== */

(function () {
  "use strict";

  const TOTAL_DIRECTORY_TARGET = 872;
  const RENE_BASELINE_COUNT = 91;

  const STATUS_META = {
    "Standing - Active Venue": {
      cls: "status-active",
      glyph: "glyph-active",
      color: "#D99B26",
      stroke: "#FFF8EB",
      shape: "circle"
    },
    "Standing - Restored / Repurposed": {
      cls: "status-restored",
      glyph: "glyph-restored",
      color: "#1E7A5F",
      stroke: "#F6F1E7",
      shape: "diamond"
    },
    "Demolished / Lost": {
      cls: "status-demolished",
      glyph: "glyph-demolished",
      color: "#B83227",
      stroke: "#F6F1E7",
      shape: "cross"
    },
    "Needs Aerial / Field Verification": {
      cls: "status-verify",
      glyph: "glyph-verify",
      color: "#7D6E5D",
      stroke: "#F6F1E7",
      shape: "square"
    }
  };

  const REGION_MATCHERS = {
    all: () => true,
    rgv: (p) =>
      Boolean(p.is_rgv) ||
      String(p.county_or_region || "").includes("Rio Grande Valley") ||
      ["Harlingen", "Brownsville", "McAllen", "Edinburg", "San Juan", "Mission", "San Benito", "Weslaco", "Pharr", "Donna", "Mercedes", "Elsa", "Raymondville", "Rio Grande City", "Roma"].includes(p.city),
    "central-tx": (p) =>
      ["San Antonio", "Austin", "Corpus Christi", "Natalia", "Seguin", "Kingsville", "Alice", "Victoria", "Beeville", "Houston", "Dallas", "Fort Worth", "Galveston", "Waco"].includes(p.city),
    "west-tx": (p) =>
      ["El Paso", "Laredo", "Del Rio", "Eagle Pass", "Alpine", "Lubbock", "Amarillo", "Crystal City", "Uvalde", "Pecos", "Odessa", "Midland", "San Angelo"].includes(p.city),
    ca: (p) => ["CA", "CALIFORNIA"].includes(String(p.state_abbr || p.state || "").toUpperCase()),
    national: (p) => !["TX", "TEXAS", "CA", "CALIFORNIA"].includes(String(p.state_abbr || p.state || "").toUpperCase())
  };

  const state = {
    seedFeatures: [],
    importedFeatures: [],
    filteredFeatures: [],
    selectedId: "AG-001",
    region: "all",
    status: "all",
    distributor: "all",
    era: "all",
    search: "",
    sort: "id",
    basemap: "dark",
    tab: "directory"
  };

  let map = null;
  let tileLayers = {};
  let markersLayer = null;
  const markerById = new Map();

  /* ------------------------------------------------------------------------
     DOM REFERENCES
     ------------------------------------------------------------------------ */
  const el = {
    headerTally: document.getElementById("header-tally"),
    btnCopyLink: document.getElementById("btn-copy-link"),
    copyLinkLabel: document.getElementById("copy-link-label"),
    cursorCoords: document.getElementById("cursor-coords"),
    zoomReadout: document.getElementById("map-zoom-readout"),
    countAll: document.getElementById("count-all"),
    countRgv: document.getElementById("count-rgv"),
    legActive: document.getElementById("leg-active"),
    legRestored: document.getElementById("leg-restored"),
    legDemolished: document.getElementById("leg-demolished"),
    legVerify: document.getElementById("leg-verify"),
    legImported: document.getElementById("leg-imported"),
    legendImportedRow: document.getElementById("legend-imported-row"),
    progressTotal: document.getElementById("progress-mapped-total"),
    segSeed: document.getElementById("seg-seed"),
    segImported: document.getElementById("seg-imported"),
    progressQueuedLabel: document.getElementById("progress-queued-label"),
    filterSearch: document.getElementById("filter-search"),
    filterStatus: document.getElementById("filter-status"),
    filterDist: document.getElementById("filter-distributor"),
    filterEra: document.getElementById("filter-era"),
    sortSelect: document.getElementById("sort-select"),
    btnResetFilters: document.getElementById("btn-reset-filters"),
    visibleCountLabel: document.getElementById("visible-count-label"),
    dossierBlock: document.getElementById("dossier-block"),
    btnCloseDossier: document.getElementById("btn-close-dossier"),
    dosId: document.getElementById("dos-id"),
    dosPrecision: document.getElementById("dos-precision"),
    dosTitle: document.getElementById("dos-title"),
    dosAlt: document.getElementById("dos-alt"),
    dosStatus: document.getElementById("dos-status"),
    dosEra: document.getElementById("dos-era"),
    dosAddress: document.getElementById("dos-address"),
    dosRegion: document.getElementById("dos-region"),
    dosCoords: document.getElementById("dos-coords"),
    dosCircuit: document.getElementById("dos-circuit"),
    dosDist: document.getElementById("dos-dist"),
    dosSeats: document.getElementById("dos-seats"),
    dosNotes: document.getElementById("dos-notes"),
    dosRef: document.getElementById("dos-ref"),
    btnZoomSatellite: document.getElementById("btn-zoom-satellite"),
    btnStreetView: document.getElementById("btn-street-view"),
    btnCopyCoords: document.getElementById("btn-copy-coords"),
    theaterList: document.getElementById("theater-list"),
    exportCountAll: document.getElementById("export-count-all"),
    exportCountFiltered: document.getElementById("export-count-filtered"),
    btnDlGeojson: document.getElementById("btn-dl-geojson"),
    btnDlCsv: document.getElementById("btn-dl-csv"),
    dropzone: document.getElementById("dropzone"),
    fileInput: document.getElementById("file-input"),
    btnSampleCsv: document.getElementById("btn-sample-csv"),
    btnClearImported: document.getElementById("btn-clear-imported"),
    importFeedback: document.getElementById("import-feedback")
  };

  /* ------------------------------------------------------------------------
     INITIALIZATION
     ------------------------------------------------------------------------ */
  async function init() {
    readUrlParams();
    await loadSeedGeoJSON();
    initMap();
    bindUI();
    applyTab(state.tab, false);
    applyBasemap(state.basemap, false);
    refreshView(true);
  }

  async function loadSeedGeoJSON() {
    if (window.CINE_THEATERS_GEOJSON && Array.isArray(window.CINE_THEATERS_GEOJSON.features)) {
      state.seedFeatures = window.CINE_THEATERS_GEOJSON.features.map((f) => normalizeFeature(f, false));
      return;
    }
    try {
      const resp = await fetch("data/theaters_seed.geojson");
      if (resp.ok) {
        const fc = await resp.json();
        state.seedFeatures = (fc.features || []).map((f) => normalizeFeature(f, false));
      }
    } catch (err) {
      console.error("Could not load theaters_seed.geojson:", err);
    }
  }

  function normalizeFeature(feature, isImported) {
    const props = Object.assign({}, feature.properties || {});
    let lon = Number(props.lon);
    let lat = Number(props.lat);
    if (feature.geometry && Array.isArray(feature.geometry.coordinates)) {
      const coords = feature.geometry.coordinates;
      if (feature.geometry.type === "Point") {
        lon = Number(coords[0]);
        lat = Number(coords[1]);
      } else if (feature.geometry.type === "Polygon" && Array.isArray(coords[0]) && coords[0].length) {
        const ring = coords[0];
        lon = ring.reduce((acc, pt) => acc + Number(pt[0]), 0) / ring.length;
        lat = ring.reduce((acc, pt) => acc + Number(pt[1]), 0) / ring.length;
      }
    }

    const cleanProps = Object.assign({}, props, {
      theater_id: props.theater_id || (isImported ? "IMP-" + Math.random().toString(36).slice(2, 6).toUpperCase() : "AG-000"),
      theater_name: props.theater_name || "Unnamed Theater",
      alt_names: props.alt_names || "",
      street_address: props.street_address || props.address || "Main St / Downtown (Unnumbered)",
      city: props.city || "",
      county_or_region: props.county_or_region || "",
      state: props.state || "",
      state_abbr: props.state_abbr || props.state || "",
      lat: roundCoord(lat),
      lon: roundCoord(lon),
      precision_tier: props.precision_tier || props.geocode_precision || (isImported ? "USER_IMPORTED" : "TOWN_MAIN_ST_BASELINE"),
      geocode_precision: props.geocode_precision || props.precision_tier || (isImported ? "USER_IMPORTED" : "TOWN_MAIN_ST_BASELINE"),
      year_opened: props.year_opened !== undefined && props.year_opened !== "" && props.year_opened !== null
        ? Number(props.year_opened) || props.year_opened
        : null,
      active_era: props.active_era || (props.showing_mexican_films_since ? `Since ${props.showing_mexican_films_since}` : "1920-1960 Era"),
      seat_capacity: props.seat_capacity !== undefined && props.seat_capacity !== "" && props.seat_capacity !== null
        ? Number(props.seat_capacity) || null
        : null,
      circuit_or_operator: props.circuit_or_operator || props.owner || "Independent Exhibitor",
      primary_distributor: props.primary_distributor || props.owner || "Independent / Regional",
      building_status_2026: normalizeStatus(props.building_status_2026),
      book_page_ref: props.book_page_ref || (isImported ? "Imported Local QGIS Layer" : "Agrasánchez (2006) Appendix"),
      source_collection: props.source_collection || (isImported ? "Imported User Layer (Browser Merge)" : "872-Theater Atlas v2.0"),
      historical_notes: props.historical_notes || "",
      _isImported: Boolean(isImported)
    });

    return {
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [cleanProps.lon, cleanProps.lat]
      },
      properties: cleanProps
    };
  }

  function normalizeStatus(raw) {
    const val = String(raw || "").trim();
    if (STATUS_META[val]) return val;
    const low = val.toLowerCase();
    if (low.includes("active")) return "Standing - Active Venue";
    if (low.includes("restor") || low.includes("repurpos") || low.includes("standing")) return "Standing - Restored / Repurposed";
    if (low.includes("demolish") || low.includes("lost") || low.includes("razed")) return "Demolished / Lost";
    return "Needs Aerial / Field Verification";
  }

  function roundCoord(n) {
    return Number.isFinite(n) ? Math.round(n * 1e6) / 1e6 : 0;
  }

  /* ------------------------------------------------------------------------
     LEAFLET MAP & BASEMAPS
     ------------------------------------------------------------------------ */
  let canvasRenderer = null;

  function initMap() {
    canvasRenderer = L.canvas({ padding: 0.5 });
    map = L.map("map", {
      center: [32.5, -99.5],
      zoom: 5,
      maxZoom: 19,
      minZoom: 3,
      zoomControl: true,
      preferCanvas: true
    });

    tileLayers = {
      dark: L.layerGroup([
        L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
          attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
          maxZoom: 19,
          maxNativeZoom: 16
        }),
        L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 19,
          maxNativeZoom: 16
        })
      ]),
      paper: L.layerGroup([
        L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
          attribution: "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ",
          maxZoom: 19,
          maxNativeZoom: 16
        }),
        L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 19,
          maxNativeZoom: 16
        })
      ]),
      satellite: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics",
        maxZoom: 19,
        maxNativeZoom: 19
      })
    };

    markersLayer = L.layerGroup().addTo(map);

    map.on("mousemove", (e) => {
      if (el.cursorCoords) {
        el.cursorCoords.textContent = `${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)}`;
      }
    });

    map.on("zoomend", () => {
      if (el.zoomReadout) {
        el.zoomReadout.textContent = `z${map.getZoom()}`;
      }
    });
  }

  function applyBasemap(key, syncUrl = true) {
    if (!tileLayers[key]) key = "dark";
    state.basemap = key;

    Object.values(tileLayers).forEach((layer) => {
      if (map.hasLayer(layer)) map.removeLayer(layer);
    });
    tileLayers[key].addTo(map);

    const container = map.getContainer();
    container.classList.toggle("is-dark-basemap", key === "dark");
    container.classList.toggle("is-paper-basemap", key === "paper");

    document.querySelectorAll(".basemap-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.basemap === key);
    });

    if (syncUrl) writeUrlParams();
  }

  function buildMarkerSvg(status, isImported, isSelected) {
    const meta = STATUS_META[status] || STATUS_META["Needs Aerial / Field Verification"];
    const fill = isImported ? "#3FA9C9" : meta.color;
    const stroke = isSelected ? "#FFFFFF" : meta.stroke;
    const ring = isSelected
      ? `<circle cx="12" cy="12" r="10.5" fill="none" stroke="#D99B26" stroke-width="1.8" stroke-dasharray="3 2"/>`
      : isImported
        ? `<circle cx="12" cy="12" r="9.5" fill="none" stroke="#3FA9C9" stroke-width="1.3" opacity="0.85"/>`
        : "";

    let shapeSvg = "";
    if (meta.shape === "diamond") {
      shapeSvg = `<polygon points="12,5 19,12 12,19 5,12" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
    } else if (meta.shape === "cross") {
      shapeSvg = `
        <circle cx="12" cy="12" r="6" fill="rgba(184,50,39,0.28)" stroke="${fill}" stroke-width="1.8"/>
        <line x1="9" y1="9" x2="15" y2="15" stroke="${stroke}" stroke-width="1.5"/>
        <line x1="15" y1="9" x2="9" y2="15" stroke="${stroke}" stroke-width="1.5"/>
      `;
    } else if (meta.shape === "square") {
      shapeSvg = `<rect x="6.5" y="6.5" width="11" height="11" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
    } else {
      shapeSvg = `
        <circle cx="12" cy="12" r="6.5" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>
        <circle cx="12" cy="12" r="2.1" fill="#161311"/>
      `;
    }

    return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${ring}${shapeSvg}</svg>`;
  }

  /* ------------------------------------------------------------------------
     FILTERING, SORTING & RENDERING
     ------------------------------------------------------------------------ */
  function allFeatures() {
    return state.seedFeatures.concat(state.importedFeatures);
  }

  function refreshView(fitRegionBounds = false) {
    const combined = allFeatures();
    const regionFn = REGION_MATCHERS[state.region] || REGION_MATCHERS.all;
    const query = state.search.trim().toLowerCase();

    const filtered = combined.filter((feat) => {
      const p = feat.properties;
      if (!regionFn(p)) return false;

      if (state.status !== "all") {
        if (state.status === "TIER:RENE_VERIFIED" && p.precision_tier !== "RENE_VERIFIED") return false;
        else if (state.status === "TIER:CORROBORATED" && !["AI_STOREFRONT_CORROBORATED", "STREET_ADDRESS_GEOCODED"].includes(p.precision_tier)) return false;
        else if (state.status === "TIER:DRIVE_IN" && !p.is_drive_in) return false;
        else if (state.status === "TIER:GHOST_MINING" && !p.is_ghost_or_mining_town) return false;
        else if (state.status === "TIER:BASELINE" && p.precision_tier !== "TOWN_MAIN_ST_BASELINE") return false;
        else if (!state.status.startsWith("TIER:") && p.building_status_2026 !== state.status) return false;
      }

      if (state.distributor !== "all") {
        const haystack = `${p.primary_distributor} ${p.circuit_or_operator} ${p.owner || ""} ${p.theater_name}`.toLowerCase();
        if (!haystack.includes(state.distributor.toLowerCase())) return false;
      }

      if (state.era !== "all") {
        const yr = parseInt(p.year_opened, 10);
        if (!Number.isFinite(yr)) return false;
        if (state.era === "pre-1930" && yr >= 1930) return false;
        if (state.era === "1930s" && (yr < 1930 || yr > 1939)) return false;
        if (state.era === "1940s" && (yr < 1940 || yr > 1949)) return false;
        if (state.era === "1950s" && yr < 1950) return false;
      }

      if (query) {
        const searchBlob = [
          p.theater_id,
          p.theater_name,
          p.alt_names,
          p.street_address,
          p.city,
          p.county_or_region,
          p.state,
          p.circuit_or_operator,
          p.primary_distributor,
          p.historical_notes
        ].join(" ").toLowerCase();
        if (!searchBlob.includes(query)) return false;
      }

      return true;
    });

    filtered.sort((a, b) => compareFeatures(a, b, state.sort));
    state.filteredFeatures = filtered;

    if (state.selectedId && !filtered.some((f) => f.properties.theater_id === state.selectedId)) {
      if (filtered.length > 0) {
        state.selectedId = filtered[0].properties.theater_id;
      }
    }

    renderCounts(combined, filtered);
    renderMarkers(filtered);
    renderList(filtered);
    renderDossier();

    if (fitRegionBounds) {
      zoomToFeatures(filtered);
    }

    writeUrlParams();
  }

  function compareFeatures(a, b, sortKey) {
    const pa = a.properties;
    const pb = b.properties;
    if (sortKey === "year") {
      const ya = parseInt(pa.year_opened, 10) || 9999;
      const yb = parseInt(pb.year_opened, 10) || 9999;
      return ya - yb || pa.theater_name.localeCompare(pb.theater_name);
    }
    if (sortKey === "name") {
      return pa.theater_name.localeCompare(pb.theater_name);
    }
    if (sortKey === "city") {
      return pa.city.localeCompare(pb.city) || pa.theater_name.localeCompare(pb.theater_name);
    }
    return pa.theater_id.localeCompare(pb.theater_id);
  }

  function renderCounts(combined, filtered) {
    const seedCount = state.seedFeatures.length;
    const impCount = state.importedFeatures.length;
    const totalLoaded = combined.length;
    const rgvCount = combined.filter((f) => REGION_MATCHERS.rgv(f.properties)).length;

    if (el.countAll) el.countAll.textContent = String(totalLoaded);
    if (el.countRgv) el.countRgv.textContent = String(rgvCount);
    if (el.headerTally) {
      el.headerTally.textContent = impCount > 0
        ? `${seedCount} Atlas + ${impCount} Imported`
        : `${seedCount} / ${TOTAL_DIRECTORY_TARGET} Plotted`;
    }

    if (el.visibleCountLabel) {
      el.visibleCountLabel.innerHTML = `Showing <strong>${filtered.length}</strong> of ${totalLoaded} theaters`;
    }
    if (el.exportCountAll) el.exportCountAll.textContent = String(totalLoaded);
    if (el.exportCountFiltered) el.exportCountFiltered.textContent = String(filtered.length);

    const anyFilter = state.region !== "all" || state.status !== "all" || state.distributor !== "all" || state.era !== "all" || state.search.trim() !== "";
    el.btnResetFilters.classList.toggle("is-hidden", !anyFilter);

    // Legend live counts
    const counts = {
      active: 0,
      restored: 0,
      demolished: 0,
      verify: 0,
      imported: 0
    };
    filtered.forEach((f) => {
      const p = f.properties;
      if (p._isImported) counts.imported += 1;
      if (p.building_status_2026 === "Standing - Active Venue") counts.active += 1;
      else if (p.building_status_2026 === "Standing - Restored / Repurposed") counts.restored += 1;
      else if (p.building_status_2026 === "Demolished / Lost") counts.demolished += 1;
      else counts.verify += 1;
    });
    el.legActive.textContent = String(counts.active);
    el.legRestored.textContent = String(counts.restored);
    el.legDemolished.textContent = String(counts.demolished);
    el.legVerify.textContent = String(counts.verify);
    el.legImported.textContent = String(counts.imported);
    el.legendImportedRow.classList.toggle("is-hidden", impCount === 0);

    const reneCnt = combined.filter((f) => f.properties.precision_tier === "RENE_VERIFIED").length;
    const corrCnt = combined.filter((f) => ["AI_STOREFRONT_CORROBORATED", "STREET_ADDRESS_GEOCODED"].includes(f.properties.precision_tier)).length;
    const baseCnt = Math.max(0, totalLoaded - reneCnt - corrCnt);
    el.progressTotal.textContent = String(totalLoaded);
    const segRene = document.getElementById("seg-rene");
    const capRene = document.getElementById("cap-rene");
    const capCorr = document.getElementById("cap-corr");
    if (segRene) segRene.style.width = `${((reneCnt / Math.max(1, totalLoaded)) * 100).toFixed(1)}%`;
    el.segSeed.style.width = `${((corrCnt / Math.max(1, totalLoaded)) * 100).toFixed(1)}%`;
    el.segImported.style.width = `${((baseCnt / Math.max(1, totalLoaded)) * 100).toFixed(1)}%`;
    if (capRene) capRene.textContent = `${reneCnt} René verified`;
    if (capCorr) capCorr.textContent = `${corrCnt} street/storefront`;
    el.progressQueuedLabel.textContent = `${baseCnt} town baselines`;
  }

  function renderMarkers(features) {
    markersLayer.clearLayers();
    markerById.clear();

    features.forEach((feat) => {
      const p = feat.properties;
      if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon)) return;
      const isSelected = p.theater_id === state.selectedId;
      let fill = "#8E9AAF";
      if (p._isImported) fill = "#3FA9C9";
      else if (p.building_status_2026 === "Standing - Active Venue") fill = "#D99B26";
      else if (p.building_status_2026 === "Standing - Restored / Repurposed") fill = "#1E7A5F";
      else if (p.building_status_2026 === "Demolished / Lost") fill = "#B83227";
      else if (p.is_drive_in) fill = "#E76F51";
      else if (p.precision_tier === "RENE_VERIFIED") fill = "#D99B26";
      else if (["AI_STOREFRONT_CORROBORATED", "STREET_ADDRESS_GEOCODED"].includes(p.precision_tier)) fill = "#2A9D8F";

      const marker = L.circleMarker([p.lat, p.lon], {
        renderer: canvasRenderer,
        radius: isSelected ? 9.5 : (p.precision_tier === "RENE_VERIFIED" ? 6.5 : 5.2),
        fillColor: fill,
        fillOpacity: isSelected ? 1.0 : 0.88,
        color: isSelected ? "#FFFFFF" : "#FFF8EB",
        weight: isSelected ? 2.6 : (p.precision_tier === "RENE_VERIFIED" ? 1.7 : 1.0)
      });
      const yrLabel = p.year_opened ? ` (Since ${p.year_opened})` : "";
      marker.bindTooltip(`<strong>${escapeHtml(p.theater_name)}</strong>${yrLabel}<br>${escapeHtml(p.city)}, ${escapeHtml(p.state)} · ${escapeHtml(p.precision_tier)}`, {
        className: "cine-tooltip",
        direction: "top",
        offset: [0, -8]
      });

      marker.on("click", () => {
        selectTheater(p.theater_id, true);
      });

      marker.addTo(markersLayer);
      markerById.set(p.theater_id, marker);
    });
  }

  function renderList(features) {
    if (!features.length) {
      el.theaterList.innerHTML = `<div class="empty-state">No theaters match the active filters. Click <strong>Reset</strong> above to view all loaded venues.</div>`;
      return;
    }

    const html = features.map((feat) => {
      const p = feat.properties;
      const meta = STATUS_META[p.building_status_2026] || STATUS_META["Needs Aerial / Field Verification"];
      const glyphClass = p._isImported ? "glyph-imported" : meta.glyph;
      const isSelected = p.theater_id === state.selectedId;
      const yearStr = p.year_opened ? String(p.year_opened) : "n.d.";
      return `
        <button type="button" class="theater-row ${isSelected ? "is-selected" : ""}" data-id="${escapeAttr(p.theater_id)}" role="listitem">
          <span class="glyph ${glyphClass}" aria-hidden="true"></span>
          <span class="row-main">
            <span class="row-title">${escapeHtml(p.theater_name)}</span>
            <span class="row-sub">${escapeHtml(p.city)}${p.state ? ", " + escapeHtml(p.state) : ""} · ${escapeHtml(p.primary_distributor)}</span>
          </span>
          <span class="row-meta">
            <span class="row-year">${escapeHtml(yearStr)}</span>
            <span class="row-prec">${escapeHtml(p.geocode_precision)}</span>
          </span>
        </button>
      `;
    }).join("");

    el.theaterList.innerHTML = html;

    el.theaterList.querySelectorAll(".theater-row").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectTheater(btn.dataset.id, true);
      });
    });
  }

  function renderDossier() {
    const feat = allFeatures().find((f) => f.properties.theater_id === state.selectedId);
    if (!feat) {
      el.dossierBlock.classList.add("is-hidden");
      return;
    }
    el.dossierBlock.classList.remove("is-hidden");
    const p = feat.properties;
    const meta = STATUS_META[p.building_status_2026] || STATUS_META["Needs Aerial / Field Verification"];

    el.dosId.textContent = p.theater_id;
    el.dosPrecision.textContent = p.geocode_precision;
    el.dosTitle.textContent = p.theater_name;
    el.dosAlt.textContent = p.alt_names ? `Also known as: ${p.alt_names}` : "";
    el.dosAlt.classList.toggle("is-hidden", !p.alt_names);

    el.dosStatus.className = `status-badge ${p._isImported ? "status-imported" : meta.cls}`;
    el.dosStatus.textContent = p._isImported ? `${p.building_status_2026} (Imported)` : p.building_status_2026;
    el.dosEra.textContent = `${p.year_opened ? "Opened " + p.year_opened : "Year Unconfirmed"} · ${p.active_era}`;

    const locParts = [p.street_address, p.city, p.state].filter(Boolean);
    el.dosAddress.textContent = locParts.join(", ");
    el.dosRegion.textContent = p.county_or_region || "Region Not Reported";
    el.dosCoords.textContent = `${p.lat.toFixed(6)}, ${p.lon.toFixed(6)}`;
    el.dosCircuit.textContent = p.circuit_or_operator || "Not Reported";
    el.dosDist.textContent = p.primary_distributor || "Not Reported";
    el.dosSeats.textContent = p.seat_capacity ? p.seat_capacity.toLocaleString() : "Not Reported";
    el.dosNotes.textContent = p.historical_notes || "No archival notes recorded yet. Ready for appendix OCR enrichment.";
    el.dosRef.textContent = `${p.book_page_ref} · ${p.source_collection}`;

    el.btnStreetView.href = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${p.lat},${p.lon}`;
    const ctBtn = document.getElementById("btn-cinema-treasures");
    const ctLbl = document.getElementById("ct-btn-label");
    if (ctBtn) {
      const hasDirectCt = p.reference && String(p.reference).startsWith("http");
      ctBtn.href = hasDirectCt
        ? p.reference
        : `https://cinematreasures.org/theaters?q=${encodeURIComponent(p.theater_name + " " + p.city)}`;
      if (ctLbl) ctLbl.textContent = hasDirectCt ? "Cinema Treasures ✓" : "Search Cinema Treasures";
    }
    const sbBtn = document.getElementById("btn-sanborn");
    if (sbBtn) {
      sbBtn.href = `https://www.loc.gov/maps/?q=${encodeURIComponent("sanborn " + p.city + " " + p.state)}`;
    }
    const fdBtn = document.getElementById("btn-full-dossier");
    if (fdBtn) {
      fdBtn.href = `theater.html?id=${encodeURIComponent(p.theater_id)}`;
    }
  }

  function selectTheater(id, panMap = true) {
    state.selectedId = id;
    applyTab("directory", false);

    // Update marker highlight without full rebuild where possible
    renderMarkers(state.filteredFeatures);
    renderDossier();

    el.theaterList.querySelectorAll(".theater-row").forEach((row) => {
      const match = row.dataset.id === id;
      row.classList.toggle("is-selected", match);
      if (match) {
        row.scrollIntoView({ block: "nearest", behavior: "smooth" });
      }
    });

    if (panMap) {
      const feat = allFeatures().find((f) => f.properties.theater_id === id);
      if (feat) {
        const { lat, lon } = feat.properties;
        const targetZoom = Math.max(map.getZoom(), 14);
        map.flyTo([lat, lon], targetZoom, { duration: 0.7 });
      }
    }

    writeUrlParams();
  }

  function zoomToFeatures(features) {
    const valid = features.filter((f) => Number.isFinite(f.properties.lat) && Number.isFinite(f.properties.lon));
    if (!valid.length) return;
    if (valid.length === 1) {
      map.flyTo([valid[0].properties.lat, valid[0].properties.lon], 15, { duration: 0.7 });
      return;
    }
    const bounds = L.latLngBounds(valid.map((f) => [f.properties.lat, f.properties.lon]));
    map.fitBounds(bounds, { padding: [46, 46], maxZoom: 14 });
  }

  /* ------------------------------------------------------------------------
     TAB & URL STATE MANAGEMENT
     ------------------------------------------------------------------------ */
  function applyTab(tabKey, syncUrl = true) {
    if (!["directory", "qgis", "pipeline"].includes(tabKey)) tabKey = "directory";
    state.tab = tabKey;

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tabKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    document.querySelectorAll(".tab-pane").forEach((pane) => {
      pane.classList.toggle("is-active", pane.id === `tab-${tabKey}`);
    });

    if (syncUrl) writeUrlParams();
  }

  function readUrlParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("region") && REGION_MATCHERS[params.get("region")]) state.region = params.get("region");
    if (params.get("status")) state.status = params.get("status");
    if (params.get("dist")) state.distributor = params.get("dist");
    if (params.get("era")) state.era = params.get("era");
    if (params.get("q")) state.search = params.get("q");
    if (params.get("basemap")) state.basemap = params.get("basemap");
    if (params.get("tab")) state.tab = params.get("tab");
    if (params.get("theater")) state.selectedId = params.get("theater");
  }

  function writeUrlParams() {
    const params = new URLSearchParams();
    if (state.region !== "all") params.set("region", state.region);
    if (state.status !== "all") params.set("status", state.status);
    if (state.distributor !== "all") params.set("dist", state.distributor);
    if (state.era !== "all") params.set("era", state.era);
    if (state.search.trim()) params.set("q", state.search.trim());
    if (state.basemap !== "dark") params.set("basemap", state.basemap);
    if (state.tab !== "directory") params.set("tab", state.tab);
    if (state.selectedId) params.set("theater", state.selectedId);

    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }

  /* ------------------------------------------------------------------------
     EXPORTS (GEOJSON & CSV)
     ------------------------------------------------------------------------ */
  function getExportFeatures() {
    const scopeInput = document.querySelector('input[name="export-scope"]:checked');
    const scope = scopeInput ? scopeInput.value : "all";
    return scope === "filtered" ? state.filteredFeatures : allFeatures();
  }

  function downloadGeoJSON() {
    const features = getExportFeatures().map((f) => {
      const cleanProps = Object.assign({}, f.properties);
      delete cleanProps._isImported;
      return {
        type: "Feature",
        geometry: f.geometry,
        properties: cleanProps
      };
    });

    const fc = {
      type: "FeatureCollection",
      name: "cine_mexicano_theaters_epsg4326",
      crs: {
        type: "name",
        properties: { name: "urn:ogc:def:crs:OGC:1.3:CRS84" }
      },
      features
    };

    triggerDownload(
      JSON.stringify(fc, null, 2),
      "cine_mexicano_theaters_epsg4326.geojson",
      "application/geo+json;charset=utf-8"
    );
  }

  function downloadCSV() {
    const features = getExportFeatures();
    const columns = [
      "state",
      "city",
      "theater_name",
      "street_address",
      "circuit_or_operator",
      "number_of_seats",
      "seats_or_cars",
      "showing_mexican_films_since",
      "lat",
      "lon",
      "reference",
      "precision_tier",
      "building_status_2026",
      "theater_id",
      "historical_notes"
    ];

    const rows = [columns.join(",")];
    features.forEach((f) => {
      const p = f.properties;
      const line = columns.map((col) => csvEscape(p[col])).join(",");
      rows.push(line);
    });

    // UTF-8 BOM ensures Excel & QGIS preserve Spanish diacritics cleanly
    const csvContent = "\uFEFF" + rows.join("\r\n");
    triggerDownload(csvContent, "cine_mexicano_qgis_attributes.csv", "text/csv;charset=utf-8");
  }

  function csvEscape(val) {
    if (val === null || val === undefined) return "";
    const str = String(val);
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  }

  function triggerDownload(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /* ------------------------------------------------------------------------
     CLIENT-SIDE QGIS LAYER DROPZONE (CSV & GEOJSON PARSER)
     ------------------------------------------------------------------------ */
  function handleFileUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "");
      const lower = file.name.toLowerCase();
      if (lower.endsWith(".geojson") || lower.endsWith(".json") || text.trim().startsWith("{")) {
        ingestGeoJSONText(text, file.name);
      } else {
        ingestCSVText(text, file.name);
      }
    };
    reader.readAsText(file, "UTF-8");
  }

  function ingestGeoJSONText(text, label) {
    try {
      const parsed = JSON.parse(text);
      const rawList = Array.isArray(parsed)
        ? parsed
        : parsed.type === "FeatureCollection" && Array.isArray(parsed.features)
          ? parsed.features
          : parsed.type === "Feature"
            ? [parsed]
            : [];

      const valid = [];
      let skipped = 0;

      rawList.forEach((feat, idx) => {
        const norm = normalizeFeature(feat, true);
        if (!Number.isFinite(norm.properties.lat) || !Number.isFinite(norm.properties.lon) || (norm.properties.lat === 0 && norm.properties.lon === 0)) {
          skipped += 1;
          return;
        }
        if (!feat.properties || !feat.properties.theater_id) {
          norm.properties.theater_id = `IMP-${String(state.importedFeatures.length + idx + 1).padStart(3, "0")}`;
        }
        valid.push(norm);
      });

      if (!valid.length) {
        showImportFeedback(`No valid point geometries found in ${label}. Ensure WGS84 coordinates exist.`, true);
        return;
      }

      state.importedFeatures = state.importedFeatures.concat(valid);
      el.btnClearImported.classList.remove("is-hidden");
      showImportFeedback(
        `Merged <strong>${valid.length}</strong> GeoJSON features from <code>${escapeHtml(label)}</code>` +
        (skipped ? ` (${skipped} skipped without coordinates)` : "") +
        `. Plotted in cyan-rimmed pins on the map.`,
        false
      );

      state.region = "all";
      syncRegionButtons();
      refreshView(true);
    } catch (err) {
      showImportFeedback(`Could not parse GeoJSON file (${err.message}).`, true);
    }
  }

  function ingestCSVText(text, label) {
    const rows = parseRFC4180CSV(text);
    if (rows.length < 2) {
      showImportFeedback(`CSV file <code>${escapeHtml(label)}</code> appears empty or lacks a header row.`, true);
      return;
    }

    const headers = rows[0].map((h) => h.trim());
    const colIdx = detectColumns(headers);

    if (colIdx.lat === -1 || colIdx.lon === -1) {
      showImportFeedback(
        `Could not auto-detect latitude/longitude columns in <code>${escapeHtml(label)}</code>. Expected headers like <code>lat</code>/<code>latitude</code>/<code>y</code> and <code>lon</code>/<code>lng</code>/<code>longitude</code>/<code>x</code>.`,
        true
      );
      return;
    }

    const imported = [];
    let skipped = 0;

    for (let i = 1; i < rows.length; i += 1) {
      const row = rows[i];
      if (!row || row.every((c) => !String(c).trim())) continue;

      const lat = parseFloat(row[colIdx.lat]);
      const lon = parseFloat(row[colIdx.lon]);
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
        skipped += 1;
        continue;
      }

      const props = {
        theater_id: getCell(row, colIdx.id) || `IMP-${String(state.importedFeatures.length + imported.length + 1).padStart(3, "0")}`,
        theater_name: getCell(row, colIdx.name) || `Imported Site #${i}`,
        alt_names: getCell(row, colIdx.alt) || "",
        street_address: getCell(row, colIdx.address) || "Address Not Reported",
        city: getCell(row, colIdx.city) || "",
        county_or_region: getCell(row, colIdx.region) || "",
        state: getCell(row, colIdx.state) || "",
        lat,
        lon,
        geocode_precision: getCell(row, colIdx.precision) || "USER_IMPORTED",
        year_opened: getCell(row, colIdx.year) || null,
        active_era: getCell(row, colIdx.era) || "Imported Record",
        seat_capacity: getCell(row, colIdx.seats) || null,
        circuit_or_operator: getCell(row, colIdx.circuit) || "Not Reported",
        primary_distributor: getCell(row, colIdx.dist) || "Independent / Regional",
        building_status_2026: getCell(row, colIdx.status) || "Needs Aerial / Field Verification",
        book_page_ref: getCell(row, colIdx.ref) || `CSV Import (${label})`,
        historical_notes: getCell(row, colIdx.notes) || ""
      };

      imported.push(normalizeFeature({ type: "Feature", properties: props }, true));
    }

    if (!imported.length) {
      showImportFeedback(`Detected coordinates at columns <code>${escapeHtml(headers[colIdx.lat])}</code> &amp; <code>${escapeHtml(headers[colIdx.lon])}</code>, but 0 rows had valid decimal degrees.`, true);
      return;
    }

    state.importedFeatures = state.importedFeatures.concat(imported);
    el.btnClearImported.classList.remove("is-hidden");
    showImportFeedback(
      `Merged <strong>${imported.length}</strong> theaters from <code>${escapeHtml(label)}</code>` +
      (skipped ? ` (${skipped} skipped with missing/invalid coordinates)` : "") +
      `. Detected coordinates: <code>${escapeHtml(headers[colIdx.lat])}</code>, <code>${escapeHtml(headers[colIdx.lon])}</code>.`,
      false
    );

    state.region = "all";
    syncRegionButtons();
    refreshView(true);
  }

  function detectColumns(headers) {
    const find = (candidates) => {
      const lowerHeaders = headers.map((h) => h.toLowerCase().replace(/[^a-z0-9_]/g, ""));
      for (const c of candidates) {
        const idx = lowerHeaders.indexOf(c);
        if (idx !== -1) return idx;
      }
      for (const c of candidates) {
        const idx = lowerHeaders.findIndex((h) => h.includes(c));
        if (idx !== -1) return idx;
      }
      return -1;
    };

    return {
      id: find(["theater_id", "theaterid", "id", "fid"]),
      name: find(["theater_name", "theatername", "name", "theater", "teatro", "venue", "title"]),
      alt: find(["alt_names", "altnames", "alias", "aka"]),
      address: find(["street_address", "streetaddress", "address", "direccion", "street"]),
      city: find(["city", "ciudad", "town", "municipality"]),
      region: find(["county_or_region", "county", "region"]),
      state: find(["state", "estado", "st"]),
      lat: find(["lat", "latitude", "latitud", "ycoord", "y"]),
      lon: find(["lon", "lng", "long", "longitude", "longitud", "xcoord", "x"]),
      precision: find(["geocode_precision", "precision", "accuracy"]),
      year: find(["year_opened", "yearopened", "year", "opened", "anio"]),
      era: find(["active_era", "era", "years"]),
      seats: find(["seat_capacity", "seats", "capacity"]),
      circuit: find(["circuit_or_operator", "circuit", "operator", "owner"]),
      dist: find(["primary_distributor", "distributor", "distribuidora"]),
      status: find(["building_status_2026", "status", "condition", "survival"]),
      ref: find(["book_page_ref", "page", "ref"]),
      notes: find(["historical_notes", "notes", "description", "comments"])
    };
  }

  function getCell(row, idx) {
    return idx >= 0 && idx < row.length ? String(row[idx] || "").trim() : "";
  }

  function parseRFC4180CSV(text) {
    const clean = text.replace(/^\uFEFF/, "");
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < clean.length; i += 1) {
      const ch = clean[i];
      if (inQuotes) {
        if (ch === '"') {
          if (clean[i + 1] === '"') {
            field += '"';
            i += 1;
          } else {
            inQuotes = false;
          }
        } else {
          field += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field);
        field = "";
      } else if (ch === "\r") {
        if (clean[i + 1] === "\n") i += 1;
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else if (ch === "\n") {
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }

    if (field.length > 0 || row.length > 0) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }

  function showImportFeedback(htmlMsg, isError) {
    el.importFeedback.innerHTML = htmlMsg;
    el.importFeedback.classList.toggle("is-error", Boolean(isError));
    el.importFeedback.classList.remove("is-hidden");
  }

  function loadSampleCSV() {
    const sample = [
      "theater_id,theater_name,street_address,city,state,lat,lon,year_opened,circuit_or_operator,primary_distributor,building_status_2026,historical_notes",
      'IMP-101,"Teatro Zaragoza","W. Commerce St. (Westside)","San Antonio","TX",29.4246,-98.5012,1912,"Sam Lucchese Circuit","Independent / Regional","Demolished / Lost","Pioneering 1912 Westside San Antonio theater hosting Mexican cinema and the Carlos Villalongín Dramatic Company."',
      'IMP-102,"Teatro Azteca","412 Main St.","Eagle Pass","TX",28.7091,-100.4995,1939,"Border Exhibitors","Azteca Films","Needs Aerial / Field Verification","Rio Grande border crossing Spanish-language cinema serving Piedras Negras and Eagle Pass families."',
      'IMP-103,"Teatro Rex","E. Kleberg Ave.","Kingsville","TX",27.5159,-97.8661,1941,"Hall Industries Circuit","Clasa-Mohme","Needs Aerial / Field Verification","Regional South Texas cinema screening Mexican features along the Coastal Bend rail corridor."',
      'IMP-104,"Teatro Azteca","SH 132 / Downtown","Natalia","TX",29.1897,-99.2259,1948,"Independent Rural Exhibitor","Clasa-Mohme","Needs Aerial / Field Verification","Small-town Medina County Spanish-language house documented in mid-century exhibition directories."',
      'IMP-105,"Teatro México","S. Austin St.","Seguin","TX",29.5688,-97.9647,1946,"Central Texas Exhibitors","Azteca Films","Needs Aerial / Field Verification","Guadalupe County Mexican cinema serving regional agricultural and town families."'
    ].join("\n");
    ingestCSVText(sample, "sample_5_south_tx_theaters.csv");
  }

  /* ------------------------------------------------------------------------
     EVENT BINDINGS
     ------------------------------------------------------------------------ */
  function bindUI() {
    // Sync filter controls with URL-loaded state
    el.filterSearch.value = state.search;
    el.filterStatus.value = state.status;
    el.filterDist.value = state.distributor;
    el.filterEra.value = state.era;
    syncRegionButtons();

    // Region buttons
    document.querySelectorAll(".region-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.region = btn.dataset.region;
        syncRegionButtons();
        refreshView(true);
      });
    });

    // Basemap buttons
    document.querySelectorAll(".basemap-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyBasemap(btn.dataset.basemap, true);
      });
    });

    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTab(btn.dataset.tab, true);
      });
    });

    // Filters
    el.filterSearch.addEventListener("input", () => {
      state.search = el.filterSearch.value;
      refreshView(false);
    });
    el.filterStatus.addEventListener("change", () => {
      state.status = el.filterStatus.value;
      refreshView(false);
    });
    el.filterDist.addEventListener("change", () => {
      state.distributor = el.filterDist.value;
      refreshView(false);
    });
    el.filterEra.addEventListener("change", () => {
      state.era = el.filterEra.value;
      refreshView(false);
    });
    el.sortSelect.addEventListener("change", () => {
      state.sort = el.sortSelect.value;
      refreshView(false);
    });

    el.btnResetFilters.addEventListener("click", () => {
      state.region = "all";
      state.status = "all";
      state.distributor = "all";
      state.era = "all";
      state.search = "";
      el.filterSearch.value = "";
      el.filterStatus.value = "all";
      el.filterDist.value = "all";
      el.filterEra.value = "all";
      syncRegionButtons();
      refreshView(true);
    });

    // Dossier buttons
    el.btnCloseDossier.addEventListener("click", () => {
      state.selectedId = "";
      el.dossierBlock.classList.add("is-hidden");
      renderMarkers(state.filteredFeatures);
      el.theaterList.querySelectorAll(".theater-row").forEach((r) => r.classList.remove("is-selected"));
      writeUrlParams();
    });

    el.btnZoomSatellite.addEventListener("click", () => {
      const feat = allFeatures().find((f) => f.properties.theater_id === state.selectedId);
      if (!feat) return;
      applyBasemap("satellite", true);
      map.flyTo([feat.properties.lat, feat.properties.lon], 18, { duration: 0.9 });
    });

    el.btnCopyCoords.addEventListener("click", () => {
      const feat = allFeatures().find((f) => f.properties.theater_id === state.selectedId);
      if (!feat) return;
      const str = `${feat.properties.lat.toFixed(6)}, ${feat.properties.lon.toFixed(6)}`;
      copyText(str, el.btnCopyCoords, "Copied!");
    });

    // Shareable link
    el.btnCopyLink.addEventListener("click", () => {
      writeUrlParams();
      copyText(window.location.href, el.copyLinkLabel, "Link Copied!");
    });

    // Exports
    el.btnDlGeojson.addEventListener("click", downloadGeoJSON);
    el.btnDlCsv.addEventListener("click", downloadCSV);

    // Dropzone
    el.dropzone.addEventListener("click", () => el.fileInput.click());
    el.dropzone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        el.fileInput.click();
      }
    });
    el.dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      el.dropzone.classList.add("is-dragover");
    });
    el.dropzone.addEventListener("dragleave", () => {
      el.dropzone.classList.remove("is-dragover");
    });
    el.dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      el.dropzone.classList.remove("is-dragover");
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileUpload(e.dataTransfer.files[0]);
      }
    });
    el.fileInput.addEventListener("change", () => {
      if (el.fileInput.files && el.fileInput.files[0]) {
        handleFileUpload(el.fileInput.files[0]);
        el.fileInput.value = "";
      }
    });

    el.btnSampleCsv.addEventListener("click", loadSampleCSV);
    el.btnClearImported.addEventListener("click", () => {
      state.importedFeatures = [];
      el.btnClearImported.classList.add("is-hidden");
      el.importFeedback.classList.add("is-hidden");
      refreshView(true);
    });
  }

  function syncRegionButtons() {
    document.querySelectorAll(".region-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.region === state.region);
    });
  }

  function copyText(text, labelNode, tempMsg) {
    const original = labelNode.textContent;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    labelNode.textContent = tempMsg;
    setTimeout(() => {
      labelNode.textContent = original;
    }, 1500);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
