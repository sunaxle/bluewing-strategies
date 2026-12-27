/*
 * LUPE Federal Legislative Agenda & 120th U.S. Congress Dashboard (federal.html)
 * Strictly scoped to Federal Legislation & Rulemaking (jurisdiction === "DC").
 * Texas State 90R legislation lives in index.html + app.js.
 */
(function () {
  "use strict";

  const RAW_BUNDLE = window.LUPE_LEGISLATIVE_BUNDLE || {
    meta: { counts: {}, last_synced_utc: "2026-12-27T16:40:00Z" },
    pillars: [],
    delegation: [],
    bills: [],
    templates: [],
    alerts: [],
  };

  const BUNDLE = {
    meta: RAW_BUNDLE.meta || {},
    pillars: RAW_BUNDLE.pillars || [],
    delegation: (RAW_BUNDLE.delegation || []).filter(function (m) {
      return m.jurisdiction === "DC";
    }),
    bills: (RAW_BUNDLE.bills || []).filter(function (b) {
      return b.jurisdiction === "DC";
    }),
    templates: (RAW_BUNDLE.templates || []).filter(function (t) {
      return t.jurisdiction === "DC";
    }),
    alerts: RAW_BUNDLE.alerts || [],
  };

  const EXPANSION = window.LUPE_STRATEGIC_EXPANSION || {};
  const DISCOVERY_CATALOG = (window.LUPE_DISCOVERY_CATALOG || []).filter(function (item) {
    return item.jurisdiction === "DC";
  });

  const LS_WATCHLIST_KEY = "lupe_fed_watchlist_v1";
  const LS_POPUP_BILLS_KEY = "lupe_custom_popup_bills_v2";
  const LS_LEGACY_CUSTOM_KEY = "lupe_custom_tracked_bills_v1";
  const LS_GDOC_SYNC_KEY = "lupe_federal_gdoc_sync_v1";

  function utf8ToBase64(str) {
    try {
      const bytes = new TextEncoder().encode(str);
      let bin = "";
      bytes.forEach(function (b) { bin += String.fromCharCode(b); });
      return btoa(bin);
    } catch (_) {
      return "";
    }
  }

  function base64ToUtf8(b64) {
    try {
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    } catch (_) {
      return "";
    }
  }

  function loadWatchlistSet() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(LS_WATCHLIST_KEY) : null;
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveWatchlistSet(setObj) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(LS_WATCHLIST_KEY, JSON.stringify(Array.from(setObj)));
      }
    } catch (_) {}
  }

  function loadAllCustomBills() {
    const out = [];
    try {
      if (window.localStorage) {
        const rawV2 = window.localStorage.getItem(LS_POPUP_BILLS_KEY);
        const arrV2 = rawV2 ? JSON.parse(rawV2) : [];
        if (Array.isArray(arrV2)) {
          arrV2.forEach(function (x) { if (x && x.bill_uid) out.push(x); });
        }
        const rawV1 = window.localStorage.getItem(LS_LEGACY_CUSTOM_KEY);
        const arrV1 = rawV1 ? JSON.parse(rawV1) : [];
        if (Array.isArray(arrV1)) {
          arrV1.forEach(function (x) {
            if (x && x.bill_uid && !out.some(function (o) { return o.bill_uid === x.bill_uid; })) {
              out.push(x);
            }
          });
        }
      }
    } catch (_) {}
    return out;
  }

  function saveAllCustomBills(list) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(LS_POPUP_BILLS_KEY, JSON.stringify(list));
      }
    } catch (_) {}
  }

  function mergePopupBillIntoBundle(cb) {
    if (!cb || !cb.bill_uid || cb.jurisdiction !== "DC") return;
    if (!BUNDLE.bills.some(function (b) { return b.bill_uid === cb.bill_uid; })) {
      BUNDLE.bills.unshift(cb);
    }
  }

  loadAllCustomBills()
    .filter(function (cb) { return cb.jurisdiction === "DC"; })
    .forEach(mergePopupBillIntoBundle);

  const watchlistSet = loadWatchlistSet();

  const COLONIA_PRESETS = {
    hidalgo_all: {
      label: "Hidalgo County Unincorporated Colonias (Countywide)",
      colonia_names: "Unincorporated Hidalgo County Economically Distressed Subdivisions (860+ Recorded Colonia Plats)",
      county_name: "Hidalgo County",
      recipient_entity: "Hidalgo County & Hidalgo County Drainage District No. 1 (HCDD1)",
      households: "48,500",
      mhi_pct: "54%",
      gis_evidence:
        "Hidalgo County contains 860+ state-recognized unincorporated colonias housing >185,000 residents across 326,000+ county roof footprints. NASA VIIRS Black Marble night-radiance composites confirm persistent 0.4–1.8 nW/cm²/sr residential dark zones outside municipal limits, while USGS 1m LiDAR and Sentinel-1 SAR backscatter records document recurring street and lot inundation.",
      es_place: "las más de 860 colonias no incorporadas del Condado de Hidalgo",
    },
    alton: {
      label: "Alton / North Mission Precincts",
      colonia_names: "North Mission & Alton Unincorporated Colonias (Mile 5–7 N / Inspiration & Conway Corridors)",
      county_name: "Hidalgo County",
      recipient_entity: "Hidalgo County Precinct 3 & City of Alton Regional Utility Partnership",
      households: "4,620",
      mhi_pct: "51%",
      gis_evidence:
        "North Mission and rural Alton unincorporated plats exhibit rapid agricultural-to-residential conversion without retrofitted storm sewers or public roadway illumination.",
      es_place: "las colonias del norte de Mission y Alton en el Precinto 3",
    },
    las_milpas: {
      label: "Las Milpas / South Pharr",
      colonia_names: "Las Milpas, South Pharr & Lopezville Economically Distressed Drainage Basin",
      county_name: "Hidalgo County",
      recipient_entity: "Hidalgo County Precinct 2 & Hidalgo County Drainage District No. 1",
      households: "6,850",
      mhi_pct: "49%",
      gis_evidence:
        "USGS 3DEP 1-meter LiDAR digital elevation modeling confirms closed topographic micro-depressions across Las Milpas and South Pharr colonias trapping standing stormwater for 48–96 hours.",
      es_place: "las colonias de Las Milpas y el sur de Pharr",
    },
    indian_hills: {
      label: "Indian Hills / East Mercedes",
      colonia_names: "Indian Hills, Heidelberg & East Mercedes Unincorporated Subdivisions",
      county_name: "Hidalgo County",
      recipient_entity: "Hidalgo County Precinct 1 & Hidalgo County Drainage District No. 1",
      households: "2,940",
      mhi_pct: "46%",
      gis_evidence:
        "Sentinel-1 SAR flood-extent composites confirm repeated residential street and yard ponding across Indian Hills and East Mercedes colonias lacking curb-and-gutter outfall channels.",
      es_place: "Indian Hills y las colonias del este de Mercedes en el Precinto 1",
    },
    cameron_park: {
      label: "Cameron Park / Brownsville",
      colonia_names: "Cameron Park, Arroyo Colorado Estates & East Brownsville Colonias",
      county_name: "Cameron County",
      recipient_entity: "Cameron County & Cameron County Drainage District No. 1",
      households: "3,480",
      mhi_pct: "44%",
      gis_evidence:
        "Cameron Park remains one of the most densely populated legacy border colonias in the United States, with median household income below 45% of the state median.",
      es_place: "Cameron Park y las colonias del Condado de Cameron",
    },
    las_lomas: {
      label: "Las Lomas / Starr County",
      colonia_names: "Las Lomas, Rio Grande City ETJ & Roma Unincorporated Colonias",
      county_name: "Starr County",
      recipient_entity: "Starr County Commissioners Court & Starr County Water Authorities",
      households: "3,150",
      mhi_pct: "42%",
      gis_evidence:
        "Starr County unincorporated colonias experience acute fiscal-capacity constraints (countywide MHI <45% of national median), combining unlit subdivision roads, flash-flood arroyos, and fixed-broadband gaps.",
      es_place: "Las Lomas y las colonias del Condado de Starr",
    },
  };

  const PILLAR_SHORT = {
    immigrant_rights_border_accountability: "01 · Permanent Registry, Portable Visas & Border Justice",
    worker_rights_heat_protections: "02 · OSHA Federal Heat Standard & Economic Dignity",
    healthcare_medicaid_community_health: "03 · HEAL Act, Medicaid & FQHC Funding",
    luz_para_todos_streetlights_subdivision: "04A · Federal Colonia CDBG Lights & Solar",
    colonia_drainage_flood_mitigation: "04B · FEMA / HUD / USDA Zero-Match Water & Drainage",
    housing_contract_for_deed_voting_language_access: "05 · John R. Lewis VRA & Housing Equity",
    broadband_digital_inclusion: "06 · Dream & Promise, BEAD Broadband & Workforce",
    lgbtq_equality_dignity: "07 · Federal Equality Act Protections",
  };

  const PILLAR_DEFAULT_TEMPLATE = {
    luz_para_todos_streetlights_subdivision: "DC-1",
    colonia_drainage_flood_mitigation: "DC-2",
    broadband_digital_inclusion: "DC-1",
    immigrant_rights_border_accountability: "DC-3",
    worker_rights_heat_protections: "DC-4",
    healthcare_medicaid_community_health: "DC-3",
    housing_contract_for_deed_voting_language_access: "DC-1",
  };

  const VALID_VIEWS = [
    "fed_agenda",
    "fed_radar",
    "fed_amendments",
    "fed_champions",
    "fed_drafter",
    "fed_legal",
  ];

  const state = {
    view: "fed_radar",
    agendaFilter: "ALL",
    stance: "ALL",
    pillar: "ALL",
    q: "",
    watchlistOnly: false,
    finderOpen: false,
    selectedBillUid: null,
    draftTemplateId: "DC-1",
    draftSponsorId: "",
    draftColonia: "hidalgo_all",
    draftAmount: "$25,000,000",
    draftTab: "bill",
  };

  const pillarById = {};
  BUNDLE.pillars.forEach(function (p) {
    pillarById[p.id] = p;
  });

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const old = document.querySelector(".toast-banner");
    if (old) old.remove();
    const el = document.createElement("div");
    el.className = "toast-banner";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.remove();
    }, 2800);
  }

  function isPopUpBill(b) {
    return Boolean(
      b &&
        (b.agenda_status === "popup" ||
          b.is_popup ||
          (b.is_custom && b.agenda_status !== "core_added") ||
          b.source === "team_custom")
    );
  }

  function isCoreAgendaBill(b) {
    if (!b) return false;
    if (b.agenda_status === "core_added") return true;
    if (isPopUpBill(b)) return false;
    return true;
  }

  function isRuleOrNofo(b) {
    const st = ((b.session || "") + " " + (b.status || "") + " " + (b.committee || "") + " " + (b.bill_number || "")).toLowerCase();
    return st.includes("rule") || st.includes("cfr") || st.includes("nprm") || st.includes("federal register") || st.startsWith("fr ");
  }

  function readUrlState() {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("view") && VALID_VIEWS.includes(sp.get("view"))) {
      state.view = sp.get("view");
    }
    if (sp.get("agenda") && ["ALL", "CORE", "POPUP", "RULES"].includes(sp.get("agenda"))) {
      state.agendaFilter = sp.get("agenda");
    }
    if (sp.get("stance") && ["ALL", "Support", "Amend", "Oppose", "Monitor"].includes(sp.get("stance"))) {
      state.stance = sp.get("stance");
    }
    if (sp.get("pillar") && (sp.get("pillar") === "ALL" || pillarById[sp.get("pillar")])) {
      state.pillar = sp.get("pillar");
    }
    if (sp.get("q")) {
      state.q = sp.get("q");
    }
    if (sp.get("watchlist") === "1") {
      state.watchlistOnly = true;
    }
    if (sp.get("watch")) {
      sp.get("watch").split(",").forEach(function (uid) {
        if (uid.trim()) watchlistSet.add(uid.trim());
      });
      saveWatchlistSet(watchlistSet);
    }
    if (sp.get("popup")) {
      try {
        const decoded = base64ToUtf8(sp.get("popup"));
        const arr = decoded ? JSON.parse(decoded) : [];
        if (Array.isArray(arr) && arr.length) {
          const existingCustom = loadAllCustomBills();
          let importedCount = 0;
          arr.forEach(function (item) {
            if (item && item.bill_uid && item.jurisdiction === "DC") {
              mergePopupBillIntoBundle(item);
              if (!existingCustom.some(function (c) { return c.bill_uid === item.bill_uid; })) {
                existingCustom.unshift(item);
                importedCount += 1;
              }
            }
          });
          saveAllCustomBills(existingCustom);
          if (importedCount > 0) {
            setTimeout(function () {
              showToast("⚡ Imported " + importedCount + " shared Federal Pop-Up bill(s) from team link!");
            }, 350);
          }
        }
      } catch (_) {}
    }
    if (sp.get("finder") === "1") {
      state.finderOpen = true;
    }
    if (sp.get("bill")) {
      state.selectedBillUid = sp.get("bill");
    }
    if (sp.get("tmpl")) {
      const found = BUNDLE.templates.find(function (t) {
        return t.template_id === sp.get("tmpl");
      });
      if (found) state.draftTemplateId = found.template_id;
    }
  }

  function syncUrlState() {
    const sp = new URLSearchParams();
    if (state.view !== "fed_radar") sp.set("view", state.view);
    if (state.agendaFilter !== "ALL") sp.set("agenda", state.agendaFilter);
    if (state.stance !== "ALL") sp.set("stance", state.stance);
    if (state.pillar !== "ALL") sp.set("pillar", state.pillar);
    if (state.q.trim()) sp.set("q", state.q.trim());
    if (state.watchlistOnly) sp.set("watchlist", "1");
    if (watchlistSet.size > 0) sp.set("watch", Array.from(watchlistSet).slice(0, 25).join(","));
    if (state.selectedBillUid) sp.set("bill", state.selectedBillUid);
    if (state.view === "fed_drafter" && state.draftTemplateId) sp.set("tmpl", state.draftTemplateId);

    const dcCustom = loadAllCustomBills().filter(function (c) { return c.jurisdiction === "DC"; });
    if (dcCustom.length > 0) {
      const b64 = utf8ToBase64(JSON.stringify(dcCustom.slice(0, 10)));
      if (b64 && b64.length < 3600) sp.set("popup", b64);
    }

    const qs = sp.toString();
    const nextUrl = window.location.pathname + (qs ? "?" + qs : "");
    try {
      window.history.replaceState(null, "", nextUrl);
    } catch (_) {}
  }

  function initClocks() {
    const now = new Date();
    const dcOpen = new Date("2027-01-03T12:00:00-05:00");
    const daysToDc = Math.max(0, Math.ceil((dcOpen - now) / 86400000));

    const elM = document.getElementById("mDaysToDc");
    if (elM) elM.textContent = daysToDc > 0 ? daysToDc + "d" : "In Session";
    const elClk = document.getElementById("clockDcOpen");
    if (elClk) elClk.textContent = daysToDc > 0 ? "Jan 3 (" + daysToDc + "d)" : "In Session";

    document.getElementById("navFedCountBills").textContent = String(BUNDLE.bills.length);
    document.getElementById("navFedCountTemplates").textContent = String(BUNDLE.templates.length);
    const amendArr = EXPANSION.federal_amendment_targets || [];
    const champArr = EXPANSION.federal_champion_matrix || [];
    document.getElementById("navFedCountAmend").textContent = String(amendArr.length);
    document.getElementById("navFedCountChamps").textContent = String(champArr.length);
  }

  function getFilteredBills() {
    const qLow = state.q.trim().toLowerCase();
    return BUNDLE.bills.filter(function (b) {
      if (state.watchlistOnly && !watchlistSet.has(b.bill_uid)) return false;
      if (state.agendaFilter === "CORE" && !isCoreAgendaBill(b)) return false;
      if (state.agendaFilter === "POPUP" && !isPopUpBill(b)) return false;
      if (state.agendaFilter === "RULES" && !isRuleOrNofo(b)) return false;
      if (state.stance !== "ALL" && b.stance !== state.stance) return false;
      if (state.pillar !== "ALL" && b.primary_pillar !== state.pillar) return false;
      if (qLow) {
        const hay = [
          b.bill_number,
          b.title,
          b.caption,
          b.summary,
          b.author,
          b.committee,
          b.status,
          b.last_action,
          b.assigned_lead || "",
          b.whip_notes || "",
          (b.matched_statutes || []).join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(qLow)) return false;
      }
      return true;
    });
  }

  function stanceBadgeHtml(stance) {
    if (stance === "Support") return '<span class="stance-tag stance-Support">▲ Support</span>';
    if (stance === "Oppose") return '<span class="stance-tag stance-Oppose">▼ Oppose</span>';
    if (stance === "Monitor") return '<span class="stance-tag stance-Amend">◉ Monitor</span>';
    return '<span class="stance-tag stance-Amend">◆ Amend / Fix</span>';
  }

  function agendaTierBadgeHtml(b) {
    if (isPopUpBill(b)) return '<span class="agenda-badge agenda-popup">⚡ POP-UP / OFF-AGENDA</span>';
    if (b.agenda_status === "core_added") return '<span class="agenda-badge agenda-core">★ CORE AGENDA (ADDED)</span>';
    return '<span class="agenda-badge agenda-core">★ FEDERAL AGENDA</span>';
  }

  function updateWatchlistUiBadge() {
    const lbl = document.getElementById("watchlistCountLabel");
    if (lbl) lbl.textContent = String(watchlistSet.size);
    const btn = document.getElementById("btnToggleWatchlistOnly");
    if (btn) btn.classList.toggle("watchlist-active", state.watchlistOnly);
    const pBadge = document.getElementById("fedPopupCountBadge");
    if (pBadge) pBadge.textContent = String(BUNDLE.bills.filter(isPopUpBill).length);
    document.getElementById("navFedCountBills").textContent = String(BUNDLE.bills.length);
  }

  function toggleBillWatchlist(uid, silent) {
    if (!uid) return;
    if (watchlistSet.has(uid)) {
      watchlistSet.delete(uid);
      if (!silent) showToast("Removed federal docket from ★ My Watchlist.");
    } else {
      watchlistSet.add(uid);
      if (!silent) showToast("★ Saved federal docket to My Watchlist!");
    }
    saveWatchlistSet(watchlistSet);
    updateWatchlistUiBadge();
    syncUrlState();
    renderFedRadar();
  }

  function autoDetectPillarFromText(txt) {
    const low = String(txt || "").toLowerCase();
    if (low.includes("light") || low.includes("5306") || low.includes("cdbg") || low.includes("solar")) {
      return "luz_para_todos_streetlights_subdivision";
    }
    if (low.includes("drain") || low.includes("flood") || low.includes("water") || low.includes("fema") || low.includes("usda")) {
      return "colonia_drainage_flood_mitigation";
    }
    if (low.includes("dream") || low.includes("broadband") || low.includes("bead")) {
      return "broadband_digital_inclusion";
    }
    if (low.includes("heat") || low.includes("osha") || low.includes("wage") || low.includes("labor")) {
      return "worker_rights_heat_protections";
    }
    if (low.includes("medicaid") || low.includes("heal") || low.includes("fqhc") || low.includes("health")) {
      return "healthcare_medicaid_community_health";
    }
    if (low.includes("vot") || low.includes("lewis") || low.includes("vra")) {
      return "housing_contract_for_deed_voting_language_access";
    }
    if (low.includes("249") || low.includes("registry") || low.includes("bracero") || low.includes("h-2a") || low.includes("287") || low.includes("dhs") || low.includes("ice") || low.includes("immigra")) {
      return "immigrant_rights_border_accountability";
    }
    return "immigrant_rights_border_accountability";
  }

  function resolveDcBillUrls(inputStr) {
    const s = String(inputStr || "").trim();
    if (!s) return null;
    const dcMatch = s.match(/^(H\.?\s*R\.?|S\.?|H\.?\s*J\.?\s*RES\.?|S\.?\s*J\.?\s*RES\.?)\s*(\d+)$/i);
    if (dcMatch) {
      const rawPref = dcMatch[1].replace(/[\.\s]/g, "").toUpperCase();
      const num = dcMatch[2];
      const isSenate = rawPref.startsWith("S");
      const formatted = (isSenate ? "S. " : "H.R. ") + num;
      const slugType = isSenate ? "senate-bill" : "house-bill";
      return {
        formatted: formatted,
        historyUrl: "https://www.congress.gov/bill/119th-congress/" + slugType + "/" + num,
        search120Url: "https://www.congress.gov/search?q=" + encodeURIComponent(JSON.stringify({ source: "legislation", search: formatted })),
      };
    }
    return null;
  }

  function addNewFedBillToDocket(record) {
    const bnum = (record.bill_number || "CUSTOM-DC").trim();
    const uid =
      record.bill_uid ||
      "custom_dc_" + bnum.replace(/[^A-Za-z0-9]+/g, "_").toLowerCase() + "_" + Date.now().toString(36).slice(-4);

    const existing = BUNDLE.bills.find(function (b) {
      return b.bill_number.toUpperCase() === bnum.toUpperCase();
    });
    if (existing) {
      watchlistSet.add(existing.bill_uid);
      saveWatchlistSet(watchlistSet);
      updateWatchlistUiBadge();
      closeFinderDrawer();
      closePopupBillModal();
      showToast("★ " + existing.bill_number + " is already tracked — starred in Watchlist!");
      renderFedRadar();
      return;
    }

    const resolved = resolveDcBillUrls(bnum);
    const defaultUrl = resolved ? resolved.historyUrl : "https://www.congress.gov/";
    const agendaStatus = record.agenda_status || "popup";
    const isPopup = agendaStatus === "popup";

    const newBill = {
      bill_uid: uid,
      jurisdiction: "DC",
      session: record.session || "120th",
      bill_number: bnum,
      title: record.title || bnum,
      caption: record.caption || record.title || bnum,
      summary: record.whip_notes || record.summary || record.caption || "Added by LUPE Federal team for active 120th Congress tracking.",
      author: record.author || "Sponsor Pending",
      status: record.hearing_date
        ? "Hearing / Action: " + record.hearing_date
        : record.status || (isPopup ? "⚡ Pop-Up Federal Docket" : "★ Added to Federal Agenda"),
      last_action: record.whip_notes || "Added via Federal Rapid Intake",
      last_action_date: new Date().toISOString().slice(0, 10),
      committee: record.committee || "Pending Committee Referral",
      hearing_date: record.hearing_date || "",
      assigned_lead: record.assigned_lead || "Tania / D.C. Desk",
      whip_notes: record.whip_notes || "",
      agenda_status: agendaStatus,
      is_popup: isPopup,
      primary_pillar: record.primary_pillar || autoDetectPillarFromText((record.title || "") + " " + (record.summary || "")),
      relevance_score: 95,
      stance: record.stance || "Amend",
      urgent_flag: true,
      threat_flag: record.stance === "Oppose",
      flag_reasons: isPopup ? ["POP_UP_OFF_AGENDA"] : ["CORE_AGENDA_ADDED"],
      matched_keywords: [],
      matched_statutes: [],
      source: "team_custom",
      source_url: record.source_url || defaultUrl,
      is_custom: true,
      raw: {
        action_needed:
          record.whip_notes ||
          "Coordinate Congressional Hispanic Caucus / RGV member whip, draft HOLC amendment, and alert coalition.",
      },
    };

    BUNDLE.bills.unshift(newBill);
    const savedCustom = loadAllCustomBills();
    savedCustom.unshift(newBill);
    saveAllCustomBills(savedCustom);

    watchlistSet.add(newBill.bill_uid);
    saveWatchlistSet(watchlistSet);
    updateWatchlistUiBadge();

    state.agendaFilter = isPopup ? "POPUP" : "ALL";
    state.stance = "ALL";
    state.pillar = "ALL";
    state.q = "";
    document.getElementById("searchFedBills").value = "";
    document.getElementById("fedPillarSelect").value = "ALL";
    document.querySelectorAll("#fedAgendaFilterGroup .f-chip").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-fagenda") === state.agendaFilter);
    });

    closeFinderDrawer();
    closePopupBillModal();
    syncUrlState();
    switchView("fed_radar");
    renderFedRadar();
    showToast("✓ Added " + (isPopup ? "⚡ Pop-Up " : "★ Core ") + newBill.bill_number + " to Federal Tracker!");
  }

  // Render View 2 (Federal Radar)
  function renderFedRadar() {
    updateWatchlistUiBadge();
    const filtered = getFilteredBills();
    const totalAll = BUNDLE.bills.length;
    const ruleCount = filtered.filter(isRuleOrNofo).length;
    const popupCount = filtered.filter(isPopUpBill).length;
    const supCount = filtered.filter(function (b) { return b.stance === "Support"; }).length;
    const oppCount = filtered.filter(function (b) { return b.stance === "Oppose" || b.threat_flag; }).length;

    document.getElementById("mFedTotal").textContent =
      filtered.length === totalAll ? String(totalAll) : filtered.length + " / " + totalAll;
    document.getElementById("mFedSplit").textContent =
      (filtered.length - ruleCount) + " Congress Bills · " + ruleCount + " APA Rules · " + popupCount + " ⚡ Pop-Ups";
    document.getElementById("mFedSupport").textContent = String(supCount);
    document.getElementById("mFedOppose").textContent = String(oppCount);

    const scopeForPillars = BUNDLE.bills.filter(function (b) {
      if (state.agendaFilter === "CORE" && !isCoreAgendaBill(b)) return false;
      if (state.agendaFilter === "POPUP" && !isPopUpBill(b)) return false;
      if (state.agendaFilter === "RULES" && !isRuleOrNofo(b)) return false;
      if (state.stance !== "ALL" && b.stance !== state.stance) return false;
      return true;
    });

    let maxPillar = 1;
    const pillarRows = BUNDLE.pillars.map(function (p) {
      const pBills = scopeForPillars.filter(function (b) { return b.primary_pillar === p.id; });
      if (pBills.length > maxPillar) maxPillar = pBills.length;
      return {
        pillar: p,
        total: pBills.length,
        sup: pBills.filter(function (b) { return b.stance === "Support"; }).length,
        amd: pBills.filter(function (b) { return b.stance === "Amend" || b.stance === "Monitor"; }).length,
        opp: pBills.filter(function (b) { return b.stance === "Oppose"; }).length,
      };
    });

    document.getElementById("fedPillarChartStage").innerHTML = pillarRows
      .map(function (row) {
        const isAct = state.pillar === row.pillar.id;
        const wSup = ((row.sup / maxPillar) * 100).toFixed(1);
        const wAmd = ((row.amd / maxPillar) * 100).toFixed(1);
        const wOpp = ((row.opp / maxPillar) * 100).toFixed(1);
        const shortName = PILLAR_SHORT[row.pillar.id] || row.pillar.name;
        return (
          '<div class="pillar-bar-row' + (isAct ? " active-pillar" : "") + '" data-fpillar-click="' + escHtml(row.pillar.id) + '">' +
          '<div class="p-name">' + escHtml(shortName) + "</div>" +
          '<div class="stacked-track">' +
          '<div class="seg-support" style="width:' + wSup + '%"></div>' +
          '<div class="seg-amend" style="width:' + wAmd + '%"></div>' +
          '<div class="seg-oppose" style="width:' + wOpp + '%"></div>' +
          "</div>" +
          '<div class="p-counts">' + row.total + " (" + row.sup + "▲)</div>" +
          "</div>"
        );
      })
      .join("");

    document.querySelectorAll("[data-fpillar-click]").forEach(function (el) {
      el.addEventListener("click", function () {
        const pid = el.getAttribute("data-fpillar-click");
        state.pillar = state.pillar === pid ? "ALL" : pid;
        document.getElementById("fedPillarSelect").value = state.pillar;
        syncUrlState();
        renderFedRadar();
      });
    });

    const buckets = {
      "120th / 119th Congress Bills & Appropriations": 0,
      "Federal Register Rulemakings & Grant NOFOs": 0,
      "⚡ Pop-Up / Emergent Federal Dockets": 0,
    };
    filtered.forEach(function (b) {
      if (isPopUpBill(b)) buckets["⚡ Pop-Up / Emergent Federal Dockets"] += 1;
      else if (isRuleOrNofo(b)) buckets["Federal Register Rulemakings & Grant NOFOs"] += 1;
      else buckets["120th / 119th Congress Bills & Appropriations"] += 1;
    });
    const maxStage = Math.max(1, ...Object.values(buckets));
    document.getElementById("fedStageFunnel").innerHTML = Object.keys(buckets)
      .map(function (label) {
        const c = buckets[label];
        const pct = ((c / maxStage) * 100).toFixed(1);
        return (
          '<div class="stage-row">' +
          '<div style="font-size:11.8px;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escHtml(label) + "</div>" +
          '<div class="stacked-track"><div style="width:' + pct + '%;background:var(--lupe-cobalt);height:100%;"></div></div>' +
          '<div class="p-counts">' + c + "</div>" +
          "</div>"
        );
      })
      .join("");

    const tbody = document.getElementById("fedBillTableBody");
    if (!filtered.length) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="padding:24px;text-align:center;color:var(--ink-muted);">No Federal dockets match your current filters. Click "All Federal" or clear search.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered
      .map(function (b) {
        const shortPillar = PILLAR_SHORT[b.primary_pillar] || b.primary_pillar;
        const isSel = state.selectedBillUid === b.bill_uid;
        const displayTitle =
          b.title && b.title !== b.bill_number && b.title !== b.caption
            ? "<strong>" + escHtml(b.title) + ":</strong> " + escHtml(b.caption)
            : "<strong>" + escHtml(b.caption) + "</strong>";
        return (
          '<tr data-fbill-uid="' + escHtml(b.bill_uid) + '" class="' + (isSel ? "selected-row" : "") + '">' +
          "<td>" +
          '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:3px;">' +
          '<span class="jur-badge jur-DC">DC · ' + escHtml(b.session) + "</span>" +
          "</div>" +
          '<div class="bill-code" style="font-weight:700;font-size:12.4px;color:var(--lupe-navy);">' + escHtml(b.bill_number) + "</div>" +
          "<div>" + agendaTierBadgeHtml(b) + "</div>" +
          '<button type="button" class="watch-star-btn' + (watchlistSet.has(b.bill_uid) ? " watching" : "") +
          '" data-fwatch-toggle="' + escHtml(b.bill_uid) + '">' +
          (watchlistSet.has(b.bill_uid) ? "★ Tracking" : "☆ Track") +
          "</button>" +
          "</td>" +
          "<td>" +
          stanceBadgeHtml(b.stance) +
          (b.assigned_lead ? '<div class="num" style="font-size:10px;color:var(--lupe-cobalt);margin-top:4px;font-weight:700;">Lead: ' + escHtml(b.assigned_lead) + "</div>" : "") +
          (b.urgent_flag ? '<div class="num" style="font-size:10px;color:var(--urgent-fg);margin-top:3px;font-weight:700;">● PRIORITY TIER</div>' : "") +
          "</td>" +
          '<td style="font-size:12px;font-weight:600;color:var(--ink-2);">' + escHtml(shortPillar) + "</td>" +
          "<td>" +
          '<div style="font-size:12.6px;line-height:1.4;margin-bottom:4px;">' + displayTitle + "</div>" +
          '<div style="font-size:11.8px;color:var(--ink-muted);line-height:1.38;">' +
          escHtml((b.summary || "").slice(0, 210)) + ((b.summary || "").length > 210 ? "…" : "") +
          "</div>" +
          "</td>" +
          "<td>" +
          '<div style="font-weight:600;font-size:12px;">' + escHtml(b.author || "Committee / Agency") + "</div>" +
          '<div style="font-size:11.3px;color:var(--ink-muted);margin-top:2px;">' + escHtml(b.committee || "Pending Referral") + "</div>" +
          "</td>" +
          "<td>" +
          '<div class="num" style="font-size:11.2px;font-weight:600;color:var(--ink);">' +
          escHtml((b.status || "").slice(0, 56)) + ((b.status || "").length > 56 ? "…" : "") +
          "</div>" +
          '<div style="font-size:11.2px;color:var(--lupe-cobalt);margin-top:3px;font-weight:600;">Inspect &amp; HOLC Draft →</div>' +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    tbody.querySelectorAll("[data-fwatch-toggle]").forEach(function (starBtn) {
      starBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        toggleBillWatchlist(starBtn.getAttribute("data-fwatch-toggle"), false);
      });
    });

    tbody.querySelectorAll("tr[data-fbill-uid]").forEach(function (tr) {
      tr.addEventListener("click", function () {
        openBillDrawer(tr.getAttribute("data-fbill-uid"));
      });
    });
  }

  // VIEW 1: 6-CHAPTER FEDERAL AGENDA + GOOGLE DOC SYNC
  function loadSyncedGdoc() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(LS_GDOC_SYNC_KEY) : null;
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function renderFedAgenda() {
    const stage = document.getElementById("fedAgendaStage");
    if (!stage) return;
    const fedObj = EXPANSION.federal_agenda || {};
    const chapters = Array.isArray(fedObj) ? fedObj : fedObj.chapters || [];
    const syncedDoc = loadSyncedGdoc();

    const gdocBanner =
      '<div style="background:#FFFDF6;border:1.5px solid var(--lupe-navy);border-left:5px solid var(--lupe-gold);padding:12px 16px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
      "<div>" +
      '<div class="brand-kicker" style="color:var(--lupe-navy);">Google Doc Sync · Source ID <code>19aee5sOf...</code></div>' +
      '<div style="font-size:12.4px;color:var(--ink-2);margin-top:2px;">' +
      (syncedDoc
        ? "<strong>Last Staff Sync:</strong> " + escHtml(syncedDoc.updated_at) + " (" + escHtml(syncedDoc.notes_title || "Imported Priorities") + ")"
        : "Paste new updates or edits from Tania's Federal Agenda Google Doc anytime—persists locally and exports to JSON.") +
      "</div>" +
      "</div>" +
      '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
      '<button class="btn teal" id="btnOpenGdocAgenda" type="button">📄 Sync / Import Google Doc (19aee5sOf...)</button>' +
      (syncedDoc ? '<button class="btn" id="btnExportGdocJson" type="button">Export Synced JSON</button>' : "") +
      "</div>" +
      "</div>";

    const syncedBox = syncedDoc && syncedDoc.raw_text
      ? '<div class="pueblo-ch-card" style="border-top-color:var(--lupe-emerald);background:#F3FBF7;">' +
        '<div class="brand-kicker" style="color:var(--support-fg);">★ Staff-Synced Google Doc Addendum (' + escHtml(syncedDoc.updated_at) + ")</div>" +
        '<h3 style="font-family:var(--serif);font-size:22px;margin:2px 0 6px 0;">' + escHtml(syncedDoc.notes_title || "Imported Federal Agenda Updates") + "</h3>" +
        '<div style="font-size:12.6px;white-space:pre-wrap;line-height:1.5;color:var(--ink-2);">' + escHtml(syncedDoc.raw_text) + "</div>" +
        "</div>"
      : "";

    const chaptersHtml = chapters.length
      ? chapters
          .map(function (ch, idx) {
            const num = ch.number || ch.chapter || idx + 1;
            const title = ch.title || ch.name || "Federal Agenda Chapter";
            const sub = ch.theme || ch.subtitle || "";
            const tier = ch.priority_tier || "Federal Mandate";
            const linkedBills = ch.linked_bill_numbers || [];
            const demands = ch.recommendations || ch.demands || ch.policy_recommendations || [];
            const tmpl = ch.template_id || "DC-1";
            return (
              '<article class="pueblo-ch-card">' +
              '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;border-bottom:1px solid var(--rule);padding-bottom:10px;">' +
              "<div>" +
              '<div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">' +
              '<span class="brand-kicker" style="color:var(--lupe-cobalt);">LUPE FEDERAL AGENDA · CHAPTER 0' + escHtml(num) + "</span>" +
              '<span class="agenda-badge agenda-core" style="margin-top:0;">' + escHtml(tier) + "</span>" +
              "</div>" +
              '<h2 style="font-family:var(--serif);font-size:25px;margin:2px 0;">' + escHtml(title) + "</h2>" +
              (sub ? '<div style="font-size:13px;font-weight:600;color:var(--ink-2);">' + escHtml(sub) + "</div>" : "") +
              (linkedBills.length
                ? '<div class="num" style="font-size:11px;color:var(--lupe-navy);margin-top:4px;">Linked Vehicles: ' + escHtml(linkedBills.join(" · ")) + "</div>"
                : "") +
              "</div>" +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
              '<button type="button" class="btn primary" data-fed-draft="' + escHtml(tmpl) + '">+ Draft HOLC Bill / Rider →</button>' +
              "</div>" +
              "</div>" +
              (ch.narrative ? '<p style="font-size:12.6px;color:var(--ink-2);line-height:1.5;margin:10px 0;">' + escHtml(ch.narrative) + "</p>" : "") +
              '<div style="margin-top:8px;">' +
              (Array.isArray(demands)
                ? demands
                    .map(function (d) {
                      if (typeof d === "string") {
                        return '<div class="pueblo-rec-item" style="font-size:12.6px;line-height:1.5;color:var(--ink-2);">• ' + escHtml(d) + "</div>";
                      }
                      return (
                        '<div class="pueblo-rec-item">' +
                        '<div style="font-weight:700;font-size:13px;">• ' + escHtml(d.headline || d.title || d.bill || "") + "</div>" +
                        '<div style="font-size:12.3px;color:var(--ink-2);margin-top:2px;">' + escHtml(d.detail || d.summary || d.ask || "") + "</div>" +
                        "</div>"
                      );
                    })
                    .join("")
                : "") +
              "</div>" +
              "</article>"
            );
          })
          .join("")
      : '<div class="amend-card">' +
        '<div class="brand-kicker">120th Congress Federal Agenda</div>' +
        '<h2 style="font-family:var(--serif);font-size:24px;margin:4px 0;">Awaiting <code>window.LUPE_STRATEGIC_EXPANSION.federal_agenda</code></h2>' +
        '<p style="color:var(--ink-2);">Use <strong>Sync / Import Google Doc (19aee5sOf...)</strong> above to import live priorities anytime, or wait for the Federal Agenda bundle to load.</p>' +
        "</div>";

    stage.innerHTML =
      '<div class="legal-pipeline-banner">' +
      '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-gold);letter-spacing:0.08em;">LA UNIÓN DEL PUEBLO ENTERO · 120TH U.S. CONGRESS</div>' +
      '<h2 style="font-family:var(--serif);font-size:30px;margin:4px 0;color:#FFFFFF;font-weight:400;">LUPE Federal Legislative Agenda (Washington, D.C.)</h2>' +
      '<div style="font-size:12.6px;color:#E2EBFA;">Permanent Citizenship &amp; Registry (INA § 249) · Stop Bracero 2.0 · Divest DHS/ICE &amp; End 287(g) · Colonia Zero-Match Waivers · OSHA Heat · HEAL &amp; John Lewis VRA.</div>' +
      "</div>" +
      gdocBanner +
      syncedBox +
      chaptersHtml;

    const btnGdoc = document.getElementById("btnOpenGdocAgenda");
    if (btnGdoc) btnGdoc.addEventListener("click", openGdocSyncModal);

    const btnExp = document.getElementById("btnExportGdocJson");
    if (btnExp && syncedDoc) {
      btnExp.addEventListener("click", function () {
        const blob = new Blob([JSON.stringify(syncedDoc, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "lupe_federal_agenda_synced.json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("Exported synced Federal Agenda JSON.");
      });
    }

    stage.querySelectorAll("[data-fed-draft]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        loadTemplateIntoFedDrafter(btn.getAttribute("data-fed-draft"), null, "bill");
      });
    });
  }

  // GOOGLE DOC SYNC MODAL
  function openGdocSyncModal() {
    const backdrop = document.getElementById("gdocModalBackdrop");
    const modal = document.getElementById("gdocModal");
    if (!backdrop || !modal) return;
    const prev = loadSyncedGdoc() || {};

    modal.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;border-bottom:1.5px solid var(--lupe-navy);padding-bottom:10px;margin-bottom:12px;">' +
      "<div>" +
      '<div class="brand-kicker" style="color:var(--lupe-cobalt);">Google Doc Live Sync · Doc ID <code>19aee5sOf...</code></div>' +
      '<h2 id="gdocModalTitle" style="font-family:var(--serif);font-size:24px;margin:2px 0 0 0;">Sync / Import LUPE Federal Agenda Google Doc</h2>' +
      "</div>" +
      '<button class="btn" id="btnCloseGdocModal" type="button">✕ Close</button>' +
      "</div>" +
      '<div class="field-grp"><label for="gdTitle">Update Label / Section Title</label>' +
      '<input id="gdTitle" type="text" value="' + escHtml(prev.notes_title || "120th Congress Federal Agenda Update") + '" /></div>' +
      '<div class="field-grp"><label for="gdBody">Paste Updated Text / Priorities from Federal Google Doc (<code>19aee5sOf...</code>)</label>' +
      '<textarea id="gdBody" style="min-height:170px;" placeholder="Paste new legislative asks, bill numbers, or chapter edits from the LUPE Federal Agenda Google Doc...">' +
      escHtml(prev.raw_text || "") +
      "</textarea></div>" +
      '<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:8px;">' +
      '<button class="btn" id="btnCancelGdocModal" type="button">Cancel</button>' +
      '<button class="btn primary" id="btnSaveGdocModal" type="button">💾 Save Synced Federal Agenda</button>' +
      "</div>";

    backdrop.classList.add("open");
    document.getElementById("btnCloseGdocModal").addEventListener("click", closeGdocSyncModal);
    document.getElementById("btnCancelGdocModal").addEventListener("click", closeGdocSyncModal);
    document.getElementById("btnSaveGdocModal").addEventListener("click", function () {
      const title = document.getElementById("gdTitle").value.trim();
      const rawText = document.getElementById("gdBody").value.trim();
      if (!rawText) {
        showToast("Paste text from the Federal Google Doc before saving.");
        return;
      }
      const payload = {
        source_doc_prefix: "19aee5sOf",
        notes_title: title || "Federal Agenda Update",
        raw_text: rawText,
        updated_at: new Date().toISOString().slice(0, 16).replace("T", " ") + " UTC",
      };
      if (window.localStorage) {
        window.localStorage.setItem(LS_GDOC_SYNC_KEY, JSON.stringify(payload));
      }
      closeGdocSyncModal();
      renderFedAgenda();
      switchView("fed_agenda");
      showToast("✓ Synced Federal Agenda Google Doc update!");
    });
  }

  function closeGdocSyncModal() {
    const backdrop = document.getElementById("gdocModalBackdrop");
    if (backdrop) backdrop.classList.remove("open");
  }

  // VIEW 3: PRIOR FEDERAL BILLS TO AMEND & HOLC LANGUAGE
  function renderFedAmendments() {
    const stage = document.getElementById("fedAmendmentsStage");
    if (!stage) return;
    const items = EXPANSION.federal_amendment_targets || [];

    if (!items.length) {
      stage.innerHTML =
        '<div class="amend-card">' +
        '<div class="brand-kicker">Federal HOLC Redline Engine</div>' +
        '<h2 style="font-family:var(--serif);font-size:24px;margin:4px 0;">Awaiting <code>window.LUPE_STRATEGIC_EXPANSION.federal_amendment_targets</code></h2>' +
        '<p style="color:var(--ink-2);">Displays 8 Federal bills targeted for HOLC statutory amendments (Bracero 2.0 portability, INA § 249 Registry, 42 U.S.C. § 5306 Colonia CDBG, FEMA match waiver, DHS cuts, OSHA heat, HEAL Act, John Lewis VRA).</p>' +
        "</div>";
      return;
    }

    const cardsHtml = items
      .map(function (it, idx) {
        const billNum = it.target_bill_number || it.prior_bill || it.bill_number || "Federal Bill";
        const cong = it.prior_session || it.congress || it.session || "119th -> 120th";
        const title = it.chapter_title || it.title || it.short_title || "";
        const whatItDid = it.what_prior_bill_did || it.what_it_did || it.summary || "";
        const gap = it.lupe_gap_analysis || it.lupe_gap || it.gap_diagnosis || "";
        const statute = it.current_status || it.statute || "";
        const redlineRaw =
          it.proposed_statutory_language ||
          it.redline_statutory_language ||
          it.redline_language ||
          it.holc_language ||
          "";
        const stratType = it.amendment_strategy_type || "HOLC Statutory Amendment";

        return (
          '<article class="amend-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;border-bottom:1px solid var(--rule);padding-bottom:10px;">' +
          "<div>" +
          '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">' +
          '<span class="jur-badge jur-DC">' + escHtml(cong) + "</span>" +
          '<span class="bill-code" style="font-weight:800;font-size:14px;color:var(--lupe-navy);">' + escHtml(billNum) + "</span>" +
          '<span class="agenda-badge agenda-core" style="margin-top:0;">' + escHtml(stratType) + "</span>" +
          "</div>" +
          '<h3 style="font-family:var(--serif);font-size:22px;margin:0;line-height:1.15;">' + escHtml(title) + "</h3>" +
          (statute ? '<div style="font-size:11.6px;color:var(--ink-muted);margin-top:3px;"><strong>Posture:</strong> ' + escHtml(statute) + "</div>" : "") +
          "</div>" +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          '<button type="button" class="btn primary" data-copy-fed-amend="' + idx + '">📋 Copy Congressional Amendment Pitch</button>' +
          '<button type="button" class="btn" data-draft-fed-amend="' + idx + '">Open in HOLC Drafter →</button>' +
          "</div>" +
          "</div>" +
          '<div class="pueblo-two-col" style="margin-top:10px;">' +
          '<div style="background:var(--bg-rail);padding:10px 12px;border-left:3px solid var(--lupe-navy);">' +
          '<div class="brand-kicker" style="margin-bottom:3px;">What Prior Bill / Law Did (' + escHtml(it.prior_author || "Congress") + ")</div>" +
          '<div style="font-size:12.4px;color:var(--ink-2);line-height:1.48;">' + escHtml(whatItDid) + "</div>" +
          "</div>" +
          '<div style="background:var(--oppose-bg);padding:10px 12px;border-left:3px solid var(--oppose-fg);">' +
          '<div class="brand-kicker" style="color:var(--oppose-fg);margin-bottom:3px;">LUPE Structural Diagnosis</div>' +
          '<div style="font-size:12.4px;color:var(--ink-2);line-height:1.48;">' + escHtml(gap) + "</div>" +
          "</div>" +
          "</div>" +
          (it.legislator_pitch_memo
            ? '<div style="background:#FFFDF2;border:1px solid var(--rule);border-left:3.5px solid var(--lupe-gold);padding:9px 12px;margin-top:10px;font-size:12.3px;color:var(--ink);"><strong>Congressional Pitch Memo:</strong> ' +
              escHtml(it.legislator_pitch_memo) +
              "</div>"
            : "") +
          '<div class="drawer-kicker" style="margin-top:12px;">HOLC 120th Congress Redline Statutory Language</div>' +
          '<div class="redline-box">' + formatFedRedlineHtml(redlineRaw) + "</div>" +
          "</article>"
        );
      })
      .join("");

    stage.innerHTML =
      '<div class="legal-pipeline-banner">' +
      '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-gold);letter-spacing:0.08em;">120TH U.S. CONGRESS · HOLC STATUTORY AMENDMENTS</div>' +
      '<h2 style="font-family:var(--serif);font-size:27px;margin:4px 0;color:#FFFFFF;font-weight:400;">Prior Federal Bills to Amend &amp; HOLC Statutory Language</h2>' +
      '<div style="font-size:12.4px;color:#E2EBFA;">Ready-to-file House/Senate Office of the Legislative Counsel (HOLC) rewrites for Bracero 2.0 portability, INA § 249 Registry, CDBG Colonias, FEMA waivers, DHS beds, OSHA Heat, HEAL Act &amp; John Lewis VRA.</div>' +
      "</div>" +
      cardsHtml;

    stage.querySelectorAll("[data-copy-fed-amend]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const it = items[parseInt(btn.getAttribute("data-copy-fed-amend"), 10)];
        if (!it) return;
        const txt = [
          "LUPE 120TH CONGRESS — CONGRESSIONAL AMENDMENT PITCH",
          "Target Federal Bill: " + (it.target_bill_number || it.prior_bill || ""),
          "Chapter / Measure  : " + (it.chapter_title || it.title || ""),
          "",
          "WHAT PRIOR BILL DID:",
          it.what_prior_bill_did || it.what_it_did || "",
          "",
          "LUPE DIAGNOSIS:",
          it.lupe_gap_analysis || it.lupe_gap || "",
          "",
          "PITCH MEMO:",
          it.legislator_pitch_memo || "",
          "",
          "HOLC STATUTORY AMENDMENT TEXT:",
          it.proposed_statutory_language || it.redline_statutory_language || "",
        ].join("\n");
        if (navigator.clipboard) navigator.clipboard.writeText(txt);
        showToast("Copied Congressional Amendment Pitch!");
      });
    });

    stage.querySelectorAll("[data-draft-fed-amend]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const it = items[parseInt(btn.getAttribute("data-draft-fed-amend"), 10)];
        const cEl = document.getElementById("fedDraftCustom");
        if (it && cEl) {
          cEl.value = it.proposed_statutory_language || it.redline_statutory_language || it.lupe_gap_analysis || "";
        }
        loadTemplateIntoFedDrafter((it && it.template_id) || "DC-1", null, "bill");
      });
    });
  }

  function formatFedRedlineHtml(plainText) {
    let safe = escHtml(plainText);
    safe = safe.replace(/_{2,}/g, function (m) {
      return "\u0000BLANK" + m.length + "\u0000";
    });
    safe = safe.replace(/\[([^\[\]\n]{1,220})\]/g, function (full, inner) {
      if (inner.startsWith("Set ")) return full;
      return '<span class="strike">[' + inner + "]</span>";
    });
    safe = safe.replace(/_([^_]+)_/g, "<u>$1</u>");
    safe = safe.replace(/\u0000BLANK(\d+)\u0000/g, function (_, len) {
      return "_".repeat(parseInt(len, 10));
    });
    return safe;
  }

  // VIEW 4: CONGRESSIONAL CHAMPIONS & SENATE/HOUSE GAP ANALYSIS
  function renderFedChampions() {
    const stage = document.getElementById("fedChampionsStage");
    if (!stage) return;
    const rows = EXPANSION.federal_champion_matrix || [];

    if (!rows.length) {
      stage.innerHTML =
        '<div class="amend-card">' +
        '<div class="brand-kicker">Congressional Champions &amp; Senate Gap</div>' +
        '<h2 style="font-family:var(--serif);font-size:24px;margin:4px 0;">Awaiting <code>window.LUPE_STRATEGIC_EXPANSION.federal_champion_matrix</code></h2>' +
        '<p style="color:var(--ink-2);">Maps Texas House champions (Castro, Casar, Escobar, Garcia, Crockett, Gonzalez, Cuellar), TX-15 constituent pressure, and U.S. Senate champions (Padilla, Luján, Durbin) bridging Texas\'s Senate gap.</p>' +
        "</div>";
      return;
    }

    function gapBadgeHtml(status) {
      const low = String(status || "").toLowerCase();
      if (low.includes("strong")) return '<span class="gap-badge gap-strong">● ' + escHtml(status) + "</span>";
      if (low.includes("critical")) return '<span class="gap-badge gap-critical">▲ ' + escHtml(status) + "</span>";
      return '<span class="gap-badge gap-upper">◆ ' + escHtml(status || "Senate Champion Gap") + "</span>";
    }

    function formatFedChamp(obj) {
      if (!obj) return "";
      if (typeof obj === "string") return escHtml(obj);
      return (
        '<div style="font-weight:700;color:var(--ink);">' + escHtml(obj.name || "") +
        (obj.district ? ' <span class="num" style="font-size:10.5px;color:var(--lupe-cobalt);">(' + escHtml(obj.district) + ")</span>" : "") +
        "</div>" +
        (obj.specific_ask ? '<div style="font-size:11.8px;color:var(--ink-2);margin-top:3px;">' + escHtml(obj.specific_ask) + "</div>" : "") +
        (obj.why_needed ? '<div style="font-size:11.8px;color:var(--ink-2);margin-top:3px;"><strong>Leverage:</strong> ' + escHtml(obj.why_needed) + "</div>" : "")
      );
    }

    const bodyHtml = rows
      .map(function (r, idx) {
        const area = r.priority_title || r.priority_area || r.pillar || "";
        const gapStatus = r.gap_status || r.champion_gap || "Senate Champion Gap";
        const ask1 = r.primary_champion_ask || r.tx_house_champion || "";
        const ask2 = r.companion_or_coauthor_ask || r.senate_champion_bridge || "";
        const ask3 = r.crossover_or_committee_gatekeeper || r.appropriations_leverage || "";
        const diag = r.gap_diagnosis || r.diagnosis || "";
        const plan = r.action_plan_to_close_gap || "";

        return (
          "<tr>" +
          "<td>" +
          '<div style="font-weight:700;font-size:13px;color:var(--lupe-navy);">' + escHtml(area) + "</div>" +
          (r.chapter_ref ? '<div class="num" style="font-size:10.3px;color:var(--ink-muted);margin-top:2px;">' + escHtml(r.chapter_ref) + "</div>" : "") +
          '<div style="margin-top:5px;">' + gapBadgeHtml(gapStatus) + "</div>" +
          "</td>" +
          '<td style="font-size:12.2px;">' + formatFedChamp(ask1) + "</td>" +
          '<td style="font-size:12.2px;">' + formatFedChamp(ask2) + "</td>" +
          '<td style="font-size:12.2px;">' + formatFedChamp(ask3) + "</td>" +
          '<td style="font-size:12px;color:var(--ink-2);">' +
          "<div>" + escHtml(diag) + "</div>" +
          (plan ? '<div style="margin-top:4px;color:var(--lupe-cobalt);"><strong>Action Plan:</strong> ' + escHtml(plan) + "</div>" : "") +
          "</td>" +
          '<td><button type="button" class="btn primary" data-copy-fed-champ="' + idx + '">📋 Copy Congressional Ask</button></td>' +
          "</tr>"
        );
      })
      .join("");

    stage.innerHTML =
      '<div class="legal-pipeline-banner">' +
      '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-gold);letter-spacing:0.08em;">120TH CONGRESS · TEXAS SENATE GAP &amp; HOUSE LEVERAGE</div>' +
      '<h2 style="font-family:var(--serif);font-size:27px;margin:4px 0;color:#FFFFFF;font-weight:400;">Congressional Champions &amp; Senate/House Gap Analysis</h2>' +
      '<div style="font-size:12.4px;color:#E2EBFA;">Addresses why Texas lacks a U.S. Senate champion on immigrant &amp; colonia equity—pairing Sen. Padilla, Sen. Luján &amp; Sen. Durbin with TX House allies (Castro, Casar, Escobar, Garcia, Crockett, Gonzalez, Pulido) and Cuellar appropriations leverage.</div>' +
      "</div>" +
      '<table class="bill-table">' +
      "<thead><tr>" +
      '<th style="width:17%">Federal Priority &amp; Gap</th>' +
      '<th style="width:18%">Primary Champion Ask</th>' +
      '<th style="width:18%">Companion / Senate Bridge</th>' +
      '<th style="width:17%">Crossover / Appropriations Lever</th>' +
      '<th style="width:19%">Gap Diagnosis &amp; Action Plan</th>' +
      '<th style="width:11%">Hill Ask</th>' +
      "</tr></thead>" +
      "<tbody>" + bodyHtml + "</tbody>" +
      "</table>";

    stage.querySelectorAll("[data-copy-fed-champ]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const r = rows[parseInt(btn.getAttribute("data-copy-fed-champ"), 10)];
        if (!r) return;
        const p1 = r.primary_champion_ask || {};
        const p2 = r.companion_or_coauthor_ask || {};
        const p3 = r.crossover_or_committee_gatekeeper || {};
        const ask = r.recruitment_memo_template
          ? r.recruitment_memo_template + "\n\nPRIORITY: " + (r.priority_title || "") + "\nGAP STATUS: " + (r.gap_status || "") + "\nPRIMARY ASK: " + (p1.name || "") + " — " + (p1.specific_ask || "")
          : [
              "LUPE 120TH CONGRESS — CONGRESSIONAL CHAMPION ASK",
              "Federal Priority: " + (r.priority_title || r.priority_area || ""),
              "Bench Status    : " + (r.gap_status || ""),
              "",
              "Primary Champion Ask  : " + (p1.name || "") + " — " + (p1.specific_ask || ""),
              "Companion / Senate    : " + (p2.name || "") + " — " + (p2.specific_ask || ""),
              "Gatekeeper / Approps  : " + (p3.name || "") + " — " + (p3.why_needed || ""),
              "",
              "GAP DIAGNOSIS: " + (r.gap_diagnosis || ""),
              "ACTION PLAN  : " + (r.action_plan_to_close_gap || ""),
            ].join("\n");
        if (navigator.clipboard) navigator.clipboard.writeText(ask);
        showToast("Copied Congressional Champion Ask!");
      });
    });
  }

  // VIEW 6: AUTOMATED FEDERAL LITIGATION & 5TH CIRCUIT TRACKER
  function renderFedLegal() {
    const stage = document.getElementById("fedLegalStage");
    if (!stage) return;
    const legal = EXPANSION.txilc_inspired_legal_tracker || {};
    const dockets = legal.litigation_dockets || legal.dockets || legal.cases || [];

    const rowsHtml = dockets.length
      ? dockets
          .map(function (d) {
            return (
              "<tr>" +
              '<td><div style="font-weight:700;color:var(--lupe-navy);">' + escHtml(d.case_name || d.title || "") + '</div><div class="num" style="font-size:10.8px;color:var(--ink-muted);margin-top:2px;">' + escHtml(d.court_and_docket || d.court || "5th Circuit / Federal") + "</div>" +
              (d.target_law_or_policy ? '<div style="font-size:11.3px;color:var(--ink-2);margin-top:3px;"><strong>Statute:</strong> ' + escHtml(d.target_law_or_policy) + "</div>" : "") + "</td>" +
              '<td><span class="stance-tag stance-Oppose" style="white-space:normal;line-height:1.3;">' + escHtml(d.current_status || d.status || "") + "</span></td>" +
              '<td style="font-size:12.2px;color:var(--ink-2);">' + escHtml(d.rgv_colonia_impact || d.impact || "") + "</td>" +
              '<td style="font-size:11.8px;color:var(--ink);">' + escHtml(d.lupe_legal_and_rapid_response_action || d.next_action || "") + "</td>" +
              "</tr>"
            );
          })
          .join("")
      : '<tr><td colspan="4" style="padding:18px;text-align:center;color:var(--ink-muted);">Awaiting federal litigation dockets from <code>window.LUPE_STRATEGIC_EXPANSION</code>.</td></tr>';

    stage.innerHTML =
      '<div class="legal-pipeline-banner">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">' +
      "<div>" +
      '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-gold);letter-spacing:0.08em;">FEDERAL COURTS · 5TH CIRCUIT · SUPREME COURT</div>' +
      '<h2 style="font-family:var(--serif);font-size:27px;margin:4px 0;color:#FFFFFF;font-weight:400;">Automated Federal Litigation &amp; 5th Circuit Tracker</h2>' +
      '<div style="font-size:12.3px;color:#E2EBFA;">Tracks SB 4, DACA, Habeas / Detention, FIEL v. Paxton, and 287(g) federal challenges alongside the National Immigration War Room.</div>' +
      "</div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<a class="btn gold" href="immigration.html">🌎 Open Immigration War Room ↗</a>' +
      '<a class="btn" href="index.html?view=legal" style="background:#FFF;color:var(--lupe-navy);">🏛️ 14-County 287(g) Table →</a>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<table class="bill-table">' +
      '<thead><tr><th style="width:24%">Case &amp; Court</th><th style="width:18%">Posture</th><th style="width:40%">Federal &amp; RGV Impact</th><th style="width:18%">Next Window</th></tr></thead>' +
      "<tbody>" + rowsHtml + "</tbody>" +
      "</table>";
  }

  // VIEW 5: FEDERAL HOLC BILL & APPROPRIATIONS RIDER DRAFTER
  function populateFedDrafterSelects() {
    const tmplSelect = document.getElementById("fedDraftTemplate");
    if (!BUNDLE.templates.some(function (t) { return t.template_id === state.draftTemplateId; })) {
      state.draftTemplateId = BUNDLE.templates.length ? BUNDLE.templates[0].template_id : "";
    }
    tmplSelect.innerHTML = BUNDLE.templates
      .map(function (t) {
        return '<option value="' + escHtml(t.template_id) + '">' + escHtml(t.title) + "</option>";
      })
      .join("");
    tmplSelect.value = state.draftTemplateId;

    const sponsorSelect = document.getElementById("fedDraftSponsor");
    if (!BUNDLE.delegation.some(function (m) { return m.id === state.draftSponsorId; })) {
      state.draftSponsorId = BUNDLE.delegation.length ? BUNDLE.delegation[0].id : "";
    }
    sponsorSelect.innerHTML = BUNDLE.delegation
      .map(function (m) {
        return '<option value="' + escHtml(m.id) + '">' + escHtml(m.district + " — " + m.name + " (" + m.party + ", " + m.chamber + ")") + "</option>";
      })
      .join("");
    sponsorSelect.value = state.draftSponsorId;
  }

  function parseNumericDollars(amountStr) {
    const clean = String(amountStr || "").replace(/[^0-9.]/g, "");
    const val = parseFloat(clean);
    return Number.isFinite(val) && val > 0 ? val : 25000000;
  }

  function formatUsd(num) {
    return "$" + Math.round(num).toLocaleString("en-US");
  }

  function getActiveFedDraftText() {
    const tmpl = BUNDLE.templates.find(function (t) { return t.template_id === state.draftTemplateId; }) || BUNDLE.templates[0];
    if (!tmpl) return { plain: "No Federal template loaded.", html: "No Federal template loaded.", tmpl: null };

    const sponsor = BUNDLE.delegation.find(function (m) { return m.id === state.draftSponsorId; }) || null;
    const colonia = COLONIA_PRESETS[state.draftColonia] || COLONIA_PRESETS.hidalgo_all;
    const amountRaw = document.getElementById("fedDraftAmount").value || "$25,000,000";
    const customClause = document.getElementById("fedDraftCustom").value || "";
    const amountNum = parseNumericDollars(amountRaw);
    const amountFormatted = formatUsd(amountNum);

    const isSenate = sponsor && sponsor.chamber.toLowerCase().includes("senate");
    const lastName = sponsor ? sponsor.name.replace(/^.*"\s*/, "").split(" ").slice(-1)[0] : "Gonzalez";
    const fullSponsor = sponsor ? (isSenate ? "Sen. " : "Rep. ") + sponsor.name + " (" + sponsor.district + ")" : "Rep. Vicente Gonzalez (TX-34)";

    if (state.draftTab === "fiscal") {
      const perHousehold = Math.round(amountNum / Math.max(1, parseInt(colonia.households.replace(/,/g, ""), 10) || 3500));
      const memo = [
        "CONGRESSIONAL APPROPRIATIONS / CBO NEXUS & COLONIA GIS EVIDENCE PACKET — 120TH U.S. CONGRESS",
        "================================================================================",
        "MEASURE          : " + tmpl.title,
        "LEAD SPONSOR     : " + fullSponsor,
        "STATUTORY BASIS  : " + (tmpl.statute_target || "42 U.S.C. § 5306 / Federal Colonia Authority"),
        "TARGET FOOTPRINT : " + colonia.colonia_names + " (" + colonia.county_name + ")",
        "AUTHORIZATION    : " + amountFormatted + " (" + colonia.households + " households · ~$" + perHousehold.toLocaleString("en-US") + " per household)",
        "--------------------------------------------------------------------------------",
        "",
        "1. SATELLITE, LIDAR & CENSUS EVIDENCE BASE",
        "   " + colonia.gis_evidence,
        "",
        "2. FEDERAL APPROPRIATIONS & ZERO-MATCH WAIVER RATIONALE",
        "   • Requested FY 2028 Allocation: " + amountFormatted + " with distressed-colonia non-federal cost-share waiver.",
        "   • Every $1 invested in pre-disaster colonia drainage and streetlighting saves $4–$6 in FEMA disaster outlays.",
        "",
        "3. COMMUNITY GUARDRAIL PROVISO",
        "   • " + customClause,
      ].join("\n");
      return { plain: memo, html: escHtml(memo), tmpl: tmpl };
    }

    if (state.draftTab === "testimony") {
      const card = [
        "LUPE BILINGUAL CONGRESSIONAL HEARING TESTIMONY CARD (120TH U.S. CONGRESS)",
        "================================================================================",
        "MEASURE / BILL : " + tmpl.title,
        "SPONSOR / SEAT : " + fullSponsor,
        "POSITION       : ▲ SUPPORT / A FAVOR (La Unión del Pueblo Entero — LUPE)",
        "--------------------------------------------------------------------------------",
        "",
        "[ENGLISH — 2-MINUTE CONGRESSIONAL TESTIMONY]",
        "\"Chair and Ranking Member, thank you. I am testifying on behalf of La Unión del Pueblo Entero (LUPE)",
        "and working families in " + colonia.colonia_names + " in " + colonia.county_name + ".",
        "We urge Congress to enact " + tmpl.title + " with " + amountFormatted + " and a 100% distressed-colonia",
        "local-match waiver so federal water, lighting, and worker protections actually reach our neighborhoods.\"",
        "",
        "[ESPAÑOL — TESTIMONIO ANTE EL CONGRESO]",
        "\"En nombre de La Unión del Pueblo Entero (LUPE) y las familias de " + colonia.es_place + ",",
        "pedimos al Congreso aprobar esta medida con " + amountFormatted + " y exención de fondos locales para",
        "que las inversiones federales lleguen directamente a nuestras colonias y trabajadores. Muchas gracias.\"",
      ].join("\n");
      return { plain: card, html: escHtml(card), tmpl: tmpl };
    }

    const map = {};
    const rawVars = (tmpl.raw && (tmpl.raw.parameters || tmpl.raw.variables)) || [];
    rawVars.forEach(function (v) { if (v && v.key) map[v.key] = v.default != null ? String(v.default) : ""; });
    map.CONGRESS_NUMBER = "120TH";
    map.SESSION_NUMBER = "1ST";
    map.SPONSOR_NAME = isSenate ? "Mr./Ms. " + lastName : "Mr./Ms. " + lastName + " of Texas";
    map.MEMBER_NAME = fullSponsor;
    map.MEMBER_OFFICE = fullSponsor;
    map.COSPONSOR_LIST = "Mr. Castro, Mr. Casar, Ms. Escobar, Ms. Garcia, Mr. Cuellar, Mr. Vicente Gonzalez, and Mr. Pulido";
    map.FEDERAL_REQUEST_AMOUNT = amountFormatted;
    map.LOCAL_MATCH_AMOUNT = "$0 (100% Economically Distressed Colonia Waiver Requested)";
    map.COLONIA_NAMES = colonia.colonia_names;
    map.COUNTY_NAME = colonia.county_name;
    map.RECIPIENT_ENTITY = colonia.recipient_entity;
    map.HOUSEHOLDS_BENEFITED = colonia.households;
    map.FISCAL_YEAR = "2028";
    map.DATE = "January 2027";
    if (customClause.trim()) map.SPECIFIC_ASK = customClause.trim();

    let out = String(tmpl.body_text || "").replace(/\{\{([A-Z0-9_]+)\}\}/g, function (_, key) {
      return map[key] != null && map[key] !== "" ? map[key] : "[Set " + key + "]";
    });
    if (customClause.trim() && !String(tmpl.body_text || "").includes("{{SPECIFIC_ASK}}")) {
      out += "\n\nSEC. [COMMUNITY GUARDRAIL].\n    \"Provided further, That " + customClause.trim() + "\"";
    }
    return { plain: out, html: escHtml(out), tmpl: tmpl };
  }

  function renderFedDrafterOutput() {
    const res = getActiveFedDraftText();
    document.getElementById("fedLegalPaperOutput").innerHTML = res.html;
  }

  function loadTemplateIntoFedDrafter(templateId, sponsorId, tab) {
    state.draftTemplateId = templateId;
    if (sponsorId) state.draftSponsorId = sponsorId;
    if (tab) state.draftTab = tab;

    document.querySelectorAll("[data-feddoctab]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-feddoctab") === state.draftTab);
    });
    populateFedDrafterSelects();
    switchView("fed_drafter");
    renderFedDrafterOutput();
  }

  // FEDERAL BILL DETAIL DRAWER
  function openBillDrawer(uid) {
    const bill = BUNDLE.bills.find(function (b) { return b.bill_uid === uid; });
    if (!bill) return;
    state.selectedBillUid = uid;
    syncUrlState();
    renderFedRadar();

    const raw = bill.raw || {};
    const pillar = pillarById[bill.primary_pillar] || { name: bill.primary_pillar, name_es: "" };
    const noteKey = "lupe_note_" + bill.bill_uid;
    const savedNote = window.localStorage ? window.localStorage.getItem(noteKey) || "" : "";
    const levers = raw.action_levers || (raw.action_needed ? [raw.action_needed] : bill.last_action ? [bill.last_action] : []);

    const drawer = document.getElementById("billDrawer");
    drawer.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1.5px solid var(--ink);padding-bottom:12px;">' +
      "<div>" +
      '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">' +
      '<span class="jur-badge jur-DC">DC · ' + escHtml(bill.session) + "</span>" +
      stanceBadgeHtml(bill.stance) +
      agendaTierBadgeHtml(bill) +
      "</div>" +
      '<h2 style="font-family:var(--serif);font-size:24px;margin:0;line-height:1.12;">' + escHtml(bill.bill_number) + " — " + escHtml(bill.title) + "</h2>" +
      "</div>" +
      '<button class="btn" id="btnCloseDrawer" type="button">✕ Close</button>' +
      "</div>" +
      '<div class="drawer-kicker">LUPE Priority Pillar</div>' +
      '<div style="font-weight:700;font-size:13px;">' + escHtml(pillar.name) + "</div>" +
      '<div class="drawer-kicker">Official Caption / Scope</div>' +
      '<div style="font-size:13px;line-height:1.5;">' + escHtml(bill.caption) + "</div>" +
      '<div class="drawer-kicker">Border &amp; Colonia Impact</div>' +
      '<div style="font-size:13px;line-height:1.52;background:var(--bg-rail);padding:10px 12px;border-left:3px solid var(--lupe-cobalt);">' + escHtml(bill.summary) + "</div>" +
      '<div class="drawer-kicker">Sponsor &amp; Committee / Agency</div>' +
      '<div style="font-size:12.5px;"><strong>Sponsor:</strong> ' + escHtml(bill.author || "Committee Docket") + "</div>" +
      '<div style="font-size:12.5px;margin-top:2px;"><strong>Committee / Agency:</strong> ' + escHtml(bill.committee || "Pending Referral") + "</div>" +
      '<div class="drawer-kicker">Recommended Hill &amp; Organizing Move</div>' +
      '<ul style="margin:4px 0 0 0;padding-left:18px;font-size:12.5px;line-height:1.48;">' +
      levers.map(function (lv) { return "<li>" + escHtml(lv) + "</li>"; }).join("") +
      "</ul>" +
      '<div class="drawer-rule-box" style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button class="btn' + (watchlistSet.has(bill.bill_uid) ? " watchlist-active" : "") + '" id="btnDrawerWatch" type="button">' +
      (watchlistSet.has(bill.bill_uid) ? "★ Tracking in Watchlist" : "☆ + Track in My Watchlist") +
      "</button>" +
      '<button class="btn primary" id="btnDrawerToFedDrafter" type="button">Load HOLC / Appropriations Draft →</button>' +
      (bill.source_url ? '<a class="btn" href="' + escHtml(bill.source_url) + '" target="_blank" rel="noopener noreferrer">Congress.gov / FedReg ↗</a>' : "") +
      (bill.is_custom || bill.source === "team_custom"
        ? '<button class="btn" id="btnRemoveCustomBill" type="button" style="color:var(--oppose-fg);border-color:var(--oppose-fg);">Remove Custom Bill</button>'
        : "") +
      "</div>" +
      '<div class="drawer-rule-box">' +
      '<label class="drawer-kicker" for="drawerOrganizerNote" style="display:block;margin-top:0;">D.C. &amp; Field Whip Notes (Saved Locally)</label>' +
      '<textarea id="drawerOrganizerNote" style="width:100%;min-height:68px;border:1px solid var(--rule);padding:8px;font-family:var(--sans);font-size:12.5px;">' + escHtml(savedNote) + "</textarea>" +
      "</div>";

    document.getElementById("drawerBackdrop").classList.add("open");
    drawer.classList.add("open");

    document.getElementById("btnCloseDrawer").addEventListener("click", closeBillDrawer);
    document.getElementById("btnDrawerWatch").addEventListener("click", function () {
      toggleBillWatchlist(bill.bill_uid, false);
      openBillDrawer(bill.bill_uid);
    });
    const btnRem = document.getElementById("btnRemoveCustomBill");
    if (btnRem) {
      btnRem.addEventListener("click", function () {
        BUNDLE.bills = BUNDLE.bills.filter(function (x) { return x.bill_uid !== bill.bill_uid; });
        saveAllCustomBills(loadAllCustomBills().filter(function (x) { return x.bill_uid !== bill.bill_uid; }));
        watchlistSet.delete(bill.bill_uid);
        saveWatchlistSet(watchlistSet);
        closeBillDrawer();
        showToast("Removed custom Federal bill.");
      });
    }
    document.getElementById("drawerOrganizerNote").addEventListener("input", function (e) {
      if (window.localStorage) window.localStorage.setItem(noteKey, e.target.value);
    });
    document.getElementById("btnDrawerToFedDrafter").addEventListener("click", function () {
      const targetTmpl = PILLAR_DEFAULT_TEMPLATE[bill.primary_pillar] || "DC-1";
      closeBillDrawer();
      loadTemplateIntoFedDrafter(targetTmpl, null, "bill");
    });
  }

  function closeBillDrawer() {
    state.selectedBillUid = null;
    document.getElementById("drawerBackdrop").classList.remove("open");
    document.getElementById("billDrawer").classList.remove("open");
    syncUrlState();
    renderFedRadar();
  }

  function closeFinderDrawer() {
    state.finderOpen = false;
    document.getElementById("finderDrawer").classList.remove("open");
    if (!state.selectedBillUid) document.getElementById("drawerBackdrop").classList.remove("open");
  }

  // FEDERAL BILL FINDER + LIVE FEDERAL REGISTER API SEARCH
  function openFinderDrawer(prefillQuery) {
    closeBillDrawer();
    state.finderOpen = true;
    const fDrawer = document.getElementById("finderDrawer");
    const pillarOpts = BUNDLE.pillars
      .map(function (p) { return '<option value="' + escHtml(p.id) + '">' + escHtml(PILLAR_SHORT[p.id] || p.name) + "</option>"; })
      .join("");

    fDrawer.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1.5px solid var(--ink);padding-bottom:12px;">' +
      "<div>" +
      '<div class="brand-kicker" style="color:var(--lupe-cobalt);">120th Congress &amp; Live Federal Register API</div>' +
      '<h2 style="font-family:var(--serif);font-size:24px;margin:2px 0 0 0;line-height:1.12;">Find &amp; + Track Federal Bills &amp; Rules</h2>' +
      '<div style="font-size:11.8px;color:var(--ink-muted);margin-top:3px;">Search by Congress bill (<code>H.R. 4367</code>, <code>S. 3348</code>) or keyword (<code>H-2A</code>, <code>colonia</code>, <code>CDBG</code>, <code>OSHA heat</code>).</div>' +
      "</div>" +
      '<button class="btn" id="btnCloseFinder" type="button">✕ Close</button>' +
      "</div>" +
      '<div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap;">' +
      '<input id="finderQueryInput" type="search" style="flex:1;min-width:180px;border:1.5px solid var(--ink);padding:8px 10px;font-family:var(--sans);font-size:13px;" placeholder="Type H.R./S. # or topic (H-2A, colonia, asylum, CDBG)..." value="' +
      escHtml(prefillQuery || "") +
      '" />' +
      '<button class="btn primary" id="btnRunFedRegLive" type="button">Search Federal Register API</button>' +
      "</div>" +
      '<div id="finderSmartResolver" style="margin-top:10px;"></div>' +
      '<div class="drawer-kicker">Federal Companion &amp; Discovery Catalog Bills</div>' +
      '<div id="finderCatalogResults"></div>' +
      '<div class="drawer-kicker">Live Federal Register API Results (DHS · DOL H-2A · HUD · FEMA · OSHA)</div>' +
      '<div id="finderLiveApiResults" style="font-size:12px;color:var(--ink-muted);">Click <strong>Search Federal Register API</strong> above to query real-time federal rules &amp; notices.</div>' +
      '<div class="drawer-rule-box" style="background:var(--bg-rail);padding:12px 14px;border:1px solid var(--rule);margin-top:16px;">' +
      '<div class="brand-kicker" style="margin-bottom:6px;">+ Quick-Add Any Brand-New Federal Bill or Amendment</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">FEDERAL BILL / DOCKET #</label>' +
      '<input id="qaBillNum" type="text" placeholder="e.g. H.R. 5210 or S. 412" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;" /></div>' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">AGENDA STATUS</label>' +
      '<select id="qaAgenda" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;"><option value="popup">⚡ Pop-Up / Off-Agenda</option><option value="core_added">★ Add to Federal Agenda</option></select></div>' +
      "</div>" +
      '<div style="margin-bottom:8px;"><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">TITLE OR SUMMARY</label>' +
      '<textarea id="qaCaption" style="width:100%;min-height:52px;padding:6px;border:1px solid var(--rule);background:#FFF;font-family:var(--sans);font-size:12.3px;" placeholder="Paste title or Congress.gov summary..."></textarea></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">SPONSOR</label>' +
      '<input id="qaAuthor" type="text" placeholder="e.g. Rep. Casar / Sen. Padilla" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;" /></div>' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">LUPE STANCE</label>' +
      '<select id="qaStance" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;"><option value="Support">▲ Support</option><option value="Amend" selected>◆ Amend / Fix</option><option value="Oppose">▼ Oppose</option><option value="Monitor">◉ Monitor</option></select></div>' +
      "</div>" +
      '<div style="margin-bottom:10px;"><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">LUPE PILLAR</label>' +
      '<select id="qaPillar" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;">' + pillarOpts + "</select></div>" +
      '<button class="btn primary" id="btnSaveCustomBill" type="button" style="width:100%;justify-content:center;">+ Save &amp; Track Federal Bill</button>' +
      "</div>";

    document.getElementById("drawerBackdrop").classList.add("open");
    fDrawer.classList.add("open");
    document.getElementById("btnCloseFinder").addEventListener("click", closeFinderDrawer);

    const qInp = document.getElementById("finderQueryInput");
    const qaCaption = document.getElementById("qaCaption");
    const qaPillar = document.getElementById("qaPillar");
    const qaBillNum = document.getElementById("qaBillNum");

    qaCaption.addEventListener("input", function () {
      qaPillar.value = autoDetectPillarFromText(qaCaption.value);
    });

    function renderInstant() {
      const q = qInp.value.trim();
      const qLow = q.toLowerCase();
      const resolved = resolveDcBillUrls(q);
      const smartBox = document.getElementById("finderSmartResolver");
      if (resolved) {
        qaBillNum.value = resolved.formatted;
        smartBox.innerHTML =
          '<div style="background:#FFFDF6;border:1.5px solid var(--lupe-navy);border-left:4px solid var(--lupe-gold);padding:10px 12px;">' +
          '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-navy);">CONGRESS.GOV BILL DETECTED: ' + escHtml(resolved.formatted) + "</div>" +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' +
          '<a class="btn" href="' + escHtml(resolved.historyUrl) + '" target="_blank" rel="noopener noreferrer">Congress.gov 119th ↗</a>' +
          '<a class="btn" href="' + escHtml(resolved.search120Url) + '" target="_blank" rel="noopener noreferrer">Search 120th Congress ↗</a>' +
          '<button class="btn primary" id="btnInstDc" type="button">+ Quick-Track ' + escHtml(resolved.formatted) + "</button>" +
          "</div></div>";
        const bInst = document.getElementById("btnInstDc");
        if (bInst) {
          bInst.addEventListener("click", function () {
            addNewFedBillToDocket({
              jurisdiction: "DC",
              session: "120th",
              bill_number: resolved.formatted,
              title: qaCaption.value.trim() || resolved.formatted + " — Tracked Federal Bill",
              caption: qaCaption.value.trim() || resolved.formatted + " — Tracked Federal Bill",
              author: document.getElementById("qaAuthor").value.trim(),
              stance: document.getElementById("qaStance").value,
              agenda_status: document.getElementById("qaAgenda").value,
              primary_pillar: qaPillar.value,
              source_url: resolved.historyUrl,
            });
          });
        }
      } else {
        const congUrl = "https://www.congress.gov/search?q=" + encodeURIComponent(JSON.stringify({ source: "legislation", search: q || "colonia" }));
        smartBox.innerHTML =
          '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:var(--bg-rail);padding:8px 10px;border:1px solid var(--rule);">' +
          '<span class="num" style="font-size:10.5px;font-weight:700;">CONGRESS.GOV DEEP-LINK:</span>' +
          '<a class="btn" href="' + escHtml(congUrl) + '" target="_blank" rel="noopener noreferrer">Search Congress.gov ↗</a>' +
          "</div>";
      }

      const catMatches = DISCOVERY_CATALOG.filter(function (item) {
        if (!qLow) return true;
        return (item.bill_number + " " + item.title + " " + item.summary + " " + item.author).toLowerCase().includes(qLow);
      }).slice(0, 6);

      const catBox = document.getElementById("finderCatalogResults");
      catBox.innerHTML = catMatches.length
        ? catMatches
            .map(function (item, idx) {
              const alreadyIn = BUNDLE.bills.some(function (b) { return b.bill_number.toUpperCase() === item.bill_number.toUpperCase(); });
              return (
                '<div class="finder-result-card">' +
                '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
                "<div>" +
                '<span class="jur-badge jur-DC">DC · ' + escHtml(item.session) + "</span> " +
                '<strong class="num" style="font-size:12.5px;">' + escHtml(item.bill_number) + "</strong> · " +
                stanceBadgeHtml(item.stance) +
                '<div style="font-weight:700;font-size:12.5px;margin-top:4px;">' + escHtml(item.title) + "</div>" +
                '<div style="font-size:11.6px;color:var(--ink-muted);margin-top:2px;">' + escHtml(item.summary) + "</div>" +
                "</div>" +
                '<button type="button" class="btn ' + (alreadyIn ? "watchlist-active" : "primary") + '" data-fcat="' + idx + '" style="flex-shrink:0;">' +
                (alreadyIn ? "★ Tracked" : "+ Track") +
                "</button>" +
                "</div></div>"
              );
            })
            .join("")
        : '<div style="font-size:12px;color:var(--ink-muted);">No catalog entries match "' + escHtml(q) + '".</div>';

      catBox.querySelectorAll("[data-fcat]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const item = catMatches[parseInt(btn.getAttribute("data-fcat"), 10)];
          if (item) addNewFedBillToDocket(item);
        });
      });
    }

    async function runFedRegApi() {
      const q = qInp.value.trim() || "colonia OR H-2A OR immigration";
      const box = document.getElementById("finderLiveApiResults");
      box.innerHTML = '<div class="num" style="font-size:11.5px;">Querying live Federal Register API for "' + escHtml(q) + '"…</div>';
      try {
        const url = "https://www.federalregister.gov/api/v1/documents.json?per_page=5&order=newest&conditions%5Bterm%5D=" + encodeURIComponent(q);
        const resp = await fetch(url);
        const data = await resp.json();
        const results = (data && data.results) || [];
        if (!results.length) {
          box.innerHTML = '<div style="font-size:12px;color:var(--ink-muted);">No Federal Register notices found for "' + escHtml(q) + '".</div>';
          return;
        }
        box.innerHTML = results
          .map(function (doc, i) {
            return (
              '<div class="finder-result-card">' +
              '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
              "<div>" +
              '<span class="jur-badge jur-DC">FED REG · ' + escHtml(doc.type || "Notice") + "</span> " +
              '<span class="num" style="font-size:11px;color:var(--ink-muted);">' + escHtml(doc.publication_date || "") + " · " + escHtml(doc.document_number || "") + "</span>" +
              '<div style="font-weight:700;font-size:12.3px;margin-top:3px;">' + escHtml(doc.title || "") + "</div>" +
              '<div style="font-size:11.4px;color:var(--ink-muted);margin-top:2px;">' + escHtml((doc.abstract || "").slice(0, 165)) + "…</div>" +
              "</div>" +
              '<button type="button" class="btn teal" data-add-fr="' + i + '" style="flex-shrink:0;">+ Track Rule</button>' +
              "</div></div>"
            );
          })
          .join("");
        box.querySelectorAll("[data-add-fr]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const doc = results[parseInt(btn.getAttribute("data-add-fr"), 10)];
            if (!doc) return;
            addNewFedBillToDocket({
              jurisdiction: "DC",
              session: "120th",
              bill_number: "FR " + (doc.document_number || "Rule"),
              title: doc.title || "Federal Register Rulemaking",
              caption: doc.title || "Federal Register Rulemaking",
              summary: doc.abstract || "Tracked from live Federal Register API.",
              author: (doc.agencies && doc.agencies[0] && doc.agencies[0].name) || "Federal Agency",
              committee: "Federal Register / APA Rulemaking",
              status: (doc.type || "Notice") + " (" + (doc.publication_date || "") + ")",
              stance: "Amend",
              agenda_status: "popup",
              primary_pillar: autoDetectPillarFromText((doc.title || "") + " " + (doc.abstract || "")),
              source_url: doc.html_url || "https://www.federalregister.gov/",
            });
          });
        });
      } catch (_) {
        box.innerHTML = '<div style="font-size:12px;color:var(--oppose-fg);">Offline or network blocked — use Quick-Add below to track any Federal docket offline.</div>';
      }
    }

    qInp.addEventListener("input", renderInstant);
    document.getElementById("btnRunFedRegLive").addEventListener("click", runFedRegApi);
    document.getElementById("btnSaveCustomBill").addEventListener("click", function () {
      const bnum = qaBillNum.value.trim();
      const cap = qaCaption.value.trim();
      if (!bnum && !cap) {
        showToast("Enter a Federal Bill # (e.g. H.R. 5210) or title.");
        return;
      }
      addNewFedBillToDocket({
        jurisdiction: "DC",
        session: "120th",
        bill_number: bnum || "DRAFT-DC",
        title: cap || bnum,
        caption: cap || bnum,
        summary: cap || "Custom Federal docket added by LUPE team.",
        author: document.getElementById("qaAuthor").value.trim() || "Sponsor Pending",
        stance: document.getElementById("qaStance").value,
        agenda_status: document.getElementById("qaAgenda").value,
        primary_pillar: qaPillar.value,
      });
    });

    renderInstant();
    setTimeout(function () { qInp.focus(); }, 60);
  }

  // POP-UP / OFF-AGENDA FEDERAL BILL MODAL
  function openPopupBillModal() {
    const backdrop = document.getElementById("popupModalBackdrop");
    const modal = document.getElementById("popupModal");
    if (!backdrop || !modal) return;

    const pillarOpts = BUNDLE.pillars
      .map(function (p) { return '<option value="' + escHtml(p.id) + '">' + escHtml(PILLAR_SHORT[p.id] || p.name) + "</option>"; })
      .join("");

    modal.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;border-bottom:1.5px solid var(--lupe-navy);padding-bottom:10px;margin-bottom:12px;">' +
      "<div>" +
      '<div class="brand-kicker" style="color:var(--popup-fg);">⚡ Rapid Federal Intake · 120th Congress / Agency Rule</div>' +
      '<h2 id="popupModalTitle" style="font-family:var(--serif);font-size:24px;margin:2px 0 0 0;">+ Add Pop-Up / Off-Agenda Federal Bill</h2>' +
      "</div>" +
      '<button class="btn" id="btnClosePopupModal" type="button">✕ Close</button>' +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="puBillNum">Bill / Docket # *</label>' +
      '<input id="puBillNum" type="text" placeholder="e.g. H.R. 5210, S. 412, DHS Rule 2027-04" /></div>' +
      '<div class="field-grp"><label for="puSession">Congress / Venue</label>' +
      '<select id="puSession"><option value="120th">120th U.S. Congress</option><option value="119th">119th Carryover</option><option value="FedReg">Federal Register APA Rule</option></select></div>' +
      "</div>" +
      '<div class="field-grp"><label for="puTitle">Short Title &amp; What Popped Up *</label>' +
      '<input id="puTitle" type="text" placeholder="e.g. House Rules manager amendment expanding 287(g) jail reimbursements" /></div>' +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="puAgendaRel">Relationship to LUPE Federal Agenda</label>' +
      '<select id="puAgendaRel">' +
      '<option value="popup" selected>⚡ Pop-Up / Emergent (Not on Original Agenda)</option>' +
      '<option value="core_added">★ Add to LUPE Federal Core Agenda</option>' +
      "</select></div>" +
      '<div class="field-grp"><label for="puStance">LUPE Stance</label>' +
      '<select id="puStance">' +
      '<option value="Oppose">▼ Oppose (Defensive Alert)</option>' +
      '<option value="Support">▲ Support</option>' +
      '<option value="Amend">◆ Amend / Fix</option>' +
      '<option value="Monitor">◉ Monitor</option>' +
      "</select></div>" +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="puPillar">Pillar / Issue Area</label>' +
      '<select id="puPillar">' + pillarOpts + "</select></div>" +
      '<div class="field-grp"><label for="puAuthor">Author / Sponsor</label>' +
      '<input id="puAuthor" type="text" placeholder="e.g. Rep. Casar / Sen. Padilla / DHS" /></div>' +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="puHearing">Hearing / Markup / Comment Date</label>' +
      '<input id="puHearing" type="text" placeholder="e.g. Feb 12, 2027 · House Judiciary Markup" /></div>' +
      '<div class="field-grp"><label for="puLead">Assigned LUPE Lead</label>' +
      '<input id="puLead" type="text" placeholder="e.g. Tania, Dani, Michael, Comms/Legal" /></div>' +
      "</div>" +
      '<div class="field-grp"><label for="puNotes">Whip / Coalition Notes</label>' +
      '<textarea id="puNotes" placeholder="CHC whip target, Senate companion ask, rapid-response press plan..."></textarea></div>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:8px;">' +
      '<button class="btn" id="btnCancelPopupModal" type="button">Cancel</button>' +
      '<button class="btn gold" id="btnSubmitPopupModal" type="button">⚡ Save Pop-Up Bill to Federal Tracker</button>' +
      "</div>";

    backdrop.classList.add("open");

    const titleInp = document.getElementById("puTitle");
    const pillarSel = document.getElementById("puPillar");
    titleInp.addEventListener("input", function () {
      pillarSel.value = autoDetectPillarFromText(titleInp.value);
    });

    document.getElementById("btnClosePopupModal").addEventListener("click", closePopupBillModal);
    document.getElementById("btnCancelPopupModal").addEventListener("click", closePopupBillModal);
    document.getElementById("btnSubmitPopupModal").addEventListener("click", function () {
      const bnum = document.getElementById("puBillNum").value.trim();
      const title = titleInp.value.trim();
      if (!bnum || !title) {
        showToast("Please enter both a Bill / Docket # and Short Title.");
        return;
      }
      addNewFedBillToDocket({
        jurisdiction: "DC",
        session: document.getElementById("puSession").value,
        bill_number: bnum,
        title: title,
        caption: title,
        agenda_status: document.getElementById("puAgendaRel").value,
        stance: document.getElementById("puStance").value,
        primary_pillar: pillarSel.value,
        author: document.getElementById("puAuthor").value.trim() || "Sponsor Pending",
        hearing_date: document.getElementById("puHearing").value.trim(),
        assigned_lead: document.getElementById("puLead").value.trim() || "LUPE Federal Desk",
        whip_notes: document.getElementById("puNotes").value.trim(),
      });
    });

    setTimeout(function () {
      const b = document.getElementById("puBillNum");
      if (b) b.focus();
    }, 50);
  }

  function closePopupBillModal() {
    const backdrop = document.getElementById("popupModalBackdrop");
    if (backdrop) backdrop.classList.remove("open");
  }

  const VIEW_META = {
    fed_agenda: {
      heading: "LUPE Federal Legislative Agenda (120th U.S. Congress)",
      sub: "All 6 Federal chapters plus Google Doc live sync (19aee5sOf...): Registry INA § 249, Stop Bracero 2.0, Divest DHS/ICE, Colonia Waivers, OSHA Heat & HEAL/VRA.",
    },
    fed_radar: {
      heading: "120th U.S. Congress & Federal Rules Priority Docket",
      sub: "Strictly Federal legislation, Federal Register APA rules, and team Pop-Up emergent dockets.",
    },
    fed_amendments: {
      heading: "Prior Federal Bills to Amend & HOLC Statutory Redlines",
      sub: "8 Federal bills diagnosed with ready-to-file HOLC statutory amendments and 1-click Congressional pitches.",
    },
    fed_champions: {
      heading: "Congressional Champions & Senate/House Gap Analysis",
      sub: "Addresses the Texas U.S. Senate gap via Padilla/Luján/Durbin partnerships, TX House allies, and Cuellar appropriations leverage.",
    },
    fed_drafter: {
      heading: "Federal HOLC Bill & FY28 Appropriations Rider Drafter",
      sub: "Generates 120th Congress HOLC bills, HUD/USDA/DHS appropriations riders, CBO/GIS memos, and bilingual Congressional witness cards.",
    },
    fed_legal: {
      heading: "Automated Federal Litigation & 5th Circuit Tracker",
      sub: "Tracks federal court dockets (SB 4, DACA, Habeas, 287(g)) and bridges to the National Immigration War Room.",
    },
  };

  function switchView(viewName) {
    state.view = VALID_VIEWS.includes(viewName) ? viewName : "fed_radar";
    document.querySelectorAll(".nav-btn[data-fview]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-fview") === state.view);
    });
    document.querySelectorAll(".view-panel").forEach(function (panel) {
      panel.classList.toggle("active", panel.id === "fview-" + state.view);
    });
    const meta = VIEW_META[state.view] || VIEW_META.fed_radar;
    document.getElementById("fedViewHeading").textContent = meta.heading;
    document.getElementById("fedViewSubtitle").textContent = meta.sub;
    const rail = document.getElementById("leftRail");
    if (rail) rail.classList.remove("mobile-open");
    syncUrlState();
  }

  function exportFedCsv() {
    const rows = getFilteredBills();
    const headers = [
      "Jurisdiction",
      "Congress_or_Venue",
      "Bill_Number",
      "Agenda_Status",
      "LUPE_Stance",
      "Priority_Pillar",
      "Title",
      "Caption",
      "Sponsor",
      "Committee_or_Agency",
      "Hearing_Date",
      "Assigned_Lead",
      "Status",
      "Whip_Notes",
      "Source_URL",
    ];
    const csvLines = [headers.join(",")];
    rows.forEach(function (b) {
      const vals = [
        "DC",
        b.session,
        b.bill_number,
        isPopUpBill(b) ? "Pop-Up / Off-Agenda" : "Core Federal Agenda",
        b.stance,
        PILLAR_SHORT[b.primary_pillar] || b.primary_pillar,
        b.title,
        b.caption,
        b.author,
        b.committee,
        b.hearing_date || "",
        b.assigned_lead || "",
        b.status,
        b.whip_notes || "",
        b.source_url,
      ].map(function (v) { return '"' + String(v || "").replace(/"/g, '""') + '"'; });
      csvLines.push(vals.join(","));
    });
    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "LUPE_120th_Federal_Legislative_Docket.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Exported " + rows.length + " Federal dockets to CSV.");
  }

  function initEvents() {
    const pillarSel = document.getElementById("fedPillarSelect");
    BUNDLE.pillars.forEach(function (p) {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = PILLAR_SHORT[p.id] || p.name;
      pillarSel.appendChild(opt);
    });
    pillarSel.value = state.pillar;

    document.querySelectorAll(".nav-btn[data-fview]").forEach(function (btn) {
      btn.addEventListener("click", function () { switchView(btn.getAttribute("data-fview")); });
    });

    const btnOpenMobile = document.getElementById("btnOpenMobileRail");
    const btnCloseMobile = document.getElementById("btnCloseMobileRail");
    const rail = document.getElementById("leftRail");
    if (btnOpenMobile && rail) btnOpenMobile.addEventListener("click", function () { rail.classList.add("mobile-open"); });
    if (btnCloseMobile && rail) btnCloseMobile.addEventListener("click", function () { rail.classList.remove("mobile-open"); });

    document.getElementById("btnOpenPopupTop").addEventListener("click", openPopupBillModal);
    document.getElementById("btnOpenPopupInline").addEventListener("click", openPopupBillModal);
    document.getElementById("btnOpenFinderTop").addEventListener("click", function () { openFinderDrawer(state.q); });
    document.getElementById("btnOpenFinderInline").addEventListener("click", function () { openFinderDrawer(state.q); });
    document.getElementById("btnOpenGdocTop").addEventListener("click", openGdocSyncModal);
    document.getElementById("btnJumpFedAgendaHero").addEventListener("click", function () { switchView("fed_agenda"); });

    document.getElementById("btnToggleWatchlistOnly").addEventListener("click", function () {
      if (!state.watchlistOnly && watchlistSet.size === 0) {
        showToast("Tap ☆ Track on any Federal row to build your Watchlist!");
        return;
      }
      state.watchlistOnly = !state.watchlistOnly;
      updateWatchlistUiBadge();
      syncUrlState();
      renderFedRadar();
    });

    document.querySelectorAll("#fedAgendaFilterGroup .f-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-fagenda") === state.agendaFilter);
      chip.addEventListener("click", function () {
        state.agendaFilter = chip.getAttribute("data-fagenda");
        document.querySelectorAll("#fedAgendaFilterGroup .f-chip").forEach(function (c) { c.classList.toggle("active", c === chip); });
        syncUrlState();
        renderFedRadar();
      });
    });

    document.querySelectorAll("#fedStanceFilterGroup .f-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-fstance") === state.stance);
      chip.addEventListener("click", function () {
        state.stance = chip.getAttribute("data-fstance");
        document.querySelectorAll("#fedStanceFilterGroup .f-chip").forEach(function (c) { c.classList.toggle("active", c === chip); });
        syncUrlState();
        renderFedRadar();
      });
    });

    pillarSel.addEventListener("change", function () {
      state.pillar = pillarSel.value;
      syncUrlState();
      renderFedRadar();
    });

    const searchInp = document.getElementById("searchFedBills");
    searchInp.value = state.q;
    searchInp.addEventListener("input", function () {
      state.q = searchInp.value;
      syncUrlState();
      renderFedRadar();
    });

    document.getElementById("btnCopyShareUrl").addEventListener("click", function () {
      syncUrlState();
      if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
      showToast("Copied Federal team link (with filters & Pop-Up bills)!");
    });
    document.getElementById("btnExportCsv").addEventListener("click", exportFedCsv);

    document.getElementById("drawerBackdrop").addEventListener("click", function () {
      closeBillDrawer();
      closeFinderDrawer();
    });
    document.getElementById("popupModalBackdrop").addEventListener("click", function (ev) {
      if (ev.target === document.getElementById("popupModalBackdrop")) closePopupBillModal();
    });
    document.getElementById("gdocModalBackdrop").addEventListener("click", function (ev) {
      if (ev.target === document.getElementById("gdocModalBackdrop")) closeGdocSyncModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (state.selectedBillUid) closeBillDrawer();
        if (state.finderOpen) closeFinderDrawer();
        closePopupBillModal();
        closeGdocSyncModal();
      }
    });

    document.getElementById("fedDraftTemplate").addEventListener("change", function (e) {
      state.draftTemplateId = e.target.value;
      syncUrlState();
      renderFedDrafterOutput();
    });
    document.getElementById("fedDraftSponsor").addEventListener("change", function (e) {
      state.draftSponsorId = e.target.value;
      renderFedDrafterOutput();
    });
    document.getElementById("fedDraftColonia").addEventListener("change", function (e) {
      state.draftColonia = e.target.value;
      renderFedDrafterOutput();
    });
    document.getElementById("fedDraftAmount").addEventListener("input", renderFedDrafterOutput);
    document.getElementById("fedDraftCustom").addEventListener("input", renderFedDrafterOutput);

    document.querySelectorAll("[data-feddoctab]").forEach(function (tabBtn) {
      tabBtn.addEventListener("click", function () {
        state.draftTab = tabBtn.getAttribute("data-feddoctab");
        document.querySelectorAll("[data-feddoctab]").forEach(function (b) { b.classList.toggle("active", b === tabBtn); });
        renderFedDrafterOutput();
      });
    });

    document.getElementById("btnCopyFedDraft").addEventListener("click", function () {
      const res = getActiveFedDraftText();
      if (navigator.clipboard) navigator.clipboard.writeText(res.plain);
      showToast("Copied Federal HOLC draft text!");
    });
    document.getElementById("btnDownloadFedDraft").addEventListener("click", function () {
      const res = getActiveFedDraftText();
      const slug = (res.tmpl ? res.tmpl.template_id : "lupe_fed120") + "_" + state.draftTab + ".md";
      const blob = new Blob([res.plain], { type: "text/markdown;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = slug;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Downloaded " + slug);
    });
  }

  // Boot Federal Workbench
  readUrlState();
  initClocks();
  populateFedDrafterSelects();
  initEvents();
  renderFedRadar();
  renderFedAgenda();
  renderFedAmendments();
  renderFedChampions();
  renderFedDrafterOutput();
  renderFedLegal();
  switchView(state.view);
  if (state.selectedBillUid) {
    openBillDrawer(state.selectedBillUid);
  }
  if (state.finderOpen) {
    openFinderDrawer(state.q);
  }
})();
