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
  const LS_SHARED_WATCHLIST_KEY = "lupe_watchlist_v1";
  const LS_WATCHLISTS_KEY = "lupe_fed_watchlists_v1";
  const LS_POPUP_BILLS_KEY = "lupe_custom_popup_bills_v2";
  const LS_FED_POPUP_BILLS_KEY = "lupe_fed_popup_bills_v2";
  const LS_TX_WATCHLIST_KEY = "lupe_tracked_watchlist_v1";
  const LS_LEGACY_CUSTOM_KEY = "lupe_custom_tracked_bills_v1";
  const LS_GDOC_SYNC_KEY = "lupe_federal_gdoc_sync_v1";

  const DEFAULT_WATCHLISTS = [
    { id: "starred", name: "My Starred Watchlist", uids: [] },
    { id: "urgent_hearing", name: "Urgent Hearing Watch", uids: [] },
    { id: "colonia_infra", name: "Colonia & Infrastructure List", uids: [] },
  ];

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

  function loadWatchlistStore() {
    let store = null;
    try {
      const raw = window.localStorage ? window.localStorage.getItem(LS_WATCHLISTS_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.lists)) store = parsed;
      }
    } catch (_) {}
    if (!store) {
      store = {
        activeListId: "starred",
        lists: DEFAULT_WATCHLISTS.map(function (l) {
          return { id: l.id, name: l.name, uids: [] };
        }),
      };
    }
    DEFAULT_WATCHLISTS.forEach(function (def) {
      if (!store.lists.some(function (l) { return l.id === def.id; })) {
        store.lists.push({ id: def.id, name: def.name, uids: [] });
      }
    });
    const starredList = store.lists.find(function (l) { return l.id === "starred"; }) || store.lists[0];
    try {
      if (window.localStorage) {
        [LS_WATCHLIST_KEY, LS_SHARED_WATCHLIST_KEY].forEach(function (key) {
          const r = window.localStorage.getItem(key);
          const arr = r ? JSON.parse(r) : [];
          if (Array.isArray(arr)) {
            arr.forEach(function (uid) {
              if (uid && !starredList.uids.includes(uid)) starredList.uids.push(uid);
            });
          }
        });
      }
    } catch (_) {}
    if (!store.activeListId || !store.lists.some(function (l) { return l.id === store.activeListId; })) {
      store.activeListId = "starred";
    }
    return store;
  }

  let watchlistStore = loadWatchlistStore();

  function getActiveWatchlistObj() {
    return (
      watchlistStore.lists.find(function (l) { return l.id === watchlistStore.activeListId; }) ||
      watchlistStore.lists[0]
    );
  }

  function syncActiveWatchlistSetFromStore() {
    const active = getActiveWatchlistObj();
    watchlistSet.clear();
    (active.uids || []).forEach(function (uid) {
      watchlistSet.add(uid);
    });
  }

  function saveWatchlistStore() {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(LS_WATCHLISTS_KEY, JSON.stringify(watchlistStore));
        const starred = watchlistStore.lists.find(function (l) { return l.id === "starred"; }) || watchlistStore.lists[0];
        const active = getActiveWatchlistObj();
        const combined = Array.from(new Set([].concat(starred.uids || [], active.uids || [])));
        window.localStorage.setItem(LS_WATCHLIST_KEY, JSON.stringify(combined));
        window.localStorage.setItem(LS_SHARED_WATCHLIST_KEY, JSON.stringify(combined));
      }
    } catch (_) {}
  }

  function loadWatchlistSet() {
    const active = getActiveWatchlistObj();
    return new Set(Array.isArray(active.uids) ? active.uids : []);
  }

  function saveWatchlistSet(setObj) {
    const active = getActiveWatchlistObj();
    active.uids = Array.from(setObj);
    saveWatchlistStore();
  }

  function loadAllCustomBills() {
    const out = [];
    try {
      if (window.localStorage) {
        [LS_FED_POPUP_BILLS_KEY, LS_POPUP_BILLS_KEY, LS_LEGACY_CUSTOM_KEY].forEach(function (key) {
          const raw = window.localStorage.getItem(key);
          const arr = raw ? JSON.parse(raw) : [];
          if (Array.isArray(arr)) {
            arr.forEach(function (x) {
              if (x && x.bill_uid && !out.some(function (o) { return o.bill_uid === x.bill_uid; })) {
                out.push(x);
              }
            });
          }
        });
      }
    } catch (_) {}
    return out;
  }

  function saveAllCustomBills(list) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(LS_POPUP_BILLS_KEY, JSON.stringify(list));
        window.localStorage.setItem(
          LS_FED_POPUP_BILLS_KEY,
          JSON.stringify(list.filter(function (x) { return x && x.jurisdiction === "DC"; }))
        );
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
    "fed_delegation",
    "fed_amendments",
    "fed_champions",
    "fed_drafter",
    "fed_legal",
    "canvas",
    "briefing",
  ];

  const LUPE_TEAM_ANALYSTS = [
    "Tania Chávez (Executive Strategy)",
    "Dani Marrero Hi (Deputy Dir. / Policy)",
    "Michael Mireles (Civic Engagement)",
    "LUPE Policy Fellow",
    "Valle Fuerte Organizing Lead",
    "Legal & Coalition Partner",
  ];

  const LUPE_IMPACT_PRIORITIES = [
    "Standard Watch",
    "High Priority",
    "Critical / Red-Line",
    "Background",
  ];

  const LS_ASSIGN_PREFIX = "lupe_bill_assign_";
  const LS_FED_CANVAS_NODES_KEY = "lupe_fed_canvas_nodes_v1";
  const LS_FED_HEARING_COV_KEY = "lupe_fed_hearing_cov_v1";
  const LS_FED_CUSTOM_HEARINGS_KEY = "lupe_fed_custom_hearings_v1";

  function getBillAssignment(bill) {
    const defLead = (bill && bill.assigned_lead) || "";
    const defPrio = (bill && bill.urgent_flag) ? "Critical / Red-Line" : "Standard Watch";
    if (!bill || !window.localStorage) return { lead: defLead, priority: defPrio };
    try {
      const raw = window.localStorage.getItem(LS_ASSIGN_PREFIX + bill.bill_uid);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          lead: parsed.lead !== undefined ? parsed.lead : defLead,
          priority: parsed.priority || defPrio,
        };
      }
    } catch (_) {}
    return { lead: defLead, priority: defPrio };
  }

  function saveBillAssignment(uid, lead, priority) {
    if (!window.localStorage) return;
    try {
      window.localStorage.setItem(LS_ASSIGN_PREFIX + uid, JSON.stringify({ lead: lead || "", priority: priority || "Standard Watch" }));
    } catch (_) {}
  }

  const FED_PIPELINE_STAGES = [
    "FILED",
    "IN COMMITTEE",
    "OUT OF COMMITTEE",
    "ON CALENDAR",
    "PASSED CHAMBER",
    "TO EXEC",
    "LAW",
  ];

  function computeFedPipelineStage(bill) {
    const st = ((bill.status || "") + " " + (bill.session || "") + " " + (bill.last_action || "") + " " + (bill.bill_number || "")).toLowerCase();
    if (st.includes("p.l.") || st.includes("public law") || st.includes("enacted") || st.includes("final rule") || st.includes("active federal statutory")) return 6;
    if (st.includes("to president") || st.includes("enrolled") || st.includes("awaiting signature")) return 5;
    if (st.includes("passed house") || st.includes("passed senate") || st.includes("passed t&i")) return 4;
    if (st.includes("nofo") || st.includes("nprm") || st.includes("comment") || st.includes("calendar") || st.includes("floor") || st.includes("negotiating") || st.includes("reinstated")) return 3;
    if (st.includes("reported") || st.includes("markup") || st.includes("out of committee")) return 2;
    if (st.includes("referred") || st.includes("committee") || st.includes("pending") || st.includes("injunction")) return 1;
    return 0;
  }

  function getFedProceduralContext(bill, stageIdx) {
    const contexts = [
      "Introduced / Co-Sponsor Whip Stage: Bill is in the House or Senate hopper awaiting committee action. Key window for CHC & TX House allies to sign on as co-sponsors and anchor colonias definitions.",
      "Committee Markup & Appropriations Window: Chair controls subcommittee hearing & markup schedule. For THUD CDBG, Ag 306C, and FEMA BRIC, submit Community Project Funding (CPF) requests and Dear Colleague letters here.",
      "Reported Out of Committee: Cleared committee markup (often with CBO score & manager's amendment) and awaiting House Rules Committee or Senate Majority Leader floor scheduling.",
      "Floor Calendar / Cloture / APA Rulemaking Clock: House Rules sets structured vs. closed amendment rules; Senate requires 60-vote cloture (unless budget reconciliation or must-pass omnibus). For Federal Register NPRMs/NOFOs, public comment & colonia grant windows are active.",
      "Passed One Chamber: Cleared House or Senate and messaged across the Capitol for companion alignment or conference committee.",
      "Enrolled & Sent to President: Passed both chambers in identical text; President has 10 days (excluding Sundays) to sign or veto.",
      "Enacted Public Law / Active Federal Program: Focus shifts to OMB/HUD/USDA/FEMA/DOL agency implementation, 0%-match NOFO waivers, and federal court enforcement.",
    ];
    return contexts[stageIdx] || contexts[0];
  }

  function renderFedPipelineHtml(bill) {
    const curIdx = computeFedPipelineStage(bill);
    const stepsHtml = FED_PIPELINE_STAGES.map(function (label, idx) {
      const cls = idx < curIdx ? "done" : idx === curIdx ? "current" : "";
      const dotText = idx < curIdx ? "✓" : String(idx + 1);
      return (
        '<div class="pipeline-step ' + cls + '">' +
        '<div class="pipeline-dot">' + dotText + "</div>" +
        '<div class="pipeline-label">' + escHtml(label) + "</div>" +
        "</div>"
      );
    }).join("");
    return (
      '<div class="pipeline-card">' +
      '<div class="drawer-kicker" style="margin:0;">7-Stage Federal Legislative &amp; APA Rulemaking Pipeline</div>' +
      '<div class="pipeline-stepper">' + stepsHtml + "</div>" +
      '<div class="procedural-context-box">' +
      '<div class="procedural-context-kicker">LUPE PROCEDURAL CONTEXT · STAGE ' + (curIdx + 1) + " OF 7 (" + escHtml(FED_PIPELINE_STAGES[curIdx]) + ")</div>" +
      "<div>" + escHtml(getFedProceduralContext(bill, curIdx)) + "</div>" +
      "</div>" +
      "</div>"
    );
  }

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
    canvasBoardId: "fed_bracero_visas",
    canvasSelectedNodeId: null,
    briefingQuery: "",
    briefingTopicKey: "full",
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
              showToast("Imported " + importedCount + " shared Federal Pop-Up bill(s) from team link!");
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
    const elDel = document.getElementById("navFedCountDelegation");
    if (elDel) elDel.textContent = String(BUNDLE.delegation.length);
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
        const extra = ((b.assigned_lead || "") + " " + (b.whip_notes || "")).toLowerCase();
        if (!extra.includes(qLow) && scoreDiscoveryItem(b, qLow).score <= 0) return false;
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

  const SVG_BOLT_XS =
    '<svg class="btn-svg-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
  const SVG_BOOKMARK_XS =
    '<svg class="btn-svg-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>';
  const SVG_BOOKMARK_FILLED_XS =
    '<svg class="btn-svg-icon" width="11" height="11" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>';
  const SVG_USER_XS =
    '<svg class="btn-svg-icon" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

  function agendaTierBadgeHtml(b) {
    if (isPopUpBill(b)) return '<span class="agenda-badge agenda-popup">' + SVG_BOLT_XS + " POP-UP / OFF-AGENDA</span>";
    if (b.agenda_status === "core_added") return '<span class="agenda-badge agenda-core">CORE AGENDA (ADDED)</span>';
    return '<span class="agenda-badge agenda-core">FEDERAL AGENDA</span>';
  }

  function updateWatchlistUiBadge() {
    const activeList = getActiveWatchlistObj();
    const lbl = document.getElementById("watchlistCountLabel");
    if (lbl) lbl.textContent = String((activeList.uids || []).length);
    const btn = document.getElementById("btnToggleWatchlistOnly");
    if (btn) btn.classList.toggle("watchlist-active", state.watchlistOnly);
    populateWatchlistSelect();
    const pBadge = document.getElementById("fedPopupCountBadge");
    if (pBadge) pBadge.textContent = String(BUNDLE.bills.filter(isPopUpBill).length);
    document.getElementById("navFedCountBills").textContent = String(BUNDLE.bills.length);
  }

  function populateWatchlistSelect() {
    const sel = document.getElementById("watchlistListSelect");
    if (!sel) return;
    sel.innerHTML = watchlistStore.lists
      .map(function (l) {
        return (
          '<option value="' + escHtml(l.id) + '"' + (l.id === watchlistStore.activeListId ? " selected" : "") + ">" +
          escHtml(l.name) + " (" + (l.uids || []).length + ")" +
          "</option>"
        );
      })
      .join("");
  }

  function toggleBillInNamedList(uid, listId, silent) {
    if (!uid) return;
    const targetList = watchlistStore.lists.find(function (l) { return l.id === listId; }) || getActiveWatchlistObj();
    if (!Array.isArray(targetList.uids)) targetList.uids = [];
    const idx = targetList.uids.indexOf(uid);
    if (idx >= 0) {
      targetList.uids.splice(idx, 1);
      if (!silent) showToast("Removed from " + targetList.name + ".");
    } else {
      targetList.uids.push(uid);
      if (!silent) showToast("Added to " + targetList.name + ".");
    }
    syncActiveWatchlistSetFromStore();
    saveWatchlistStore();
    updateWatchlistUiBadge();
    syncUrlState();
    renderFedRadar();
  }

  function createCustomWatchlist(rawName) {
    const clean = String(rawName || "").trim();
    if (!clean) {
      showToast("Enter a name for the new watchlist.");
      return null;
    }
    const existing = watchlistStore.lists.find(function (l) {
      return l.name.toLowerCase() === clean.toLowerCase();
    });
    if (existing) {
      watchlistStore.activeListId = existing.id;
      syncActiveWatchlistSetFromStore();
      saveWatchlistStore();
      updateWatchlistUiBadge();
      showToast("Switched to existing watchlist: " + existing.name);
      return existing;
    }
    const newId = "custom_" + clean.toLowerCase().replace(/[^a-z0-9]+/g, "_").slice(0, 24) + "_" + Date.now().toString(36).slice(-3);
    const created = { id: newId, name: clean, uids: [] };
    watchlistStore.lists.push(created);
    watchlistStore.activeListId = newId;
    syncActiveWatchlistSetFromStore();
    saveWatchlistStore();
    updateWatchlistUiBadge();
    renderFedRadar();
    showToast("Created watchlist: " + clean);
    return created;
  }

  function toggleBillWatchlist(uid, silent) {
    if (!uid) return;
    toggleBillInNamedList(uid, watchlistStore.activeListId, silent);
  }

  const BUILTIN_KEYWORD_SYNONYMS = {
    definition: ["definition", "define", "defined", "eligibility", "criteria", "cutoff", "1990", "2005", "5306", "17.921", "2306.581", "1926c", "designation", "statute"],
    colonia: ["colonia", "colonias", "economically distressed", "edap", "cdbg", "subdivision", "unincorporated", "plat"],
    streetlights: ["streetlight", "streetlights", "light", "lighting", "alumbrado", "luz", "280.003", "txdot", "dark"],
    luz: ["luz", "streetlight", "streetlights", "alumbrado", "280.003", "lighting", "dark"],
    drainage: ["drainage", "drain", "flood", "stormwater", "fema", "bric", "hmgp", "fif", "lidar"],
    "287(g)": ["287(g)", "287g", "detainer", "ice", "sheriff", "sb 4", "sensitive", "locations", "protected", "1000-foot", "church", "school"],
    sensitive: ["sensitive", "protected", "locations", "school", "church", "hospital", "fqhc", "1061", "455", "buffer"],
    wage: ["wage", "wages", "$18", "18", "minimum", "overtime", "theft", "pay", "living"],
    heat: ["heat", "osha", "shade", "water", "valdivia", "hb 2127", "preemption", "outdoor", "4443", "2298"],
    dream: ["dream", "dreamer", "dreamers", "daca", "tuition", "plyler", "1589", "3348", "hb 1403", "education"],
    tuition: ["tuition", "dream", "in-state", "higher", "college", "hb 1403", "dreamers"],
    bracero: ["bracero", "h-2a", "h2a", "aewr", "guestworker", "farmworker", "4367", "9535", "3227"],
    "h-2a": ["h-2a", "h2a", "bracero", "aewr", "guestworker", "agricultural", "4367", "9535"],
    registry: ["registry", "249", "1259", "1929", "1972", "4696", "citizenship", "green card"],
    medicaid: ["medicaid", "heal", "clinic", "fqhc", "health", "138%", "sb 31", "hb 101", "hjr 21"],
    voting: ["voting", "vote", "voter", "vra", "save act", "sb 1", "ballot", "language", "bilingual"],
  };

  function getMergedSynonymMap() {
    const ext = window.LUPE_KEYWORD_SYNONYMS || {};
    const out = Object.assign({}, BUILTIN_KEYWORD_SYNONYMS);
    Object.keys(ext).forEach(function (k) {
      const lowK = String(k).toLowerCase();
      const base = out[lowK] || [];
      const add = Array.isArray(ext[k]) ? ext[k] : [];
      out[lowK] = Array.from(new Set(base.concat(add.map(function (x) { return String(x).toLowerCase(); }))));
    });
    return out;
  }

  function tokenizeKeywordQuery(q) {
    const stop = { and: 1, or: 1, the: 1, of: 1, for: 1, in: 1, to: 1, a: 1, an: 1, by: 1, with: 1, "2.0": 1, para: 1, todos: 1 };
    const rawParts = String(q || "")
      .toLowerCase()
      .split(/[\s/&,;]+/)
      .map(function (s) { return s.replace(/^[^a-z0-9$]+|[^a-z0-9)]+$/g, ""); })
      .filter(function (s) { return s && s.length >= 2 && !stop[s]; });
    return Array.from(new Set(rawParts));
  }

  function buildUnifiedDiscoveryPool() {
    const map = new Map();
    function normKey(jur, bnum) {
      return String(jur || "DC").toUpperCase() + "::" + String(bnum || "").toUpperCase().replace(/\s+/g, " ").trim();
    }
    function upsert(item) {
      if (!item || !item.bill_number) return;
      const jur = item.jurisdiction === "TX" ? "TX" : "DC";
      const k = normKey(jur, item.bill_number);
      const prev = map.get(k);
      if (!prev) {
        map.set(k, Object.assign({ jurisdiction: jur }, item));
      } else {
        const mergedKw = Array.from(new Set([].concat(prev.keywords || [], prev.matched_keywords || [], item.keywords || [], item.matched_keywords || [])));
        const mergedSt = Array.from(new Set([].concat(prev.matched_statutes || [], item.matched_statutes || [])));
        prev.keywords = mergedKw;
        prev.matched_keywords = mergedKw;
        prev.matched_statutes = mergedSt;
        if (!prev.summary && item.summary) prev.summary = item.summary;
        if (!prev.source_url && item.source_url) prev.source_url = item.source_url;
      }
    }

    (RAW_BUNDLE.bills || []).forEach(function (b) {
      upsert(Object.assign({}, b, { _origin: "Core Tracked Docket" }));
    });
    loadAllCustomBills().forEach(function (b) {
      upsert(Object.assign({}, b, { _origin: "Team Pop-Up / Watch" }));
    });
    (window.LUPE_DISCOVERY_CATALOG || []).forEach(function (c) {
      upsert(Object.assign({}, c, { _origin: "Discovery Catalog" }));
    });
    (EXPANSION.state_amendment_targets || []).forEach(function (it) {
      upsert({
        jurisdiction: "TX",
        session: it.prior_session || "89R -> 90R",
        bill_number: it.target_bill_number,
        title: it.chapter_title,
        caption: it.what_prior_bill_did || it.chapter_title,
        summary: [it.what_prior_bill_did, it.lupe_gap_analysis].filter(Boolean).join(" — "),
        author: it.prior_author || "Prior TX Sponsor",
        committee: it.amendment_strategy_type || "90R Amendment Vehicle",
        stance: "Amend",
        primary_pillar: it.priority_pillar || autoDetectPillarFromText(it.chapter_title + " " + it.what_prior_bill_did),
        status: it.current_status || "90R Amendment Target",
        keywords: [it.amendment_strategy_type, it.chapter_title, it.proposed_statutory_language || ""],
        _origin: "TX Amendment Target",
      });
    });
    (EXPANSION.federal_amendment_targets || []).forEach(function (it) {
      upsert({
        jurisdiction: "DC",
        session: it.prior_session || "119th -> 120th",
        bill_number: it.target_bill_number,
        title: it.chapter_title,
        caption: it.what_prior_bill_did || it.chapter_title,
        summary: [it.what_prior_bill_did, it.lupe_gap_analysis].filter(Boolean).join(" — "),
        author: it.prior_author || "Congressional Sponsor",
        committee: it.amendment_strategy_type || "120th HOLC Amendment Vehicle",
        stance: "Amend",
        primary_pillar: it.priority_pillar || autoDetectPillarFromText(it.chapter_title + " " + it.what_prior_bill_did),
        status: it.current_status || "Federal Amendment Target",
        keywords: [it.amendment_strategy_type, it.chapter_title, it.proposed_statutory_language || ""],
        _origin: "Federal Amendment Target",
      });
    });
    return Array.from(map.values());
  }

  function scoreDiscoveryItem(item, rawQuery) {
    const q = String(rawQuery || "").trim().toLowerCase();
    if (!q) return { score: 1, matchedTerms: [], allMatched: true };
    const synMap = getMergedSynonymMap();
    const tokens = tokenizeKeywordQuery(q);
    const hay = [
      item.bill_number,
      item.title,
      item.caption,
      item.summary,
      item.author,
      item.committee,
      item.status,
      item.primary_pillar,
      (item.keywords || []).join(" "),
      (item.matched_keywords || []).join(" "),
      (item.matched_statutes || []).join(" "),
    ]
      .join(" ")
      .toLowerCase();

    let score = 0;
    const matchedTerms = [];
    if (hay.includes(q)) score += 45;
    if ((item.bill_number || "").toLowerCase() === q) score += 60;

    let groupsHit = 0;
    tokens.forEach(function (tok) {
      const stem = tok.replace(/(ing|tion|s)$/i, "");
      const variants = [tok];
      if (stem.length >= 3 && stem !== tok) variants.push(stem);
      const syns = synMap[tok] || synMap[stem] || [];
      const allSyns = variants.concat(syns);

      let directHit = false;
      let synHit = "";
      for (let i = 0; i < variants.length; i++) {
        if (hay.includes(variants[i])) {
          directHit = true;
          break;
        }
      }
      if (!directHit) {
        for (let j = 0; j < allSyns.length; j++) {
          if (hay.includes(allSyns[j])) {
            synHit = allSyns[j];
            break;
          }
        }
      }
      if (directHit) {
        groupsHit += 1;
        score += 22;
        if (!matchedTerms.includes(tok)) matchedTerms.push(tok);
      } else if (synHit) {
        groupsHit += 1;
        score += 14;
        if (!matchedTerms.includes(synHit)) matchedTerms.push(synHit);
      }
    });

    if (tokens.length > 1 && groupsHit === tokens.length) {
      score += 28;
    }
    if (tokens.length === 0 && hay.includes(q)) {
      groupsHit = 1;
      score += 20;
    }
    return {
      score: groupsHit > 0 || hay.includes(q) ? score : 0,
      matchedTerms: matchedTerms,
      allMatched: tokens.length <= 1 ? groupsHit > 0 : groupsHit === tokens.length,
    };
  }

  function generateKeywordWatchId(jur) {
    const prefix = jur === "TX" ? "KW-TX-" : "KW-US-";
    const allItems = (RAW_BUNDLE.bills || []).concat(loadAllCustomBills());
    let maxNum = 0;
    allItems.forEach(function (b) {
      const m = String(b.bill_number || "").toUpperCase().match(new RegExp("^" + prefix.replace("-", "\\-") + "(\\d+)$"));
      if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
    });
    return prefix + String(maxNum + 1).padStart(2, "0");
  }

  function isTxBillSavedInStatePortal(item) {
    const bnum = String(item.bill_number || "").toUpperCase();
    let txWatch = [];
    try {
      const rw = window.localStorage ? window.localStorage.getItem(LS_TX_WATCHLIST_KEY) : null;
      if (rw) txWatch = JSON.parse(rw) || [];
    } catch (_) {}
    const customTx = loadAllCustomBills().filter(function (c) { return !c.jurisdiction || c.jurisdiction === "TX"; });
    if (customTx.some(function (c) { return String(c.bill_number || "").toUpperCase() === bnum; })) return true;
    if (item.bill_uid && Array.isArray(txWatch) && txWatch.includes(item.bill_uid)) return true;
    return false;
  }

  function saveCrossPortalTxBill(item) {
    const bnum = (item.bill_number || generateKeywordWatchId("TX")).trim();
    const uid =
      item.bill_uid ||
      "custom_tx_" + bnum.replace(/[^A-Za-z0-9]+/g, "_").toLowerCase() + "_" + Date.now().toString(36).slice(-4);
    const isCoreTx = (RAW_BUNDLE.bills || []).some(function (b) {
      return b.jurisdiction === "TX" && (b.bill_uid === uid || String(b.bill_number || "").toUpperCase() === bnum.toUpperCase());
    });
    const newObj = isCoreTx
      ? null
      : {
          bill_uid: uid,
          jurisdiction: "TX",
          session: item.session || "90R",
          bill_number: bnum,
          title: item.title || bnum,
          caption: item.caption || item.title || bnum,
          summary: item.summary || item.caption || "Tracked from Federal Portal cross-level keyword search.",
          author: item.author || "Sponsor Pending",
          status: item.status || "Tracked from Cross-Level Keyword Search",
          last_action: "Saved from Federal Portal Cross-Level Discovery",
          last_action_date: new Date().toISOString().slice(0, 10),
          committee: item.committee || "Pending Committee Referral",
          agenda_status: item.agenda_status || "popup",
          is_popup: (item.agenda_status || "popup") === "popup",
          primary_pillar: item.primary_pillar || autoDetectPillarFromText((item.title || "") + " " + (item.summary || "")),
          relevance_score: 94,
          stance: item.stance || "Amend",
          urgent_flag: true,
          threat_flag: item.stance === "Oppose",
          source: "team_custom",
          source_url: item.source_url || "https://capitol.texas.gov/Search/TextSearch.aspx",
          is_custom: true,
          raw: { action_needed: "Coordinate Texas 90R RGV delegation whip from TX State Portal." },
        };

    try {
      if (window.localStorage) {
        if (newObj) {
          const curV2 = loadAllCustomBills();
          if (!curV2.some(function (x) { return x.bill_uid === uid; })) {
            curV2.unshift(newObj);
            saveAllCustomBills(curV2);
          }
        }
        [LS_TX_WATCHLIST_KEY, LS_SHARED_WATCHLIST_KEY].forEach(function (key) {
          const raw = window.localStorage.getItem(key);
          const arr = raw ? JSON.parse(raw) : [];
          if (Array.isArray(arr) && !arr.includes(uid)) {
            arr.push(uid);
            window.localStorage.setItem(key, JSON.stringify(arr));
          }
        });
      }
    } catch (_) {}
    showToast("Saved " + bnum + " to Texas 90R State Portal & Watchlist.");
    return uid;
  }

  function buildAiClassificationHtml(bill, pillar) {
    const kws = (bill.matched_keywords && bill.matched_keywords.length ? bill.matched_keywords : []).slice(0, 5);
    const stats = (bill.matched_statutes && bill.matched_statutes.length ? bill.matched_statutes : (bill.raw && bill.raw.statutory_citations) || []).slice(0, 3);
    const rawRel = Number(bill.relevance_score || 0);
    const confPct = rawRel >= 80 && rawRel <= 99 ? rawRel : Math.min(98, 86 + kws.length * 2 + stats.length * 2);

    const criteria = [];
    if (kws.length) criteria.push("Keywords: " + kws.join(", "));
    if (stats.length) criteria.push("Statutes: " + stats.join(", "));
    criteria.push("Stance Signal: " + (bill.stance === "Oppose" ? "Defensive Red-Line" : bill.stance === "Support" ? "Offensive Federal Priority" : "Amendment / Policy Fix"));
    if (!kws.length && !stats.length) {
      criteria.push("Topic Heuristic: " + (PILLAR_SHORT[bill.primary_pillar] || pillar.name));
    }

    return (
      '<div class="ai-classify-card">' +
      '<div class="ai-classify-head">' +
      '<span class="drawer-kicker" style="margin:0;color:var(--lupe-cobalt);">AI Topic Classification &amp; Priority Criteria</span>' +
      '<span class="ai-conf-badge">' + confPct + '% Pillar Match</span>' +
      "</div>" +
      '<div style="font-size:12.5px;font-weight:700;margin-top:4px;color:var(--ink);">Topic: ' + escHtml(pillar.name) + "</div>" +
      '<div class="ai-criteria-chips">' +
      criteria.map(function (c) { return '<span class="ai-criteria-chip">' + escHtml(c) + "</span>"; }).join("") +
      "</div>" +
      "</div>"
    );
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
    const rawBnum = String(record.bill_number || "").trim();
    const bnum = rawBnum || generateKeywordWatchId("DC");
    const isKwWatch = bnum.startsWith("KW-US-");
    const uid =
      record.bill_uid ||
      "custom_dc_" + bnum.replace(/[^A-Za-z0-9]+/g, "_").toLowerCase() + "_" + Date.now().toString(36).slice(-4);

    const existing = BUNDLE.bills.find(function (b) {
      return b.bill_number.toUpperCase() === bnum.toUpperCase();
    });
    if (existing) {
      if (!watchlistSet.has(existing.bill_uid)) {
        toggleBillInNamedList(existing.bill_uid, watchlistStore.activeListId, true);
      }
      closeFinderDrawer();
      closePopupBillModal();
      showToast(existing.bill_number + " is already tracked — pinned to " + getActiveWatchlistObj().name + "!");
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
        : record.status || (isKwWatch ? "Live Federal Keyword Watch" : isPopup ? "Pop-Up Federal Docket" : "Added to Federal Agenda"),
      last_action: record.whip_notes || (isKwWatch ? "Tracked by Keyword (No Bill # Yet)" : "Added via Federal Rapid Intake"),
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
      matched_keywords: Array.isArray(record.matched_keywords) ? record.matched_keywords : isKwWatch && record.title ? [record.title] : [],
      matched_statutes: Array.isArray(record.matched_statutes) ? record.matched_statutes : [],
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

    const activeWl = getActiveWatchlistObj();
    if (!activeWl.uids.includes(newBill.bill_uid)) activeWl.uids.push(newBill.bill_uid);
    syncActiveWatchlistSetFromStore();
    saveWatchlistStore();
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
    showToast("Added " + (isKwWatch ? "Keyword Watch " : isPopup ? "Pop-Up " : "Core ") + newBill.bill_number + " to Federal Tracker!");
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
      (filtered.length - ruleCount) + " Congress Bills · " + ruleCount + " APA Rules · " + popupCount + " Pop-Ups";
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
      "Pop-Up / Emergent Federal Dockets": 0,
    };
    filtered.forEach(function (b) {
      if (isPopUpBill(b)) buckets["Pop-Up / Emergent Federal Dockets"] += 1;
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
        const assign = getBillAssignment(b);
        const prioBadge =
          assign.priority === "Critical / Red-Line"
            ? '<div class="priority-pill priority-critical">● CRITICAL / RED-LINE</div>'
            : assign.priority === "High Priority"
              ? '<div class="priority-pill priority-high">▲ HIGH PRIORITY</div>'
              : "";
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
          (watchlistSet.has(b.bill_uid) ? SVG_BOOKMARK_FILLED_XS + " Tracking" : SVG_BOOKMARK_XS + " Track") +
          "</button>" +
          "</td>" +
          "<td>" +
          stanceBadgeHtml(b.stance) +
          (assign.lead ? '<div class="analyst-pill" title="Assigned LUPE Lead">' + SVG_USER_XS + " " + escHtml(assign.lead) + "</div>" : "") +
          prioBadge +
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
      '<button class="btn teal" id="btnOpenGdocAgenda" type="button">' +
      '<svg class="btn-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>' +
      " Sync / Import Google Doc (19aee5sOf...)</button>" +
      (syncedDoc ? '<button class="btn" id="btnExportGdocJson" type="button">Export Synced JSON</button>' : "") +
      "</div>" +
      "</div>";

    const syncedBox = syncedDoc && syncedDoc.raw_text
      ? '<div class="pueblo-ch-card" style="border-top-color:var(--lupe-emerald);background:#F3FBF7;">' +
        '<div class="brand-kicker" style="color:var(--support-fg);">Staff-Synced Google Doc Addendum (' + escHtml(syncedDoc.updated_at) + ")</div>" +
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
      '<button class="btn" id="btnCloseGdocModal" type="button">Close</button>' +
      "</div>" +
      '<div class="field-grp"><label for="gdTitle">Update Label / Section Title</label>' +
      '<input id="gdTitle" type="text" value="' + escHtml(prev.notes_title || "120th Congress Federal Agenda Update") + '" /></div>' +
      '<div class="field-grp"><label for="gdBody">Paste Updated Text / Priorities from Federal Google Doc (<code>19aee5sOf...</code>)</label>' +
      '<textarea id="gdBody" style="min-height:170px;" placeholder="Paste new legislative asks, bill numbers, or chapter edits from the LUPE Federal Agenda Google Doc...">' +
      escHtml(prev.raw_text || "") +
      "</textarea></div>" +
      '<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:8px;">' +
      '<button class="btn" id="btnCancelGdocModal" type="button">Cancel</button>' +
      '<button class="btn primary" id="btnSaveGdocModal" type="button">Save Synced Federal Agenda</button>' +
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
      showToast("Synced Federal Agenda Google Doc update!");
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
          '<button type="button" class="btn primary" data-copy-fed-amend="' + idx + '">' +
          '<svg class="btn-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
          " Copy Congressional Amendment Pitch</button>" +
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
          '<td><button type="button" class="btn primary" data-copy-fed-champ="' + idx + '">' +
          '<svg class="btn-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
          " Copy Congressional Ask</button></td>" +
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
      '<a class="btn gold" href="immigration.html">' +
      '<svg class="btn-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>' +
      " Open Immigration War Room ↗</a>" +
      '<a class="btn" href="index.html?view=legal" style="background:#FFF;color:var(--lupe-navy);">' +
      '<svg class="btn-svg-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V9"/><path d="M9 21V9"/><path d="M15 21V9"/><path d="M19 21V9"/><path d="M3 9h18"/><path d="M12 3 4 9h16L12 3z"/></svg>' +
      " 14-County 287(g) Table →</a>" +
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
    const noteTsKey = "lupe_note_ts_" + bill.bill_uid;
    const savedNote = window.localStorage ? window.localStorage.getItem(noteKey) || "" : "";
    const savedNoteTs = window.localStorage ? window.localStorage.getItem(noteTsKey) || "" : "";
    const assign = getBillAssignment(bill);
    const levers = raw.action_levers || (raw.action_needed ? [raw.action_needed] : bill.last_action ? [bill.last_action] : []);

    const leadOptionsHtml =
      '<option value="">Unassigned</option>' +
      LUPE_TEAM_ANALYSTS.map(function (name) {
        return '<option value="' + escHtml(name) + '"' + (assign.lead === name ? " selected" : "") + ">" + escHtml(name) + "</option>";
      }).join("");

    const prioOptionsHtml = LUPE_IMPACT_PRIORITIES.map(function (p) {
      return '<option value="' + escHtml(p) + '"' + (assign.priority === p ? " selected" : "") + ">" + escHtml(p) + "</option>";
    }).join("");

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
      '<button class="btn" id="btnCloseDrawer" type="button">Close</button>' +
      "</div>" +
      renderFedPipelineHtml(bill) +
      '<div class="team-assign-box">' +
      '<div class="drawer-kicker" style="margin:0;color:var(--lupe-navy);">LUPE Team Assignment &amp; Impact Priority (Saved Locally)</div>' +
      '<div class="team-assign-grid">' +
      '<div>' +
      '<label class="num" for="drawerAssignLead" style="display:block;font-size:10px;font-weight:700;color:var(--ink-2);margin-bottom:3px;">Assigned LUPE Lead / Analyst</label>' +
      '<select id="drawerAssignLead">' + leadOptionsHtml + "</select>" +
      "</div>" +
      '<div>' +
      '<label class="num" for="drawerAssignPriority" style="display:block;font-size:10px;font-weight:700;color:var(--ink-2);margin-bottom:3px;">Impact Priority Tier</label>' +
      '<select id="drawerAssignPriority">' + prioOptionsHtml + "</select>" +
      "</div>" +
      "</div>" +
      (bill.hearing_date ? '<div class="num" style="font-size:11px;color:var(--ink-2);margin-top:6px;"><strong>Hearing / Markup Window:</strong> ' + escHtml(bill.hearing_date) + "</div>" : "") +
      "</div>" +
      '<div class="drawer-kicker">LUPE Priority Pillar</div>' +
      buildAiClassificationHtml(bill, pillar) +
      '<div class="watchlist-membership-box">' +
      '<div class="drawer-kicker" style="margin:0;color:var(--lupe-navy);">Named Watchlists (Assign to 1 or More Lists)</div>' +
      '<div class="wl-pills-wrap">' +
      watchlistStore.lists
        .map(function (wl) {
          const inList = (wl.uids || []).includes(bill.bill_uid);
          return (
            '<button type="button" class="wl-pill-btn' + (inList ? " active" : "") + '" data-drawer-wllist="' + escHtml(wl.id) + '">' +
            (inList ? "◆ " : "+ ") + escHtml(wl.name) +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      '<div style="display:flex;gap:6px;margin-top:8px;">' +
      '<input id="drawerNewListInput" type="text" placeholder="Create new custom list..." style="flex:1;padding:4px 7px;border:1px solid var(--rule);font-size:11.5px;background:#FFF;" />' +
      '<button type="button" class="btn quiet" id="btnDrawerCreateList">+ Add List</button>' +
      "</div>" +
      "</div>" +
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
      (watchlistSet.has(bill.bill_uid) ? SVG_BOOKMARK_FILLED_XS + " Tracking in Watchlist" : SVG_BOOKMARK_XS + " + Track in My Watchlist") +
      "</button>" +
      '<button class="btn primary" id="btnDrawerToFedDrafter" type="button">Load HOLC / Appropriations Draft →</button>' +
      (bill.source_url ? '<a class="btn" href="' + escHtml(bill.source_url) + '" target="_blank" rel="noopener noreferrer">Congress.gov / FedReg ↗</a>' : "") +
      (bill.is_custom || bill.source === "team_custom"
        ? '<button class="btn" id="btnRemoveCustomBill" type="button" style="color:var(--oppose-fg);border-color:var(--oppose-fg);">Remove Custom Bill</button>'
        : "") +
      "</div>" +
      '<div class="drawer-rule-box">' +
      '<label class="drawer-kicker" for="drawerOrganizerNote" style="display:block;margin-top:0;">Private / Team Analysis Notes &amp; Verified Stakeholder Insights</label>' +
      '<textarea id="drawerOrganizerNote" style="width:100%;min-height:76px;border:1px solid var(--rule);padding:8px;font-family:var(--sans);font-size:12.5px;" placeholder="Log Hill whip counts, Senate companion outreach, or coalition stakeholder notes...">' + escHtml(savedNote) + "</textarea>" +
      '<div class="note-save-row">' +
      '<span class="num" id="drawerNoteStatus" style="font-size:10.5px;color:var(--ink-muted);">' +
      (savedNoteTs ? "Saved " + escHtml(savedNoteTs) : "Stored locally in browser") +
      "</span>" +
      '<button class="btn primary" id="btnSaveDrawerNote" type="button">Save Note</button>' +
      "</div>" +
      "</div>";

    document.getElementById("drawerBackdrop").classList.add("open");
    drawer.classList.add("open");

    document.getElementById("btnCloseDrawer").addEventListener("click", closeBillDrawer);
    document.getElementById("drawerAssignLead").addEventListener("change", function (e) {
      const curPrio = document.getElementById("drawerAssignPriority").value;
      saveBillAssignment(bill.bill_uid, e.target.value, curPrio);
      renderFedRadar();
      showToast(e.target.value ? "Assigned " + bill.bill_number + " to " + e.target.value : "Cleared analyst assignment.");
    });
    document.getElementById("drawerAssignPriority").addEventListener("change", function (e) {
      const curLead = document.getElementById("drawerAssignLead").value;
      saveBillAssignment(bill.bill_uid, curLead, e.target.value);
      renderFedRadar();
      showToast("Updated priority for " + bill.bill_number + " → " + e.target.value);
    });
    document.getElementById("btnDrawerWatch").addEventListener("click", function () {
      toggleBillWatchlist(bill.bill_uid, false);
      openBillDrawer(bill.bill_uid);
    });
    drawer.querySelectorAll("[data-drawer-wllist]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        toggleBillInNamedList(bill.bill_uid, btn.getAttribute("data-drawer-wllist"), false);
        openBillDrawer(bill.bill_uid);
      });
    });
    const btnNewWlDrawer = document.getElementById("btnDrawerCreateList");
    if (btnNewWlDrawer) {
      btnNewWlDrawer.addEventListener("click", function () {
        const inp = document.getElementById("drawerNewListInput");
        const created = createCustomWatchlist(inp ? inp.value : "");
        if (created) {
          toggleBillInNamedList(bill.bill_uid, created.id, true);
          openBillDrawer(bill.bill_uid);
        }
      });
    }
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
    function persistFedDrawerNote(showBanner) {
      const val = document.getElementById("drawerOrganizerNote").value;
      const ts = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      if (window.localStorage) {
        window.localStorage.setItem(noteKey, val);
        window.localStorage.setItem(noteTsKey, ts);
      }
      const stEl = document.getElementById("drawerNoteStatus");
      if (stEl) stEl.textContent = "Saved locally at " + ts;
      if (showBanner) showToast("Saved D.C. analysis note for " + bill.bill_number + ".");
    }
    document.getElementById("drawerOrganizerNote").addEventListener("input", function () {
      persistFedDrawerNote(false);
    });
    document.getElementById("btnSaveDrawerNote").addEventListener("click", function () {
      persistFedDrawerNote(true);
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

  // FEDERAL & CROSS-LEVEL KEYWORD DISCOVERY DRAWER + LIVE FEDERAL REGISTER API
  function openFinderDrawer(prefillQuery) {
    closeBillDrawer();
    state.finderOpen = true;
    const fDrawer = document.getElementById("finderDrawer");
    const pillarOpts = BUNDLE.pillars
      .map(function (p) { return '<option value="' + escHtml(p.id) + '">' + escHtml(PILLAR_SHORT[p.id] || p.name) + "</option>"; })
      .join("");

    let scopeMode = "BOTH";
    let fedRegDebounceTimer = null;
    let lastFedRegQuery = "";

    fDrawer.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1.5px solid var(--ink);padding-bottom:12px;">' +
      "<div>" +
      '<div class="brand-kicker" style="color:var(--lupe-cobalt);">Cross-Level Legislation Discovery &amp; Live Federal Register API</div>' +
      '<h2 style="font-family:var(--serif);font-size:23px;margin:2px 0 0 0;line-height:1.12;">Discover &amp; Track Legislation by Keyword or Bill # (State &amp; Federal)</h2>' +
      '<div style="font-size:11.8px;color:var(--ink-muted);margin-top:3px;">No bill number required. Searches 120th Congress, Live Federal Register API, TX 90R dockets, 20 amendment targets &amp; Discovery Catalog.</div>' +
      "</div>" +
      '<button class="btn" id="btnCloseFinder" type="button">✕ Close</button>' +
      "</div>" +
      '<div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap;">' +
      '<input id="finderQueryInput" type="search" style="flex:1;min-width:180px;border:1.5px solid var(--ink);padding:8px 10px;font-family:var(--sans);font-size:13px;" placeholder=\'Type any keyword like "colonia definition", "drainage", "287(g)", "heat", or a bill #...\' value="' +
      escHtml(prefillQuery || "") +
      '" />' +
      '<button class="btn primary" id="btnRunFedRegLive" type="button">Refresh FedReg API</button>' +
      '<button class="btn gold" id="btnFinderOpenPopup" type="button">' + SVG_BOLT_XS + "<span>+ Topic Watch / Pop-Up</span></button>" +
      "</div>" +
      '<div class="finder-scope-pills" id="finderScopeGroup" role="group" aria-label="Jurisdiction Scope">' +
      '<button type="button" class="finder-scope-pill active" data-fscope="BOTH">Both State &amp; Federal</button>' +
      '<button type="button" class="finder-scope-pill" data-fscope="DC">Federal Only</button>' +
      '<button type="button" class="finder-scope-pill" data-fscope="TX">Texas State Only</button>' +
      "</div>" +
      '<div id="finderSmartResolver" style="margin-top:10px;"></div>' +
      '<div id="finderKeywordWatchCard"></div>' +
      '<div id="finderDcSection">' +
      '<div class="finder-section-hdr"><span>Federal Congress &amp; Rules (<span id="finderDcCount">0</span>)</span><span style="font-size:10px;color:var(--ink-muted);">120th / 119th · Federal Register</span></div>' +
      '<div id="finderDcResults"></div>' +
      '<div id="finderLiveApiResults" style="margin-top:6px;"></div>' +
      "</div>" +
      '<div id="finderTxSection">' +
      '<div class="finder-section-hdr"><span>Texas State Legislation &amp; Statutes (<span id="finderTxCount">0</span>)</span><span style="font-size:10px;color:var(--ink-muted);">TX 90R · 89R · Amendments</span></div>' +
      '<div id="finderTxResults"></div>' +
      "</div>" +
      '<div class="drawer-rule-box" style="background:var(--bg-rail);padding:12px 14px;border:1px solid var(--rule);margin-top:16px;">' +
      '<div class="brand-kicker" style="margin-bottom:6px;">+ Quick-Add Brand-New Federal Bill or Keyword Watch</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">FEDERAL BILL # (OPTIONAL — BLANK FOR KEYWORD WATCH)</label>' +
      '<input id="qaBillNum" type="text" placeholder="Optional (e.g. H.R. 5210) — or blank" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;" /></div>' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">AGENDA STATUS</label>' +
      '<select id="qaAgenda" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;"><option value="popup">Pop-Up / Topic Watch</option><option value="core_added">Add to Federal Agenda</option></select></div>' +
      "</div>" +
      '<div style="margin-bottom:8px;"><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">KEYWORD / TOPIC OR SUMMARY *</label>' +
      '<textarea id="qaCaption" style="width:100%;min-height:52px;padding:6px;border:1px solid var(--rule);background:#FFF;font-family:var(--sans);font-size:12.3px;" placeholder="e.g. Colonia definition 42 USC 5306, or Congress.gov summary..."></textarea></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">SPONSOR</label>' +
      '<input id="qaAuthor" type="text" placeholder="e.g. Rep. Casar / Sen. Padilla / Pending" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;" /></div>' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">LUPE STANCE</label>' +
      '<select id="qaStance" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;"><option value="Support">▲ Support</option><option value="Amend" selected>◆ Amend / Fix</option><option value="Oppose">▼ Oppose</option><option value="Monitor">◉ Monitor</option></select></div>' +
      "</div>" +
      '<div style="margin-bottom:10px;"><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">LUPE PILLAR</label>' +
      '<select id="qaPillar" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;">' + pillarOpts + "</select></div>" +
      '<button class="btn primary" id="btnSaveCustomBill" type="button" style="width:100%;justify-content:center;">+ Save &amp; Track on Federal Dashboard</button>' +
      "</div>";

    document.getElementById("drawerBackdrop").classList.add("open");
    fDrawer.classList.add("open");
    document.getElementById("btnCloseFinder").addEventListener("click", closeFinderDrawer);
    document.getElementById("btnFinderOpenPopup").addEventListener("click", function () {
      closeFinderDrawer();
      openPopupBillModal();
    });

    const qInp = document.getElementById("finderQueryInput");
    const qaCaption = document.getElementById("qaCaption");
    const qaPillar = document.getElementById("qaPillar");
    const qaBillNum = document.getElementById("qaBillNum");

    qaCaption.addEventListener("input", function () {
      qaPillar.value = autoDetectPillarFromText(qaCaption.value);
    });

    fDrawer.querySelectorAll("[data-fscope]").forEach(function (pill) {
      pill.addEventListener("click", function () {
        scopeMode = pill.getAttribute("data-fscope");
        fDrawer.querySelectorAll("[data-fscope]").forEach(function (p) {
          p.classList.toggle("active", p === pill);
        });
        renderInstant();
      });
    });

    async function runFedRegApi(forceRefresh) {
      const q = qInp.value.trim();
      const box = document.getElementById("finderLiveApiResults");
      if (!box) return;
      if (scopeMode === "TX") {
        box.innerHTML = "";
        return;
      }
      const queryToRun = q || (forceRefresh ? "colonia OR H-2A OR immigration" : "");
      if (!queryToRun || queryToRun.length < 3) {
        box.innerHTML = '<div style="font-size:11.6px;color:var(--ink-muted);padding:4px 0;">Type 3+ characters to auto-query live <code>FederalRegister.gov</code> rules &amp; notices.</div>';
        return;
      }
      if (!forceRefresh && queryToRun === lastFedRegQuery && box.dataset.loaded === "1") return;
      lastFedRegQuery = queryToRun;
      box.dataset.loaded = "0";
      box.innerHTML = '<div class="num" style="font-size:11px;color:var(--lupe-cobalt);padding:4px 0;">Querying live FederalRegister.gov API for "' + escHtml(queryToRun) + '"…</div>';
      try {
        const url = "https://www.federalregister.gov/api/v1/documents.json?per_page=6&order=newest&conditions%5Bterm%5D=" + encodeURIComponent(queryToRun);
        const resp = await fetch(url);
        const data = await resp.json();
        if (q && qInp.value.trim() !== q) return;
        const results = (data && data.results) || [];
        box.dataset.loaded = "1";
        if (!results.length) {
          box.innerHTML = '<div style="font-size:11.6px;color:var(--ink-muted);padding:4px 0;">No live Federal Register documents matched "' + escHtml(queryToRun) + '".</div>';
          return;
        }
        box.innerHTML =
          '<div class="num" style="font-size:10px;font-weight:700;color:var(--lupe-cobalt);margin:8px 0 4px 0;">LIVE FEDERALREGISTER.GOV API (' + results.length + ")</div>" +
          results
            .map(function (doc, i) {
              const docNum = "FR " + (doc.document_number || "Rule");
              const alreadyIn = BUNDLE.bills.some(function (b) { return b.bill_number.toUpperCase() === docNum.toUpperCase(); });
              return (
                '<div class="finder-result-card">' +
                '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
                "<div>" +
                '<span class="jur-badge jur-DC">FED REG · ' + escHtml(doc.type || "Notice") + "</span> " +
                '<span class="num" style="font-size:11px;color:var(--ink-muted);">' + escHtml(doc.publication_date || "") + " · " + escHtml(doc.document_number || "") + "</span>" +
                '<div style="font-weight:700;font-size:12.3px;margin-top:3px;">' + escHtml(doc.title || "") + "</div>" +
                '<div style="font-size:11.4px;color:var(--ink-muted);margin-top:2px;">' + escHtml((doc.abstract || "").slice(0, 165)) + "…</div>" +
                "</div>" +
                '<button type="button" class="btn ' + (alreadyIn ? "watchlist-active" : "teal") + '" data-add-fr="' + i + '" style="flex-shrink:0;">' +
                (alreadyIn ? "◆ Tracking" : "+ Track Federal Rule") +
                "</button>" +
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
              session: "FedReg",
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
        box.innerHTML = '<div style="font-size:11.6px;color:var(--ink-muted);padding:4px 0;">Offline or network blocked — local Federal &amp; State catalog results remain active above.</div>';
      }
    }

    function renderInstant() {
      const q = qInp.value.trim();
      const resolved = resolveDcBillUrls(q);
      const smartBox = document.getElementById("finderSmartResolver");
      const kwLabel = q || "colonia definition";
      const congUrl = "https://www.congress.gov/search?q=" + encodeURIComponent(JSON.stringify({ source: "legislation", search: kwLabel }));
      const capUrl = "https://capitol.texas.gov/Search/TextSearch.aspx";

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
        smartBox.innerHTML =
          '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:var(--bg-rail);padding:8px 10px;border:1px solid var(--rule);">' +
          '<span class="num" style="font-size:10.2px;font-weight:700;">FULL-TEXT BRIDGES:</span>' +
          '<a class="btn" href="' + escHtml(congUrl) + '" target="_blank" rel="noopener noreferrer">Search &ldquo;' + escHtml(kwLabel) + '&rdquo; on Congress.gov ↗</a>' +
          '<a class="btn" href="' + escHtml(capUrl) + '" target="_blank" rel="noopener noreferrer">Search &ldquo;' + escHtml(kwLabel) + '&rdquo; on Capitol.Texas.gov ↗</a>' +
          "</div>";
      }

      const kwWatchCard = document.getElementById("finderKeywordWatchCard");
      if (q.length >= 2 && !resolved) {
        kwWatchCard.innerHTML =
          '<div class="finder-kw-watch-card">' +
          '<div class="num" style="font-size:10.2px;font-weight:700;color:var(--lupe-navy);">NO BILL # YET? TRACK EMERGING TOPIC DIRECTLY</div>' +
          '<div style="font-size:12.4px;font-weight:700;margin:3px 0 7px 0;">+ Track &ldquo;' + escHtml(q) + '&rdquo; as a Live Keyword / Topic Watch</div>' +
          '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
          '<button type="button" class="btn primary" id="btnTrackKwWatchDc">+ Track Federal Keyword Watch</button>' +
          '<button type="button" class="btn" id="btnTrackKwWatchTx">+ Track TX State Keyword Watch</button>' +
          "</div></div>";

        const btnKwDc = document.getElementById("btnTrackKwWatchDc");
        if (btnKwDc) {
          btnKwDc.addEventListener("click", function () {
            addNewFedBillToDocket({
              jurisdiction: "DC",
              session: "120th",
              bill_number: generateKeywordWatchId("DC"),
              title: "Keyword Watch: " + q,
              caption: "Live keyword watch for '" + q + "' across 120th Congress & Federal Register.",
              summary: "Created from Keyword Discovery Bar to monitor emerging Federal bills & APA rules matching '" + q + "'.",
              author: "Keyword Monitor",
              stance: "Monitor",
              agenda_status: "popup",
              primary_pillar: autoDetectPillarFromText(q),
              matched_keywords: tokenizeKeywordQuery(q),
            });
          });
        }
        const btnKwTx = document.getElementById("btnTrackKwWatchTx");
        if (btnKwTx) {
          btnKwTx.addEventListener("click", function () {
            const kwId = generateKeywordWatchId("TX");
            const savedUid = saveCrossPortalTxBill({
              jurisdiction: "TX",
              session: "90R",
              bill_number: kwId,
              title: "Keyword Watch: " + q,
              caption: "Live keyword watch for '" + q + "' across Texas 90R filings.",
              summary: "Created from Federal Portal Keyword Discovery to monitor Texas 90R bills matching '" + q + "'.",
              author: "Keyword Monitor",
              stance: "Monitor",
              agenda_status: "popup",
              primary_pillar: autoDetectPillarFromText(q),
            });
            btnKwTx.className = "btn watchlist-active";
            btnKwTx.textContent = "◆ Saved to TX Portal";
            if (!btnKwTx.parentElement.querySelector(".finder-cross-link")) {
              btnKwTx.parentElement.insertAdjacentHTML("beforeend", '<a class="finder-cross-link" href="index.html?bill=' + encodeURIComponent(savedUid) + '">Open on TX State Portal →</a>');
            }
          });
        }
      } else {
        kwWatchCard.innerHTML = "";
      }

      const pool = buildUnifiedDiscoveryPool();
      const scored = pool
        .map(function (item) {
          const res = scoreDiscoveryItem(item, q);
          return { item: item, score: res.score, matchedTerms: res.matchedTerms };
        })
        .filter(function (entry) { return entry.score > 0; })
        .sort(function (a, b) { return b.score - a.score; });

      const dcMatches = scored.filter(function (e) { return e.item.jurisdiction === "DC"; }).slice(0, 12);
      const txMatches = scored.filter(function (e) { return e.item.jurisdiction === "TX"; }).slice(0, 12);

      const dcSection = document.getElementById("finderDcSection");
      const txSection = document.getElementById("finderTxSection");
      dcSection.style.display = scopeMode === "TX" ? "none" : "block";
      txSection.style.display = scopeMode === "DC" ? "none" : "block";

      document.getElementById("finderDcCount").textContent = String(dcMatches.length);
      document.getElementById("finderTxCount").textContent = String(txMatches.length);

      const dcBox = document.getElementById("finderDcResults");
      dcBox.innerHTML = dcMatches.length
        ? dcMatches
            .map(function (entry, idx) {
              const item = entry.item;
              const existingBill = BUNDLE.bills.find(function (b) { return b.bill_number.toUpperCase() === String(item.bill_number || "").toUpperCase(); });
              const isWatched = existingBill && watchlistSet.has(existingBill.bill_uid);
              return (
                '<div class="finder-result-card">' +
                '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
                "<div>" +
                '<span class="jur-badge jur-DC">DC · ' + escHtml(item.session || "120th") + "</span> " +
                '<strong class="num" style="font-size:12.5px;">' + escHtml(item.bill_number) + "</strong> · " +
                stanceBadgeHtml(item.stance || "Amend") +
                (item._origin ? ' <span class="num" style="font-size:10px;color:var(--ink-muted);">· ' + escHtml(item._origin) + "</span>" : "") +
                '<div style="font-weight:700;font-size:12.5px;margin-top:4px;">' + escHtml(item.title || item.caption) + "</div>" +
                '<div style="font-size:11.6px;color:var(--ink-muted);margin-top:2px;">' + escHtml((item.summary || "").slice(0, 170)) + ((item.summary || "").length > 170 ? "…" : "") + "</div>" +
                (entry.matchedTerms.length ? '<div class="num" style="font-size:10px;color:var(--lupe-cobalt);margin-top:3px;">Matched: ' + escHtml(entry.matchedTerms.join(", ")) + "</div>" : "") +
                "</div>" +
                '<button type="button" class="btn ' + (isWatched ? "watchlist-active" : "primary") + '" data-add-dc="' + idx + '" style="flex-shrink:0;">' +
                (isWatched ? SVG_BOOKMARK_FILLED_XS + " Tracking" : existingBill ? "+ Pin to Watchlist" : "+ Track Federal Bill") +
                "</button>" +
                "</div></div>"
              );
            })
            .join("")
        : '<div style="font-size:12px;color:var(--ink-muted);padding:4px 0;">No local Federal bills matched &ldquo;' + escHtml(q) + '&rdquo;.</div>';

      dcBox.querySelectorAll("[data-add-dc]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const entry = dcMatches[parseInt(btn.getAttribute("data-add-dc"), 10)];
          if (entry) addNewFedBillToDocket(entry.item);
        });
      });

      const txBox = document.getElementById("finderTxResults");
      txBox.innerHTML = txMatches.length
        ? txMatches
            .map(function (entry, idx) {
              const item = entry.item;
              const alreadySaved = isTxBillSavedInStatePortal(item);
              return (
                '<div class="finder-result-card">' +
                '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
                "<div>" +
                '<span class="jur-badge jur-TX">TX · ' + escHtml(item.session || "90R") + "</span> " +
                '<strong class="num" style="font-size:12.5px;">' + escHtml(item.bill_number) + "</strong> · " +
                stanceBadgeHtml(item.stance || "Amend") +
                (item._origin ? ' <span class="num" style="font-size:10px;color:var(--ink-muted);">· ' + escHtml(item._origin) + "</span>" : "") +
                '<div style="font-weight:700;font-size:12.5px;margin-top:4px;">' + escHtml(item.title || item.caption) + "</div>" +
                '<div style="font-size:11.6px;color:var(--ink-muted);margin-top:2px;">' + escHtml((item.summary || "").slice(0, 170)) + ((item.summary || "").length > 170 ? "…" : "") + "</div>" +
                (entry.matchedTerms.length ? '<div class="num" style="font-size:10px;color:var(--support-fg);margin-top:3px;">Matched: ' + escHtml(entry.matchedTerms.join(", ")) + "</div>" : "") +
                "</div>" +
                '<div style="flex-shrink:0;text-align:right;">' +
                '<button type="button" class="btn ' + (alreadySaved ? "watchlist-active" : "primary") + '" data-add-tx="' + idx + '">' +
                (alreadySaved ? "◆ Saved to TX Portal" : "+ Track on TX State Portal") +
                "</button>" +
                (alreadySaved ? '<div><a class="finder-cross-link" href="index.html?bill=' + encodeURIComponent(item.bill_uid || "") + '">Open on TX State Portal →</a></div>' : "") +
                "</div>" +
                "</div></div>"
              );
            })
            .join("")
        : '<div style="font-size:12px;color:var(--ink-muted);padding:4px 0;">No Texas bills matched &ldquo;' + escHtml(q) + '&rdquo;.</div>';

      txBox.querySelectorAll("[data-add-tx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const entry = txMatches[parseInt(btn.getAttribute("data-add-tx"), 10)];
          if (!entry) return;
          const savedUid = saveCrossPortalTxBill(entry.item);
          btn.className = "btn watchlist-active";
          btn.textContent = "◆ Saved to TX Portal";
          const parent = btn.parentElement;
          if (parent && !parent.querySelector(".finder-cross-link")) {
            parent.insertAdjacentHTML("beforeend", '<div><a class="finder-cross-link" href="index.html?bill=' + encodeURIComponent(savedUid) + '">Open on TX State Portal →</a></div>');
          }
        });
      });

      if (fedRegDebounceTimer) clearTimeout(fedRegDebounceTimer);
      fedRegDebounceTimer = setTimeout(function () {
        runFedRegApi(false);
      }, 350);
    }

    qInp.addEventListener("input", renderInstant);
    document.getElementById("btnRunFedRegLive").addEventListener("click", function () {
      runFedRegApi(true);
    });
    document.getElementById("btnSaveCustomBill").addEventListener("click", function () {
      const bnum = qaBillNum.value.trim();
      const cap = qaCaption.value.trim();
      if (!cap && !bnum) {
        showToast("Enter a keyword/topic or Federal Bill # to track.");
        qaCaption.focus();
        return;
      }
      addNewFedBillToDocket({
        jurisdiction: "DC",
        session: "120th",
        bill_number: bnum || generateKeywordWatchId("DC"),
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

  // POP-UP / OFF-AGENDA FEDERAL BILL OR KEYWORD WATCH MODAL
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
      '<div class="brand-kicker" style="color:var(--popup-fg);">Rapid Federal Intake · 120th Congress / Agency Rule / Keyword Watch</div>' +
      '<h2 id="popupModalTitle" style="font-family:var(--serif);font-size:24px;margin:2px 0 0 0;">+ Add Pop-Up Bill / Keyword Watch</h2>' +
      "</div>" +
      '<button class="btn" id="btnClosePopupModal" type="button">✕ Close</button>' +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="puBillNum">Bill # (Optional — Leave Blank to Track by Keyword / Topic)</label>' +
      '<input id="puBillNum" type="text" placeholder="Optional (e.g., H.R. 5210) — or leave blank to create a Keyword Watch" /></div>' +
      '<div class="field-grp"><label for="puSession">Congress / Venue</label>' +
      '<select id="puSession"><option value="120th">120th U.S. Congress</option><option value="119th">119th Carryover</option><option value="FedReg">Federal Register APA Rule</option></select></div>' +
      "</div>" +
      '<div class="field-grp"><label for="puTitle">Keyword / Topic or Short Title *</label>' +
      '<input id="puTitle" type="text" placeholder="e.g. Colonia definition CDBG set-aside, or House Rules 287(g) amendment" /></div>' +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="puAgendaRel">Relationship to LUPE Federal Agenda</label>' +
      '<select id="puAgendaRel">' +
      '<option value="popup" selected>Pop-Up / Emergent (Not on Original Agenda)</option>' +
      '<option value="core_added">Add to LUPE Federal Core Agenda</option>' +
      "</select></div>" +
      '<div class="field-grp"><label for="puStance">LUPE Stance</label>' +
      '<select id="puStance">' +
      '<option value="Oppose">▼ Oppose (Defensive Alert)</option>' +
      '<option value="Support">▲ Support</option>' +
      '<option value="Amend" selected>◆ Amend / Fix</option>' +
      '<option value="Monitor">◉ Monitor</option>' +
      "</select></div>" +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="puPillar">Pillar / Issue Area</label>' +
      '<select id="puPillar">' + pillarOpts + "</select></div>" +
      '<div class="field-grp"><label for="puAuthor">Author / Sponsor</label>' +
      '<input id="puAuthor" type="text" placeholder="e.g. Rep. Casar / Sen. Padilla / DHS / Pending" /></div>' +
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
      '<button class="btn gold" id="btnSubmitPopupModal" type="button">' + SVG_BOLT_XS + " Save to Federal Tracker</button>" +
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
      const rawBnum = document.getElementById("puBillNum").value.trim();
      const title = titleInp.value.trim();
      if (!title) {
        showToast("Please enter a Keyword / Topic or Short Title.");
        titleInp.focus();
        return;
      }
      const bnum = rawBnum || generateKeywordWatchId("DC");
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
      if (titleInp) titleInp.focus();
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
    fed_delegation: {
      heading: "Texas & Border Congressional Delegation Whip (120th U.S. Congress)",
      sub: "U.S. Senate and RGV/South Texas U.S. House members with committee leverage and 1-click HOLC packet drafting.",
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
    canvas: {
      heading: "Federal Strategy & Precedent 2D Analysis Canvas (120th Congress)",
      sub: "Visual node-and-edge mapping linking Congressional bills, CBO/appropriations gatekeepers, Senate gap bridges, and federal court precedents.",
    },
    briefing: {
      heading: "Ask the Session & Congressional Hearings Coverage Roster",
      sub: "Live cited intelligence briefing desk across all Federal dockets plus editable Hill hearing & markup coverage assignments.",
    },
  };

  // ============================================================================
  // FEATURE B: FEDERAL 2D STRATEGY & PRECEDENT CANVAS
  // ============================================================================
  const FED_CANVAS_BOARDS = [
    {
      id: "fed_bracero_visas",
      title: "Board 1: Defeat Bracero 2.0 & Win Portable Worker Visas",
      subtitle: "Defeating H.R. 4367 / H.R. 9535 employer-tied wage cuts while advancing H.R. 3227 & Asunción Valdivia / OSHA Heat protections.",
      columns: ["Federal Bills & APA Rules", "Hill Committees & CBO Gatekeepers", "Labor & Cross-Sector Precedents"],
      nodes: [
        { id: "fb1", col: 0, kind: "bill", kicker: "RED-LINE THREAT", title: "Bracero 2.0 (H.R. 4367 / H.R. 9535)", body: "Captive H-2A expansions depressing AEWR wages & eliminating housing/transport guardrails; documented in War Room forensic audit." },
        { id: "fb2", col: 0, kind: "bill", kicker: "PROACTIVE · SUPPORT", title: "H.R. 3227 & H.R. 4443 / OSHA 29 CFR § 1910.148", body: "Portable earned legal status for farmworkers (H.R. 3227) paired with federal outdoor heat protections.", billUid: "DC_119th_120th_FED-09" },
        { id: "fb3", col: 1, kind: "gatekeeper", kicker: "COMMITTEE GATEKEEPER", title: "House Judiciary & Ed/Workforce Markup", body: "Farmworker coalition whip counts + CHC/Labor holds needed to strip H-2A wage-cut riders from Farm Bill or Ag Appropriations." },
        { id: "fb4", col: 1, kind: "gatekeeper", kicker: "AGENCY CLOCK", title: "DOL AEWR & OSHA Heat Final Rule (RIN 1218-AD39)", body: "Administrative APA rulemaking defense protecting mandatory shade, water, and rest breaks for RGV fieldworkers.", billUid: "DC_120th_FED-07" },
        { id: "fb5", col: 2, kind: "precedent", kicker: "HISTORICAL PRECEDENT", title: "1942–1964 Bracero Program & H-2A Litigation", body: "Documented wage theft, blacklisting, and employer-tied coercion under captive visa regimes; informs UFW/LUPE worker-portability standard." },
        { id: "fb6", col: 2, kind: "precedent", kicker: "STATE MODEL", title: "CA / WA State Heat Standards & UFW Coalition", body: "Enacted state heat-illness rules cut heat-stroke mortality while demonstrating zero crop-output loss—rebutting agribusiness cost claims." },
      ],
      edges: [
        { from: "fb1", to: "fb3" },
        { from: "fb2", to: "fb3" },
        { from: "fb2", to: "fb4" },
        { from: "fb3", to: "fb5" },
        { from: "fb4", to: "fb6" },
      ],
    },
    {
      id: "fed_colonia_cdbg",
      title: "Board 2: 15% Colonia CDBG + 0%-Match FEMA BRIC Strategy",
      subtitle: "Pairing HUD CDBG Sec. 916 (42 U.S.C. 5306 note), H.R. 4498, and Washington v. FEMA BRIC injunction into FY28 appropriations.",
      columns: ["CDBG / FEMA / USDA Vehicles", "Appropriations & Agency Gatekeepers", "Court & Statutory Precedents"],
      nodes: [
        { id: "fc1", col: 0, kind: "bill", kicker: "APPROPS · SUPPORT", title: "HUD CDBG 10% -> 15% Colonia Set-Aside & H.R. 4498", body: "Expands Sec. 916 border colonia infrastructure floor and codifies permanent statutory access.", billUid: "DC_119th_120th_FED-02" },
        { id: "fc2", col: 0, kind: "bill", kicker: "AMEND / DEFEND", title: "H.R. 4669 (FEMA Act) & FEMA BRIC 0%-Match", body: "Locks 100% federal cost-share waiver for Economically Disadvantaged Rural Communities & colonias.", billUid: "DC_119th_120th_FED-05" },
        { id: "fc3", col: 1, kind: "gatekeeper", kicker: "THUD APPROPRIATIONS", title: "Rep. Cuellar (Approps) & THUD CPF Earmarks", body: "House Appropriations leverage to insert 15% colonia set-aside and $25M+ Hidalgo/Cameron/Starr drainage CPF riders." },
        { id: "fc4", col: 1, kind: "gatekeeper", kicker: "USDA / EPA COORDINATION", title: "USDA Sec. 306C & EPA-NADBank BWIP", body: "Aligns 7 U.S.C. § 1926c colonia water/wastewater grants with BWIP backlog funding.", billUid: "DC_119th_120th_FED-03" },
        { id: "fc5", col: 2, kind: "precedent", kicker: "FEDERAL INJUNCTION", title: "Washington v. FEMA (Dec. 2025 / Mar. 2026)", body: "Federal court barred unlawful BRIC cancellation and ordered $1B FY24-25 NOFO restoration—creates legal floor for colonia resilience." },
        { id: "fc6", col: 2, kind: "precedent", kicker: "STATUTORY PRECEDENT", title: "42 U.S.C. § 5306 Note (Cranston-Gonzalez)", body: "35-year bipartisan statutory precedent dedicating CDBG border colonia set-aside for potable water, sewer & housing." },
      ],
      edges: [
        { from: "fc1", to: "fc3" },
        { from: "fc2", to: "fc3" },
        { from: "fc1", to: "fc4" },
        { from: "fc3", to: "fc6" },
        { from: "fc2", to: "fc5" },
      ],
    },
    {
      id: "fed_registry_dreamers",
      title: "Board 3: Registry INA § 249 + 14-Point Dreamer Citizenship",
      subtitle: "Bridging the Texas U.S. Senate champion gap via Sen. Padilla, Sen. Luján & Sen. Durbin alongside House TX allies.",
      columns: ["Citizenship & Registry Vehicles", "Senate Gap & Committee Bridges", "Precedents & Coalition Leverage"],
      nodes: [
        { id: "fr1", col: 0, kind: "bill", kicker: "ANCHOR · SUPPORT", title: "Modernize Registry (INA § 249) + H.R. 1589 / S. 3348", body: "Updates 1972 Registry cutoff to rolling 7-year presence while advancing Dream & Promise Act citizenship.", billUid: "DC_119th_120th_FED-08" },
        { id: "fr2", col: 0, kind: "bill", kicker: "AMEND CAREFULLY", title: "H.R. 4393 (Dignity Act) Red-Line Guardrails", body: "Requires stripping punitive enforcement/fee triggers while preserving earned Dreamer pathway.", billUid: "DC_119th_120th_FED-10" },
        { id: "fr3", col: 1, kind: "gatekeeper", kicker: "TX SENATE GAP BRIDGE", title: "Sens. Padilla, Luján & Durbin (Senate Judiciary)", body: "Neither TX U.S. Senator champions Registry/Dream; LUPE pairs TX House allies (Casar, Escobar, Garcia, Gonzalez) with Padilla/Luján." },
        { id: "fr4", col: 1, kind: "gatekeeper", kicker: "PROTECTED AREAS", title: "H.R. 1061 / S. 455 Sensitive Locations", body: "Codifies school, church & clinic protections against ICE/CBP raids after Jan. 2025 guidance rescission.", billUid: "DC_119th_120th_FED-11" },
        { id: "fr5", col: 2, kind: "precedent", kicker: "1986 IRCA & 1929 REGISTRY", title: "INA § 249 Rolling Cutoff Precedent (1929–1986)", body: "Congress updated Registry date 4 times between 1929 and 1986; restores proven bipartisan earned-legalization mechanism." },
        { id: "fr6", col: 2, kind: "precedent", kicker: "5TH CIRCUIT DACA WATCH", title: "Texas v. United States (DACA Litigation)", body: "Ongoing 5th Circuit threat to DACA work permits underscores urgency of statutory Dreamer & Registry relief." },
      ],
      edges: [
        { from: "fr1", to: "fr3" },
        { from: "fr2", to: "fr3" },
        { from: "fr1", to: "fr5" },
        { from: "fr3", to: "fr6" },
        { from: "fr4", to: "fr6" },
      ],
    },
  ];

  function loadFedCustomCanvasNodes() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(LS_FED_CANVAS_NODES_KEY) : null;
      return raw ? JSON.parse(raw) : [];
    } catch (_) { return []; }
  }

  function saveFedCustomCanvasNodes(list) {
    try {
      if (window.localStorage) window.localStorage.setItem(LS_FED_CANVAS_NODES_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function getActiveFedCanvasBoard() {
    const base = FED_CANVAS_BOARDS.find(function (b) { return b.id === state.canvasBoardId; }) || FED_CANVAS_BOARDS[0];
    const customNodes = loadFedCustomCanvasNodes().filter(function (n) { return n.boardId === base.id; });
    const nodes = base.nodes.concat(customNodes);
    const edges = base.edges.slice();
    customNodes.forEach(function (cn) {
      if (cn.linkFrom) edges.push({ from: cn.linkFrom, to: cn.id, custom: true });
    });
    return { id: base.id, title: base.title, subtitle: base.subtitle, columns: base.columns, nodes: nodes, edges: edges };
  }

  function drawFedCanvasEdges() {
    const svg = document.getElementById("fedCanvasEdgesSvg");
    const stage = document.getElementById("fedCanvasStageWrap");
    if (!svg || !stage) return;
    const board = getActiveFedCanvasBoard();
    const sRect = stage.getBoundingClientRect();
    if (!sRect.width || !sRect.height) return;
    svg.setAttribute("viewBox", "0 0 " + Math.round(sRect.width) + " " + Math.round(sRect.height));

    const defs =
      '<defs><marker id="fedArrowHead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">' +
      '<polygon points="0 0, 8 3, 0 6" fill="#033E8C"/></marker>' +
      '<marker id="fedArrowHeadRed" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">' +
      '<polygon points="0 0, 8 3, 0 6" fill="#C82333"/></marker></defs>';

    const paths = board.edges
      .map(function (edge) {
        const fromEl = stage.querySelector('[data-node-id="' + edge.from + '"]');
        const toEl = stage.querySelector('[data-node-id="' + edge.to + '"]');
        if (!fromEl || !toEl) return "";
        const r1 = fromEl.getBoundingClientRect();
        const r2 = toEl.getBoundingClientRect();
        const isSameCol = Math.abs(r1.left - r2.left) < 30;
        let x1, y1, x2, y2, d;
        if (isSameCol) {
          x1 = r1.left - sRect.left + r1.width * 0.5;
          y1 = r1.bottom - sRect.top;
          x2 = r2.left - sRect.left + r2.width * 0.5;
          y2 = r2.top - sRect.top;
          d = "M " + x1 + " " + y1 + " C " + (x1 + 26) + " " + ((y1 + y2) / 2) + ", " + (x2 + 26) + " " + ((y1 + y2) / 2) + ", " + x2 + " " + y2;
        } else {
          x1 = r1.right - sRect.left;
          y1 = r1.top - sRect.top + r1.height * 0.5;
          x2 = r2.left - sRect.left;
          y2 = r2.top - sRect.top + r2.height * 0.5;
          const dx = Math.max(36, Math.abs(x2 - x1) * 0.48);
          d = "M " + x1 + " " + y1 + " C " + (x1 + dx) + " " + y1 + ", " + (x2 - dx) + " " + y2 + ", " + x2 + " " + y2;
        }
        const activeEdge = state.canvasSelectedNodeId && (edge.from === state.canvasSelectedNodeId || edge.to === state.canvasSelectedNodeId);
        const stroke = activeEdge ? "#C82333" : edge.custom ? "#7A4B00" : "#033E8C";
        const marker = activeEdge ? "url(#fedArrowHeadRed)" : "url(#fedArrowHead)";
        return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (activeEdge ? "2.6" : "1.8") + '" stroke-dasharray="' + (edge.custom ? "5 3" : "none") + '" marker-end="' + marker + '" opacity="' + (activeEdge ? "1" : "0.75") + '"/>';
      })
      .join("");
    svg.innerHTML = defs + paths;
  }

  function closeCanvasHearingModal() {
    const backdrop = document.getElementById("canvasHearingModalBackdrop");
    if (backdrop) backdrop.classList.remove("open");
  }

  function openAddFedCanvasNodeModal() {
    const board = getActiveFedCanvasBoard();
    const backdrop = document.getElementById("canvasHearingModalBackdrop");
    const modal = document.getElementById("canvasHearingModal");
    if (!backdrop || !modal) return;
    const nodeOpts = board.nodes.map(function (n) {
      return '<option value="' + escHtml(n.id) + '">' + escHtml(n.title) + "</option>";
    }).join("");
    modal.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid var(--ink);padding-bottom:10px;margin-bottom:12px;">' +
      '<div><div class="brand-kicker" style="color:var(--lupe-cobalt);">Federal Strategy Canvas</div><h2 id="canvasHearingModalTitle" style="font-family:var(--serif);font-size:22px;margin:2px 0 0 0;">+ Add Note / Precedent Node</h2></div>' +
      '<button class="btn" id="btnCloseCHModal" type="button">Close</button>' +
      "</div>" +
      '<div class="field-grp"><label for="cnTitle">Node Title</label><input type="text" id="cnTitle" placeholder="e.g., Senate Judiciary Hearing or CBO Colonia Cost Score"/></div>' +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="cnCol">Board Column</label><select id="cnCol">' +
      board.columns.map(function (c, i) { return '<option value="' + i + '">' + escHtml(c) + "</option>"; }).join("") +
      "</select></div>" +
      '<div class="field-grp"><label for="cnLinkFrom">Connect Edge From</label><select id="cnLinkFrom"><option value="">No Incoming Connector</option>' + nodeOpts + "</select></div>" +
      "</div>" +
      '<div class="field-grp"><label for="cnKicker">Tag / Role</label><input type="text" id="cnKicker" value="LUPE D.C. NOTE"/></div>' +
      '<div class="field-grp"><label for="cnBody">Analysis / Precedent Citation</label><textarea id="cnBody" placeholder="Summarize Congressional strategy, CBO note, or federal court ruling..."></textarea></div>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;">' +
      '<button class="btn" id="btnCancelCHModal" type="button">Cancel</button>' +
      '<button class="btn primary" id="btnSaveCanvasNode" type="button">Add Node to Board</button>' +
      "</div>";
    backdrop.classList.add("open");
    document.getElementById("btnCloseCHModal").addEventListener("click", closeCanvasHearingModal);
    document.getElementById("btnCancelCHModal").addEventListener("click", closeCanvasHearingModal);
    document.getElementById("btnSaveCanvasNode").addEventListener("click", function () {
      const title = document.getElementById("cnTitle").value.trim();
      const body = document.getElementById("cnBody").value.trim();
      if (!title) { showToast("Enter a node title first."); return; }
      const newNode = {
        id: "fcn_" + Date.now(),
        boardId: board.id,
        col: Number(document.getElementById("cnCol").value) || 0,
        kind: "note",
        kicker: document.getElementById("cnKicker").value.trim() || "LUPE D.C. NOTE",
        title: title,
        body: body || "Federal strategy note added locally.",
        linkFrom: document.getElementById("cnLinkFrom").value || "",
        custom: true,
      };
      const all = loadFedCustomCanvasNodes();
      all.push(newNode);
      saveFedCustomCanvasNodes(all);
      state.canvasSelectedNodeId = newNode.id;
      closeCanvasHearingModal();
      renderFedCanvas();
      showToast("Added node to Federal Strategy Canvas.");
    });
  }

  function renderFedCanvas() {
    const stage = document.getElementById("fedCanvasStage");
    if (!stage) return;
    const board = getActiveFedCanvasBoard();
    if (!state.canvasSelectedNodeId || !board.nodes.some(function (n) { return n.id === state.canvasSelectedNodeId; })) {
      state.canvasSelectedNodeId = board.nodes[0] ? board.nodes[0].id : null;
    }
    const selNode = board.nodes.find(function (n) { return n.id === state.canvasSelectedNodeId; }) || null;

    const tabsHtml = FED_CANVAS_BOARDS.map(function (b) {
      return '<button type="button" class="canvas-board-tab' + (b.id === board.id ? " active" : "") + '" data-fcanvas-board="' + escHtml(b.id) + '">' + escHtml(b.title) + "</button>";
    }).join("");

    const colsHtml = board.columns.map(function (colTitle, colIdx) {
      const colNodes = board.nodes.filter(function (n) { return Number(n.col) === colIdx; });
      const cardsHtml = colNodes.map(function (n) {
        const isSel = n.id === state.canvasSelectedNodeId;
        return (
          '<div class="canvas-node node-' + escHtml(n.kind || "note") + (isSel ? " selected" : "") + '" data-node-id="' + escHtml(n.id) + '">' +
          '<div class="canvas-node-kicker"><span>' + escHtml(n.kicker) + "</span>" +
          (n.billUid ? '<span class="num" style="color:var(--lupe-cobalt);">LINKED BILL</span>' : "") +
          "</div>" +
          '<div class="canvas-node-title">' + escHtml(n.title) + "</div>" +
          '<div class="canvas-node-body">' + escHtml(n.body) + "</div>" +
          "</div>"
        );
      }).join("");
      return '<div class="canvas-col"><div class="canvas-col-hdr">' + escHtml(colTitle) + "</div>" + cardsHtml + "</div>";
    }).join("");

    const inspectorHtml = selNode
      ? '<div class="canvas-inspector">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">' +
        '<div><div class="num" style="font-size:10px;font-weight:700;color:var(--lupe-cobalt);">SELECTED NODE · ' + escHtml(selNode.kicker) + "</div>" +
        '<h3 style="font-family:var(--serif);font-size:21px;margin:2px 0 4px 0;">' + escHtml(selNode.title) + "</h3>" +
        '<p style="margin:0;font-size:13px;color:var(--ink-2);line-height:1.5;">' + escHtml(selNode.body) + "</p></div>" +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
        (selNode.billUid ? '<button class="btn primary" id="btnFedCanvasOpenBill" type="button">Open Bill Detail Drawer →</button>' : "") +
        (selNode.custom ? '<button class="btn" id="btnFedCanvasDeleteNode" type="button" style="color:var(--oppose-fg);border-color:var(--oppose-fg);">Delete Custom Node</button>' : "") +
        "</div></div></div>"
      : "";

    stage.innerHTML =
      '<div class="canvas-toolbar">' +
      '<div class="canvas-board-tabs">' + tabsHtml + "</div>" +
      '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
      '<button class="btn gold" id="btnAddFedCanvasNode" type="button">+ Add Note / Precedent Node</button>' +
      '<button class="btn" id="btnExportFedCanvasJson" type="button">Export Board JSON</button>' +
      "</div>" +
      "</div>" +
      '<div style="margin-bottom:10px;font-size:12.5px;color:var(--ink-2);">' + escHtml(board.subtitle) + "</div>" +
      '<div class="canvas-stage-wrap" id="fedCanvasStageWrap">' +
      '<svg class="canvas-edges-svg" id="fedCanvasEdgesSvg" aria-hidden="true"></svg>' +
      '<div class="canvas-columns">' + colsHtml + "</div>" +
      "</div>" +
      inspectorHtml;

    stage.querySelectorAll("[data-fcanvas-board]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.canvasBoardId = btn.getAttribute("data-fcanvas-board");
        state.canvasSelectedNodeId = null;
        renderFedCanvas();
      });
    });
    stage.querySelectorAll("[data-node-id]").forEach(function (card) {
      card.addEventListener("click", function () {
        state.canvasSelectedNodeId = card.getAttribute("data-node-id");
        renderFedCanvas();
      });
    });
    const btnAdd = document.getElementById("btnAddFedCanvasNode");
    if (btnAdd) btnAdd.addEventListener("click", openAddFedCanvasNodeModal);
    const btnExp = document.getElementById("btnExportFedCanvasJson");
    if (btnExp) {
      btnExp.addEventListener("click", function () {
        const blob = new Blob([JSON.stringify(board, null, 2)], { type: "application/json;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "LUPE_Federal_Canvas_" + board.id + ".json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("Exported " + board.title + " JSON.");
      });
    }
    const btnOpenBill = document.getElementById("btnFedCanvasOpenBill");
    if (btnOpenBill && selNode && selNode.billUid) {
      btnOpenBill.addEventListener("click", function () { openBillDrawer(selNode.billUid); });
    }
    const btnDelNode = document.getElementById("btnFedCanvasDeleteNode");
    if (btnDelNode && selNode && selNode.custom) {
      btnDelNode.addEventListener("click", function () {
        saveFedCustomCanvasNodes(loadFedCustomCanvasNodes().filter(function (n) { return n.id !== selNode.id; }));
        state.canvasSelectedNodeId = null;
        renderFedCanvas();
        showToast("Removed custom node from Federal canvas.");
      });
    }

    requestAnimationFrame(drawFedCanvasEdges);
  }

  // ============================================================================
  // FEATURE C: FEDERAL "ASK THE SESSION" & HEARINGS COVERAGE ROSTER
  // ============================================================================
  const DEFAULT_FED_HEARINGS = [
    {
      id: "fdh_1",
      dateWindow: "Jan 3–15, 2027 · 120th Gavel-In",
      committeeRoom: "U.S. House & Senate Organizing · Capitol Hill",
      linkedBills: ["H.R. 1589 / S. 3348", "H.R. 3227"],
      billUids: ["DC_119th_120th_FED-08", "DC_119th_120th_FED-09"],
      prepNeeded: "Drop 120th Congress HOLC Registry § 249 & Dreamer co-sponsor packets with TX House allies & Sen. Padilla.",
      defaultLead: "Tania Chávez (Executive Strategy)",
    },
    {
      id: "fdh_2",
      dateWindow: "Spring 2027 · CPF Deadline",
      committeeRoom: "House Appropriations THUD & Ag · Rayburn / Dirksen",
      linkedBills: ["CDBG Sec. 916", "USDA 306C"],
      billUids: ["DC_119th_120th_FED-02", "DC_119th_120th_FED-03"],
      prepNeeded: "Submit 15% colonia CDBG set-aside + Hidalgo/Cameron/Starr 0%-match CPF earmark packets to Rep. Cuellar & Gonzalez.",
      defaultLead: "Dani Marrero Hi (Deputy Dir. / Policy)",
    },
    {
      id: "fdh_3",
      dateWindow: "Q1–Q2 2027 · Markup Watch",
      committeeRoom: "House Judiciary & Ed/Workforce · Rayburn 2141",
      linkedBills: ["H.R. 4443 Heat Act", "OSHA 29 CFR § 1910.148"],
      billUids: ["DC_119th_120th_FED-06", "DC_120th_FED-07"],
      prepNeeded: "Deliver RGV farmworker heat-illness testimony & oppose Bracero 2.0 wage-depression riders.",
      defaultLead: "Valle Fuerte Organizing Lead",
    },
    {
      id: "fdh_4",
      dateWindow: "Ongoing NOFO & Court Watch",
      committeeRoom: "House T&I / Senate Homeland Security · Dirksen SD-342",
      linkedBills: ["FEMA BRIC (H.R. 4669)", "H.R. 1061 Protected Areas"],
      billUids: ["DC_119th_120th_FED-05", "DC_119th_120th_FED-11"],
      prepNeeded: "Monitor post-Washington v. FEMA BRIC NOFO waivers and submit sensitive-locations enforcement reports.",
      defaultLead: "Legal & Coalition Partner",
    },
  ];

  function loadFedHearingCoverage() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(LS_FED_HEARING_COV_KEY) : null;
      return raw ? JSON.parse(raw) : {};
    } catch (_) { return {}; }
  }

  function saveFedHearingCoverage(mapObj) {
    try {
      if (window.localStorage) window.localStorage.setItem(LS_FED_HEARING_COV_KEY, JSON.stringify(mapObj));
    } catch (_) {}
  }

  function loadFedCustomHearings() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(LS_FED_CUSTOM_HEARINGS_KEY) : null;
      return raw ? JSON.parse(raw) : [];
    } catch (_) { return []; }
  }

  function saveFedCustomHearings(list) {
    try {
      if (window.localStorage) window.localStorage.setItem(LS_FED_CUSTOM_HEARINGS_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function buildFedSessionBriefing(modeOrQuery) {
    const bills = BUNDLE.bills;
    const redlines = EXPANSION.federal_amendment_targets || [];
    const champs = EXPANSION.federal_champion_matrix || [];
    const supportBills = bills.filter(function (b) { return b.stance === "Support"; });
    const opposeBills = bills.filter(function (b) { return b.stance === "Oppose" || b.threat_flag; });
    const amendBills = bills.filter(function (b) { return b.stance === "Amend" || b.stance === "Monitor"; });
    const ruleBills = bills.filter(isRuleOrNofo);
    const assignedBills = bills.filter(function (b) { return Boolean(getBillAssignment(b).lead); });
    const notedBills = bills.filter(function (b) {
      return window.localStorage && Boolean((window.localStorage.getItem("lupe_note_" + b.bill_uid) || "").trim());
    });
    const watchedBills = bills.filter(function (b) { return watchlistSet.has(b.bill_uid); });

    function billLinkBtn(b) {
      return '<button type="button" class="briefing-bill-link" data-fbrief-bill="' + escHtml(b.bill_uid) + '">' + escHtml(b.bill_number) + "</button>";
    }

    const qRaw = String(modeOrQuery || "").trim();
    const qLow = qRaw.toLowerCase();

    let sections = [];
    let plainLines = ["LUPE FEDERAL 120TH CONGRESS INTELLIGENCE BRIEFING", "Generated: " + new Date().toLocaleDateString(), ""];

    if (qLow === "full" || !qRaw) {
      sections.push({
        title: "1. Federal 120th Congress & Rulemaking Snapshot",
        html: "Tracking <strong>" + bills.length + " Federal dockets</strong> (" + ruleBills.length + " Federal Register APA rules/NOFOs): <strong>" + supportBills.length + " ▲ Support</strong>, <strong>" + amendBills.length + " ◆ Amend</strong>, and <strong>" + opposeBills.length + " ▼ Oppose / Red-Line Threats</strong>. " +
          "Anchor offensive dockets: " + supportBills.slice(0, 4).map(billLinkBtn).join(", ") + ".",
        plain: "- Federal Docket: " + bills.length + " total (" + supportBills.length + " Support, " + amendBills.length + " Amend, " + opposeBills.length + " Oppose).",
      });
      sections.push({
        title: "2. HOLC Redlines, TX Senate Gap & Appropriations Priorities",
        html: "Bridging the Texas U.S. Senate gap across <strong>" + champs.length + " champion matrix priorities</strong> via Padilla/Luján/Durbin partnerships and Rep. Cuellar THUD/Ag Appropriations leverage, backed by <strong>" + redlines.length + " HOLC statutory amendments</strong>.",
        plain: "- Champions & HOLC: " + champs.length + " champion rows, " + redlines.length + " HOLC amendment packages.",
      });
      sections.push({
        title: "3. D.C. Team Assignments, Watchlist & Saved Insights",
        html: "<strong>" + assignedBills.length + " dockets</strong> assigned to a LUPE Lead, <strong>" + watchedBills.length + " dockets</strong> in your Watchlist, and <strong>" + notedBills.length + " dockets</strong> carrying saved Hill/stakeholder notes.",
        plain: "- Team Desk: " + assignedBills.length + " assigned, " + watchedBills.length + " watchlisted, " + notedBills.length + " with field notes.",
      });
    } else if (qLow === "moved") {
      const activeOrRules = bills.filter(function (b) { return computeFedPipelineStage(b) >= 3; });
      sections.push({
        title: "What Just Moved: Appropriations, Court-Restored NOFOs & APA Clocks",
        html: "<strong>" + activeOrRules.length + " Federal dockets</strong> are at floor calendar, APA rulemaking, or enacted implementation stage—including " +
          activeOrRules.slice(0, 6).map(billLinkBtn).join(", ") + ".",
        plain: "- Moved/Active: " + activeOrRules.slice(0, 6).map(function (b) { return b.bill_number + " (" + b.status + ")"; }).join("; "),
      });
      sections.push({
        title: "Immediate Hill & Agency Deadlines",
        html: "Prepare FY28 THUD CDBG 15% colonia set-aside & USDA 306C CPF packets, monitor post-<em>Washington v. FEMA</em> BRIC NOFO waivers, and defend OSHA Heat NPRM (<code>29 CFR § 1910.148</code>).",
        plain: "- Deadlines: FY28 CPF CDBG/306C packets, FEMA BRIC NOFO waivers, OSHA Heat rule.",
      });
    } else if (qLow === "gaps") {
      sections.push({
        title: "Texas Senate Champion Gap & Red-Line Threats (" + champs.length + " Matrix Rows)",
        html: "TX lacks pro-immigrant U.S. Senate sponsors on Registry/Dream/Farmworker bills—bridged via out-of-state champions (Padilla, Luján, Durbin) + TX House sponsors (Casar, Escobar, Garcia, Gonzalez, Cuellar): " +
          champs.slice(0, 4).map(function (c) { return "<strong>" + escHtml(c.priority_title || c.pillar || "Priority") + "</strong> (" + escHtml(c.gap_diagnosis || c.gap_status || "Senate gap") + ")"; }).join(" · "),
        plain: "- Senate Gaps: " + champs.slice(0, 4).map(function (c) { return (c.priority_title || c.pillar) + ": " + (c.gap_diagnosis || c.gap_status); }).join(" | "),
      });
      sections.push({
        title: "Bills Requiring HOLC Redlines & Defensive Guardrails",
        html: "Key amend/oppose dockets: " + amendBills.concat(opposeBills).slice(0, 5).map(billLinkBtn).join(", ") + " (" + redlines.length + " ready-to-file HOLC amendments).",
        plain: "- Amend/Oppose: " + amendBills.concat(opposeBills).slice(0, 5).map(function (b) { return b.bill_number; }).join(", "),
      });
    } else if (qLow === "assigned") {
      const combined = bills.filter(function (b) {
        return watchlistSet.has(b.bill_uid) || Boolean(getBillAssignment(b).lead) || (window.localStorage && Boolean((window.localStorage.getItem("lupe_note_" + b.bill_uid) || "").trim()));
      });
      if (!combined.length) {
        sections.push({
          title: "My Assigned, Watchlisted & Noted Federal Dockets",
          html: "No Federal dockets are saved, assigned to a LUPE Lead, or annotated locally yet. Click any row to assign an analyst or click Track!",
          plain: "- No assigned or watchlisted Federal dockets yet.",
        });
      } else {
        sections.push({
          title: "My Assigned, Watchlisted & Noted Federal Dockets (" + combined.length + ")",
          html: "<ul style='margin:4px 0 0 18px;padding:0;'>" + combined.map(function (b) {
            const asg = getBillAssignment(b);
            const note = (window.localStorage && window.localStorage.getItem("lupe_note_" + b.bill_uid)) || "";
            return "<li style='margin-bottom:5px;'>" + billLinkBtn(b) + " — <strong>" + escHtml(b.stance) + "</strong>" +
              (asg.lead ? " · " + SVG_USER_XS + " " + escHtml(asg.lead) : "") +
              (watchlistSet.has(b.bill_uid) ? " · " + SVG_BOOKMARK_FILLED_XS + " Watchlisted" : "") +
              (note ? "<br><span style='font-size:11.8px;color:var(--ink-2);'>Note: " + escHtml(note.slice(0, 140)) + (note.length > 140 ? "…" : "") + "</span>" : "") +
              "</li>";
          }).join("") + "</ul>",
          plain: combined.map(function (b) {
            const asg = getBillAssignment(b);
            return "- " + b.bill_number + " (" + b.stance + ")" + (asg.lead ? " [" + asg.lead + "]" : "");
          }).join("\n"),
        });
      }
    } else {
      const tokens = qLow.split(/\s+/).filter(function (t) { return t.length >= 2; });
      const matchedBills = bills.filter(function (b) {
        const note = (window.localStorage && window.localStorage.getItem("lupe_note_" + b.bill_uid)) || "";
        const asg = getBillAssignment(b);
        const hay = ((b.bill_number || "") + " " + (b.title || "") + " " + (b.caption || "") + " " + (b.summary || "") + " " + (b.author || "") + " " + (b.committee || "") + " " + (b.primary_pillar || "") + " " + asg.lead + " " + note).toLowerCase();
        return tokens.length ? tokens.every(function (tk) { return hay.includes(tk); }) : hay.includes(qLow);
      });
      const matchedRedlines = redlines.filter(function (r) { return JSON.stringify(r).toLowerCase().includes(qLow); });
      const matchedChamps = champs.filter(function (c) { return JSON.stringify(c).toLowerCase().includes(qLow); });
      sections.push({
        title: "Federal Query Synthesis for \"" + escHtml(qRaw) + "\"",
        html: matchedBills.length
          ? "Found <strong>" + matchedBills.length + " matching Federal dockets</strong>: " + matchedBills.slice(0, 8).map(billLinkBtn).join(", ") +
            "<ul style='margin:6px 0 0 18px;padding:0;'>" + matchedBills.slice(0, 5).map(function (b) {
              return "<li style='margin-bottom:4px;'>" + billLinkBtn(b) + " (<strong>" + escHtml(b.stance) + "</strong> · " + escHtml(b.committee) + "): " + escHtml((b.summary || b.caption || "").slice(0, 155)) + "…</li>";
            }).join("") + "</ul>"
          : "No exact Federal matches for \"" + escHtml(qRaw) + "\". Try keywords like <code>CDBG</code>, <code>BRIC</code>, <code>OSHA</code>, <code>H.R. 3227</code>, <code>Dream</code>, or <code>USDA</code>.",
        plain: matchedBills.slice(0, 6).map(function (b) { return "- " + b.bill_number + ": " + b.title; }).join("\n") || "No direct Federal matches.",
      });
      if (matchedRedlines.length || matchedChamps.length) {
        sections.push({
          title: "Related HOLC Amendments & Congressional Champions",
          html: "Matched <strong>" + matchedRedlines.length + " HOLC amendment targets</strong> and <strong>" + matchedChamps.length + " champion gap rows</strong>.",
          plain: "- Related: " + matchedRedlines.length + " HOLC amendments, " + matchedChamps.length + " champion rows.",
        });
      }
    }

    sections.forEach(function (s) { plainLines.push(s.title, s.plain, ""); });
    return { html: sections.map(function (s) { return '<div class="briefing-section"><div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-navy);text-transform:uppercase;margin-bottom:4px;">' + escHtml(s.title) + "</div><div style='font-size:12.8px;line-height:1.5;color:var(--ink);'>" + s.html + "</div></div>"; }).join(""), plain: plainLines.join("\n") };
  }

  function openNewFedHearingModal() {
    const backdrop = document.getElementById("canvasHearingModalBackdrop");
    const modal = document.getElementById("canvasHearingModal");
    if (!backdrop || !modal) return;
    const leadOpts = LUPE_TEAM_ANALYSTS.map(function (n) {
      return '<option value="' + escHtml(n) + '">' + escHtml(n) + "</option>";
    }).join("");
    modal.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid var(--ink);padding-bottom:10px;margin-bottom:12px;">' +
      '<div><div class="brand-kicker" style="color:var(--lupe-cobalt);">Congressional Coverage Roster</div><h2 id="canvasHearingModalTitle" style="font-family:var(--serif);font-size:22px;margin:2px 0 0 0;">+ Log New Federal Hearing Notice</h2></div>' +
      '<button class="btn" id="btnCloseCHModal" type="button">Close</button>' +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="hnDate">Date &amp; Time</label><input type="text" id="hnDate" placeholder="e.g., Mar 4, 2027 · 10:00 AM ET"/></div>' +
      '<div class="field-grp"><label for="hnRoom">Committee &amp; Room</label><input type="text" id="hnRoom" placeholder="e.g., House Judiciary · Rayburn 2141"/></div>' +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="hnBills">Linked Bill(s) / Rule</label><input type="text" id="hnBills" placeholder="e.g., H.R. 1589, H.R. 3227"/></div>' +
      '<div class="field-grp"><label for="hnLead">Who Is Covering (LUPE Lead)</label><select id="hnLead"><option value="">Unassigned</option>' + leadOpts + "</select></div>" +
      "</div>" +
      '<div class="field-grp"><label for="hnPrep">Hill Action / Testimony Needed</label><textarea id="hnPrep" placeholder="Submit written testimony, brief CHC members, or deliver CPF earmark letter..."></textarea></div>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px;">' +
      '<button class="btn" id="btnCancelCHModal" type="button">Cancel</button>' +
      '<button class="btn primary" id="btnSaveNewHearing" type="button">Save Hearing Notice</button>' +
      "</div>";
    backdrop.classList.add("open");
    document.getElementById("btnCloseCHModal").addEventListener("click", closeCanvasHearingModal);
    document.getElementById("btnCancelCHModal").addEventListener("click", closeCanvasHearingModal);
    document.getElementById("btnSaveNewHearing").addEventListener("click", function () {
      const dateW = document.getElementById("hnDate").value.trim();
      const room = document.getElementById("hnRoom").value.trim();
      if (!dateW || !room) { showToast("Enter hearing date and committee room."); return; }
      const item = {
        id: "fdhc_" + Date.now(),
        dateWindow: dateW,
        committeeRoom: room,
        linkedBills: document.getElementById("hnBills").value.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
        billUids: [],
        prepNeeded: document.getElementById("hnPrep").value.trim() || "Monitor Hill markup & submit written testimony.",
        defaultLead: document.getElementById("hnLead").value || "",
        custom: true,
      };
      const all = loadFedCustomHearings();
      all.unshift(item);
      saveFedCustomHearings(all);
      closeCanvasHearingModal();
      renderFedBriefing();
      showToast("Logged new Federal hearing notice.");
    });
  }

  function renderFedBriefing() {
    const stage = document.getElementById("fedBriefingStage");
    if (!stage) return;
    const prompts = [
      { id: "full", label: "Generate Full Session Briefing" },
      { id: "moved", label: "What Just Moved & Procedural Priorities?" },
      { id: "gaps", label: "Where Are Our Champion Gaps & Red-Line Threats?" },
      { id: "assigned", label: "Summarize My Assigned & Watchlist Bills" },
    ];
    const activeMode = state.briefingQuery.trim() ? state.briefingQuery.trim() : state.briefingTopicKey;
    const brief = buildFedSessionBriefing(activeMode);

    const covMap = loadFedHearingCoverage();
    const hearings = loadFedCustomHearings().concat(DEFAULT_FED_HEARINGS);

    const promptPillsHtml = prompts.map(function (p) {
      const isAct = !state.briefingQuery.trim() && state.briefingTopicKey === p.id;
      return '<button type="button" class="ask-prompt-pill' + (isAct ? " active" : "") + '" data-fbrief-prompt="' + escHtml(p.id) + '">' + escHtml(p.label) + "</button>";
    }).join("");

    const hearingsRowsHtml = hearings.map(function (h) {
      const curLead = covMap[h.id] !== undefined ? covMap[h.id] : (h.defaultLead || "");
      const leadOpts = '<option value="">Unassigned</option>' + LUPE_TEAM_ANALYSTS.map(function (name) {
        return '<option value="' + escHtml(name) + '"' + (curLead === name ? " selected" : "") + ">" + escHtml(name) + "</option>";
      }).join("");
      const billsTags = (h.linkedBills || []).map(function (lbl, idx) {
        const uid = (h.billUids || [])[idx];
        return uid
          ? '<button type="button" class="briefing-bill-link" data-fbrief-bill="' + escHtml(uid) + '" style="margin:2px 4px 2px 0;">' + escHtml(lbl) + "</button>"
          : '<span class="jur-badge" style="margin:2px 4px 2px 0;display:inline-block;">' + escHtml(lbl) + "</span>";
      }).join("");
      return (
        "<tr>" +
        '<td class="num" style="font-weight:700;font-size:11.5px;">' + escHtml(h.dateWindow) + (h.custom ? '<div class="custom-badge" style="margin:4px 0 0 0;">LOGGED</div>' : "") + "</td>" +
        "<td><strong>" + escHtml(h.committeeRoom) + "</strong></td>" +
        "<td>" + billsTags + "</td>" +
        '<td style="font-size:12px;color:var(--ink-2);">' + escHtml(h.prepNeeded) + "</td>" +
        "<td>" +
        '<select class="coverage-select" data-fhearing-cov="' + escHtml(h.id) + '" aria-label="Who Is Covering">' + leadOpts + "</select>" +
        (h.custom ? '<button type="button" class="btn" data-fdel-hearing="' + escHtml(h.id) + '" style="margin-top:5px;padding:3px 7px;font-size:10.5px;color:var(--oppose-fg);">Remove</button>' : "") +
        "</td>" +
        "</tr>"
      );
    }).join("");

    stage.innerHTML =
      '<div class="ask-session-box">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">' +
      '<div><div class="brand-kicker" style="color:var(--lupe-cobalt);">Live 120th Congress Intelligence Engine</div>' +
      '<h2 class="chart-takeaway" style="margin-top:2px;">Ask the Session — Live Federal Briefing Desk</h2>' +
      '<p class="chart-sub">Synthesizes across ' + BUNDLE.bills.length + ' Federal bills &amp; APA rules, HOLC amendments, TX Senate gap champions, watchlists, and saved D.C. team notes.</p></div>' +
      '<button class="btn primary" id="btnCopyFedBriefing" type="button">Copy Briefing</button>' +
      "</div>" +
      '<div class="ask-prompt-pills">' + promptPillsHtml + "</div>" +
      '<form class="ask-input-row" id="askFedSessionForm">' +
      '<input type="text" id="askFedSessionInput" value="' + escHtml(state.briefingQuery) + '" placeholder="Ask anything across D.C. dockets (e.g., CDBG, FEMA BRIC, H.R. 3227, OSHA, Dream Act, Padilla)..." />' +
      '<button class="btn gold" type="submit">Ask Session</button>' +
      (state.briefingQuery ? '<button class="btn" id="btnClearFedAskQuery" type="button">Reset</button>' : "") +
      "</form>" +
      '<div class="briefing-output-card" id="fedBriefingOutputCard">' + brief.html + "</div>" +
      "</div>" +
      '<div class="hearings-card">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
      '<div><div class="brand-kicker">Hill Markup &amp; Rulemaking Coverage</div>' +
      '<h2 class="chart-takeaway" style="margin-top:2px;">Upcoming Congressional Hearings &amp; Room Coverage Roster</h2></div>' +
      '<button class="btn gold" id="btnLogNewFedHearing" type="button">+ Log New Hearing Notice</button>' +
      "</div>" +
      '<div class="table-scroll-wrap">' +
      '<table class="hearings-table" aria-label="Upcoming Federal Hearings Coverage Roster">' +
      "<thead><tr><th style='width:16%'>Date &amp; Window</th><th style='width:22%'>Committee &amp; Room</th><th style='width:18%'>Linked Bills / Rules</th><th style='width:24%'>Hill Action / Prep Needed</th><th style='width:20%'>Who Is Covering</th></tr></thead>" +
      "<tbody>" + hearingsRowsHtml + "</tbody>" +
      "</table></div></div>";

    stage.querySelectorAll("[data-fbrief-prompt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.briefingQuery = "";
        state.briefingTopicKey = btn.getAttribute("data-fbrief-prompt");
        renderFedBriefing();
      });
    });
    const form = document.getElementById("askFedSessionForm");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        state.briefingQuery = document.getElementById("askFedSessionInput").value.trim();
        renderFedBriefing();
      });
    }
    const btnClr = document.getElementById("btnClearFedAskQuery");
    if (btnClr) {
      btnClr.addEventListener("click", function () {
        state.briefingQuery = "";
        renderFedBriefing();
      });
    }
    const btnCopyB = document.getElementById("btnCopyFedBriefing");
    if (btnCopyB) {
      btnCopyB.addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(brief.plain);
        showToast("Copied cited LUPE Federal briefing to clipboard.");
      });
    }
    stage.querySelectorAll("[data-fbrief-bill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openBillDrawer(btn.getAttribute("data-fbrief-bill"));
      });
    });
    stage.querySelectorAll("[data-fhearing-cov]").forEach(function (sel) {
      sel.addEventListener("change", function () {
        const map = loadFedHearingCoverage();
        map[sel.getAttribute("data-fhearing-cov")] = sel.value;
        saveFedHearingCoverage(map);
        showToast(sel.value ? "Assigned Federal hearing coverage to " + sel.value : "Cleared hearing coverage.");
      });
    });
    stage.querySelectorAll("[data-fdel-hearing]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const hid = btn.getAttribute("data-fdel-hearing");
        saveFedCustomHearings(loadFedCustomHearings().filter(function (x) { return x.id !== hid; }));
        renderFedBriefing();
        showToast("Removed custom Federal hearing notice.");
      });
    });
    const btnLogH = document.getElementById("btnLogNewFedHearing");
    if (btnLogH) btnLogH.addEventListener("click", openNewFedHearingModal);
  }

  function renderFedDelegation() {
    const tbody = document.getElementById("fedDelegationTableBody");
    if (!tbody) return;
    const orderRank = { "U.S. Senate": 1, "U.S. House": 2 };
    const sorted = BUNDLE.delegation.slice().sort(function (a, b) {
      const ra = orderRank[a.chamber] || 9;
      const rb = orderRank[b.chamber] || 9;
      if (ra !== rb) return ra - rb;
      return String(a.district || "").localeCompare(String(b.district || ""), undefined, { numeric: true });
    });

    tbody.innerHTML = sorted
      .map(function (m) {
        const roleNote = (m.contact && m.contact.role_note) || (m.raw && m.raw.role_note) || "";
        const partyColor = m.party === "D" ? "var(--amend-fg)" : "var(--oppose-fg)";
        const defaultTmpl = BUNDLE.templates.length ? BUNDLE.templates[0].template_id : "DC-1";
        return (
          "<tr>" +
          "<td>" +
          '<span class="jur-badge jur-DC">' + escHtml(m.chamber) + "</span>" +
          '<div class="num" style="font-weight:700;font-size:13px;margin-top:4px;">' + escHtml(m.district) + "</div>" +
          "</td>" +
          "<td>" +
          '<div style="font-weight:700;font-size:13.2px;">' + escHtml(m.name) + "</div>" +
          '<div class="num" style="font-size:11px;font-weight:700;color:' + partyColor + ';">Party: ' + escHtml(m.party) + "</div>" +
          "</td>" +
          '<td style="font-size:12.2px;color:var(--ink-2);">' + escHtml(m.colonia_footprint || "Rio Grande Valley & Texas Border") + "</td>" +
          '<td style="font-size:12px;">' +
          (m.committees && m.committees.length
            ? m.committees.map(function (c) { return "<div>• " + escHtml(c) + "</div>"; }).join("")
            : '<span style="color:var(--ink-muted);">120th Congress Committee Assignments Pending</span>') +
          "</td>" +
          '<td style="font-size:12px;color:var(--ink-2);max-width:290px;">' + escHtml(roleNote) + "</td>" +
          "<td>" +
          '<button class="btn primary" data-fed-sponsor-jump="' + escHtml(m.id) + '" data-fed-sponsor-tmpl="' + escHtml(defaultTmpl) + '" type="button">Draft HOLC Packet →</button>' +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    tbody.querySelectorAll("[data-fed-sponsor-jump]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        loadTemplateIntoFedDrafter(btn.getAttribute("data-fed-sponsor-tmpl"), btn.getAttribute("data-fed-sponsor-jump"), "bill");
      });
    });
  }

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
    if (state.view === "canvas") {
      requestAnimationFrame(drawFedCanvasEdges);
    }
    if (state.view === "briefing") {
      renderFedBriefing();
    }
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

    const inlineKwInp = document.getElementById("inlineKeywordDiscoverInput");
    const btnRunInlineKw = document.getElementById("btnRunInlineKeywordDiscover");
    if (inlineKwInp && btnRunInlineKw) {
      function launchInlineKeywordDiscovery() {
        openFinderDrawer(inlineKwInp.value.trim());
      }
      btnRunInlineKw.addEventListener("click", launchInlineKeywordDiscovery);
      inlineKwInp.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") {
          ev.preventDefault();
          launchInlineKeywordDiscovery();
        }
      });
    }

    document.querySelectorAll(".kw-chip[data-quick-keyword]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const kw = chip.getAttribute("data-quick-keyword") || "";
        if (inlineKwInp) inlineKwInp.value = kw;
        openFinderDrawer(kw);
      });
    });

    const wlSelect = document.getElementById("watchlistListSelect");
    if (wlSelect) {
      wlSelect.addEventListener("change", function () {
        watchlistStore.activeListId = wlSelect.value;
        syncActiveWatchlistSetFromStore();
        saveWatchlistStore();
        updateWatchlistUiBadge();
        renderFedRadar();
      });
    }

    const btnNewWl = document.getElementById("btnNewWatchlistInline");
    const newWlRow = document.getElementById("inlineNewWatchlistRow");
    const newWlInp = document.getElementById("inlineNewWatchlistName");
    const btnCreateWlConfirm = document.getElementById("btnCreateWatchlistConfirm");
    const btnCreateWlCancel = document.getElementById("btnCreateWatchlistCancel");
    if (btnNewWl && newWlRow) {
      btnNewWl.addEventListener("click", function () {
        const isOpen = newWlRow.style.display !== "none";
        newWlRow.style.display = isOpen ? "none" : "flex";
        if (!isOpen && newWlInp) newWlInp.focus();
      });
    }
    if (btnCreateWlCancel && newWlRow) {
      btnCreateWlCancel.addEventListener("click", function () {
        newWlRow.style.display = "none";
        if (newWlInp) newWlInp.value = "";
      });
    }
    if (btnCreateWlConfirm && newWlInp && newWlRow) {
      function submitNewList() {
        const created = createCustomWatchlist(newWlInp.value);
        if (created) {
          newWlInp.value = "";
          newWlRow.style.display = "none";
        }
      }
      btnCreateWlConfirm.addEventListener("click", submitNewList);
      newWlInp.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter") {
          ev.preventDefault();
          submitNewList();
        }
      });
    }

    document.getElementById("btnOpenGdocTop").addEventListener("click", openGdocSyncModal);
    document.getElementById("btnJumpFedAgendaHero").addEventListener("click", function () { switchView("fed_agenda"); });
    const btnJumpAmend = document.getElementById("btnJumpFedAmendHero");
    if (btnJumpAmend) btnJumpAmend.addEventListener("click", function () { switchView("fed_amendments"); });
    const btnJumpChamps = document.getElementById("btnJumpFedChampsHero");
    if (btnJumpChamps) btnJumpChamps.addEventListener("click", function () { switchView("fed_champions"); });

    document.getElementById("btnToggleWatchlistOnly").addEventListener("click", function () {
      const activeWl = getActiveWatchlistObj();
      if (!state.watchlistOnly && (activeWl.uids || []).length === 0) {
        showToast("Click + Track on any Federal row (or Discover by Keyword) to add bills to " + activeWl.name + "!");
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
    const chBackdrop = document.getElementById("canvasHearingModalBackdrop");
    if (chBackdrop) {
      chBackdrop.addEventListener("click", function (ev) {
        if (ev.target === chBackdrop) closeCanvasHearingModal();
      });
    }
    window.addEventListener("resize", function () {
      if (state.view === "canvas") drawFedCanvasEdges();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (state.selectedBillUid) closeBillDrawer();
        if (state.finderOpen) closeFinderDrawer();
        closePopupBillModal();
        closeGdocSyncModal();
        closeCanvasHearingModal();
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
  (function centerActivePortalTab() {
    const sw = document.querySelector(".portal-switcher");
    const act = sw ? sw.querySelector(".portal-tab.active") : null;
    if (sw && act && sw.scrollWidth > sw.clientWidth) {
      sw.scrollLeft = Math.max(0, act.offsetLeft - Math.round((sw.clientWidth - act.offsetWidth) / 2));
    }
  })();
  renderFedRadar();
  renderFedDelegation();
  renderFedAgenda();
  renderFedAmendments();
  renderFedChampions();
  renderFedDrafterOutput();
  renderFedLegal();
  renderFedCanvas();
  renderFedBriefing();
  switchView(state.view);
  if (state.selectedBillUid) {
    openBillDrawer(state.selectedBillUid);
  }
  if (state.finderOpen) {
    openFinderDrawer(state.q);
  }
})();
