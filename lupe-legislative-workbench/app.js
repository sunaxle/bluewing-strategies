/*
 * LUPE Texas 90th Session (90R) State Priority Workbench & TLC Statutory Bill Generator
 * Strictly scoped to Texas State Legislation (jurisdiction === "TX").
 * Federal 120th Congress legislation lives in federal.html + federal.js.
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

  // Strict State Separation: Filter bundle to Texas State (TX) only
  const BUNDLE = {
    meta: RAW_BUNDLE.meta || {},
    pillars: RAW_BUNDLE.pillars || [],
    delegation: (RAW_BUNDLE.delegation || []).filter(function (m) {
      return m.jurisdiction === "TX";
    }),
    bills: (RAW_BUNDLE.bills || []).filter(function (b) {
      return b.jurisdiction === "TX";
    }),
    templates: (RAW_BUNDLE.templates || []).filter(function (t) {
      return t.jurisdiction === "TX";
    }),
    alerts: (RAW_BUNDLE.alerts || []).filter(function (a) {
      const txt = ((a.title || "") + " " + (a.detail || "") + " " + (a.jurisdiction || "")).toLowerCase();
      return !a.jurisdiction || a.jurisdiction === "TX" || txt.includes("tx") || txt.includes("90r") || txt.includes("89r") || txt.includes("sb ") || txt.includes("hb ");
    }),
  };

  const CUMBRES = window.LUPE_CUMBRES_DATA || {
    democratic_process: { steps: [], active_campaigns: [] },
    pillar_to_cumbre_badge: {},
    summits: [],
  };

  const PUEBLO = window.LUPE_PUEBLO_AGENDA || {
    title: "THE PUEBLO AGENDA",
    subtitle: "90th Texas Legislative Session — Divest from Harm, Invest in El Pueblo",
    preamble: [],
    chapters: [],
    defensive_red_lines: [],
    contacts: [],
  };

  const EXPANSION = window.LUPE_STRATEGIC_EXPANSION || {};
  const DISCOVERY_CATALOG = (window.LUPE_DISCOVERY_CATALOG || []).filter(function (item) {
    return item.jurisdiction === "TX";
  });

  const SVG_COPY_ICON = '<svg class="portal-svg-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="1"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  const SVG_SEARCH_ICON = '<svg class="portal-svg-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>';
  const SVG_BOLT_ICON = '<svg class="portal-svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>';

  const LS_WATCHLIST_KEY = "lupe_tracked_watchlist_v1";
  const LS_SHARED_WATCHLIST_KEY = "lupe_watchlist_v1";
  const LS_WATCHLISTS_KEY = "lupe_tx_watchlists_v1";
  const LS_LEGACY_CUSTOM_KEY = "lupe_custom_tracked_bills_v1";
  const LS_POPUP_BILLS_KEY = "lupe_custom_popup_bills_v2";
  const LS_FED_POPUP_BILLS_KEY = "lupe_fed_popup_bills_v2";
  const LS_FED_WATCHLIST_KEY = "lupe_fed_watchlist_v1";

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
    if (!cb || !cb.bill_uid) return;
    if (cb.jurisdiction && cb.jurisdiction !== "TX") return;
    cb.jurisdiction = "TX";
    if (!BUNDLE.bills.some(function (b) { return b.bill_uid === cb.bill_uid; })) {
      BUNDLE.bills.unshift(cb);
    }
  }

  // Merge persisted TX custom & pop-up bills on startup
  loadAllCustomBills()
    .filter(function (cb) { return !cb.jurisdiction || cb.jurisdiction === "TX"; })
    .forEach(mergePopupBillIntoBundle);

  const watchlistSet = loadWatchlistSet();

  // Verified RGV Colonia GIS, Census & Infrastructure Evidence Presets (100% Air-Gapped Civic Data)
  const COLONIA_PRESETS = {
    hidalgo_all: {
      label: "Hidalgo County Unincorporated Colonias (Countywide)",
      colonia_names: "Unincorporated Hidalgo County Economically Distressed Subdivisions (860+ Recorded Colonia Plats)",
      county_name: "Hidalgo County",
      recipient_entity: "Hidalgo County & Hidalgo County Drainage District No. 1 (HCDD1)",
      households: "48,500",
      mhi_pct: "54%",
      gis_evidence:
        "Hidalgo County contains 860+ state-recognized unincorporated colonias housing >185,000 residents across 326,000+ county roof footprints. NASA VIIRS Black Marble night-radiance composites confirm persistent 0.4–1.8 nW/cm²/sr residential dark zones outside municipal limits, while USGS 1m LiDAR and Sentinel-1 SAR backscatter records document recurring street and lot inundation during >=4-inch Gulf convective rain events.",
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
        "North Mission and rural Alton unincorporated plats exhibit rapid 1996–2026 agricultural-to-residential conversion without retrofitted storm sewers or public roadway illumination. Multi-year VIIRS Black Marble radiance audits show dark residential blocks immediately adjacent to illuminated commercial arterials, creating pedestrian safety hazards for school bus stops and shift workers.",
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
        "USGS 3DEP 1-meter LiDAR digital elevation modeling confirms closed topographic micro-depressions across Las Milpas and South Pharr colonia subdivisions with <0.08% natural overland slope toward the Main Floodway, trapping standing stormwater around residential slabs and on-site septic systems for 48–96 hours after heavy rainfall.",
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
        "European Space Agency Sentinel-1 C-band Synthetic Aperture Radar (SAR) flood-extent composites from the June 2018, June 2019, and 2024–2025 Mid-Valley rain events confirm repeated residential street and yard ponding across Indian Hills and East Mercedes colonias lacking curb-and-gutter outfall channels and public streetlighting.",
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
        "Cameron Park remains one of the most densely populated legacy border colonias in the United States, with median household income below 45% of the state median, narrow residential rights-of-way requiring coordinated LED streetlighting maintenance, low-slope coastal plain drainage outfalls, and affordable last-mile fiber access.",
      es_place: "Cameron Park y las colonias del Condado de Cameron",
    },
    las_lomas: {
      label: "Las Lomas / Starr County",
      colonia_names: "Las Lomas, Rio Grande City ETJ & Roma Unincorporated Colonias",
      county_name: "Starr County",
      recipient_entity: "Starr County Commissioners Court & Starr County Drainage / Water Authorities",
      households: "3,150",
      mhi_pct: "42%",
      gis_evidence:
        "Starr County unincorporated colonias including Las Lomas experience acute fiscal-capacity constraints (countywide MHI <45% of national median), combining unlit caliche/asphalt subdivision roads, flash-flood arroyo crossings into the Rio Grande, and severe FCC/BDO fixed-broadband unserved/underserved block clusters.",
      es_place: "Las Lomas y las colonias del Condado de Starr",
    },
  };

  const PILLAR_SHORT = {
    immigrant_rights_border_accountability: "01 · Immigration & Border Justice",
    worker_rights_heat_protections: "02 · Economy, $18/hr Wage & Heat Safety",
    healthcare_medicaid_community_health: "03 · Health Care & RGV Specialty Hospital",
    luz_para_todos_streetlights_subdivision: "04A · Colonia Lights, Hydrants & Roads",
    colonia_drainage_flood_mitigation: "04B · Colonia Drainage & Flood Mitigation",
    housing_contract_for_deed_voting_language_access: "05 · Civic Voting, SB 1 Repeal & Census",
    broadband_digital_inclusion: "06 · Youth, TX Dream Act, Plyler & CDLs",
    lgbtq_equality_dignity: "07 · LGBTQ+ Equality & 2025 Repeals",
  };

  const PILLAR_DEFAULT_TEMPLATE = {
    luz_para_todos_streetlights_subdivision: "tlc-pueblo-colonia-hydrants-subdivision",
    colonia_drainage_flood_mitigation: "tlc-colonia-edap-fif-waiver",
    broadband_digital_inclusion: "tlc-pueblo-dream-plyler-cdl-licensure",
    immigrant_rights_border_accountability: "tlc-pueblo-imm-omnibus-repeal",
    worker_rights_heat_protections: "tlc-pueblo-18-minimum-wage-utility",
    healthcare_medicaid_community_health: "tlc-pueblo-rgv-hospital-hhsc-rider",
    housing_contract_for_deed_voting_language_access: "tlc-pueblo-voting-sb1-2030-census",
    lgbtq_equality_dignity: "tlc-pueblo-lgbtq-equality-repeal",
  };

  const VALID_VIEWS = [
    "radar",
    "pueblo",
    "amendments",
    "champions",
    "legal",
    "drafter",
    "cumbres",
    "delegation",
    "swarm",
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
  const LS_TX_CANVAS_NODES_KEY = "lupe_tx_canvas_nodes_v1";
  const LS_TX_HEARING_COV_KEY = "lupe_tx_hearing_cov_v1";
  const LS_TX_CUSTOM_HEARINGS_KEY = "lupe_tx_custom_hearings_v1";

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

  const TX_PIPELINE_STAGES = [
    "FILED",
    "IN COMMITTEE",
    "OUT OF COMMITTEE",
    "ON CALENDAR",
    "PASSED CHAMBER",
    "TO EXEC",
    "LAW",
  ];

  function computeTxPipelineStage(bill) {
    const st = ((bill.status || "") + " " + (bill.session || "") + " " + (bill.last_action || "")).toLowerCase();
    if (st.includes("enacted") || st.includes("signed") || st.includes("effective 20")) return 6;
    if (st.includes("to governor") || st.includes("enrolled") || st.includes("veto")) return 5;
    if (st.includes("passed house") || st.includes("passed senate") || st.includes("engrossed") || st.includes("crossover")) return 4;
    if (st.includes("calendar") || st.includes("died in house calendars") || st.includes("floor")) return 3;
    if (st.includes("out of committee") || st.includes("reported") || st.includes("voted out") || st.includes("committee substitute")) return 2;
    if (st.includes("committee") || st.includes("referred") || st.includes("hearing") || st.includes("injunction")) return 1;
    return 0;
  }

  function getTxProceduralContext(bill, stageIdx) {
    const contexts = [
      "60-Day Unrestricted Filing Window: Bills pre-filed before Jan 12 or filed before the Mar 12, 2027 Day-60 cutoff do not require a 4/5 floor suspension vote. Lock RGV co-authors, confirm LBB fiscal posture, and prepare witness packets before Speaker/Lt. Gov committee referral.",
      "In Standing Committee: The Committee Chair has unilateral control over setting public hearings and holding a bill in a subcommittee. LUPE organizers can submit written public comments, mobilize colonia members to Austin Capitol hearings, or request committee-substitute edits.",
      "Voted Out of Committee: Cleared committee markup (often as CSHB/CSSB) and awaiting formal committee report distribution + Legislative Budget Board (LBB) fiscal note certification before moving to Calendars.",
      "Calendars Committee Bottleneck: In the Texas House, the Calendars Committee decides whether a bill ever reaches the floor (historically killing both community bills and hostile measures like SB 16). In the Senate, bills require 3/5 (19 votes) to suspend the blocker rule.",
      "Passed One Chamber (Crossover): Cleared its originating chamber and crossed to the opposite chamber, where it must survive a fresh committee referral and beat strict May 2027 House/Senate sine die deadlines.",
      "Enrolled & Sent to Governor (10-Day / 20-Day Rule): While in session, the Governor has 10 days (excluding Sundays) to sign, veto, or let become law without signature; after sine die, 20 days. Line-item vetoes apply to GAA budget riders.",
      "Enacted Texas Statute: Law is in force (typically effective Sept. 1). Organizing shifts to state agency rulemaking (TWDB, TxDOT, HHSC, TEA), county-level compliance monitoring, or 90R repeal/amendment vehicles.",
    ];
    let base = contexts[stageIdx] || contexts[0];
    if ((bill.status || "").toLowerCase().includes("repeal") || (bill.session || "").toLowerCase().includes("repeal")) {
      base = "Enacted Prior-Session Target for 90R Repeal / Guardrail: Because this measure is already on the books from 88R/89R, advancing LUPE's remedy requires filing a clean 90R repeal bill or attaching a GAA budget rider defunding enforcement.";
    }
    return base;
  }

  function renderTxPipelineHtml(bill) {
    const curIdx = computeTxPipelineStage(bill);
    const stepsHtml = TX_PIPELINE_STAGES.map(function (label, idx) {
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
      '<div class="drawer-kicker" style="margin:0;">7-Stage Texas Legislative Pipeline</div>' +
      '<div class="pipeline-stepper">' + stepsHtml + "</div>" +
      '<div class="procedural-context-box">' +
      '<div class="procedural-context-kicker">LUPE PROCEDURAL CONTEXT · STAGE ' + (curIdx + 1) + " OF 7 (" + escHtml(TX_PIPELINE_STAGES[curIdx]) + ")</div>" +
      "<div>" + escHtml(getTxProceduralContext(bill, curIdx)) + "</div>" +
      "</div>" +
      "</div>"
    );
  }

  const state = {
    view: "radar",
    puebloChapter: "ALL",
    cumbreYear: "2026",
    agendaFilter: "ALL",
    stance: "ALL",
    pillar: "ALL",
    q: "",
    watchlistOnly: false,
    finderOpen: false,
    selectedBillUid: null,
    draftTemplateId: "tlc-luz-para-todos-streetlights",
    draftSponsorId: "",
    draftColonia: "hidalgo_all",
    draftAmount: "$25,000,000",
    draftTab: "bill",
    legalCountySearch: "",
    legalModelFilter: "ALL",
    canvasBoardId: "tx_dream_act",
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

  // URL Search Params Sync
  function readUrlState() {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("view") && VALID_VIEWS.includes(sp.get("view"))) {
      state.view = sp.get("view");
    }
    if (sp.get("pch")) {
      state.puebloChapter = sp.get("pch");
    }
    if (sp.get("cumbre") && ["2026", "2024", "2022"].includes(sp.get("cumbre"))) {
      state.cumbreYear = sp.get("cumbre");
    }
    if (sp.get("agenda") && ["ALL", "CORE", "POPUP", "90R"].includes(sp.get("agenda"))) {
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
            if (item && item.bill_uid && (!item.jurisdiction || item.jurisdiction === "TX")) {
              item.jurisdiction = "TX";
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
              showToast("Imported " + importedCount + " shared TX Pop-Up bill(s) from team link.");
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
      if (found) {
        state.draftTemplateId = found.template_id;
      }
    }
  }

  function syncUrlState() {
    const sp = new URLSearchParams();
    if (state.view !== "radar") sp.set("view", state.view);
    if (state.view === "cumbres" && state.cumbreYear !== "2026") sp.set("cumbre", state.cumbreYear);
    if (state.agendaFilter !== "ALL") sp.set("agenda", state.agendaFilter);
    if (state.stance !== "ALL") sp.set("stance", state.stance);
    if (state.pillar !== "ALL") sp.set("pillar", state.pillar);
    if (state.q.trim()) sp.set("q", state.q.trim());
    if (state.watchlistOnly) sp.set("watchlist", "1");
    if (watchlistSet.size > 0) sp.set("watch", Array.from(watchlistSet).slice(0, 25).join(","));
    if (state.selectedBillUid) sp.set("bill", state.selectedBillUid);
    if (state.view === "drafter" && state.draftTemplateId) sp.set("tmpl", state.draftTemplateId);

    const txCustom = loadAllCustomBills().filter(function (c) { return !c.jurisdiction || c.jurisdiction === "TX"; });
    if (txCustom.length > 0) {
      const b64 = utf8ToBase64(JSON.stringify(txCustom.slice(0, 10)));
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
    const filingCutoff = new Date("2027-03-12T17:00:00-06:00");
    const txOpen = new Date("2027-01-12T12:00:00-06:00");

    const daysToCutoff = Math.max(0, Math.ceil((filingCutoff - now) / 86400000));
    const daysToTxOpen = Math.ceil((txOpen - now) / 86400000);

    const elDeadline = document.getElementById("mDaysToDeadline");
    if (elDeadline) elDeadline.textContent = daysToCutoff + "d";

    const elTx = document.getElementById("clockTxOpen");
    if (elTx) {
      elTx.textContent = daysToTxOpen > 0 ? "Jan 12 (" + daysToTxOpen + "d)" : "In Session";
    }

    document.getElementById("navCountBills").textContent = String(BUNDLE.bills.length);
    document.getElementById("navCountTemplates").textContent = String(BUNDLE.templates.length);
    document.getElementById("navCountDelegation").textContent = String(BUNDLE.delegation.length);

    const amendArr = EXPANSION.state_amendment_targets || [];
    const champArr = EXPANSION.state_champion_matrix || [];
    const legalObj = EXPANSION.txilc_inspired_legal_tracker || {};
    const countyArr = legalObj.county_287g_tracker || legalObj.county_287g_enforcement || [];
    const elAmend = document.getElementById("navCountAmend");
    const elChamps = document.getElementById("navCountChamps");
    const elLegal = document.getElementById("navCountLegal");
    if (elAmend) elAmend.textContent = String(amendArr.length || 0);
    if (elChamps) elChamps.textContent = String(champArr.length || 0);
    if (elLegal && countyArr.length) elLegal.textContent = countyArr.length + " Co";
  }

  function getFilteredBills() {
    const qLow = state.q.trim().toLowerCase();
    return BUNDLE.bills.filter(function (b) {
      if (state.watchlistOnly && !watchlistSet.has(b.bill_uid)) return false;
      if (state.agendaFilter === "CORE" && !isCoreAgendaBill(b)) return false;
      if (state.agendaFilter === "POPUP" && !isPopUpBill(b)) return false;
      if (state.agendaFilter === "90R" && b.session !== "90R") return false;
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
    if (stance === "Support") {
      return '<span class="stance-tag stance-Support">▲ Support</span>';
    }
    if (stance === "Oppose") {
      return '<span class="stance-tag stance-Oppose">▼ Oppose</span>';
    }
    if (stance === "Monitor") {
      return '<span class="stance-tag stance-Amend">◉ Monitor</span>';
    }
    return '<span class="stance-tag stance-Amend">◆ Amend / Fix</span>';
  }

  function agendaTierBadgeHtml(b) {
    if (isPopUpBill(b)) {
      return '<span class="agenda-badge agenda-popup">POP-UP / OFF-AGENDA</span>';
    }
    if (b.agenda_status === "core_added") {
      return '<span class="agenda-badge agenda-core">CORE AGENDA (ADDED)</span>';
    }
    return '<span class="agenda-badge agenda-core">CORE AGENDA</span>';
  }

  function classifyStageBucket(b) {
    if (isPopUpBill(b)) {
      return "Pop-Up / Emergent TX Bills (Team Intake)";
    }
    const st = ((b.session || "") + " " + (b.status || "")).toLowerCase();
    if (b.session === "90R") {
      return "TX 90R Pre-Filed Bills (Nov–Dec 2026)";
    }
    if (st.includes("enacted")) {
      return "TX 89R Enacted Implementation & Repeal Watch";
    }
    return "TX 89R Carryover Benchmarks & Threat Watch";
  }

  function renderCumbreHeroRibbon() {
    const el = document.getElementById("cumbreHeroRibbon");
    if (!el || !CUMBRES.summits || !CUMBRES.summits.length) return;
    const s2026 = CUMBRES.summits[0];

    const chipsHtml = (s2026.resolutions || [])
      .map(function (r) {
        const isAct = state.pillar === r.linked_pillar;
        const shortTitle = r.title_en.split("(")[0].trim();
        return (
          '<button type="button" class="ballot-chip' +
          (isAct ? " active-ballot" : "") +
          '" data-ballot-pillar="' +
          escHtml(r.linked_pillar) +
          '" title="Click to filter TX bills tied to Cumbre 2026 Priority #' +
          r.rank +
          '">' +
          "<span>#" + r.rank + " " + escHtml(shortTitle) + "</span>" +
          "</button>"
        );
      })
      .join("");

    el.innerHTML =
      '<div class="editorial-scope-grid">' +
      '<div style="min-width:0;">' +
      '<div class="editorial-scope-hdr">' +
      '<img src="assets/lupe_eagle_navy_trim.png" alt="LUPE Stepped Huelga Eagle" class="editorial-scope-eagle" style="height:28px;width:auto;" />' +
      '<div style="min-width:0;">' +
      '<div class="brand-kicker" style="font-size:10.2px;color:var(--lupe-navy);">THE PUEBLO AGENDA (90R) · 100% TEXAS STATE LEGISLATURE</div>' +
      '<h2 class="editorial-scope-headline">7 State Agenda Chapters · 27 TX Legislative Demands · 11 OLS-Divestment Riders · 6 Red Lines</h2>' +
      "</div>" +
      "</div>" +
      '<div class="editorial-scope-quote">' + escHtml(s2026.quote_en) + "</div>" +
      '<div class="editorial-scope-actions">' +
      '<button class="btn primary" id="btnOpenPuebloTab" type="button">Open 7-Chapter Pueblo Agenda</button>' +
      '<button class="btn" id="btnOpenAmendTab" type="button">12 Prior Bills to Amend</button>' +
      '<button class="btn" id="btnOpenCumbresTab" type="button">26 Cumbre Resolutions</button>' +
      '<a class="editorial-cross-link" href="federal.html">Switch to Federal 120th Portal →</a>' +
      "</div>" +
      '<div class="yellow-ballot-strip">' +
      chipsHtml +
      "</div>" +
      "</div>" +
      '<div class="editorial-scope-photo-wrap">' +
      '<img src="assets/photo_cumbre_2026_hall.jpg" alt="LUPE members in cobalt Cumbre de Miembros 2026 shirts in Pharr, TX" class="editorial-scope-photo" />' +
      '<div class="editorial-scope-caption">Cumbre de Miembros · Pharr, TX</div>' +
      "</div>" +
      "</div>";

    const openPuebloBtn = document.getElementById("btnOpenPuebloTab");
    if (openPuebloBtn) {
      openPuebloBtn.addEventListener("click", function () { switchView("pueblo"); });
    }
    const openAmendBtn = document.getElementById("btnOpenAmendTab");
    if (openAmendBtn) {
      openAmendBtn.addEventListener("click", function () { switchView("amendments"); });
    }
    const openBtn = document.getElementById("btnOpenCumbresTab");
    if (openBtn) {
      openBtn.addEventListener("click", function () { switchView("cumbres"); });
    }
    el.querySelectorAll("[data-ballot-pillar]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pid = btn.getAttribute("data-ballot-pillar");
        state.pillar = state.pillar === pid ? "ALL" : pid;
        document.getElementById("pillarSelect").value = state.pillar;
        syncUrlState();
        renderRadar();
      });
    });
  }

  function renderPuebloAgenda() {
    const stage = document.getElementById("puebloAgendaStage");
    if (!stage || !PUEBLO.chapters || !PUEBLO.chapters.length) return;

    const chFilterBtns =
      '<button type="button" class="f-chip' +
      (state.puebloChapter === "ALL" ? " active" : "") +
      '" data-pch="ALL">All 7 Chapters + 6 Red Lines</button>' +
      PUEBLO.chapters
        .map(function (ch, idx) {
          const isAct = state.puebloChapter === ch.id;
          return (
            '<button type="button" class="f-chip' +
            (isAct ? " active" : "") +
            '" data-pch="' +
            escHtml(ch.id) +
            '">' +
            escHtml("0" + (idx + 1) + " · " + ch.title) +
            "</button>"
          );
        })
        .join("");

    const visibleChapters = PUEBLO.chapters.filter(function (ch) {
      return state.puebloChapter === "ALL" || ch.id === state.puebloChapter;
    });

    const chaptersHtml = visibleChapters
      .map(function (ch, idx) {
        const chNum = ch.number || idx + 1;
        const billCount = BUNDLE.bills.filter(function (b) {
          return b.primary_pillar === ch.mapped_pillar;
        }).length;

        const recsHtml = (ch.policy_recommendations || [])
          .map(function (rec) {
            const laws = Array.isArray(rec.target_statutes_or_laws)
              ? rec.target_statutes_or_laws.join(" · ")
              : rec.target_statutes_or_laws || "";
            const tmplId = rec.template_id || ch.default_template_id || "tlc-pueblo-imm-omnibus-repeal";
            return (
              '<div class="pueblo-rec-item">' +
              '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">' +
              "<div>" +
              '<div style="font-weight:700;font-size:13.2px;color:var(--ink);">• ' + escHtml(rec.headline) + "</div>" +
              '<div style="font-size:12.4px;color:var(--ink-2);line-height:1.48;margin-top:2px;">' + escHtml(rec.detail) + "</div>" +
              (laws ? '<div class="num" style="font-size:10.8px;color:var(--lupe-red);margin-top:4px;">Statutes / Laws: ' + escHtml(laws) + "</div>" : "") +
              "</div>" +
              '<button type="button" class="btn" data-pueblo-draft="' + escHtml(tmplId) + '" style="flex-shrink:0;">Draft 90R Bill →</button>' +
              "</div>" +
              "</div>"
            );
          })
          .join("");

        const budgetList = ch.budget_priorities || [];
        const budgetHtml = budgetList.length
          ? '<div class="pueblo-budget-box">' +
            '<div class="brand-kicker" style="color:var(--support-fg);margin-bottom:6px;">State Budget &amp; Operation Lone Star Reinvestment Priorities</div>' +
            budgetList
              .map(function (bp) {
                const bTmpl = bp.template_id || "tlc-pueblo-rgv-hospital-hhsc-rider";
                return (
                  '<div style="margin-bottom:10px;padding-bottom:8px;border-bottom:1px dotted var(--rule);">' +
                  '<div style="font-weight:700;font-size:12.6px;">$ ' + escHtml(bp.headline) + "</div>" +
                  '<div style="font-size:12px;color:var(--ink-2);line-height:1.44;margin:2px 0 6px 0;">' + escHtml(bp.detail) + "</div>" +
                  '<button type="button" class="btn teal" data-pueblo-draft="' + escHtml(bTmpl) + '">Draft GAA Rider →</button>' +
                  "</div>"
                );
              })
              .join("") +
            "</div>"
          : '<div class="pueblo-budget-box">' +
            '<div class="brand-kicker" style="color:var(--ink-2);margin-bottom:6px;">90R Statutory &amp; Constitutional Implementation</div>' +
            '<div style="font-size:12px;color:var(--ink-2);line-height:1.46;margin-bottom:10px;">Enforced directly through statutory repeal, civil-rights codification, and companion constitutional amendment protection.</div>' +
            '<button type="button" class="btn primary" data-pueblo-draft="' + escHtml(ch.default_template_id) + '">Open Chapter Statutory Draft →</button>' +
            "</div>";

        return (
          '<article class="pueblo-ch-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;border-bottom:1px solid var(--rule);padding-bottom:10px;">' +
          "<div>" +
          '<div class="brand-kicker">THE PUEBLO AGENDA · CHAPTER 0' + chNum + "</div>" +
          '<h2 style="font-family:var(--serif);font-size:25px;margin:2px 0;">' + escHtml(ch.title) + "</h2>" +
          '<div style="font-size:13px;font-weight:600;color:var(--ink-2);">' + escHtml(ch.subtitle) + "</div>" +
          "</div>" +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          '<button type="button" class="btn" data-pueblo-bills="' + escHtml(ch.mapped_pillar) + '">View ' + billCount + " TX Bills →</button>" +
          '<button type="button" class="btn primary" data-pueblo-draft="' + escHtml(ch.default_template_id) + '">+ Draft Lead 90R Bill →</button>' +
          "</div>" +
          "</div>" +
          '<p style="font-size:12.8px;color:var(--ink-2);line-height:1.52;margin:10px 0 6px 0;">' + escHtml(ch.narrative) + "</p>" +
          '<div class="pueblo-two-col">' +
          "<div>" +
          '<div class="brand-kicker" style="color:var(--ink);margin-bottom:4px;">Legislative Policy Recommendations (' + (ch.policy_recommendations || []).length + ")</div>" +
          recsHtml +
          "</div>" +
          "<div>" + budgetHtml + "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    const redLinesHtml = (PUEBLO.defensive_red_lines || [])
      .map(function (rl, i) {
        return (
          '<div class="redline-cell">' +
          '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--oppose-fg);">▼ DEFENSIVE RED LINE #0' + (i + 1) + "</div>" +
          '<div style="font-weight:700;font-size:13.2px;margin:3px 0;">' + escHtml(rl.headline) + "</div>" +
          '<div style="font-size:12.2px;color:var(--ink-2);line-height:1.45;margin-bottom:8px;">' + escHtml(rl.detail) + "</div>" +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
          '<span class="num" style="font-size:10.5px;color:var(--ink-muted);">' + escHtml(rl.watch_target || "Senate & GAA Markup Watch") + "</span>" +
          '<button type="button" class="btn" data-pueblo-draft="tlc-defensive-floor-amendment">Draft Floor Carve-Out →</button>' +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    const contactsHtml = (PUEBLO.contacts || [])
      .map(function (c) {
        return (
          '<div style="padding-right:18px;">' +
          '<div style="font-weight:700;font-size:13px;">' + escHtml(c.name) + "</div>" +
          '<div style="font-size:11.8px;color:var(--ink-muted);">' + escHtml(c.role) + "</div>" +
          '<a class="num" style="font-size:11.8px;color:var(--lupe-red);" href="mailto:' + escHtml(c.email) + '">' + escHtml(c.email) + "</a>" +
          "</div>"
        );
      })
      .join("");

    stage.innerHTML =
      '<div class="pueblo-manifesto-box" style="background:var(--lupe-navy);border-left-color:var(--lupe-gold);">' +
      '<div class="num" style="font-size:10.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:var(--lupe-gold);">' +
      escHtml(PUEBLO.title + " · 90TH TEXAS LEGISLATIVE SESSION (STATE AGENDA)") +
      "</div>" +
      '<h2 style="font-family:var(--serif);font-size:30px;margin:4px 0 6px 0;color:#FFFFFF;font-weight:400;">Divest from Harm, Invest in El Pueblo</h2>' +
      '<div style="font-size:12.8px;line-height:1.55;color:#E6ECF8;max-width:980px;">' +
      (PUEBLO.preamble || []).slice(0, 2).map(function (p) { return '<p style="margin:0 0 8px 0;">' + escHtml(p) + "</p>"; }).join("") +
      '<p style="margin:0;color:#FFF5CC;font-weight:500;">' + escHtml((PUEBLO.preamble && PUEBLO.preamble[4]) || "") + "</p>" +
      "</div>" +
      "</div>" +
      '<div class="pueblo-chapter-nav"><div class="chip-group" style="flex-wrap:wrap;">' +
      chFilterBtns +
      "</div></div>" +
      chaptersHtml +
      '<div style="margin-top:24px;">' +
      '<div class="brand-kicker" style="color:var(--oppose-fg);">Senate &amp; Budget Negotiations Firewall</div>' +
      '<h2 style="font-family:var(--serif);font-size:24px;margin:2px 0 4px 0;">6 Non-Negotiable Defensive Red Lines</h2>' +
      '<div style="font-size:12.3px;color:var(--ink-2);">LUPE will oppose and mobilize against any 90th Session legislation or budget rider crossing these six red lines:</div>' +
      '<div class="redline-grid">' + redLinesHtml + "</div>" +
      "</div>" +
      '<div style="margin-top:22px;padding:14px 18px;border:1px solid var(--ink);background:var(--bg-elev);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">' +
      "<div>" +
      '<div class="brand-kicker">Contact LUPE Legislative &amp; Civic Team</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:18px;margin-top:6px;">' + contactsHtml + "</div>" +
      "</div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<a class="btn" href="federal.html">Open Federal Agenda →</a>' +
      '<a class="btn primary" href="https://lupenet.org" target="_blank" rel="noopener noreferrer">lupenet.org ↗</a>' +
      "</div>" +
      "</div>";

    stage.querySelectorAll("[data-pch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.puebloChapter = btn.getAttribute("data-pch");
        renderPuebloAgenda();
      });
    });

    stage.querySelectorAll("[data-pueblo-bills]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.pillar = btn.getAttribute("data-pueblo-bills");
        document.getElementById("pillarSelect").value = state.pillar;
        switchView("radar");
        renderRadar();
      });
    });

    stage.querySelectorAll("[data-pueblo-draft]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        loadTemplateIntoDrafter(btn.getAttribute("data-pueblo-draft"), null, "bill");
      });
    });
  }

  // VIEW 3: PRIOR TX BILLS TO AMEND & STATUTORY LANGUAGE
  function renderStateAmendments() {
    const stage = document.getElementById("stateAmendmentsStage");
    if (!stage) return;
    const items = EXPANSION.state_amendment_targets || [];

    if (!items.length) {
      stage.innerHTML =
        '<div class="amend-card">' +
        '<div class="brand-kicker">Texas Prior-Bill Redline Engine</div>' +
        '<h2 style="font-family:var(--serif);font-size:24px;margin:4px 0;">Awaiting <code>data/lupe_amendments_champions_and_legal.js</code> Bundle</h2>' +
        '<p style="color:var(--ink-2);">Once <code>window.LUPE_STRATEGIC_EXPANSION.state_amendment_targets</code> loads, every 88R/89R/90R bill targeted for statutory amendment renders here with TLC redline brackets, underlined additions, and 1-click legislator proposal copy.</p>' +
        "</div>";
      return;
    }

    const cardsHtml = items
      .map(function (it, idx) {
        const billNum = it.target_bill_number || it.prior_bill || it.bill_number || "TX Bill";
        const sess = it.prior_session || it.session || "89R -> 90R";
        const title = it.chapter_title || it.title || it.short_title || it.current_status || "";
        const whatItDid = it.what_prior_bill_did || it.what_it_did || it.summary || "";
        const gap = it.lupe_gap_analysis || it.lupe_gap || it.gap_diagnosis || "";
        const statute = it.current_status || it.statute || "";
        const redlineRaw =
          it.proposed_statutory_language ||
          it.redline_statutory_language ||
          it.redline_language ||
          it.statutory_language ||
          "";
        const askTarget = it.prior_author || it.recommended_author || "RGV House / Senate Sponsor";
        const stratType = it.amendment_strategy_type || "90R Statutory Amendment";

        return (
          '<article class="amend-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;border-bottom:1px solid var(--rule);padding-bottom:10px;">' +
          "<div>" +
          '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:4px;">' +
          '<span class="jur-badge jur-TX">' + escHtml(sess) + "</span>" +
          '<span class="bill-code" style="font-weight:800;font-size:14px;color:var(--lupe-navy);">' + escHtml(billNum) + "</span>" +
          '<span class="agenda-badge agenda-core" style="margin-top:0;">' + escHtml(stratType) + "</span>" +
          "</div>" +
          '<h3 style="font-family:var(--serif);font-size:22px;margin:0;line-height:1.15;">' + escHtml(title) + "</h3>" +
          (statute ? '<div style="font-size:11.6px;color:var(--ink-muted);margin-top:3px;"><strong>Current Posture:</strong> ' + escHtml(statute) + "</div>" : "") +
          "</div>" +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          '<button type="button" class="btn primary" data-copy-tx-amend="' + idx + '">' + SVG_COPY_ICON + "<span>Copy Legislator Amendment Proposal</span></button>" +
          '<button type="button" class="btn" data-draft-tx-amend="' + idx + '">Open in TLC Drafter →</button>' +
          "</div>" +
          "</div>" +
          '<div class="pueblo-two-col" style="margin-top:10px;">' +
          '<div style="background:var(--bg-rail);padding:10px 12px;border-left:3px solid var(--lupe-navy);">' +
          '<div class="brand-kicker" style="margin-bottom:3px;">What Prior Bill Did (' + escHtml(askTarget) + ")</div>" +
          '<div style="font-size:12.4px;color:var(--ink-2);line-height:1.48;">' + escHtml(whatItDid) + "</div>" +
          "</div>" +
          '<div style="background:var(--oppose-bg);padding:10px 12px;border-left:3px solid var(--oppose-fg);">' +
          '<div class="brand-kicker" style="color:var(--oppose-fg);margin-bottom:3px;">LUPE Gap Diagnosis</div>' +
          '<div style="font-size:12.4px;color:var(--ink-2);line-height:1.48;">' + escHtml(gap) + "</div>" +
          "</div>" +
          "</div>" +
          (it.legislator_pitch_memo
            ? '<div style="background:#FFFDF2;border:1px solid var(--rule);border-left:3.5px solid var(--lupe-gold);padding:9px 12px;margin-top:10px;font-size:12.3px;color:var(--ink);"><strong>Legislator Pitch Memo:</strong> ' +
              escHtml(it.legislator_pitch_memo) +
              "</div>"
            : "") +
          '<div class="drawer-kicker" style="margin-top:12px;">TLC 90R Redline Statutory Amendment (<span style="color:#9E1B28;">[stricken]</span> · <u style="color:#02543D;">_added_</u>)</div>' +
          '<div class="redline-box">' + formatLegalHtml(redlineRaw, "TX") + "</div>" +
          "</article>"
        );
      })
      .join("");

    stage.innerHTML =
      '<div class="legal-pipeline-banner">' +
      '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-gold);letter-spacing:0.08em;">90TH TEXAS LEGISLATURE · PRIOR BILLS TO AMEND &amp; FIX</div>' +
      '<h2 style="font-family:var(--serif);font-size:27px;margin:4px 0;color:#FFFFFF;font-weight:400;">TLC Statutory Redlines for Prior 88R / 89R / Pre-Filed TX Bills</h2>' +
      '<div style="font-size:12.4px;color:#E2EBFA;">Built directly for legislative directors and committee staff: shows what the enacted or prior bill did, where colonias or workers were excluded, and ready-to-file TLC redline language.</div>' +
      "</div>" +
      cardsHtml;

    stage.querySelectorAll("[data-copy-tx-amend]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const it = items[parseInt(btn.getAttribute("data-copy-tx-amend"), 10)];
        if (!it) return;
        const txt = [
          "LUPE 90R LEGISLATOR AMENDMENT PROPOSAL",
          "Target Prior / Companion Bill: " + (it.target_bill_number || it.prior_bill || ""),
          "Chapter / Measure: " + (it.chapter_title || it.title || ""),
          "Prior Author: " + (it.prior_author || ""),
          "",
          "WHAT PRIOR BILL DID:",
          it.what_prior_bill_did || it.what_it_did || "",
          "",
          "LUPE GAP DIAGNOSIS:",
          it.lupe_gap_analysis || it.lupe_gap || "",
          "",
          "LEGISLATOR PITCH:",
          it.legislator_pitch_memo || "",
          "",
          "PROPOSED TLC 90R STATUTORY AMENDMENT LANGUAGE:",
          it.proposed_statutory_language || it.redline_statutory_language || "",
        ].join("\n");
        if (navigator.clipboard) navigator.clipboard.writeText(txt);
        showToast("Copied TLC amendment proposal for " + (it.target_bill_number || "TX bill") + "!");
      });
    });

    stage.querySelectorAll("[data-draft-tx-amend]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const it = items[parseInt(btn.getAttribute("data-draft-tx-amend"), 10)];
        const clauseEl = document.getElementById("draftCustomClause");
        if (it && clauseEl) {
          clauseEl.value = it.proposed_statutory_language || it.redline_statutory_language || it.lupe_gap_analysis || "";
        }
        const tmplId = (it && it.template_id) || "tlc-defensive-floor-amendment";
        loadTemplateIntoDrafter(
          BUNDLE.templates.some(function (t) { return t.template_id === tmplId; }) ? tmplId : BUNDLE.templates[0].template_id,
          null,
          "bill"
        );
      });
    });
  }

  // VIEW 4: TX POLICY CHAMPIONS & GAP ANALYSIS
  function renderStateChampions() {
    const stage = document.getElementById("stateChampionsStage");
    if (!stage) return;
    const rows = EXPANSION.state_champion_matrix || [];

    if (!rows.length) {
      stage.innerHTML =
        '<div class="amend-card">' +
        '<div class="brand-kicker">Texas Policy Champions &amp; Gap Matrix</div>' +
        '<h2 style="font-family:var(--serif);font-size:24px;margin:4px 0;">Awaiting <code>window.LUPE_STRATEGIC_EXPANSION.state_champion_matrix</code></h2>' +
        '<p style="color:var(--ink-2);">Displays #1 Primary Author Ask, #2 Senate/House Companion Ask, #3 Committee/Crossover Gatekeeper, and Gap Diagnosis per Texas policy priority.</p>' +
        "</div>";
      return;
    }

    function gapBadgeHtml(status) {
      const low = String(status || "").toLowerCase();
      if (low.includes("strong")) {
        return '<span class="gap-badge gap-strong">● ' + escHtml(status) + "</span>";
      }
      if (low.includes("critical")) {
        return '<span class="gap-badge gap-critical">▲ ' + escHtml(status) + "</span>";
      }
      return '<span class="gap-badge gap-upper">◆ ' + escHtml(status || "Upper-Chamber / Committee Gap") + "</span>";
    }

    function formatChampAsk(obj) {
      if (!obj) return "";
      if (typeof obj === "string") return escHtml(obj);
      return (
        '<div style="font-weight:700;color:var(--ink);">' + escHtml(obj.name || "") +
        (obj.district ? ' <span class="num" style="font-size:10.5px;color:var(--lupe-cobalt);">(' + escHtml(obj.district) + ")</span>" : "") +
        "</div>" +
        (obj.specific_ask ? '<div style="font-size:11.8px;color:var(--ink-2);margin-top:3px;">' + escHtml(obj.specific_ask) + "</div>" : "") +
        (obj.why_needed ? '<div style="font-size:11.8px;color:var(--ink-2);margin-top:3px;"><strong>Gatekeeper Role:</strong> ' + escHtml(obj.why_needed) + "</div>" : "")
      );
    }

    const tableRows = rows
      .map(function (r, idx) {
        const area = r.priority_title || r.priority_area || r.pillar || "";
        const gapStatus = r.gap_status || r.champion_gap || "Upper-Chamber / Committee Gap";
        const ask1 = r.primary_champion_ask || r.primary_author_ask || "";
        const ask2 = r.companion_or_coauthor_ask || r.companion_ask || "";
        const ask3 = r.crossover_or_committee_gatekeeper || r.gatekeeper || "";
        const diag = r.gap_diagnosis || r.diagnosis || "";
        const plan = r.action_plan_to_close_gap || "";

        return (
          "<tr>" +
          "<td>" +
          '<div style="font-weight:700;font-size:13px;color:var(--lupe-navy);">' + escHtml(area) + "</div>" +
          (r.chapter_ref ? '<div class="num" style="font-size:10.3px;color:var(--ink-muted);margin-top:2px;">' + escHtml(r.chapter_ref) + "</div>" : "") +
          '<div style="margin-top:5px;">' + gapBadgeHtml(gapStatus) + "</div>" +
          "</td>" +
          '<td style="font-size:12.2px;">' + formatChampAsk(ask1) + "</td>" +
          '<td style="font-size:12.2px;">' + formatChampAsk(ask2) + "</td>" +
          '<td style="font-size:12.2px;">' + formatChampAsk(ask3) + "</td>" +
          '<td style="font-size:12px;color:var(--ink-2);">' +
          "<div>" + escHtml(diag) + "</div>" +
          (plan ? '<div style="margin-top:4px;color:var(--lupe-cobalt);"><strong>Plan:</strong> ' + escHtml(plan) + "</div>" : "") +
          "</td>" +
          "<td>" +
          '<button type="button" class="btn primary" data-copy-tx-champ="' + idx + '">' + SVG_COPY_ICON + "<span>Copy Recruitment Memo</span></button>" +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    stage.innerHTML =
      '<div class="legal-pipeline-banner">' +
      '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-gold);letter-spacing:0.08em;">TEXAS 90R LEGISLATIVE BENCH &amp; CROSSOVER AUDIT</div>' +
      '<h2 style="font-family:var(--serif);font-size:27px;margin:4px 0;color:#FFFFFF;font-weight:400;">TX Policy Champions &amp; Gap Analysis Matrix</h2>' +
      '<div style="font-size:12.4px;color:#E2EBFA;">Pinpoints where RGV House/Senate champions already anchor LUPE bills vs. where we face Upper-Chamber, Calendars, or Critical Crossover Gaps requiring bipartisan co-authors or budget riders.</div>' +
      "</div>" +
      '<table class="bill-table">' +
      "<thead><tr>" +
      '<th style="width:17%">Priority &amp; Gap Status</th>' +
      '<th style="width:18%">#1 Primary Author Ask</th>' +
      '<th style="width:18%">#2 Senate / House Companion</th>' +
      '<th style="width:17%">#3 Committee / Crossover Gatekeeper</th>' +
      '<th style="width:19%">Gap Diagnosis &amp; Action Plan</th>' +
      '<th style="width:11%">Recruitment</th>' +
      "</tr></thead>" +
      "<tbody>" + tableRows + "</tbody>" +
      "</table>";

    stage.querySelectorAll("[data-copy-tx-champ]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const r = rows[parseInt(btn.getAttribute("data-copy-tx-champ"), 10)];
        if (!r) return;
        const p1 = r.primary_champion_ask || {};
        const p2 = r.companion_or_coauthor_ask || {};
        const p3 = r.crossover_or_committee_gatekeeper || {};
        const memo = r.recruitment_memo_template
          ? r.recruitment_memo_template + "\n\nPRIORITY: " + (r.priority_title || "") + "\nGAP STATUS: " + (r.gap_status || "") + "\nPRIMARY ASK: " + (p1.name || "") + " — " + (p1.specific_ask || "")
          : [
              "LUPE 90TH TEXAS LEGISLATURE — CHAMPION RECRUITMENT MEMO",
              "Priority Area: " + (r.priority_title || r.priority_area || ""),
              "Bench Status : " + (r.gap_status || ""),
              "",
              "#1 Primary Author Ask           : " + (p1.name || "") + " — " + (p1.specific_ask || ""),
              "#2 Senate / House Companion Ask : " + (p2.name || "") + " — " + (p2.specific_ask || ""),
              "#3 Committee / Gatekeeper Path  : " + (p3.name || "") + " — " + (p3.why_needed || ""),
              "",
              "GAP DIAGNOSIS: " + (r.gap_diagnosis || ""),
              "ACTION PLAN  : " + (r.action_plan_to_close_gap || ""),
            ].join("\n");
        if (navigator.clipboard) navigator.clipboard.writeText(memo);
        showToast("Copied TX Champion Recruitment Memo!");
      });
    });
  }

  // VIEW 5: TXILC-STYLE AUTOMATED LEGAL & 287(g) TRACKER
  function renderStateLegal() {
    const stage = document.getElementById("stateLegalStage");
    if (!stage) return;
    const legal = EXPANSION.txilc_inspired_legal_tracker || {};
    const dockets = legal.litigation_dockets || legal.dockets || [];
    const counties = legal.county_287g_tracker || legal.county_287g_enforcement || [];
    const pipeline = legal.automation_architecture || legal.pipeline_status || {};

    if (!dockets.length && !counties.length) {
      stage.innerHTML =
        '<div class="amend-card">' +
        '<div class="brand-kicker">TxILC-Style Legal &amp; 287(g) Monitor</div>' +
        '<h2 style="font-family:var(--serif);font-size:24px;margin:4px 0;">Awaiting <code>window.LUPE_STRATEGIC_EXPANSION.txilc_inspired_legal_tracker</code></h2>' +
        '<p style="color:var(--ink-2);">Tracks 5th Circuit &amp; Texas constitutional dockets (SB 4, FIEL v. Paxton, GA-46, TX Dream Act, SB 1) plus 14-county RGV/Texas Sheriff 287(g) enforcement agreements.</p>' +
        "</div>";
      return;
    }

    const docketsHtml = dockets
      .map(function (d) {
        const name = d.case_name || d.title || "";
        const court = d.court_and_docket || d.court || "5th Circuit / W.D. Tex.";
        const targetLaw = d.target_law_or_policy || "";
        const status = d.current_status || d.status || "";
        const impact = d.rgv_colonia_impact || d.impact || "";
        const nextAct = d.lupe_legal_and_rapid_response_action || d.next_action || "";
        return (
          "<tr>" +
          '<td><div style="font-weight:700;color:var(--lupe-navy);">' + escHtml(name) + '</div><div class="num" style="font-size:10.8px;color:var(--ink-muted);margin-top:2px;">' + escHtml(court) + "</div>" +
          (targetLaw ? '<div style="font-size:11.3px;color:var(--ink-2);margin-top:3px;"><strong>Law:</strong> ' + escHtml(targetLaw) + "</div>" : "") + "</td>" +
          '<td style="font-size:12px;"><span class="stance-tag stance-Oppose" style="white-space:normal;line-height:1.3;">' + escHtml(status) + "</span></td>" +
          '<td style="font-size:12.2px;color:var(--ink-2);">' + escHtml(impact) + "</td>" +
          '<td style="font-size:11.8px;color:var(--ink);">' + escHtml(nextAct) + "</td>" +
          "</tr>"
        );
      })
      .join("");

    const sourcesStr = Array.isArray(pipeline.sources) ? pipeline.sources.join(" · ") : "Capitol.Texas.gov · CourtListener · ICE 287(g) Roster";

    stage.innerHTML =
      '<div class="legal-pipeline-banner">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">' +
      "<div>" +
      '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-gold);letter-spacing:0.08em;">TXILC-INSPIRED AUTOMATED LEGAL &amp; 287(G) TRACKER · ' + escHtml(pipeline.cadence || "EVERY 6 HOURS") + "</div>" +
      '<h2 style="font-family:var(--serif);font-size:27px;margin:4px 0;color:#FFFFFF;font-weight:400;">Texas Litigation Dockets &amp; County 287(g) Enforcement Matrix</h2>' +
      '<div style="font-size:12.3px;color:#E2EBFA;">Automated Feeds: ' + escHtml(sourcesStr) + "</div>" +
      "</div>" +
      '<a class="btn gold" href="immigration.html">Open National Immigration War Room ↗</a>' +
      "</div>" +
      "</div>" +
      '<div class="chart-head" style="margin-bottom:8px;"><h3 class="chart-takeaway">Active Federal &amp; Texas Constitutional Litigation Dockets (' + dockets.length + ")</h3></div>" +
      '<table class="bill-table" style="margin-bottom:22px;">' +
      '<thead><tr><th style="width:24%">Case, Court &amp; Statute</th><th style="width:20%">Current Posture</th><th style="width:28%">RGV &amp; Colonia Impact</th><th style="width:28%">LUPE Legal &amp; Rapid-Response Action</th></tr></thead>' +
      "<tbody>" + docketsHtml + "</tbody>" +
      "</table>" +
      '<div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:10px;margin-bottom:10px;">' +
      '<div><h3 class="chart-takeaway">Texas &amp; RGV County Sheriff 287(g) Enforcement Monitor (<span id="legalCountyCountLbl">' + counties.length + "</span> Counties)</h3>" +
      '<p class="chart-sub">Filter by county, region, Task Force / Warrant Service Officer / Jail Enforcement Model, and rapid-response protocol.</p></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
      '<select class="f-select" id="legalModelSelect">' +
      '<option value="ALL">All 287(g) Models</option>' +
      '<option value="Task Force">Task Force Model</option>' +
      '<option value="Warrant">Warrant Service Officer (WSO)</option>' +
      '<option value="Jail">Jail Enforcement Model (JEM)</option>' +
      '<option value="None">No 287(g) / Watchlist</option>' +
      "</select>" +
      '<input class="f-search" id="legalCountySearch" type="search" placeholder="Filter county or region (Hidalgo, Cameron, Starr, Willacy)..." value="' + escHtml(state.legalCountySearch) + '" style="min-width:220px;" />' +
      "</div>" +
      "</div>" +
      '<table class="bill-table">' +
      '<thead><tr><th style="width:15%">County &amp; Region</th><th style="width:18%">Sheriff / 287(g) Status</th><th style="width:16%">Agreement Model</th><th style="width:13%">Risk Level</th><th style="width:38%">LUPE Rapid-Response &amp; KYR Protocol</th></tr></thead>' +
      '<tbody id="legalCountyTbody"></tbody>' +
      "</table>";

    function renderCountyRows() {
      const qLow = state.legalCountySearch.trim().toLowerCase();
      const filteredCounties = counties.filter(function (c) {
        const hay = JSON.stringify(c).toLowerCase();
        if (qLow && !hay.includes(qLow)) return false;
        if (state.legalModelFilter !== "ALL") {
          const modelStr = String((c.agreement_model || "") + " " + (c.sheriff_287g_status || "")).toLowerCase();
          if (!modelStr.includes(state.legalModelFilter.toLowerCase())) return false;
        }
        return true;
      });
      const lbl = document.getElementById("legalCountyCountLbl");
      if (lbl) lbl.textContent = String(filteredCounties.length);
      const tbody = document.getElementById("legalCountyTbody");
      if (!tbody) return;
      tbody.innerHTML = filteredCounties.length
        ? filteredCounties
            .map(function (c) {
              const risk = String(c.risk_level || "Watch");
              const isHigh = risk.toLowerCase().includes("critical") || risk.toLowerCase().includes("high") || risk.toLowerCase().includes("active");
              const badgeCls = isHigh ? "stance-Oppose" : risk.toLowerCase().includes("low") ? "stance-Support" : "stance-Amend";
              return (
                "<tr>" +
                '<td><div style="font-weight:700;color:var(--lupe-navy);">' + escHtml(c.county || "") + '</div><div style="font-size:11px;color:var(--ink-muted);">' + escHtml(c.region || "") + "</div></td>" +
                '<td style="font-size:12px;">' + escHtml(c.sheriff_287g_status || "") + "</td>" +
                '<td class="num" style="font-size:11.5px;">' + escHtml(c.agreement_model || "") + "</td>" +
                '<td><span class="stance-tag ' + badgeCls + '">' + escHtml(risk) + "</span></td>" +
                '<td style="font-size:12px;color:var(--ink-2);">' + escHtml(c.lupe_rapid_response_protocol || "") + "</td>" +
                "</tr>"
              );
            })
            .join("")
        : '<tr><td colspan="5" style="padding:18px;text-align:center;color:var(--ink-muted);">No counties match filter.</td></tr>';
    }

    renderCountyRows();
    const sel = document.getElementById("legalModelSelect");
    if (sel) {
      sel.value = state.legalModelFilter;
      sel.addEventListener("change", function () {
        state.legalModelFilter = sel.value;
        renderCountyRows();
      });
    }
    const inp = document.getElementById("legalCountySearch");
    if (inp) {
      inp.addEventListener("input", function () {
        state.legalCountySearch = inp.value;
        renderCountyRows();
      });
    }
  }

  function renderCumbresArchive() {
    const stage = document.getElementById("cumbresArchiveStage");
    if (!stage) return;
    const summits = CUMBRES.summits || [];
    const activeSummit =
      summits.find(function (s) { return s.year === state.cumbreYear; }) || summits[0];
    if (!activeSummit) return;

    const procHtml = ((CUMBRES.democratic_process && CUMBRES.democratic_process.steps) || [])
      .map(function (st) {
        return (
          '<div class="cumbre-proc-step">' +
          '<div class="brand-kicker">' + escHtml(st.step) + "</div>" +
          '<div style="font-weight:700;font-size:12.8px;margin:2px 0 4px 0;">' + escHtml(st.title) + "</div>" +
          '<div style="font-size:11.8px;color:var(--ink-2);line-height:1.4;">' + escHtml(st.detail) + "</div>" +
          "</div>"
        );
      })
      .join("");

    const yearTabsHtml = summits
      .map(function (s) {
        const isAct = s.year === activeSummit.year;
        return (
          '<button type="button" class="f-chip' +
          (isAct ? " active" : "") +
          '" data-cumbre-yr="' +
          escHtml(s.year) +
          '">' +
          escHtml("Cumbre " + s.year + " (" + s.resolutions.length + " Resolutions)") +
          "</button>"
        );
      })
      .join("");

    const cardsHtml = (activeSummit.resolutions || [])
      .map(function (r) {
        const billCount = BUNDLE.bills.filter(function (b) {
          return b.primary_pillar === r.linked_pillar;
        }).length;
        return (
          '<article class="cumbre-res-cell">' +
          "<div>" +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">' +
          '<span class="cumbre-tag-inline" style="margin-top:0;">' + escHtml(r.code) + "</span>" +
          '<span class="num" style="font-size:11px;color:var(--ink-muted);">' + billCount + " Tracked TX Bills</span>" +
          "</div>" +
          '<h3 style="font-family:var(--serif);font-size:21px;margin:4px 0 2px 0;line-height:1.15;">' + escHtml(r.title_en) + "</h3>" +
          '<div style="font-size:12px;color:var(--ink-muted);font-style:italic;margin-bottom:9px;">' + escHtml(r.title_es) + "</div>" +
          '<div style="background:var(--bg-rail);border-left:3px solid var(--ink);padding:8px 10px;font-size:12.1px;line-height:1.45;margin-bottom:8px;">' +
          "<strong>Community Reasoning (Whereas / Considerando que):</strong><br/>" +
          escHtml(r.whereas_summary) +
          "</div>" +
          '<div style="background:#E8F4EF;border-left:3px solid var(--support-fg);padding:8px 10px;font-size:12.1px;line-height:1.45;margin-bottom:10px;">' +
          "<strong>Member-Voted Action Mandate (Resolved / Se resuelve):</strong><br/>" +
          escHtml(r.resolved_mandate) +
          "</div>" +
          "</div>" +
          '<div style="border-top:1px dotted var(--rule);padding-top:9px;display:flex;gap:6px;flex-wrap:wrap;">' +
          '<button class="btn primary" data-cumbre-filter="' + escHtml(r.linked_pillar) + '" type="button">Filter ' + billCount + " TX Bills →</button>" +
          '<button class="btn teal" data-cumbre-draft="' + escHtml(r.linked_pillar) + '" type="button">Draft 90R Bill / Testimony →</button>' +
          '<a class="btn" href="' + escHtml(r.url_en) + '" target="_blank" rel="noopener noreferrer">Official EN (lupenet.org) ↗</a>' +
          '<a class="btn" href="' + escHtml(r.url_es) + '" target="_blank" rel="noopener noreferrer">Oficial ES (lupenet.org) ↗</a>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    const campaignsHtml = ((CUMBRES.democratic_process && CUMBRES.democratic_process.active_campaigns) || [])
      .map(function (c) {
        return (
          "<tr>" +
          '<td style="font-weight:700;">' + escHtml(c.name) + "</td>" +
          "<td>" + escHtml(c.note) + "</td>" +
          '<td><a class="btn" href="' + escHtml(c.url_en) + '" target="_blank" rel="noopener noreferrer">lupenet.org Page ↗</a></td>' +
          "</tr>"
        );
      })
      .join("");

    stage.innerHTML =
      '<div class="cumbre-process-strip">' + procHtml + "</div>" +
      '<div style="background:#FFFDF6;border:1.5px solid var(--ink);padding:14px 18px;margin-bottom:14px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">' +
      '<div class="chip-group">' + yearTabsHtml + "</div>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
      '<a class="btn" href="' + escHtml(activeSummit.hub_url_en) + '" target="_blank" rel="noopener noreferrer">Official ' + escHtml(activeSummit.year) + " Cumbre Post (EN) ↗</a>" +
      '<a class="btn" href="' + escHtml(activeSummit.hub_url_es) + '" target="_blank" rel="noopener noreferrer">Publicación Oficial ' + escHtml(activeSummit.year) + " (ES) ↗</a>" +
      "</div>" +
      "</div>" +
      '<h2 style="font-family:var(--serif);font-size:24px;margin:2px 0;">' + escHtml(activeSummit.name_en) + "</h2>" +
      '<div class="num" style="font-size:11.5px;color:var(--ink-2);margin-bottom:6px;">Held ' +
      escHtml(activeSummit.date_held) + " · " + escHtml(activeSummit.location) + " · " + escHtml(activeSummit.attendance) +
      "</div>" +
      '<div style="font-size:12.6px;font-style:italic;color:var(--ink);">' + escHtml(activeSummit.quote_en) + "</div>" +
      '<div style="font-size:12px;font-style:italic;color:var(--ink-muted);margin-top:2px;">' + escHtml(activeSummit.quote_es) + "</div>" +
      "</div>" +
      '<div class="cumbre-res-grid">' + cardsHtml + "</div>" +
      '<div style="margin-top:22px;">' +
      '<div class="chart-head"><h3 class="chart-takeaway">Active Cumbre-Driven Community Campaigns on lupenet.org</h3></div>' +
      '<table class="delegation-table"><thead><tr><th style="width:28%">Campaign / Comité</th><th>How It Connects Cumbre Votes to Action</th><th style="width:16%">Official Link</th></tr></thead><tbody>' +
      campaignsHtml +
      "</tbody></table>" +
      "</div>";

    stage.querySelectorAll("[data-cumbre-yr]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.cumbreYear = btn.getAttribute("data-cumbre-yr");
        syncUrlState();
        renderCumbresArchive();
      });
    });

    stage.querySelectorAll("[data-cumbre-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.pillar = btn.getAttribute("data-cumbre-filter");
        document.getElementById("pillarSelect").value = state.pillar;
        switchView("radar");
        renderRadar();
      });
    });

    stage.querySelectorAll("[data-cumbre-draft]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const pid = btn.getAttribute("data-cumbre-draft");
        const tmpl = PILLAR_DEFAULT_TEMPLATE[pid] || "tlc-luz-para-todos-streetlights";
        loadTemplateIntoDrafter(tmpl, null, "bill");
      });
    });
  }

  function updateWatchlistUiBadge() {
    const activeList = getActiveWatchlistObj();
    const lbl = document.getElementById("watchlistCountLabel");
    if (lbl) lbl.textContent = String((activeList.uids || []).length);
    const btn = document.getElementById("btnToggleWatchlistOnly");
    if (btn) {
      btn.classList.toggle("watchlist-active", state.watchlistOnly);
    }
    populateWatchlistSelect();
    const popupCount = BUNDLE.bills.filter(isPopUpBill).length;
    const pBadge = document.getElementById("popupCountBadge");
    if (pBadge) pBadge.textContent = String(popupCount);
    document.getElementById("navCountBills").textContent = String(BUNDLE.bills.length);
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
    renderRadar();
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
    renderRadar();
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
      return String(jur || "TX").toUpperCase() + "::" + String(bnum || "").toUpperCase().replace(/\s+/g, " ").trim();
    }
    function upsert(item) {
      if (!item || !item.bill_number) return;
      const jur = item.jurisdiction === "DC" ? "DC" : "TX";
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
    const prefix = jur === "DC" ? "KW-US-" : "KW-TX-";
    const allItems = (RAW_BUNDLE.bills || []).concat(loadAllCustomBills());
    let maxNum = 0;
    allItems.forEach(function (b) {
      const m = String(b.bill_number || "").toUpperCase().match(new RegExp("^" + prefix.replace("-", "\\-") + "(\\d+)$"));
      if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
    });
    return prefix + String(maxNum + 1).padStart(2, "0");
  }

  function isDcBillSavedInFederalPortal(item) {
    const bnum = String(item.bill_number || "").toUpperCase();
    let fedWatch = [];
    try {
      const rw = window.localStorage ? window.localStorage.getItem(LS_FED_WATCHLIST_KEY) : null;
      if (rw) fedWatch = JSON.parse(rw) || [];
    } catch (_) {}
    const customDc = loadAllCustomBills().filter(function (c) { return c.jurisdiction === "DC"; });
    let fedPopup = [];
    try {
      const rf = window.localStorage ? window.localStorage.getItem(LS_FED_POPUP_BILLS_KEY) : null;
      if (rf) fedPopup = JSON.parse(rf) || [];
    } catch (_) {}
    const allCustomDc = customDc.concat(fedPopup);
    if (allCustomDc.some(function (c) { return String(c.bill_number || "").toUpperCase() === bnum; })) return true;
    if (item.bill_uid && Array.isArray(fedWatch) && fedWatch.includes(item.bill_uid)) return true;
    return false;
  }

  function saveCrossPortalDcBill(item) {
    const bnum = (item.bill_number || generateKeywordWatchId("DC")).trim();
    const uid =
      item.bill_uid ||
      "custom_dc_" + bnum.replace(/[^A-Za-z0-9]+/g, "_").toLowerCase() + "_" + Date.now().toString(36).slice(-4);
    const isCoreDc = (RAW_BUNDLE.bills || []).some(function (b) {
      return b.jurisdiction === "DC" && (b.bill_uid === uid || String(b.bill_number || "").toUpperCase() === bnum.toUpperCase());
    });
    const newObj = isCoreDc
      ? null
      : {
          bill_uid: uid,
          jurisdiction: "DC",
          session: item.session || "120th",
          bill_number: bnum,
          title: item.title || bnum,
          caption: item.caption || item.title || bnum,
          summary: item.summary || item.caption || "Tracked from cross-level keyword discovery.",
          author: item.author || "Sponsor Pending",
          status: item.status || "Tracked from Cross-Level Keyword Search",
          last_action: "Saved from Texas Portal Cross-Level Discovery",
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
          source_url: item.source_url || "https://www.congress.gov/",
          is_custom: true,
          raw: { action_needed: "Coordinate D.C. & RGV delegation whip from Federal Portal." },
        };

    try {
      if (window.localStorage) {
        if (newObj) {
          const curV2 = loadAllCustomBills();
          if (!curV2.some(function (x) { return x.bill_uid === uid; })) {
            curV2.unshift(newObj);
            saveAllCustomBills(curV2);
          }
          const rawFed = window.localStorage.getItem(LS_FED_POPUP_BILLS_KEY);
          const fedArr = rawFed ? JSON.parse(rawFed) : [];
          if (Array.isArray(fedArr) && !fedArr.some(function (x) { return x.bill_uid === uid; })) {
            fedArr.unshift(newObj);
            window.localStorage.setItem(LS_FED_POPUP_BILLS_KEY, JSON.stringify(fedArr));
          }
        }
        const rawFw = window.localStorage.getItem(LS_FED_WATCHLIST_KEY);
        const fwArr = rawFw ? JSON.parse(rawFw) : [];
        if (Array.isArray(fwArr) && !fwArr.includes(uid)) {
          fwArr.push(uid);
          window.localStorage.setItem(LS_FED_WATCHLIST_KEY, JSON.stringify(fwArr));
        }
        const rawSw = window.localStorage.getItem(LS_SHARED_WATCHLIST_KEY);
        const swArr = rawSw ? JSON.parse(rawSw) : [];
        if (Array.isArray(swArr) && !swArr.includes(uid)) {
          swArr.push(uid);
          window.localStorage.setItem(LS_SHARED_WATCHLIST_KEY, JSON.stringify(swArr));
        }
      }
    } catch (_) {}
    showToast("Saved " + bnum + " to Federal 120th Portal & Watchlist.");
    return uid;
  }

  function buildAiClassificationHtml(bill, pillar, cBadge) {
    const kws = (bill.matched_keywords && bill.matched_keywords.length ? bill.matched_keywords : []).slice(0, 5);
    const stats = (bill.matched_statutes && bill.matched_statutes.length ? bill.matched_statutes : (bill.raw && bill.raw.statutory_citations) || []).slice(0, 3);
    const rawRel = Number(bill.relevance_score || 0);
    const confPct = rawRel >= 80 && rawRel <= 99 ? rawRel : Math.min(98, 86 + kws.length * 2 + stats.length * 2);

    const criteria = [];
    if (kws.length) criteria.push("Keywords: " + kws.join(", "));
    if (stats.length) criteria.push("Statutes: " + stats.join(", "));
    if (cBadge) criteria.push("Mandate: " + cBadge.tag);
    criteria.push("Stance Signal: " + (bill.stance === "Oppose" ? "Defensive Red-Line" : bill.stance === "Support" ? "Offensive Pueblo Priority" : "Amendment / Policy Fix"));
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
    if (low.includes("light") || low.includes("alumbrado") || low.includes("280.003") || low.includes("subdivision") || low.includes("hydrant")) {
      return "luz_para_todos_streetlights_subdivision";
    }
    if (low.includes("drain") || low.includes("flood") || low.includes("water") || low.includes("edap") || low.includes("sewer")) {
      return "colonia_drainage_flood_mitigation";
    }
    if (low.includes("dream") || low.includes("plyler") || low.includes("cdl") || low.includes("tuition") || low.includes("broadband")) {
      return "broadband_digital_inclusion";
    }
    if (low.includes("heat") || low.includes("osha") || low.includes("wage") || low.includes("worker") || low.includes("2127") || low.includes("labor")) {
      return "worker_rights_heat_protections";
    }
    if (low.includes("medicaid") || low.includes("health") || low.includes("clinic") || low.includes("fqhc") || low.includes("snap") || low.includes("hospital")) {
      return "healthcare_medicaid_community_health";
    }
    if (low.includes("vot") || low.includes("ballot") || low.includes("election") || low.includes("sb 1") || low.includes("census") || low.includes("bilingual")) {
      return "housing_contract_for_deed_voting_language_access";
    }
    if (low.includes("lgbt") || low.includes("trans") || low.includes("non-discrim") || low.includes("equality")) {
      return "lgbtq_equality_dignity";
    }
    if (low.includes("immigra") || low.includes("border") || low.includes("287") || low.includes("sb 4") || low.includes("lone star")) {
      return "immigrant_rights_border_accountability";
    }
    return "luz_para_todos_streetlights_subdivision";
  }

  function resolveTxBillNumberUrls(inputStr) {
    const s = String(inputStr || "").trim();
    if (!s) return null;
    const txMatch = s.match(/^(H\.?B\.?|S\.?B\.?|H\.?J\.?R\.?|S\.?J\.?R\.?|H\.?C\.?R\.?|S\.?C\.?R\.?)\s*(\d+)$/i);
    if (txMatch) {
      const prefix = txMatch[1].replace(/\./g, "").toUpperCase();
      const num = txMatch[2];
      const compact = prefix + num;
      const padded = prefix + String(parseInt(num, 10)).padStart(5, "0");
      return {
        jurisdiction: "TX",
        session: "90R",
        formatted: prefix + " " + num,
        historyUrl: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=" + compact,
        history89Url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=" + compact,
        textUrl: "https://capitol.texas.gov/tlodocs/90R/billtext/html/" + padded + "I.htm",
      };
    }
    return null;
  }

  function addNewBillToDocket(record) {
    const sess = record.session || "90R";
    const rawBnum = String(record.bill_number || "").trim();
    const bnum = rawBnum || generateKeywordWatchId("TX");
    const isKwWatch = bnum.startsWith("KW-TX-");
    const uid =
      record.bill_uid ||
      "custom_tx_" + bnum.replace(/[^A-Za-z0-9]+/g, "_").toLowerCase() + "_" + Date.now().toString(36).slice(-4);

    const existing = BUNDLE.bills.find(function (b) {
      return b.bill_number.toUpperCase() === bnum.toUpperCase();
    });
    if (existing) {
      if (!watchlistSet.has(existing.bill_uid)) {
        toggleBillInNamedList(existing.bill_uid, watchlistStore.activeListId, true);
      }
      closeFinderDrawer();
      closePopupBillModal();
      showToast(existing.bill_number + " is already on the TX docket — pinned to " + getActiveWatchlistObj().name + ".");
      renderRadar();
      return;
    }

    const resolved = resolveTxBillNumberUrls(bnum);
    const defaultUrl = resolved ? resolved.historyUrl : "https://capitol.texas.gov/Search/TextSearch.aspx";

    const agendaStatus = record.agenda_status || "popup";
    const isPopup = agendaStatus === "popup";

    const newBill = {
      bill_uid: uid,
      jurisdiction: "TX",
      session: sess,
      bill_number: bnum,
      title: record.title || bnum,
      caption: record.caption || record.title || bnum,
      summary: record.whip_notes || record.summary || record.caption || "Added by LUPE legislative team for active 90R tracking.",
      author: record.author || "Sponsor Pending",
      status: record.hearing_date
        ? "Hearing / Action: " + record.hearing_date
        : record.status || (isKwWatch ? "Live Keyword / Topic Watch" : isPopup ? "Pop-Up Emergent Filing" : "Added to Core Pueblo Agenda"),
      last_action: record.whip_notes || (isKwWatch ? "Tracked by Keyword (No Bill # Yet)" : "Added via Rapid Team Intake"),
      last_action_date: new Date().toISOString().slice(0, 10),
      committee: record.committee || "Pending Committee Referral",
      hearing_date: record.hearing_date || "",
      assigned_lead: record.assigned_lead || "Tania / Legislative Team",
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
          "Assign LUPE witness & committee lead, monitor Capitol.Texas.gov filings for matching keyword, and coordinate RGV whip.",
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
    document.getElementById("searchBills").value = "";
    document.getElementById("pillarSelect").value = "ALL";
    document.querySelectorAll("#agendaFilterGroup .f-chip").forEach(function (c) {
      c.classList.toggle("active", c.getAttribute("data-agenda") === state.agendaFilter);
    });

    closeFinderDrawer();
    closePopupBillModal();
    syncUrlState();
    switchView("radar");
    renderRadar();
    showToast("Added " + (isKwWatch ? "Keyword Watch " : isPopup ? "POP-UP " : "CORE AGENDA ") + newBill.bill_number + " to Texas 90R Tracker.");
  }

  // POP-UP / OFF-AGENDA BILL OR KEYWORD WATCH MODAL
  function openPopupBillModal() {
    const backdrop = document.getElementById("popupModalBackdrop");
    const modal = document.getElementById("popupModal");
    if (!backdrop || !modal) return;

    const pillarOpts = BUNDLE.pillars
      .map(function (p) {
        return '<option value="' + escHtml(p.id) + '">' + escHtml(PILLAR_SHORT[p.id] || p.name) + "</option>";
      })
      .join("");

    modal.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;border-bottom:1.5px solid var(--lupe-navy);padding-bottom:10px;margin-bottom:12px;">' +
      "<div>" +
      '<div class="brand-kicker" style="color:var(--popup-fg);">Rapid Texas 90R Intake · Off-Agenda Bill or Keyword Watch</div>' +
      '<h2 id="popupModalTitle" style="font-family:var(--serif);font-size:24px;margin:2px 0 0 0;">+ Add Pop-Up Bill / Keyword Watch</h2>' +
      "</div>" +
      '<button class="btn" id="btnClosePopupModal" type="button">✕ Close</button>' +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="puBillNum">Bill # (Optional — Leave Blank to Track by Keyword / Topic)</label>' +
      '<input id="puBillNum" type="text" placeholder="Optional (e.g., HB 1840) — or leave blank to create a Keyword Watch" /></div>' +
      '<div class="field-grp"><label for="puSession">Session / Vehicle</label>' +
      '<select id="puSession"><option value="90R">TX 90th Session (90R)</option><option value="90R-GAA">TX 90R Budget / GAA Rider</option><option value="89R">TX 89R Carryover / Rule</option></select></div>' +
      "</div>" +
      '<div class="field-grp"><label for="puTitle">Keyword / Topic or Short Title *</label>' +
      '<input id="puTitle" type="text" placeholder="e.g. Colonia definition eligibility cutoff, or committee substitute on drainage waivers" /></div>' +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="puAgendaRel">Relationship to LUPE Agenda</label>' +
      '<select id="puAgendaRel">' +
      '<option value="popup" selected>POP-UP / Emergent (Not on Original Agenda)</option>' +
      '<option value="core_added">CORE AGENDA — Add to LUPE Platform</option>' +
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
      '<input id="puAuthor" type="text" placeholder="e.g. Rep. Canales / Sen. Hinojosa / Pending" /></div>' +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="puHearing">Hearing / Action Date</label>' +
      '<input id="puHearing" type="text" placeholder="e.g. Feb 18, 2027 · 8:00 AM House State Affairs" /></div>' +
      '<div class="field-grp"><label for="puLead">Assigned LUPE Lead</label>' +
      '<input id="puLead" type="text" placeholder="e.g. Tania, Dani, Michael, Comms/Legal" /></div>' +
      "</div>" +
      '<div class="field-grp"><label for="puNotes">Whip / Coalition Notes</label>' +
      '<textarea id="puNotes" placeholder="Immediate committee counter-strategy, witness card assignment, coalition partners..."></textarea></div>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:8px;">' +
      '<button class="btn" id="btnCancelPopupModal" type="button">Cancel</button>' +
      '<button class="btn gold" id="btnSubmitPopupModal" type="button">Save to Texas 90R Tracker</button>' +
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
      const bnum = rawBnum || generateKeywordWatchId("TX");
      addNewBillToDocket({
        jurisdiction: "TX",
        session: document.getElementById("puSession").value,
        bill_number: bnum,
        title: title,
        caption: title,
        agenda_status: document.getElementById("puAgendaRel").value,
        stance: document.getElementById("puStance").value,
        primary_pillar: pillarSel.value,
        author: document.getElementById("puAuthor").value.trim() || "Sponsor Pending",
        hearing_date: document.getElementById("puHearing").value.trim(),
        assigned_lead: document.getElementById("puLead").value.trim() || "LUPE Rapid Team",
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

  // Render View 2 (Radar): Metrics, Charts & Table
  function renderRadar() {
    updateWatchlistUiBadge();
    renderCumbreHeroRibbon();
    const filtered = getFilteredBills();
    const totalAll = BUNDLE.bills.length;
    const pre90Count = filtered.filter(function (b) { return b.session === "90R"; }).length;
    const popupCount = filtered.filter(isPopUpBill).length;
    const supCount = filtered.filter(function (b) { return b.stance === "Support"; }).length;
    const oppThreatCount = filtered.filter(function (b) { return b.stance === "Oppose" || b.threat_flag; }).length;

    document.getElementById("mTotalBills").textContent =
      filtered.length === totalAll ? String(totalAll) : filtered.length + " / " + totalAll;
    document.getElementById("mJurisdictionSplit").textContent =
      pre90Count + " TX 90R Pre-Filed · " + popupCount + " Pop-Up Bills";
    document.getElementById("mSupportCount").textContent = String(supCount);
    document.getElementById("mOpposeCount").textContent = String(oppThreatCount);

    // 1. Priority Pillar Stacked Bar Chart
    const scopeForPillars = BUNDLE.bills.filter(function (b) {
      if (state.agendaFilter === "CORE" && !isCoreAgendaBill(b)) return false;
      if (state.agendaFilter === "POPUP" && !isPopUpBill(b)) return false;
      if (state.agendaFilter === "90R" && b.session !== "90R") return false;
      if (state.stance !== "ALL" && b.stance !== state.stance) return false;
      return true;
    });
    let maxPillarCount = 1;
    const pillarRows = BUNDLE.pillars.map(function (p) {
      const pBills = scopeForPillars.filter(function (b) { return b.primary_pillar === p.id; });
      if (pBills.length > maxPillarCount) maxPillarCount = pBills.length;
      return {
        pillar: p,
        total: pBills.length,
        sup: pBills.filter(function (b) { return b.stance === "Support"; }).length,
        amd: pBills.filter(function (b) { return b.stance === "Amend" || b.stance === "Monitor"; }).length,
        opp: pBills.filter(function (b) { return b.stance === "Oppose"; }).length,
      };
    });

    document.getElementById("pillarChartStage").innerHTML = pillarRows
      .map(function (row) {
        const isAct = state.pillar === row.pillar.id;
        const wSup = ((row.sup / maxPillarCount) * 100).toFixed(1);
        const wAmd = ((row.amd / maxPillarCount) * 100).toFixed(1);
        const wOpp = ((row.opp / maxPillarCount) * 100).toFixed(1);
        const shortName = PILLAR_SHORT[row.pillar.id] || row.pillar.name;
        return (
          '<div class="pillar-bar-row' +
          (isAct ? " active-pillar" : "") +
          '" data-pillar-click="' + escHtml(row.pillar.id) +
          '" title="Click to filter by ' + escHtml(row.pillar.name) + '">' +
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

    document.querySelectorAll("[data-pillar-click]").forEach(function (el) {
      el.addEventListener("click", function () {
        const pid = el.getAttribute("data-pillar-click");
        state.pillar = state.pillar === pid ? "ALL" : pid;
        document.getElementById("pillarSelect").value = state.pillar;
        syncUrlState();
        renderRadar();
      });
    });

    // 2. Stage Readiness Breakdown
    const stageOrder = [
      "TX 90R Pre-Filed Bills (Nov–Dec 2026)",
      "TX 89R Enacted Implementation & Repeal Watch",
      "TX 89R Carryover Benchmarks & Threat Watch",
      "Pop-Up / Emergent TX Bills (Team Intake)",
    ];
    const stageCounts = {};
    stageOrder.forEach(function (k) { stageCounts[k] = 0; });
    filtered.forEach(function (b) {
      const bucket = classifyStageBucket(b);
      stageCounts[bucket] = (stageCounts[bucket] || 0) + 1;
    });
    const maxStage = Math.max(1, ...Object.values(stageCounts));
    document.getElementById("stageFunnelContainer").innerHTML = stageOrder
      .map(function (label) {
        const c = stageCounts[label] || 0;
        const pct = ((c / maxStage) * 100).toFixed(1);
        return (
          '<div class="stage-row">' +
          '<div style="font-size:11.8px;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="' + escHtml(label) + '">' +
          escHtml(label) +
          "</div>" +
          '<div class="stacked-track"><div style="width:' + pct + '%;background:var(--lupe-navy);height:100%;"></div></div>' +
          '<div class="p-counts">' + c + "</div>" +
          "</div>"
        );
      })
      .join("");

    // 3. Dominant Texas Legislative Table
    const tbody = document.getElementById("billTableBody");
    if (!filtered.length) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="padding:24px;text-align:center;color:var(--ink-muted);">No Texas bills match the current filter combination. Click "All TX Bills" or clear search to restore all dockets.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered
      .map(function (b) {
        const shortPillar = PILLAR_SHORT[b.primary_pillar] || b.primary_pillar;
        const cBadge = (CUMBRES.pillar_to_cumbre_badge && CUMBRES.pillar_to_cumbre_badge[b.primary_pillar]) || null;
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
          '<tr data-bill-uid="' + escHtml(b.bill_uid) + '" class="' + (isSel ? "selected-row" : "") + '">' +
          "<td>" +
          '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:3px;">' +
          '<span class="jur-badge jur-TX">TX · ' + escHtml(b.session) + "</span>" +
          "</div>" +
          '<div class="bill-code" style="font-weight:700;font-size:12.5px;color:var(--lupe-navy);">' +
          escHtml(b.bill_number) +
          "</div>" +
          "<div>" + agendaTierBadgeHtml(b) + "</div>" +
          '<button type="button" class="watch-star-btn' + (watchlistSet.has(b.bill_uid) ? " watching" : "") +
          '" data-watch-toggle="' + escHtml(b.bill_uid) + '" title="Save to My Tracked Watchlist">' +
          (watchlistSet.has(b.bill_uid) ? "◆ Tracking" : "+ Track") +
          "</button>" +
          "</td>" +
          "<td>" +
          stanceBadgeHtml(b.stance) +
          (assign.lead ? '<div class="analyst-pill" title="Assigned LUPE Lead">Lead: ' + escHtml(assign.lead) + "</div>" : "") +
          prioBadge +
          "</td>" +
          '<td style="font-size:12px;font-weight:600;color:var(--ink-2);">' +
          "<div>" + escHtml(shortPillar) + "</div>" +
          (cBadge ? '<div class="cumbre-tag-inline">' + escHtml(cBadge.tag) + "</div>" : "") +
          "</td>" +
          "<td>" +
          '<div style="font-size:12.6px;line-height:1.4;margin-bottom:4px;">' + displayTitle + "</div>" +
          '<div style="font-size:11.8px;color:var(--ink-muted);line-height:1.38;">' +
          escHtml((b.summary || "").slice(0, 210)) + ((b.summary || "").length > 210 ? "…" : "") +
          "</div>" +
          "</td>" +
          "<td>" +
          '<div style="font-weight:600;font-size:12px;">' + escHtml(b.author || "Committee Docket") + "</div>" +
          '<div style="font-size:11.3px;color:var(--ink-muted);margin-top:2px;">' + escHtml(b.committee || "Pending Referral") + "</div>" +
          "</td>" +
          "<td>" +
          '<div class="num" style="font-size:11.2px;font-weight:600;color:var(--ink);">' +
          escHtml((b.status || "").slice(0, 56)) + ((b.status || "").length > 56 ? "…" : "") +
          "</div>" +
          '<div style="font-size:11.2px;color:var(--lupe-red);margin-top:3px;font-weight:500;">Inspect &amp; Draft →</div>' +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    tbody.querySelectorAll("[data-watch-toggle]").forEach(function (starBtn) {
      starBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        toggleBillWatchlist(starBtn.getAttribute("data-watch-toggle"), false);
      });
    });

    tbody.querySelectorAll("tr[data-bill-uid]").forEach(function (tr) {
      tr.addEventListener("click", function () {
        openBillDrawer(tr.getAttribute("data-bill-uid"));
      });
    });
  }

  function openBillDrawer(uid) {
    const bill = BUNDLE.bills.find(function (b) { return b.bill_uid === uid; });
    if (!bill) return;
    state.selectedBillUid = uid;
    syncUrlState();
    renderRadar();

    const raw = bill.raw || {};
    const pillar = pillarById[bill.primary_pillar] || { name: bill.primary_pillar, name_es: "" };
    const cBadge = (CUMBRES.pillar_to_cumbre_badge && CUMBRES.pillar_to_cumbre_badge[bill.primary_pillar]) || null;
    const noteKey = "lupe_note_" + bill.bill_uid;
    const noteTsKey = "lupe_note_ts_" + bill.bill_uid;
    const savedNote = window.localStorage ? window.localStorage.getItem(noteKey) || "" : "";
    const savedNoteTs = window.localStorage ? window.localStorage.getItem(noteTsKey) || "" : "";
    const assign = getBillAssignment(bill);

    const statutes =
      raw.statutory_citations ||
      (bill.matched_statutes && bill.matched_statutes.length ? bill.matched_statutes : []);
    const coauthors = raw.rvg_coauthors || raw.sponsors || [];
    const levers =
      raw.action_levers ||
      (raw.action_needed ? [raw.action_needed] : bill.last_action ? [bill.last_action] : []);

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
      '<span class="jur-badge jur-TX">TX · ' + escHtml(bill.session) + "</span>" +
      stanceBadgeHtml(bill.stance) +
      agendaTierBadgeHtml(bill) +
      "</div>" +
      '<h2 style="font-family:var(--serif);font-size:24px;margin:0;line-height:1.12;">' +
      escHtml(bill.bill_number) +
      (bill.title && bill.title !== bill.bill_number && bill.title !== bill.caption ? " — " + escHtml(bill.title) : "") +
      "</h2>" +
      "</div>" +
      '<button class="btn" id="btnCloseDrawer" type="button">✕ Close</button>' +
      "</div>" +
      renderTxPipelineHtml(bill) +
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
      (bill.hearing_date ? '<div class="num" style="font-size:11px;color:var(--ink-2);margin-top:6px;"><strong>Hearing / Action Window:</strong> ' + escHtml(bill.hearing_date) + "</div>" : "") +
      "</div>" +
      '<div class="drawer-kicker">Priority Pillar &amp; Official Cumbre Mandate (lupenet.org)</div>' +
      buildAiClassificationHtml(bill, pillar, cBadge) +
      (pillar.name_es ? '<div style="font-size:12px;color:var(--ink-muted);font-style:italic;margin-bottom:4px;">' + escHtml(pillar.name_es) + "</div>" : "") +
      (cBadge
        ? '<div style="margin-top:5px;"><span class="cumbre-tag-inline">' + escHtml(cBadge.tag) +
          '</span> <a href="' + escHtml(cBadge.res2024_url || cBadge.url) +
          '" target="_blank" rel="noopener noreferrer" class="num" style="font-size:11px;color:var(--lupe-red);margin-left:6px;">Read Cumbre Resolution on lupenet.org ↗</a></div>'
        : "") +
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
      '<div class="drawer-kicker">RGV Colonia &amp; Working-Family Impact</div>' +
      '<div style="font-size:13px;line-height:1.52;background:var(--bg-rail);padding:10px 12px;border-left:3px solid var(--lupe-red);">' +
      escHtml(bill.summary) +
      "</div>" +
      '<div class="drawer-kicker">Primary Author, Committee &amp; Co-Sponsors</div>' +
      '<div style="font-size:12.5px;"><strong>Author/Sponsor:</strong> ' + escHtml(bill.author || "Committee Docket") + "</div>" +
      '<div style="font-size:12.5px;margin-top:2px;"><strong>Committee:</strong> ' + escHtml(bill.committee || "Pending Referral") + "</div>" +
      (coauthors.length
        ? '<div style="font-size:12px;color:var(--ink-2);margin-top:4px;"><strong>Co-Sponsors / Delegation:</strong> ' + escHtml(coauthors.join("; ")) + "</div>"
        : "") +
      (statutes.length
        ? '<div class="drawer-kicker">Statutory &amp; Code Citations</div>' +
          '<div class="num" style="font-size:11.5px;color:var(--ink-2);">' +
          escHtml(Array.isArray(statutes) ? statutes.join(" · ") : String(statutes)) +
          "</div>"
        : "") +
      '<div class="drawer-kicker">Recommended Legislative &amp; Organizing Move</div>' +
      '<ul style="margin:4px 0 0 0;padding-left:18px;font-size:12.5px;line-height:1.48;">' +
      levers.map(function (lv) { return "<li>" + escHtml(lv) + "</li>"; }).join("") +
      "</ul>" +
      '<div class="drawer-rule-box" style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<button class="btn' + (watchlistSet.has(bill.bill_uid) ? " watchlist-active" : "") + '" id="btnDrawerWatch" type="button">' +
      (watchlistSet.has(bill.bill_uid) ? "◆ Tracking in Watchlist" : "+ Track in My Watchlist") +
      "</button>" +
      '<button class="btn primary" id="btnDrawerToDrafter" type="button">Load Matching 90R Bill / Rider →</button>' +
      '<button class="btn teal" id="btnDrawerToTestimony" type="button">Bilingual Witness Card (EN | ES) →</button>' +
      (bill.source_url
        ? '<a class="btn" href="' + escHtml(bill.source_url) + '" target="_blank" rel="noopener noreferrer">Capitol.Texas.gov ↗</a>'
        : "") +
      (bill.is_custom || bill.source === "team_custom"
        ? '<button class="btn" id="btnRemoveCustomBill" type="button" style="color:var(--oppose-fg);border-color:var(--oppose-fg);">Remove Custom Bill</button>'
        : "") +
      "</div>" +
      '<div class="drawer-rule-box">' +
      '<label class="drawer-kicker" for="drawerOrganizerNote" style="display:block;margin-top:0;">Private / Team Analysis Notes &amp; Verified Stakeholder Insights</label>' +
      '<textarea id="drawerOrganizerNote" style="width:100%;min-height:76px;border:1px solid var(--rule);padding:8px;font-family:var(--sans);font-size:12.5px;" placeholder="Log committee whip count, coalition stakeholder feedback, witness assignments, or amendment requests...">' +
      escHtml(savedNote) +
      "</textarea>" +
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
      renderRadar();
      showToast(e.target.value ? "Assigned " + bill.bill_number + " to " + e.target.value : "Cleared analyst assignment.");
    });
    document.getElementById("drawerAssignPriority").addEventListener("change", function (e) {
      const curLead = document.getElementById("drawerAssignLead").value;
      saveBillAssignment(bill.bill_uid, curLead, e.target.value);
      renderRadar();
      showToast("Updated priority for " + bill.bill_number + " → " + e.target.value);
    });
    const btnDW = document.getElementById("btnDrawerWatch");
    if (btnDW) {
      btnDW.addEventListener("click", function () {
        toggleBillWatchlist(bill.bill_uid, false);
        openBillDrawer(bill.bill_uid);
      });
    }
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
        const remCustom = loadAllCustomBills().filter(function (x) { return x.bill_uid !== bill.bill_uid; });
        saveAllCustomBills(remCustom);
        watchlistSet.delete(bill.bill_uid);
        saveWatchlistSet(watchlistSet);
        closeBillDrawer();
        showToast("Removed custom TX bill from tracker.");
      });
    }
    function persistDrawerNote(showBanner) {
      const val = document.getElementById("drawerOrganizerNote").value;
      const ts = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      if (window.localStorage) {
        window.localStorage.setItem(noteKey, val);
        window.localStorage.setItem(noteTsKey, ts);
      }
      const stEl = document.getElementById("drawerNoteStatus");
      if (stEl) stEl.textContent = "Saved locally at " + ts;
      if (showBanner) showToast("Saved team analysis note for " + bill.bill_number + ".");
    }
    document.getElementById("drawerOrganizerNote").addEventListener("input", function () {
      persistDrawerNote(false);
    });
    document.getElementById("btnSaveDrawerNote").addEventListener("click", function () {
      persistDrawerNote(true);
    });
    document.getElementById("btnDrawerToDrafter").addEventListener("click", function () {
      const targetTmpl = PILLAR_DEFAULT_TEMPLATE[bill.primary_pillar] || "tlc-luz-para-todos-streetlights";
      closeBillDrawer();
      loadTemplateIntoDrafter(targetTmpl, null, "bill");
    });
    document.getElementById("btnDrawerToTestimony").addEventListener("click", function () {
      const targetTmpl = PILLAR_DEFAULT_TEMPLATE[bill.primary_pillar] || "tlc-luz-para-todos-streetlights";
      closeBillDrawer();
      loadTemplateIntoDrafter(targetTmpl, null, "testimony");
    });
  }

  function closeBillDrawer() {
    state.selectedBillUid = null;
    document.getElementById("drawerBackdrop").classList.remove("open");
    document.getElementById("billDrawer").classList.remove("open");
    syncUrlState();
    renderRadar();
  }

  function closeFinderDrawer() {
    state.finderOpen = false;
    document.getElementById("finderDrawer").classList.remove("open");
    if (!state.selectedBillUid) {
      document.getElementById("drawerBackdrop").classList.remove("open");
    }
  }

  function openFinderDrawer(prefillQuery) {
    closeBillDrawer();
    state.finderOpen = true;
    const fDrawer = document.getElementById("finderDrawer");
    const pillarOpts = BUNDLE.pillars
      .map(function (p) {
        return '<option value="' + escHtml(p.id) + '">' + escHtml(PILLAR_SHORT[p.id] || p.name) + "</option>";
      })
      .join("");

    let scopeMode = "BOTH";
    let fedRegDebounceTimer = null;
    let lastFedRegQuery = "";

    fDrawer.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1.5px solid var(--ink);padding-bottom:12px;">' +
      "<div>" +
      '<div class="brand-kicker">Cross-Level Legislation Discovery &amp; Watchlist Builder</div>' +
      '<h2 style="font-family:var(--serif);font-size:23px;margin:2px 0 0 0;line-height:1.12;">Discover &amp; Track Legislation by Keyword or Bill # (State &amp; Federal)</h2>' +
      '<div style="font-size:11.8px;color:var(--ink-muted);margin-top:3px;">No bill number required. Searches all TX 90R &amp; Federal 120th dockets, 20 amendment targets, Discovery Catalog, and live Federal Register API.</div>' +
      "</div>" +
      '<button class="btn" id="btnCloseFinder" type="button">✕ Close</button>' +
      "</div>" +
      '<div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap;">' +
      '<input id="finderQueryInput" type="search" style="flex:1;min-width:180px;border:1.5px solid var(--ink);padding:8px 10px;font-family:var(--sans);font-size:13px;" placeholder=\'Type any keyword like "colonia definition", "drainage", "287(g)", "heat", or a bill #...\' value="' +
      escHtml(prefillQuery || "") +
      '" />' +
      '<button class="btn gold" id="btnFinderOpenPopup" type="button">' + SVG_BOLT_ICON + "<span>+ Topic Watch / Pop-Up</span></button>" +
      "</div>" +
      '<div class="finder-scope-pills" id="finderScopeGroup" role="group" aria-label="Jurisdiction Scope">' +
      '<button type="button" class="finder-scope-pill active" data-fscope="BOTH">Both State &amp; Federal</button>' +
      '<button type="button" class="finder-scope-pill" data-fscope="TX">Texas State Only</button>' +
      '<button type="button" class="finder-scope-pill" data-fscope="DC">Federal Only</button>' +
      "</div>" +
      '<div id="finderSmartResolver" style="margin-top:10px;"></div>' +
      '<div id="finderKeywordWatchCard"></div>' +
      '<div id="finderTxSection">' +
      '<div class="finder-section-hdr"><span>Texas State Legislation &amp; Statutes (<span id="finderTxCount">0</span>)</span><span style="font-size:10px;color:var(--ink-muted);">TX 90R · 89R · Amendments</span></div>' +
      '<div id="finderTxResults"></div>' +
      "</div>" +
      '<div id="finderDcSection">' +
      '<div class="finder-section-hdr"><span>Federal Congress &amp; Rules (<span id="finderDcCount">0</span>)</span><span style="font-size:10px;color:var(--ink-muted);">120th / 119th · Federal Register</span></div>' +
      '<div id="finderDcResults"></div>' +
      '<div id="finderLiveApiResults" style="margin-top:6px;"></div>' +
      "</div>" +
      '<div class="drawer-rule-box" style="background:var(--bg-rail);padding:12px 14px;border:1px solid var(--rule);margin-top:16px;">' +
      '<div class="brand-kicker" style="margin-bottom:6px;">+ Quick-Add Brand-New TX 90R Bill or Keyword Watch</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">TX BILL # (OPTIONAL — LEAVE BLANK FOR KEYWORD WATCH)</label>' +
      '<input id="qaBillNum" type="text" placeholder="Optional (e.g. HB 415) — or blank" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;" /></div>' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">AGENDA STATUS</label>' +
      '<select id="qaAgenda" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;"><option value="popup">POP-UP / Topic Watch</option><option value="core_added">CORE AGENDA — Add</option></select></div>' +
      "</div>" +
      '<div style="margin-bottom:8px;"><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">KEYWORD / TOPIC OR CAPTION *</label>' +
      '<textarea id="qaCaption" style="width:100%;min-height:52px;padding:6px;border:1px solid var(--rule);background:#FFF;font-family:var(--sans);font-size:12.3px;" placeholder="e.g. Colonia definition updates, or Relating to..."></textarea></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">AUTHOR / SPONSOR</label>' +
      '<input id="qaAuthor" type="text" placeholder="e.g. Rep. Martinez / Pending" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;" /></div>' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">LUPE STANCE</label>' +
      '<select id="qaStance" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;"><option value="Support">▲ Support</option><option value="Amend" selected>◆ Amend / Fix</option><option value="Oppose">▼ Oppose</option><option value="Monitor">◉ Monitor</option></select></div>' +
      "</div>" +
      '<div style="margin-bottom:10px;"><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">LUPE CUMBRE PILLAR (AUTO-MATCHED)</label>' +
      '<select id="qaPillar" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;">' +
      pillarOpts +
      "</select></div>" +
      '<button class="btn primary" id="btnSaveCustomBill" type="button" style="width:100%;justify-content:center;">+ Save &amp; Track on Texas Dashboard</button>' +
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
        renderFinderInstantMatches();
      });
    });

    async function queryFederalRegisterLive(q) {
      const box = document.getElementById("finderLiveApiResults");
      if (!box) return;
      if (scopeMode === "TX" || !q || q.length < 3) {
        box.innerHTML = scopeMode === "TX" ? "" : '<div style="font-size:11.6px;color:var(--ink-muted);padding:4px 0;">Type 3+ characters to auto-query live <code>FederalRegister.gov</code> rules &amp; notices.</div>';
        return;
      }
      if (q === lastFedRegQuery && box.dataset.loaded === "1") return;
      lastFedRegQuery = q;
      box.dataset.loaded = "0";
      box.innerHTML = '<div class="num" style="font-size:11px;color:var(--lupe-cobalt);padding:4px 0;">Querying live FederalRegister.gov API for "' + escHtml(q) + '"…</div>';
      try {
        const url = "https://www.federalregister.gov/api/v1/documents.json?per_page=6&order=newest&conditions%5Bterm%5D=" + encodeURIComponent(q);
        const resp = await fetch(url);
        const data = await resp.json();
        if (qInp.value.trim() !== q) return;
        const results = (data && data.results) || [];
        box.dataset.loaded = "1";
        if (!results.length) {
          box.innerHTML = '<div style="font-size:11.6px;color:var(--ink-muted);padding:4px 0;">No live Federal Register documents matched "' + escHtml(q) + '".</div>';
          return;
        }
        box.innerHTML =
          '<div class="num" style="font-size:10px;font-weight:700;color:var(--lupe-cobalt);margin:8px 0 4px 0;">LIVE FEDERALREGISTER.GOV API (' + results.length + ")</div>" +
          results
            .map(function (doc, idx) {
              const docNum = "FR " + (doc.document_number || "Rule");
              const alreadySaved = isDcBillSavedInFederalPortal({ bill_number: docNum });
              return (
                '<div class="finder-result-card">' +
                '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
                "<div>" +
                '<span class="jur-badge jur-DC">FED REG · ' + escHtml(doc.type || "Notice") + "</span> " +
                '<span class="num" style="font-size:10.8px;color:var(--ink-muted);">' + escHtml(doc.publication_date || "") + " · " + escHtml(doc.document_number || "") + "</span>" +
                '<div style="font-weight:700;font-size:12.2px;margin-top:3px;">' + escHtml(doc.title || "") + "</div>" +
                '<div style="font-size:11.4px;color:var(--ink-muted);margin-top:2px;">' + escHtml((doc.abstract || "").slice(0, 155)) + "…</div>" +
                "</div>" +
                '<div style="flex-shrink:0;text-align:right;">' +
                '<button type="button" class="btn ' + (alreadySaved ? "watchlist-active" : "teal") + '" data-add-fr-dc="' + idx + '">' +
                (alreadySaved ? "◆ Saved to Federal Portal" : "+ Track on Federal Portal") +
                "</button>" +
                (alreadySaved ? '<div><a class="finder-cross-link" href="federal.html?watchlist=1">Open on Federal Portal →</a></div>' : "") +
                "</div>" +
                "</div></div>"
              );
            })
            .join("");
        box.querySelectorAll("[data-add-fr-dc]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const doc = results[parseInt(btn.getAttribute("data-add-fr-dc"), 10)];
            if (!doc) return;
            const savedUid = saveCrossPortalDcBill({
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
            btn.className = "btn watchlist-active";
            btn.textContent = "◆ Saved to Federal Portal";
            const parent = btn.parentElement;
            if (parent && !parent.querySelector(".finder-cross-link")) {
              parent.insertAdjacentHTML("beforeend", '<div><a class="finder-cross-link" href="federal.html?bill=' + encodeURIComponent(savedUid) + '">Open on Federal Portal →</a></div>');
            }
          });
        });
      } catch (_) {
        box.innerHTML = '<div style="font-size:11.6px;color:var(--ink-muted);padding:4px 0;">Live Federal Register lookup unavailable offline — local State &amp; Federal catalog results remain active above.</div>';
      }
    }

    function renderFinderInstantMatches() {
      const q = qInp.value.trim();
      const resolved = resolveTxBillNumberUrls(q);
      const smartBox = document.getElementById("finderSmartResolver");
      const kwLabel = q || "colonia definition";
      const congressBridgeUrl = "https://www.congress.gov/search?q=" + encodeURIComponent(JSON.stringify({ source: "legislation", search: kwLabel }));
      const capBridgeUrl = "https://capitol.texas.gov/Search/TextSearch.aspx";

      if (resolved) {
        qaBillNum.value = resolved.formatted;
        smartBox.innerHTML =
          '<div style="background:#FFFDF6;border:1.5px solid var(--ink);border-left:4px solid var(--lupe-navy);padding:10px 12px;">' +
          '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-navy);">INSTANT TEXAS 90R BILL DETECTED: ' +
          escHtml(resolved.formatted) +
          "</div>" +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">' +
          '<a class="btn" href="' + escHtml(resolved.historyUrl) + '" target="_blank" rel="noopener noreferrer">TLO 90R History ↗</a>' +
          '<a class="btn" href="' + escHtml(resolved.textUrl) + '" target="_blank" rel="noopener noreferrer">90R Bill Text (HTML) ↗</a>' +
          '<button class="btn primary" id="btnInstantTrackResolved" type="button">+ Quick-Track ' + escHtml(resolved.formatted) + "</button>" +
          "</div></div>";

        const btnInst = document.getElementById("btnInstantTrackResolved");
        if (btnInst) {
          btnInst.addEventListener("click", function () {
            if (!qaCaption.value.trim()) {
              qaCaption.value = resolved.formatted + " — Tracked via Texas Legislature Online (90R) lookup.";
            }
            addNewBillToDocket({
              jurisdiction: "TX",
              session: "90R",
              bill_number: resolved.formatted,
              title: qaCaption.value.trim(),
              caption: qaCaption.value.trim(),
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
          '<a class="btn" href="' + escHtml(capBridgeUrl) + '" target="_blank" rel="noopener noreferrer">Search &ldquo;' + escHtml(kwLabel) + '&rdquo; on Capitol.Texas.gov ↗</a>' +
          '<a class="btn" href="' + escHtml(congressBridgeUrl) + '" target="_blank" rel="noopener noreferrer">Search &ldquo;' + escHtml(kwLabel) + '&rdquo; on Congress.gov ↗</a>' +
          "</div>";
      }

      const kwWatchCard = document.getElementById("finderKeywordWatchCard");
      if (q.length >= 2 && !resolved) {
        kwWatchCard.innerHTML =
          '<div class="finder-kw-watch-card">' +
          '<div class="num" style="font-size:10.2px;font-weight:700;color:var(--lupe-navy);">NO BILL # YET? TRACK EMERGING TOPIC DIRECTLY</div>' +
          '<div style="font-size:12.4px;font-weight:700;margin:3px 0 7px 0;">+ Track &ldquo;' + escHtml(q) + '&rdquo; as a Live Keyword / Topic Watch</div>' +
          '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
          '<button type="button" class="btn primary" id="btnTrackKwWatchTx">+ Track TX Keyword Watch</button>' +
          '<button type="button" class="btn" id="btnTrackKwWatchDc">+ Track Federal Keyword Watch</button>' +
          "</div></div>";

        const btnKwTx = document.getElementById("btnTrackKwWatchTx");
        if (btnKwTx) {
          btnKwTx.addEventListener("click", function () {
            addNewBillToDocket({
              jurisdiction: "TX",
              session: "90R",
              bill_number: generateKeywordWatchId("TX"),
              title: "Keyword Watch: " + q,
              caption: "Live keyword watch for '" + q + "' across Texas 90R filings and committee hearings.",
              summary: "Created from Keyword Discovery Bar to monitor emerging Texas 90R filings matching '" + q + "'.",
              author: "Keyword Monitor",
              stance: "Monitor",
              agenda_status: "popup",
              primary_pillar: autoDetectPillarFromText(q),
              matched_keywords: tokenizeKeywordQuery(q),
            });
          });
        }
        const btnKwDc = document.getElementById("btnTrackKwWatchDc");
        if (btnKwDc) {
          btnKwDc.addEventListener("click", function () {
            const kwId = generateKeywordWatchId("DC");
            const savedUid = saveCrossPortalDcBill({
              jurisdiction: "DC",
              session: "120th",
              bill_number: kwId,
              title: "Keyword Watch: " + q,
              caption: "Live keyword watch for '" + q + "' across 120th Congress & Federal Register.",
              summary: "Created from Keyword Discovery Bar to monitor emerging Federal legislation & rules matching '" + q + "'.",
              author: "Keyword Monitor",
              stance: "Monitor",
              agenda_status: "popup",
              primary_pillar: autoDetectPillarFromText(q),
            });
            btnKwDc.className = "btn watchlist-active";
            btnKwDc.textContent = "◆ Saved to Federal Portal";
            if (!btnKwDc.parentElement.querySelector(".finder-cross-link")) {
              btnKwDc.parentElement.insertAdjacentHTML("beforeend", '<a class="finder-cross-link" href="federal.html?bill=' + encodeURIComponent(savedUid) + '">Open on Federal Portal →</a>');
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

      const txMatches = scored.filter(function (e) { return e.item.jurisdiction === "TX"; }).slice(0, 12);
      const dcMatches = scored.filter(function (e) { return e.item.jurisdiction === "DC"; }).slice(0, 12);

      const txSection = document.getElementById("finderTxSection");
      const dcSection = document.getElementById("finderDcSection");
      txSection.style.display = scopeMode === "DC" ? "none" : "block";
      dcSection.style.display = scopeMode === "TX" ? "none" : "block";

      document.getElementById("finderTxCount").textContent = String(txMatches.length);
      document.getElementById("finderDcCount").textContent = String(dcMatches.length);

      const txBox = document.getElementById("finderTxResults");
      if (!txMatches.length) {
        txBox.innerHTML = '<div style="font-size:12px;color:var(--ink-muted);padding:4px 0;">No indexed Texas bills matched &ldquo;' + escHtml(q) + '&rdquo; — use the Keyword Watch button above or Quick-Add below.</div>';
      } else {
        txBox.innerHTML = txMatches
          .map(function (entry, idx) {
            const item = entry.item;
            const existingBill = BUNDLE.bills.find(function (b) {
              return b.bill_number.toUpperCase() === String(item.bill_number || "").toUpperCase();
            });
            const isWatched = existingBill && watchlistSet.has(existingBill.bill_uid);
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
              '<button type="button" class="btn ' + (isWatched ? "watchlist-active" : "primary") + '" data-add-tx="' + idx + '" style="flex-shrink:0;">' +
              (isWatched ? "◆ Tracking" : existingBill ? "+ Pin to Watchlist" : "+ Track State Bill") +
              "</button>" +
              "</div></div>"
            );
          })
          .join("");

        txBox.querySelectorAll("[data-add-tx]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const entry = txMatches[parseInt(btn.getAttribute("data-add-tx"), 10)];
            if (entry) addNewBillToDocket(entry.item);
          });
        });
      }

      const dcBox = document.getElementById("finderDcResults");
      if (!dcMatches.length) {
        dcBox.innerHTML = '<div style="font-size:12px;color:var(--ink-muted);padding:4px 0;">No local Federal bills matched &ldquo;' + escHtml(q) + '&rdquo;.</div>';
      } else {
        dcBox.innerHTML = dcMatches
          .map(function (entry, idx) {
            const item = entry.item;
            const alreadySaved = isDcBillSavedInFederalPortal(item);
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
              '<div style="flex-shrink:0;text-align:right;">' +
              '<button type="button" class="btn ' + (alreadySaved ? "watchlist-active" : "primary") + '" data-add-dc="' + idx + '">' +
              (alreadySaved ? "◆ Saved to Federal Portal" : "+ Track on Federal Portal") +
              "</button>" +
              (alreadySaved ? '<div><a class="finder-cross-link" href="federal.html?bill=' + encodeURIComponent(item.bill_uid || "") + '">Open on Federal Portal →</a></div>' : "") +
              "</div>" +
              "</div></div>"
            );
          })
          .join("");

        dcBox.querySelectorAll("[data-add-dc]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const entry = dcMatches[parseInt(btn.getAttribute("data-add-dc"), 10)];
            if (!entry) return;
            const savedUid = saveCrossPortalDcBill(entry.item);
            btn.className = "btn watchlist-active";
            btn.textContent = "◆ Saved to Federal Portal";
            const parent = btn.parentElement;
            if (parent && !parent.querySelector(".finder-cross-link")) {
              parent.insertAdjacentHTML("beforeend", '<div><a class="finder-cross-link" href="federal.html?bill=' + encodeURIComponent(savedUid) + '">Open on Federal Portal →</a></div>');
            }
          });
        });
      }

      if (fedRegDebounceTimer) clearTimeout(fedRegDebounceTimer);
      fedRegDebounceTimer = setTimeout(function () {
        queryFederalRegisterLive(q);
      }, 350);
    }

    qInp.addEventListener("input", renderFinderInstantMatches);

    document.getElementById("btnSaveCustomBill").addEventListener("click", function () {
      const bnum = qaBillNum.value.trim();
      const cap = qaCaption.value.trim();
      if (!cap && !bnum) {
        showToast("Enter a keyword/topic or TX Bill # to add it to the tracker.");
        qaCaption.focus();
        return;
      }
      addNewBillToDocket({
        jurisdiction: "TX",
        session: "90R",
        bill_number: bnum || generateKeywordWatchId("TX"),
        title: cap || bnum,
        caption: cap || bnum,
        summary: cap || "Custom Texas 90R bill added by LUPE legislative team.",
        author: document.getElementById("qaAuthor").value.trim() || "Sponsor Pending",
        stance: document.getElementById("qaStance").value,
        agenda_status: document.getElementById("qaAgenda").value,
        primary_pillar: qaPillar.value,
      });
    });

    renderFinderInstantMatches();
    setTimeout(function () { qInp.focus(); }, 60);
  }

  // View 6: TLC 90R Statutory Bill & GAA Rider Generator (Strictly TX)
  function populateDrafterSelects() {
    const tmplSelect = document.getElementById("draftTemplate");
    const templatesForJur = BUNDLE.templates;
    if (!templatesForJur.some(function (t) { return t.template_id === state.draftTemplateId; })) {
      state.draftTemplateId = templatesForJur.length ? templatesForJur[0].template_id : "";
    }
    tmplSelect.innerHTML = templatesForJur
      .map(function (t) {
        return '<option value="' + escHtml(t.template_id) + '">' + escHtml(t.title) + "</option>";
      })
      .join("");
    tmplSelect.value = state.draftTemplateId;

    const sponsorSelect = document.getElementById("draftSponsor");
    const preferredOrder = [
      "SD-20",
      "HD-39",
      "HD-40",
      "HD-36",
      "HD-35",
      "HD-38",
      "HD-41",
      "HD-37",
      "SD-27",
      "HD-31",
    ];
    const membersForJur = BUNDLE.delegation.slice().sort(function (a, b) {
      const ia = preferredOrder.indexOf(a.district);
      const ib = preferredOrder.indexOf(b.district);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    if (!membersForJur.some(function (m) { return m.id === state.draftSponsorId; })) {
      state.draftSponsorId = membersForJur.length ? membersForJur[0].id : "";
    }
    sponsorSelect.innerHTML = membersForJur
      .map(function (m) {
        return (
          '<option value="' + escHtml(m.id) + '">' +
          escHtml(m.district + " — " + m.name + " (" + m.party + ", " + m.chamber + ")") +
          "</option>"
        );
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

  function buildParameterValues(tmpl, sponsor, colonia, amountRaw, customClause) {
    const amountNum = parseNumericDollars(amountRaw);
    const amountCleanNoSign = Math.round(amountNum).toLocaleString("en-US");
    const amountFormatted = "$" + amountCleanNoSign;
    const isSenate = sponsor && sponsor.chamber.toLowerCase().includes("senate");
    const fullSponsor = sponsor
      ? (isSenate ? "Sen. " : "Rep. ") + sponsor.name + " (" + sponsor.district + ")"
      : "Rep. Armando Martinez";

    const map = {};
    const rawVars = (tmpl.raw && (tmpl.raw.parameters || tmpl.raw.variables)) || [];
    rawVars.forEach(function (v) {
      if (v && v.key) map[v.key] = v.default != null ? String(v.default) : "";
    });

    map.BILL_PREFIX = isSenate ? "S.B." : "H.B.";
    map.AUTHOR_NAME = sponsor ? sponsor.name : "Hinojosa";
    map.MEMBER_NAME = fullSponsor;
    map.MEMBER_OFFICE = fullSponsor;
    map.COSPONSOR_LIST = "Sen. Hinojosa, Rep. Martinez, Rep. Canales, Rep. Muñoz, Rep. Longoria";
    map.ALLOCATION_USD = amountCleanNoSign;
    map.FEDERAL_REQUEST_AMOUNT = amountFormatted;
    map.PRE_ENGINEERING_ADVANCE_USD = "750,000";
    map.COLONIA_NAMES = colonia.colonia_names;
    map.COUNTY_NAME = colonia.county_name;
    map.RECIPIENT_ENTITY = colonia.recipient_entity;
    map.HOUSEHOLDS_BENEFITED = colonia.households;
    map.CHAMBER = isSenate ? "Senate" : "House";
    map.FISCAL_YEAR = "2028";
    map.DATE = "January 2027";
    if (customClause && customClause.trim()) {
      map.SPECIFIC_ASK = customClause.trim();
    }
    return map;
  }

  function interpolateTemplateText(rawText, paramMap, customClause) {
    let out = String(rawText || "").replace(/\{\{([A-Z0-9_]+)\}\}/g, function (_, key) {
      return paramMap[key] != null && paramMap[key] !== "" ? paramMap[key] : "[Set " + key + "]";
    });

    const trimmedCustom = String(customClause || "").trim();
    if (trimmedCustom && !rawText.includes("{{SPECIFIC_ASK}}")) {
      out += "\n\nSECTION [JUNTA COMUNITARIA PROVISION].  _" + trimmedCustom + "_";
    }
    return out;
  }

  // Preserves TLC statutory blank underscores (e.g., S.B. No. ____) before single-underscore _added_ spans
  function formatLegalHtml(plainText, jur) {
    let safe = escHtml(plainText);
    if (jur === "TX") {
      safe = safe.replace(/_{2,}/g, function (m) {
        return "\u0000BLANK" + m.length + "\u0000";
      });
      safe = safe.replace(/\[([^\[\]\n]{1,220})\]/g, function (full, inner) {
        if (inner.startsWith("JUNTA") || inner.startsWith("Set ")) return full;
        return '<span class="strike">[' + inner + "]</span>";
      });
      safe = safe.replace(/_([^_]+)_/g, "<u>$1</u>");
      safe = safe.replace(/\u0000BLANK(\d+)\u0000/g, function (_, len) {
        return "_".repeat(parseInt(len, 10));
      });
    }
    return safe;
  }

  function buildFiscalAndGisMemo(tmpl, sponsor, colonia, amountRaw, customClause) {
    const amountNum = parseNumericDollars(amountRaw);
    const perHousehold = Math.round(amountNum / Math.max(1, parseInt(colonia.households.replace(/,/g, ""), 10) || 3500));
    const authority = tmpl.statute_target || "Texas Statutory / GAA Rider Authority";

    return [
      "LEGISLATIVE BUDGET BOARD (LBB) FISCAL & COLONIA GIS EVIDENCE MEMORANDUM — 90TH TEXAS LEGISLATURE",
      "================================================================================",
      "BLUEPRINT        : " + tmpl.title,
      "PRIMARY SPONSOR  : " + (sponsor ? sponsor.name + " (" + sponsor.chamber + ", " + sponsor.district + ")" : "RGV State Delegation"),
      "STATUTORY BASIS  : " + authority,
      "TARGET FOOTPRINT : " + colonia.colonia_names + " (" + colonia.county_name + ")",
      "IMPLEMENTING BODY: " + colonia.recipient_entity,
      "AUTHORIZATION    : " + formatUsd(amountNum) + " (" + colonia.households + " households · ~$" + perHousehold.toLocaleString("en-US") + " per household)",
      "DISTRESSED MHI   : " + colonia.mhi_pct + " of Statewide Median Household Income",
      "--------------------------------------------------------------------------------",
      "",
      "1. VERIFIED SATELLITE, LIDAR & CENSUS EVIDENCE BASE",
      "   " + colonia.gis_evidence,
      "",
      "2. BIENNIAL FISCAL IMPACT & OLS REINVESTMENT RATIONALE",
      "   • Direct Biennial Appropriation / Fund Allocation: " + formatUsd(amountNum) + " for the FY 2028–2029 biennium (General Revenue / TWDB EDAP & Flood Infrastructure Fund).",
      "   • Avoided Emergency Disaster Losses: Every $1 invested in colonia outfall drainage, all-weather street lighting, and heat/health prevention saves $4–$6 in emergency flood response and uncompensated care.",
      "",
      "3. JUNTA COMUNITARIA & EQUITY GUARDRAIL",
      "   • " + (customClause.trim() || "100% distressed-area match relief and 30-day bilingual English/Spanish notice."),
      "",
      "4. TLC 90R DRAFTING COMPLIANCE VERIFICATION",
      ...(((tmpl.raw && (tmpl.raw.tlc_rules_applied || tmpl.raw.drafting_rules)) || [tmpl.summary]).map(function (r) {
        return "   ✓ " + r;
      })),
    ].join("\n");
  }

  function buildBilingualWitnessCard(tmpl, sponsor, colonia, amountRaw, customClause) {
    const sponsorName = sponsor ? sponsor.name + " (" + sponsor.district + ")" : "our Rio Grande Valley State delegation";
    const pillar = pillarById[tmpl.target_pillar] || { name: "Colonia Dignity & Infrastructure", name_es: "Dignidad e Infraestructura en las Colonias" };
    return [
      "LUPE BILINGUAL TEXAS CAPITOL WITNESS TESTIMONY CARD (2-MINUTE TIMED SCRIPT)",
      "================================================================================",
      "MEASURE / BLUEPRINT : " + tmpl.title,
      "PILLAR              : " + pillar.name + " / " + (pillar.name_es || ""),
      "SPONSOR / TARGET    : " + sponsorName,
      "POSITION            : ▲ FOR / A FAVOR (La Unión del Pueblo Entero — LUPE)",
      "PORTAL              : https://mytlo.capitol.texas.gov/Home (Texas Capitol Witness Registration)",
      "--------------------------------------------------------------------------------",
      "",
      "[ENGLISH — 90-SECOND TEXAS COMMITTEE TESTIMONY]",
      "\"Good morning Chair and members of the Committee. My name is [WITNESS NAME], and I am a",
      "community member representing La Unión del Pueblo Entero (LUPE) and working families across",
      colonia.colonia_names + " in " + colonia.county_name + ".",
      "",
      "I am testifying strongly IN FAVOR of " + tmpl.title + ", championed with " + sponsorName + ".",
      "Right now, roughly " + colonia.households + " households in our area—where family incomes average",
      colonia.mhi_pct + " of the state median—still live with unlit dark streets at night, recurring",
      "floodwaters around our homes after heavy rain, and barriers that price low-income precincts",
      "out of state infrastructure grants.",
      "",
      "This 90th Session measure commits " + amountRaw + " under " + (tmpl.statute_target || "Texas statutory authority") + " and",
      "includes our community's core safeguard: " + (customClause.trim() || "fair local-match waivers and bilingual notice."),
      "We respectfully urge you to vote YES and advance this measure out of committee. Thank you.\"",
      "",
      "--------------------------------------------------------------------------------",
      "",
      "[ESPAÑOL DEL SUR DE TEXAS — TESTIMONIO DE 90 SEGUNDOS ANTE EL COMITÉ]",
      "\"Buenos días, Presidente y miembros del Comité. Mi nombre es [NOMBRE DEL TESTIGO], soy miembro",
      "de La Unión del Pueblo Entero (LUPE) y vengo en representación de las familias trabajadoras de",
      colonia.es_place + ".",
      "",
      "Estoy aquí para testificar firmemente A FAVOR de esta propuesta (" + tmpl.title + ").",
      "Hoy en día, más de " + colonia.households + " hogares en nuestra comunidad siguen enfrentando calles",
      "oscuras sin alumbrado público cuando nuestros hijos caminan a la parada del autobús, inundaciones",
      "que entran a nuestros solares cada vez que llueve fuerte, y requisitos de fondos locales que dejan",
      "fuera a las colonias de bajos recursos.",
      "",
      "Con una inversión estatal de " + amountRaw + " y garantías claras de aviso bilingüe en inglés y español,",
      "esta medida responde directamente a lo que acordamos en nuestras juntas comunitarias.",
      "Les pedimos con todo respeto su voto A FAVOR para sacar adelante a nuestras colonias. Muchas gracias.\"",
    ].join("\n");
  }

  function getActiveGeneratedText() {
    const tmpl =
      BUNDLE.templates.find(function (t) { return t.template_id === state.draftTemplateId; }) ||
      BUNDLE.templates[0];
    if (!tmpl) return { plain: "No TX template loaded.", html: "No TX template loaded.", tmpl: null };

    const sponsor = BUNDLE.delegation.find(function (m) { return m.id === state.draftSponsorId; }) || null;
    const colonia = COLONIA_PRESETS[state.draftColonia] || COLONIA_PRESETS.hidalgo_all;
    const amountRaw = document.getElementById("draftAmount").value || "$25,000,000";
    const customClause = document.getElementById("draftCustomClause").value || "";

    const formatBadge = document.getElementById("draftFormatLabel");
    if (formatBadge) {
      formatBadge.textContent = "TLC 90R Style (" + tmpl.document_type + ")";
    }

    if (state.draftTab === "fiscal") {
      const memo = buildFiscalAndGisMemo(tmpl, sponsor, colonia, amountRaw, customClause);
      return { plain: memo, html: escHtml(memo), tmpl: tmpl };
    }
    if (state.draftTab === "testimony") {
      const card = buildBilingualWitnessCard(tmpl, sponsor, colonia, amountRaw, customClause);
      return { plain: card, html: escHtml(card), tmpl: tmpl };
    }

    const params = buildParameterValues(tmpl, sponsor, colonia, amountRaw, customClause);
    const interpolated = interpolateTemplateText(tmpl.body_text, params, customClause);
    return {
      plain: interpolated,
      html: formatLegalHtml(interpolated, "TX"),
      tmpl: tmpl,
    };
  }

  function renderDrafterOutput() {
    const res = getActiveGeneratedText();
    document.getElementById("legalPaperOutput").innerHTML = res.html;
  }

  function loadTemplateIntoDrafter(templateId, sponsorId, tab) {
    state.draftTemplateId = templateId;
    if (sponsorId) state.draftSponsorId = sponsorId;
    if (tab) state.draftTab = tab;

    document.querySelectorAll(".doc-tab").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-doctab") === state.draftTab);
    });

    populateDrafterSelects();
    switchView("drafter");
    renderDrafterOutput();
  }

  // View 8: RGV State Delegation Whip Board (Strictly TX Senate & TX House)
  function renderDelegation() {
    const tbody = document.getElementById("delegationTableBody");
    const orderRank = { "Texas Senate": 1, "Texas House": 2 };
    const sorted = BUNDLE.delegation.slice().sort(function (a, b) {
      const ra = orderRank[a.chamber] || 9;
      const rb = orderRank[b.chamber] || 9;
      if (ra !== rb) return ra - rb;
      return a.district.localeCompare(b.district, undefined, { numeric: true });
    });

    tbody.innerHTML = sorted
      .map(function (m) {
        const roleNote = (m.contact && m.contact.role_note) || (m.raw && m.raw.role_note) || "";
        const partyColor = m.party === "D" ? "var(--amend-fg)" : "var(--oppose-fg)";
        const defaultTmpl = "tlc-luz-para-todos-streetlights";
        return (
          "<tr>" +
          "<td>" +
          '<span class="jur-badge jur-TX">' + escHtml(m.chamber) + "</span>" +
          '<div class="num" style="font-weight:700;font-size:13px;margin-top:4px;">' + escHtml(m.district) + "</div>" +
          "</td>" +
          "<td>" +
          '<div style="font-weight:700;font-size:13.2px;">' + escHtml(m.name) + "</div>" +
          '<div class="num" style="font-size:11px;font-weight:700;color:' + partyColor + ';">Party: ' + escHtml(m.party) + "</div>" +
          "</td>" +
          '<td style="font-size:12.2px;color:var(--ink-2);">' + escHtml(m.colonia_footprint) + "</td>" +
          '<td style="font-size:12px;">' +
          (m.committees && m.committees.length
            ? m.committees.map(function (c) { return "<div>• " + escHtml(c) + "</div>"; }).join("")
            : '<span style="color:var(--ink-muted);">90R Committee Assignments Pending Jan 2027</span>') +
          "</td>" +
          '<td style="font-size:12px;color:var(--ink-2);max-width:290px;">' + escHtml(roleNote) + "</td>" +
          "<td>" +
          '<button class="btn primary" data-sponsor-jump="' + escHtml(m.id) + '" data-sponsor-tmpl="' + escHtml(defaultTmpl) + '" type="button">Draft 90R Packet →</button>' +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    tbody.querySelectorAll("[data-sponsor-jump]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        loadTemplateIntoDrafter(btn.getAttribute("data-sponsor-tmpl"), btn.getAttribute("data-sponsor-jump"), "bill");
      });
    });
  }

  function renderSwarm() {
    const roles = [
      {
        code: "AGENT 01 · FLASH",
        name: "TX Capitol 90R & TLO Radar Scout",
        feeds: "capitol.texas.gov RSS · BillLookup · MyTLO Witness Postings",
        duty: "Monitors 90R pre-filings, Senate/House referrals, 72-hour committee hearing notices, and GAA budget riders across LUPE's pillars.",
      },
      {
        code: "AGENT 02 · FLASH",
        name: "TxILC-Style Legal & 287(g) Monitor",
        feeds: "CourtListener 5th Cir. · W.D. Tex. · ICE 287(g) MOA Table",
        duty: "Tracks SB 4, FIEL v. Paxton, TX Dream Act, SB 1, and county sheriff 287(g) contracts across the Valley and Texas.",
      },
      {
        code: "AGENT 03 · FLASH",
        name: "TLC 90R Statutory Bill Counsel",
        feeds: "Texas Legislative Council Drafting Manual (90R)",
        duty: "Generates constitutionally compliant Texas bills ([bracketed] strikes & underlined additions), GAA contingency riders, and floor carve-outs.",
      },
      {
        code: "AGENT 04 · FLASH",
        name: "Colonia GIS & LBB Fiscal Evidence Auditor",
        feeds: "NASA Black Marble VIIRS · USGS 1m LiDAR · Sentinel-1 SAR · ACS MHI",
        duty: "Attaches parcel-verified dark-zone streetlighting deficits, flood-bowl household counts, and 0%-match EDAP/FIF economic distress justifications.",
      },
      {
        code: "AGENT 05 · FLASH",
        name: "Bilingual Cumbre & Witness Packager",
        feeds: "EN + South Texas Spanish · MyTLO Witness Cards · Delegation Whip",
        duty: "Produces 2-minute timed English and Spanish committee testimony cards and 1-page Austin Capitol drop packets.",
      },
    ];

    const counts = (BUNDLE.meta && BUNDLE.meta.counts) || {};
    const cmdSeed = "python3 scripts/sync_lupe_legislative_db.py";
    const cmdLive = "python3 scripts/auto_sync_legislative_and_legal.py --fetch-live";

    const alertsHtml = (BUNDLE.alerts || [])
      .slice(0, 8)
      .map(function (a) {
        const badgeCls = a.alert_type === "DEFENSIVE_THREAT" ? "stance-Oppose" : "stance-Amend";
        return (
          "<tr>" +
          '<td><span class="stance-tag ' + badgeCls + '">' + escHtml(a.alert_type) + "</span></td>" +
          '<td style="font-weight:700;">' + escHtml(a.title) + "</td>" +
          '<td style="color:var(--ink-2);">' + escHtml(a.detail) + "</td>" +
          "</tr>"
        );
      })
      .join("");

    document.getElementById("swarmArchitectureStage").innerHTML =
      '<div class="swarm-grid">' +
      roles
        .map(function (r) {
          return (
            '<div class="swarm-cell">' +
            '<div class="brand-kicker">' + escHtml(r.code) + "</div>" +
            '<div style="font-family:var(--serif);font-size:20px;margin:3px 0 6px 0;">' + escHtml(r.name) + "</div>" +
            '<div class="num" style="font-size:10.8px;color:var(--support-fg);margin-bottom:6px;">' + escHtml(r.feeds) + "</div>" +
            '<div style="font-size:12.3px;color:var(--ink-2);line-height:1.45;">' + escHtml(r.duty) + "</div>" +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="analytics-split">' +
      "<div>" +
      '<div class="chart-head"><h3 class="chart-takeaway">Morning Capitol &amp; Legal Sync Commands</h3>' +
      '<p class="chart-sub">Rebuilds <code>data/lupe_legislative.sqlite</code> and refreshes TX/Federal/Legal bundles.</p></div>' +
      '<div style="background:var(--bg-elev);border:1px solid var(--ink);padding:12px 14px;font-family:var(--mono);font-size:12px;">' +
      '<div style="color:var(--ink-muted);margin-bottom:4px;"># 1. Offline / Verified Seed Compile:</div>' +
      "<div>" + escHtml(cmdSeed) + "</div>" +
      '<div style="color:var(--ink-muted);margin:10px 0 4px 0;"># 2. Live Capitol + Federal Register + 287(g) / Legal Refresh:</div>' +
      "<div>" + escHtml(cmdLive) + "</div>" +
      '<div style="margin-top:10px;"><button class="btn" id="btnCopySyncCmd" type="button">Copy Live Sync Command</button></div>' +
      "</div>" +
      "</div>" +
      "<div>" +
      '<div class="chart-head"><h3 class="chart-takeaway">State Workbench Inventory</h3>' +
      '<p class="chart-sub">Last compiled: <span class="num">' + escHtml(BUNDLE.meta.last_synced_utc || "") + "</span></p></div>" +
      '<table class="delegation-table"><thead><tr><th>Dataset</th><th>TX Rows</th><th>Role in State Portal</th></tr></thead><tbody>' +
      '<tr><td class="num">tx_bills</td><td class="num">' + BUNDLE.bills.length + "</td><td>Texas 90R pre-filed, 89R benchmarks &amp; team pop-up bills</td></tr>" +
      '<tr><td class="num">tlc_templates</td><td class="num">' + BUNDLE.templates.length + "</td><td>Texas Legislative Council 90R statutory &amp; GAA rider blueprints</td></tr>" +
      '<tr><td class="num">tx_delegation</td><td class="num">' + BUNDLE.delegation.length + "</td><td>RGV Texas Senate &amp; House members</td></tr>" +
      '<tr><td class="num">amend_targets</td><td class="num">' + ((EXPANSION.state_amendment_targets || []).length) + "</td><td>Prior TX bills diagnosed with redline statutory amendments</td></tr>" +
      '<tr><td class="num">alerts</td><td class="num">' + (counts.alerts || BUNDLE.alerts.length) + "</td><td>Automated urgent docket &amp; defensive preemption alerts</td></tr>" +
      "</tbody></table>" +
      "</div>" +
      "</div>" +
      '<div class="chart-head"><h3 class="chart-takeaway">Active Automated Urgent &amp; Defensive State Alerts</h3></div>' +
      '<table class="delegation-table"><thead><tr><th style="width:16%">Alert Type</th><th style="width:28%">Docket</th><th>Automated Detection Rationale</th></tr></thead><tbody>' +
      alertsHtml +
      "</tbody></table>";

    const btnCmd = document.getElementById("btnCopySyncCmd");
    if (btnCmd) {
      btnCmd.addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(cmdLive);
        showToast("Copied live sync CLI command to clipboard.");
      });
    }
  }

  // ============================================================================
  // FEATURE B: 2D NODE-AND-EDGE STRATEGY & PRECEDENT CANVAS (TX STATE)
  // ============================================================================
  const STATE_CANVAS_BOARDS = [
    {
      id: "tx_dream_act",
      title: "Board 1: Texas Dream Act & School Access Defense",
      subtitle: "Mapping SB 498 threats vs. Plyler v. Doe, AL HB 56 & AZ SB 1070 judicial precedents, and LUPE's 90R Modernized Dream Act vehicle.",
      columns: ["Tracked TX Bills & Vehicles", "LBB Fiscal Notes & Gatekeepers", "Judicial & Cross-State Precedents"],
      nodes: [
        { id: "n1", col: 0, kind: "bill", kicker: "TX 90R · OPPOSE", title: "SB 498 (Pre-Filed)", body: "Targets Texas Higher Ed in-state tuition & school access barriers for immigrant youth; pre-filed ahead of 90R.", billUid: "TX_90R_90R-SB498" },
        { id: "n2", col: 0, kind: "bill", kicker: "TX 90R · SUPPORT", title: "Modernized Texas Dream Act & CDL", body: "LUPE Pueblo Agenda proactive vehicle expanding TASFA equity, in-state tuition, and commercial licensing.", billUid: "TX_90R_90R-PUEBLO-DREAM-ACT" },
        { id: "n3", col: 1, kind: "gatekeeper", kicker: "LBB FISCAL NOTE", title: "LBB Tuition & Workforce Loss Score", body: "Texas Dream Act repeals trigger measurable state tuition revenue drops & RGV nurse/teacher pipeline shortages in LBB dynamic notes." },
        { id: "n4", col: 1, kind: "gatekeeper", kicker: "CHAMBER GATEKEEPER", title: "House Higher Ed & House Calendars", body: "House Calendars Committee + Sen. Juan 'Chuy' Hinojosa / RGV Higher Ed allies hold procedural leverage to stall SB 498." },
        { id: "n5", col: 2, kind: "precedent", kicker: "SCOTUS PRECEDENT", title: "Plyler v. Doe (457 U.S. 202)", body: "Bars states from denying K-12 public education or creating an undocumented underclass; anchors constitutional defense against school access restrictions." },
        { id: "n6", col: 2, kind: "precedent", kicker: "STRUCK DOWN (11TH CIR.)", title: "AL HB 56 & AZ SB 1070 Precedents", body: "Federal courts struck down Alabama HB 56 school enrollment checks & Arizona SB 1070 preemption clauses—fatal federal supremacy & Equal Protection flaws." },
      ],
      edges: [
        { from: "n1", to: "n3" },
        { from: "n2", to: "n3" },
        { from: "n1", to: "n4" },
        { from: "n3", to: "n5" },
        { from: "n4", to: "n6" },
      ],
    },
    {
      id: "tx_luz_water",
      title: "Board 2: Colonia Luz Para Todos & $1B TX Water Fund Zero-Match",
      subtitle: "Connecting SB 7 ($1B/yr HJR 7 Water Fund), Transp. Code § 280.003 streetlight mandate, and Hidalgo/Cameron drainage districts.",
      columns: ["Tracked TX Bills & Statutes", "TWDB / LBB Gatekeepers", "Enacted & Local Precedents"],
      nodes: [
        { id: "w1", col: 0, kind: "bill", kicker: "TX 89R -> 90R AMEND", title: "SB 7 / HJR 7 ($1B/yr Water Fund)", body: "Enacted 89R water infrastructure framework; must be amended in 90R to lock mandatory 0% local match for colonias.", billUid: "TX_89R_BENCHMARK_89R-SB7" },
        { id: "w2", col: 0, kind: "bill", kicker: "TX 90R · SUPPORT", title: "Luz Para Todos Streetlight & Drainage Fund", body: "Pueblo Agenda priority pairing Transp. Code § 280.003 / Loc. Gov. Code Ch. 280 with permanent state streetlight & drainage appropriations.", billUid: "TX_90R_90R-PUEBLO-COLONIA-STREETLIGHT-FUND" },
        { id: "w3", col: 1, kind: "gatekeeper", kicker: "AGENCY RULEMAKING", title: "TWDB Economically Distressed (EDAP) Rules", body: "Texas Water Development Board scoring rules often penalize unincorporated colonias without matching county tax bonds." },
        { id: "w4", col: 1, kind: "gatekeeper", kicker: "BUDGET RIDER", title: "GAA Article VI & VII Colonia Proviso", body: "Senate Finance & House Appropriations (Rep. Longoria / Rep. Martinez) can embed 100% match-waiver riders." },
        { id: "w5", col: 2, kind: "precedent", kicker: "LOCAL GOVERNANCE", title: "Hidalgo & Cameron Drainage Districts", body: "Drainage District No. 1 (Hidalgo) & Cameron County Drainage District #3 provide proven regional delivery vehicles once 0% match is cleared." },
        { id: "w6", col: 2, kind: "precedent", kicker: "STATUTORY PRECEDENT", title: "Transp. Code § 280.003 & Loc. Gov. § 232", body: "Existing county streetlight & colonia model subdivision rules establish precedent for mandatory utility & plat enforcement." },
      ],
      edges: [
        { from: "w1", to: "w3" },
        { from: "w2", to: "w4" },
        { from: "w3", to: "w5" },
        { from: "w4", to: "w5" },
        { from: "w2", to: "w6" },
      ],
    },
    {
      id: "tx_stop_287g",
      title: "Board 3: Stop 287(g) & SB 4 Enforcement Infrastructure",
      subtitle: "Tracing SB 8 (89R mandate), SB 4 (88-4) repeal targets, LBB Operation Lone Star divestment, and 5th Circuit litigation.",
      columns: ["Enforcement & Repeal Dockets", "Fiscal & County Gatekeepers", "5th Circuit & Sheriff Watch"],
      nodes: [
        { id: "s1", col: 0, kind: "bill", kicker: "TX 89R · OPPOSE", title: "SB 8 (Mandatory 287(g) Contracts)", body: "Enacted 89R mandate requiring county sheriffs to pursue ICE 287(g) agreements by Dec. 1, 2026.", billUid: "TX_89R_BENCHMARK_89R-SB8" },
        { id: "s2", col: 0, kind: "bill", kicker: "TX 90R REPEAL TARGET", title: "SB 4 (88-4) / SB 4 (85R) / SB 602 Repeal", body: "Omnibus Pueblo Agenda repeal of state deportation crimes, sanctuary bans, and Border Patrol state-arrest authority.", billUid: "TX_89R_TARGET_FOR_90R_REPEAL_89R-IMM-SB4-SB602-REPEAL" },
        { id: "s3", col: 1, kind: "gatekeeper", kicker: "OLS DIVESTMENT", title: "SB 1 GAA ($5.1B+ Border Spending)", body: "Diverting Operation Lone Star funds into RGV specialty hospital, colonia flood control, and public education.", billUid: "TX_89R_BENCHMARK_89R-SB1" },
        { id: "s4", col: 1, kind: "gatekeeper", kicker: "COUNTY IMPLEMENTATION", title: "14-County RGV & Border Sheriff Watch", body: "Tracking Hidalgo, Cameron, Starr, Willacy & Maverick sheriff 287(g) Task Force vs. Warrant Service Officer status." },
        { id: "s5", col: 2, kind: "precedent", kicker: "5TH CIRCUIT INJUNCTION", title: "U.S. v. Texas / Las Americas v. McCraw", body: "5th Circuit & SCOTUS federal preemption doctrine against state-level immigration arrest schemes (Arizona v. United States)." },
        { id: "s6", col: 2, kind: "precedent", kicker: "COALITION PRECEDENT", title: "TxILC & LUPE Know-Your-Rights Rapid Response", body: "Paired legal injunctions + community KYR checkpoints reduce unlawful detention & document Fourth Amendment violations." },
      ],
      edges: [
        { from: "s1", to: "s4" },
        { from: "s2", to: "s3" },
        { from: "s2", to: "s5" },
        { from: "s4", to: "s6" },
        { from: "s3", to: "s6" },
      ],
    },
  ];

  function loadCustomCanvasNodes() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(LS_TX_CANVAS_NODES_KEY) : null;
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveCustomCanvasNodes(list) {
    try {
      if (window.localStorage) window.localStorage.setItem(LS_TX_CANVAS_NODES_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function getActiveStateCanvasBoard() {
    const base = STATE_CANVAS_BOARDS.find(function (b) { return b.id === state.canvasBoardId; }) || STATE_CANVAS_BOARDS[0];
    const customNodes = loadCustomCanvasNodes().filter(function (n) { return n.boardId === base.id; });
    const nodes = base.nodes.concat(customNodes);
    const edges = base.edges.slice();
    customNodes.forEach(function (cn) {
      if (cn.linkFrom) edges.push({ from: cn.linkFrom, to: cn.id, custom: true });
    });
    return { id: base.id, title: base.title, subtitle: base.subtitle, columns: base.columns, nodes: nodes, edges: edges };
  }

  function drawStateCanvasEdges() {
    const svg = document.getElementById("stateCanvasEdgesSvg");
    const stage = document.getElementById("stateCanvasStageWrap");
    if (!svg || !stage) return;
    const board = getActiveStateCanvasBoard();
    const sRect = stage.getBoundingClientRect();
    if (!sRect.width || !sRect.height) return;
    svg.setAttribute("viewBox", "0 0 " + Math.round(sRect.width) + " " + Math.round(sRect.height));

    const defs =
      '<defs><marker id="txArrowHead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">' +
      '<polygon points="0 0, 8 3, 0 6" fill="#033E8C"/></marker>' +
      '<marker id="txArrowHeadGold" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">' +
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
        const marker = activeEdge ? "url(#txArrowHeadGold)" : "url(#txArrowHead)";
        return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (activeEdge ? "2.6" : "1.8") + '" stroke-dasharray="' + (edge.custom ? "5 3" : "none") + '" marker-end="' + marker + '" opacity="' + (activeEdge ? "1" : "0.75") + '"/>';
      })
      .join("");
    svg.innerHTML = defs + paths;
  }

  function openAddCanvasNodeModal() {
    const board = getActiveStateCanvasBoard();
    const backdrop = document.getElementById("canvasHearingModalBackdrop");
    const modal = document.getElementById("canvasHearingModal");
    if (!backdrop || !modal) return;
    const nodeOpts = board.nodes.map(function (n) {
      return '<option value="' + escHtml(n.id) + '">' + escHtml(n.title) + "</option>";
    }).join("");
    modal.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid var(--ink);padding-bottom:10px;margin-bottom:12px;">' +
      '<div><div class="brand-kicker">Strategy &amp; Precedent Canvas</div><h2 id="canvasHearingModalTitle" style="font-family:var(--serif);font-size:22px;margin:2px 0 0 0;">+ Add Note / Precedent Node</h2></div>' +
      '<button class="btn" id="btnCloseCHModal" type="button">✕ Close</button>' +
      "</div>" +
      '<div class="field-grp"><label for="cnTitle">Node Title</label><input type="text" id="cnTitle" placeholder="e.g., RGV Colonia Drainage Precedent or LBB Fiscal Note Memo"/></div>' +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="cnCol">Board Column</label><select id="cnCol">' +
      board.columns.map(function (c, i) { return '<option value="' + i + '">' + escHtml(c) + "</option>"; }).join("") +
      "</select></div>" +
      '<div class="field-grp"><label for="cnLinkFrom">Connect Edge From</label><select id="cnLinkFrom"><option value="">No Incoming Connector</option>' + nodeOpts + "</select></div>" +
      "</div>" +
      '<div class="field-grp"><label for="cnKicker">Tag / Role</label><input type="text" id="cnKicker" value="LUPE TEAM NOTE"/></div>' +
      '<div class="field-grp"><label for="cnBody">Analysis / Precedent Citation</label><textarea id="cnBody" placeholder="Summarize legal precedent, fiscal note trigger, or coalition action..."></textarea></div>' +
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
        id: "cn_" + Date.now(),
        boardId: board.id,
        col: Number(document.getElementById("cnCol").value) || 0,
        kind: "note",
        kicker: document.getElementById("cnKicker").value.trim() || "LUPE TEAM NOTE",
        title: title,
        body: body || "Team strategy note added locally.",
        linkFrom: document.getElementById("cnLinkFrom").value || "",
        custom: true,
      };
      const all = loadCustomCanvasNodes();
      all.push(newNode);
      saveCustomCanvasNodes(all);
      state.canvasSelectedNodeId = newNode.id;
      closeCanvasHearingModal();
      renderStateCanvas();
      showToast("Added node to Strategy Canvas.");
    });
  }

  function closeCanvasHearingModal() {
    const backdrop = document.getElementById("canvasHearingModalBackdrop");
    if (backdrop) backdrop.classList.remove("open");
  }

  function renderStateCanvas() {
    const stage = document.getElementById("stateCanvasStage");
    if (!stage) return;
    const board = getActiveStateCanvasBoard();
    if (!state.canvasSelectedNodeId || !board.nodes.some(function (n) { return n.id === state.canvasSelectedNodeId; })) {
      state.canvasSelectedNodeId = board.nodes[0] ? board.nodes[0].id : null;
    }
    const selNode = board.nodes.find(function (n) { return n.id === state.canvasSelectedNodeId; }) || null;

    const tabsHtml = STATE_CANVAS_BOARDS.map(function (b) {
      return '<button type="button" class="canvas-board-tab' + (b.id === board.id ? " active" : "") + '" data-canvas-board="' + escHtml(b.id) + '">' + escHtml(b.title) + "</button>";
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
        (selNode.billUid ? '<button class="btn primary" id="btnCanvasOpenBill" type="button">Open Bill Detail Drawer →</button>' : "") +
        (selNode.custom ? '<button class="btn" id="btnCanvasDeleteNode" type="button" style="color:var(--oppose-fg);border-color:var(--oppose-fg);">Delete Custom Node</button>' : "") +
        "</div></div></div>"
      : "";

    stage.innerHTML =
      '<div class="canvas-toolbar">' +
      '<div class="canvas-board-tabs">' + tabsHtml + "</div>" +
      '<div style="display:flex;gap:7px;flex-wrap:wrap;">' +
      '<button class="btn gold" id="btnAddCanvasNode" type="button">+ Add Note / Precedent Node</button>' +
      '<button class="btn" id="btnExportCanvasJson" type="button">Export Board JSON</button>' +
      "</div>" +
      "</div>" +
      '<div style="margin-bottom:10px;font-size:12.5px;color:var(--ink-2);">' + escHtml(board.subtitle) + "</div>" +
      '<div class="canvas-stage-wrap" id="stateCanvasStageWrap">' +
      '<svg class="canvas-edges-svg" id="stateCanvasEdgesSvg" aria-hidden="true"></svg>' +
      '<div class="canvas-columns">' + colsHtml + "</div>" +
      "</div>" +
      inspectorHtml;

    stage.querySelectorAll("[data-canvas-board]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.canvasBoardId = btn.getAttribute("data-canvas-board");
        state.canvasSelectedNodeId = null;
        renderStateCanvas();
      });
    });
    stage.querySelectorAll("[data-node-id]").forEach(function (card) {
      card.addEventListener("click", function () {
        state.canvasSelectedNodeId = card.getAttribute("data-node-id");
        renderStateCanvas();
      });
    });
    const btnAdd = document.getElementById("btnAddCanvasNode");
    if (btnAdd) btnAdd.addEventListener("click", openAddCanvasNodeModal);
    const btnExp = document.getElementById("btnExportCanvasJson");
    if (btnExp) {
      btnExp.addEventListener("click", function () {
        const blob = new Blob([JSON.stringify(board, null, 2)], { type: "application/json;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "LUPE_TX_Canvas_" + board.id + ".json";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast("Exported " + board.title + " JSON.");
      });
    }
    const btnOpenBill = document.getElementById("btnCanvasOpenBill");
    if (btnOpenBill && selNode && selNode.billUid) {
      btnOpenBill.addEventListener("click", function () { openBillDrawer(selNode.billUid); });
    }
    const btnDelNode = document.getElementById("btnCanvasDeleteNode");
    if (btnDelNode && selNode && selNode.custom) {
      btnDelNode.addEventListener("click", function () {
        saveCustomCanvasNodes(loadCustomCanvasNodes().filter(function (n) { return n.id !== selNode.id; }));
        state.canvasSelectedNodeId = null;
        renderStateCanvas();
        showToast("Removed custom node from canvas.");
      });
    }

    requestAnimationFrame(drawStateCanvasEdges);
  }

  // ============================================================================
  // FEATURE C: "ASK THE SESSION" LIVE BRIEFING ENGINE & HEARINGS COVERAGE ROSTER
  // ============================================================================
  const DEFAULT_TX_HEARINGS = [
    {
      id: "txh_1",
      dateWindow: "Jan 12–16, 2027 · Week 1",
      committeeRoom: "Texas Capitol · House & Senate Floor Opening",
      linkedBills: ["90R Pre-Filed Package", "SB 498", "HB 151"],
      billUids: ["TX_90R_90R-SB498", "TX_90R_90R-HB151"],
      prepNeeded: "Drop RGV sponsor packets, confirm committee seat assignments, and launch Pueblo Agenda Capitol Day.",
      defaultLead: "Tania Chávez (Executive Strategy)",
    },
    {
      id: "txh_2",
      dateWindow: "Feb 2027 · 9:00 AM",
      committeeRoom: "Senate Water, Agriculture & Rural Affairs · Rm E1.012",
      linkedBills: ["SB 7 / HJR 7 Water Fund", "Luz Para Todos Drainage"],
      billUids: ["TX_89R_BENCHMARK_89R-SB7", "TX_90R_90R-PUEBLO-COLONIA-STREETLIGHT-FUND"],
      prepNeeded: "Deliver Hidalgo/Cameron colonia drainage GIS brief & demand 0% local match EDAP rider.",
      defaultLead: "Dani Marrero Hi (Deputy Dir. / Policy)",
    },
    {
      id: "txh_3",
      dateWindow: "Feb–Mar 2027 · 8:00 AM",
      committeeRoom: "House State Affairs · Rm E2.012",
      linkedBills: ["SB 8 (287(g) Watch)", "SB 4 Repeal Target"],
      billUids: ["TX_89R_BENCHMARK_89R-SB8", "TX_89R_TARGET_FOR_90R_REPEAL_89R-IMM-SB4-SB602-REPEAL"],
      prepNeeded: "Coordinate TxILC legal testimony, 14-county Sheriff 287(g) audit, and bilingual witness cards.",
      defaultLead: "Legal & Coalition Partner",
    },
    {
      id: "txh_4",
      dateWindow: "Mar 12, 2027 · 5:00 PM Cutoff",
      committeeRoom: "House Appropriations (Art. II / Art. VI) · Rm E1.030",
      linkedBills: ["SB 1 GAA OLS Divestment", "RGV Specialty Hospital"],
      billUids: ["TX_89R_BENCHMARK_89R-SB1", "TX_90R_90R-PUEBLO-RGV-HOSPITAL-HHSC"],
      prepNeeded: "Lock GAA budget riders redirecting $5.1B+ OLS surplus into colonia lights, water & HHSC care.",
      defaultLead: "Michael Mireles (Civic Engagement)",
    },
  ];

  function loadTxHearingCoverage() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(LS_TX_HEARING_COV_KEY) : null;
      return raw ? JSON.parse(raw) : {};
    } catch (_) { return {}; }
  }

  function saveTxHearingCoverage(mapObj) {
    try {
      if (window.localStorage) window.localStorage.setItem(LS_TX_HEARING_COV_KEY, JSON.stringify(mapObj));
    } catch (_) {}
  }

  function loadTxCustomHearings() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(LS_TX_CUSTOM_HEARINGS_KEY) : null;
      return raw ? JSON.parse(raw) : [];
    } catch (_) { return []; }
  }

  function saveTxCustomHearings(list) {
    try {
      if (window.localStorage) window.localStorage.setItem(LS_TX_CUSTOM_HEARINGS_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function buildTxSessionBriefing(modeOrQuery) {
    const bills = BUNDLE.bills;
    const redlines = EXPANSION.state_amendment_targets || [];
    const champs = EXPANSION.state_champion_matrix || [];
    const legalObj = EXPANSION.txilc_inspired_legal_tracker || {};
    const counties = legalObj.tx_287g_counties || [];
    const supportBills = bills.filter(function (b) { return b.stance === "Support"; });
    const opposeBills = bills.filter(function (b) { return b.stance === "Oppose" || b.threat_flag; });
    const amendBills = bills.filter(function (b) { return b.stance === "Amend" || b.stance === "Monitor"; });
    const pre90Bills = bills.filter(function (b) { return b.session === "90R"; });
    const assignedBills = bills.filter(function (b) { return Boolean(getBillAssignment(b).lead); });
    const notedBills = bills.filter(function (b) {
      return window.localStorage && Boolean((window.localStorage.getItem("lupe_note_" + b.bill_uid) || "").trim());
    });
    const watchedBills = bills.filter(function (b) { return watchlistSet.has(b.bill_uid); });

    function billLinkBtn(b) {
      return '<button type="button" class="briefing-bill-link" data-brief-bill="' + escHtml(b.bill_uid) + '">' + escHtml(b.bill_number) + "</button>";
    }

    const qRaw = String(modeOrQuery || "").trim();
    const qLow = qRaw.toLowerCase();
    const isPreset = ["full", "moved", "gaps", "assigned"].includes(qLow);

    let sections = [];
    let plainLines = ["LUPE TEXAS 90R INTELLIGENCE BRIEFING", "Generated: " + new Date().toLocaleDateString(), ""];

    if (qLow === "full" || !qRaw) {
      sections.push({
        title: "1. Texas 90R Docket Snapshot & Strategic Balance",
        html: "Tracking <strong>" + bills.length + " Texas State dockets</strong> (" + pre90Bills.length + " pre-filed 90R bills &amp; Pueblo vehicles): <strong>" + supportBills.length + " ▲ Support</strong>, <strong>" + amendBills.length + " ◆ Amend</strong>, and <strong>" + opposeBills.length + " ▼ Oppose / Red-Line Threats</strong>. " +
          "Core offensive priorities include " + supportBills.slice(0, 4).map(billLinkBtn).join(", ") + ".",
        plain: "- Docket: " + bills.length + " TX dockets (" + pre90Bills.length + " 90R; " + supportBills.length + " Support, " + amendBills.length + " Amend, " + opposeBills.length + " Oppose).",
      });
      sections.push({
        title: "2. Defensive Red Lines, 287(g) & Prior-Bill Amendments",
        html: "Key threats requiring immediate rapid response: " + opposeBills.slice(0, 4).map(billLinkBtn).join(", ") +
          ". Monitoring <strong>" + counties.length + " Texas county 287(g) / SB 8 status profiles</strong> and <strong>" + redlines.length + " prior-bill TLC redline targets</strong>.",
        plain: "- Defensive Watch: " + opposeBills.slice(0, 4).map(function (b) { return b.bill_number; }).join(", ") + " + " + counties.length + " county 287(g) monitors.",
      });
      sections.push({
        title: "3. Team Assignments, Watchlist & Local Insights",
        html: "<strong>" + assignedBills.length + " bills</strong> have an assigned LUPE Lead, <strong>" + watchedBills.length + " bills</strong> are starred in your Watchlist, and <strong>" + notedBills.length + " dockets</strong> contain saved team/stakeholder notes.",
        plain: "- Team Desk: " + assignedBills.length + " assigned, " + watchedBills.length + " watchlisted, " + notedBills.length + " with field notes.",
      });
    } else if (qLow === "moved") {
      const enactedOrActive = bills.filter(function (b) { return computeTxPipelineStage(b) >= 3 || b.session === "90R"; });
      sections.push({
        title: "What Just Moved & Procedural Cutoff Priorities (Pre-Mar 12 Window)",
        html: "<strong>" + pre90Bills.length + " 90R bills &amp; vehicles</strong> are positioned in the Day-60 filing window, alongside <strong>" + enactedOrActive.length + " active/enacted statutory benchmarks</strong> requiring 90R guardrails or repeal: " +
          enactedOrActive.slice(0, 6).map(billLinkBtn).join(", ") + ".",
        plain: "- Moved/Active: " + enactedOrActive.slice(0, 6).map(function (b) { return b.bill_number + " (" + b.status + ")"; }).join("; "),
      });
      sections.push({
        title: "Immediate Committee & Agency Action Items",
        html: "Lock 0% colonia local-match riders on " + bills.filter(function (b) { return (b.bill_number || "").includes("SB 7") || (b.bill_uid || "").includes("STREETLIGHT"); }).map(billLinkBtn).join(", ") + " and prepare House Calendars defense against " + bills.filter(function (b) { return (b.bill_number || "").includes("SB 498") || (b.bill_number || "").includes("SB 16"); }).map(billLinkBtn).join(", ") + ".",
        plain: "- Action: Lock 0% colonia match riders & House Calendars defense on SB 498 / SB 16.",
      });
    } else if (qLow === "gaps") {
      const gapHits = champs.filter(function (c) { return (c.gap_status || c.gap_diagnosis || "").toLowerCase().includes("gap") || (c.gap_status || "").toLowerCase().includes("critical") || (c.gap_status || "").toLowerCase().includes("upper"); });
      sections.push({
        title: "TX Champion Gaps & Senate Companion Vulnerabilities (" + champs.length + " Matrix Rows)",
        html: "Identified <strong>" + (gapHits.length || champs.length) + " priority champion/gatekeeper gaps</strong> across House Calendars, Senate Water/Ag, and Border Affairs: " +
          champs.slice(0, 4).map(function (c) { return "<strong>" + escHtml(c.priority_title || c.pillar || "Priority") + "</strong> (" + escHtml(c.gap_diagnosis || c.gap_status || "Needs Senate companion") + ")"; }).join(" · "),
        plain: "- Champion Gaps: " + champs.slice(0, 4).map(function (c) { return (c.priority_title || c.pillar) + ": " + (c.gap_diagnosis || c.gap_status); }).join(" | "),
      });
      sections.push({
        title: "Red-Line Defensive Threats & Statutory Redlines",
        html: "Defensive threats: " + opposeBills.slice(0, 5).map(billLinkBtn).join(", ") + ". Ready-to-file TLC amendments available for <strong>" + redlines.length + " prior-session statutes</strong>.",
        plain: "- Red Lines: " + opposeBills.slice(0, 5).map(function (b) { return b.bill_number; }).join(", "),
      });
    } else if (qLow === "assigned") {
      const combined = bills.filter(function (b) {
        return watchlistSet.has(b.bill_uid) || Boolean(getBillAssignment(b).lead) || (window.localStorage && Boolean((window.localStorage.getItem("lupe_note_" + b.bill_uid) || "").trim()));
      });
      if (!combined.length) {
        sections.push({
          title: "My Assigned, Watchlisted & Noted Bills",
          html: "No bills are currently pinned, assigned to a LUPE Lead, or annotated locally yet. Click any bill row to assign an analyst or click + Track.",
          plain: "- No assigned or watchlisted TX bills yet.",
        });
      } else {
        sections.push({
          title: "My Assigned, Watchlisted & Noted TX Dockets (" + combined.length + ")",
          html: "<ul style='margin:4px 0 0 18px;padding:0;'>" + combined.map(function (b) {
            const asg = getBillAssignment(b);
            const note = (window.localStorage && window.localStorage.getItem("lupe_note_" + b.bill_uid)) || "";
            return "<li style='margin-bottom:5px;'>" + billLinkBtn(b) + " — <strong>" + escHtml(b.stance) + "</strong>" +
              (asg.lead ? " · Lead: " + escHtml(asg.lead) : "") +
              (watchlistSet.has(b.bill_uid) ? " · ◆ Watchlisted" : "") +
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
      // Free-form dynamic search across bills, redlines, champions, notes, hearings
      const tokens = qLow.split(/\s+/).filter(function (t) { return t.length >= 2; });
      const matchedBills = bills.filter(function (b) {
        const note = (window.localStorage && window.localStorage.getItem("lupe_note_" + b.bill_uid)) || "";
        const asg = getBillAssignment(b);
        const hay = ((b.bill_number || "") + " " + (b.title || "") + " " + (b.caption || "") + " " + (b.summary || "") + " " + (b.author || "") + " " + (b.committee || "") + " " + (b.primary_pillar || "") + " " + asg.lead + " " + note).toLowerCase();
        return tokens.length ? tokens.every(function (tk) { return hay.includes(tk); }) : hay.includes(qLow);
      });
      const matchedRedlines = redlines.filter(function (r) {
        return JSON.stringify(r).toLowerCase().includes(qLow);
      });
      const matchedChamps = champs.filter(function (c) {
        return JSON.stringify(c).toLowerCase().includes(qLow);
      });
      sections.push({
        title: "Query Synthesis for \"" + escHtml(qRaw) + "\"",
        html: matchedBills.length
          ? "Found <strong>" + matchedBills.length + " matching TX dockets</strong>: " + matchedBills.slice(0, 8).map(billLinkBtn).join(", ") +
            "<ul style='margin:6px 0 0 18px;padding:0;'>" + matchedBills.slice(0, 5).map(function (b) {
              return "<li style='margin-bottom:4px;'>" + billLinkBtn(b) + " (<strong>" + escHtml(b.stance) + "</strong> · " + escHtml(b.status) + "): " + escHtml((b.summary || b.caption || "").slice(0, 155)) + "…</li>";
            }).join("") + "</ul>"
          : "No exact bill-number matches for \"" + escHtml(qRaw) + "\". Try keywords like <code>colonia</code>, <code>SB 498</code>, <code>water</code>, <code>287(g)</code>, <code>Dream Act</code>, or <code>heat</code>.",
        plain: matchedBills.slice(0, 6).map(function (b) { return "- " + b.bill_number + ": " + b.caption; }).join("\n") || "No direct bill matches.",
      });
      if (matchedRedlines.length || matchedChamps.length) {
        sections.push({
          title: "Related Redline Amendments & Policy Champions",
          html: "Matched <strong>" + matchedRedlines.length + " TLC amendment targets</strong> and <strong>" + matchedChamps.length + " champion gap rows</strong>." +
            (matchedRedlines[0] ? " Top redline: <strong>" + escHtml(matchedRedlines[0].bill_number || matchedRedlines[0].title) + "</strong> — " + escHtml(matchedRedlines[0].gap_diagnosed || matchedRedlines[0].summary || "") : ""),
          plain: "- Related: " + matchedRedlines.length + " redlines, " + matchedChamps.length + " champion rows.",
        });
      }
    }

    sections.forEach(function (s) { plainLines.push(s.title, s.plain, ""); });
    return { html: sections.map(function (s) { return '<div class="briefing-section"><div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-navy);text-transform:uppercase;margin-bottom:4px;">' + escHtml(s.title) + "</div><div style='font-size:12.8px;line-height:1.5;color:var(--ink);'>" + s.html + "</div></div>"; }).join(""), plain: plainLines.join("\n") };
  }

  function openNewTxHearingModal() {
    const backdrop = document.getElementById("canvasHearingModalBackdrop");
    const modal = document.getElementById("canvasHearingModal");
    if (!backdrop || !modal) return;
    const leadOpts = LUPE_TEAM_ANALYSTS.map(function (n) {
      return '<option value="' + escHtml(n) + '">' + escHtml(n) + "</option>";
    }).join("");
    modal.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid var(--ink);padding-bottom:10px;margin-bottom:12px;">' +
      '<div><div class="brand-kicker">Capitol Room Coverage</div><h2 id="canvasHearingModalTitle" style="font-family:var(--serif);font-size:22px;margin:2px 0 0 0;">+ Log New TX Hearing Notice</h2></div>' +
      '<button class="btn" id="btnCloseCHModal" type="button">✕ Close</button>' +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="hnDate">Date &amp; Time</label><input type="text" id="hnDate" placeholder="e.g., Feb 18, 2027 · 8:00 AM"/></div>' +
      '<div class="field-grp"><label for="hnRoom">Committee &amp; Room</label><input type="text" id="hnRoom" placeholder="e.g., House State Affairs · Rm E2.012"/></div>' +
      "</div>" +
      '<div class="form-grid-2">' +
      '<div class="field-grp"><label for="hnBills">Linked Bill(s)</label><input type="text" id="hnBills" placeholder="e.g., HB 151, SB 498"/></div>' +
      '<div class="field-grp"><label for="hnLead">Who Is Covering (LUPE Lead)</label><select id="hnLead"><option value="">Unassigned</option>' + leadOpts + "</select></div>" +
      "</div>" +
      '<div class="field-grp"><label for="hnPrep">Action / Witness Prep Needed</label><textarea id="hnPrep" placeholder="Witness cards, bilingual member turnout, or LBB memo..."></textarea></div>' +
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
        id: "txhc_" + Date.now(),
        dateWindow: dateW,
        committeeRoom: room,
        linkedBills: document.getElementById("hnBills").value.split(",").map(function (s) { return s.trim(); }).filter(Boolean),
        billUids: [],
        prepNeeded: document.getElementById("hnPrep").value.trim() || "Monitor testimony & submit LUPE witness card.",
        defaultLead: document.getElementById("hnLead").value || "",
        custom: true,
      };
      const all = loadTxCustomHearings();
      all.unshift(item);
      saveTxCustomHearings(all);
      closeCanvasHearingModal();
      renderStateBriefing();
      showToast("Logged new Capitol hearing notice.");
    });
  }

  function renderStateBriefing() {
    const stage = document.getElementById("stateBriefingStage");
    if (!stage) return;
    const prompts = [
      { id: "full", label: "Generate Full Session Briefing" },
      { id: "moved", label: "What Just Moved & Procedural Priorities?" },
      { id: "gaps", label: "Where Are Our Champion Gaps & Red-Line Threats?" },
      { id: "assigned", label: "Summarize My Assigned & Watchlist Bills" },
    ];
    const activeMode = state.briefingQuery.trim() ? state.briefingQuery.trim() : state.briefingTopicKey;
    const brief = buildTxSessionBriefing(activeMode);

    const covMap = loadTxHearingCoverage();
    const hearings = loadTxCustomHearings().concat(DEFAULT_TX_HEARINGS);

    const promptPillsHtml = prompts.map(function (p) {
      const isAct = !state.briefingQuery.trim() && state.briefingTopicKey === p.id;
      return '<button type="button" class="ask-prompt-pill' + (isAct ? " active" : "") + '" data-brief-prompt="' + escHtml(p.id) + '">' + escHtml(p.label) + "</button>";
    }).join("");

    const hearingsRowsHtml = hearings.map(function (h) {
      const curLead = covMap[h.id] !== undefined ? covMap[h.id] : (h.defaultLead || "");
      const leadOpts = '<option value="">Unassigned</option>' + LUPE_TEAM_ANALYSTS.map(function (name) {
        return '<option value="' + escHtml(name) + '"' + (curLead === name ? " selected" : "") + ">" + escHtml(name) + "</option>";
      }).join("");
      const billsTags = (h.linkedBills || []).map(function (lbl, idx) {
        const uid = (h.billUids || [])[idx];
        return uid
          ? '<button type="button" class="briefing-bill-link" data-brief-bill="' + escHtml(uid) + '" style="margin:2px 4px 2px 0;">' + escHtml(lbl) + "</button>"
          : '<span class="jur-badge" style="margin:2px 4px 2px 0;display:inline-block;">' + escHtml(lbl) + "</span>";
      }).join("");
      return (
        "<tr>" +
        '<td class="num" style="font-weight:700;font-size:11.5px;">' + escHtml(h.dateWindow) + (h.custom ? '<div class="custom-badge" style="margin:4px 0 0 0;">LOGGED</div>' : "") + "</td>" +
        "<td><strong>" + escHtml(h.committeeRoom) + "</strong></td>" +
        "<td>" + billsTags + "</td>" +
        '<td style="font-size:12px;color:var(--ink-2);">' + escHtml(h.prepNeeded) + "</td>" +
        "<td>" +
        '<select class="coverage-select" data-hearing-cov="' + escHtml(h.id) + '" aria-label="Who Is Covering">' + leadOpts + "</select>" +
        (h.custom ? '<button type="button" class="btn" data-del-hearing="' + escHtml(h.id) + '" style="margin-top:5px;padding:3px 7px;font-size:10.5px;color:var(--oppose-fg);">Remove</button>' : "") +
        "</td>" +
        "</tr>"
      );
    }).join("");

    stage.innerHTML =
      '<div class="ask-session-box">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">' +
      '<div><div class="brand-kicker" style="color:var(--lupe-cobalt);">Live TX 90R Intelligence Engine</div>' +
      '<h2 class="chart-takeaway" style="margin-top:2px;">Ask the Session — Live Texas 90R Briefing Desk</h2>' +
      '<p class="chart-sub">Dynamically synthesizes across LUPE\'s ' + BUNDLE.bills.length + ' TX dockets, prior-bill TLC redlines, champion gaps, 287(g) monitors, watchlists, and saved team notes.</p></div>' +
      '<button class="btn primary" id="btnCopyBriefing" type="button">Copy Briefing</button>' +
      "</div>" +
      '<div class="ask-prompt-pills">' + promptPillsHtml + "</div>" +
      '<form class="ask-input-row" id="askSessionForm">' +
      '<input type="text" id="askSessionInput" value="' + escHtml(state.briefingQuery) + '" placeholder="Ask anything across TX 90R (e.g., colonia water, SB 498, Dream Act, 287(g), heat stress)..." />' +
      '<button class="btn gold" type="submit">' + SVG_SEARCH_ICON + "<span>Ask Session</span></button>" +
      (state.briefingQuery ? '<button class="btn" id="btnClearAskQuery" type="button">Reset</button>' : "") +
      "</form>" +
      '<div class="briefing-output-card" id="briefingOutputCard">' + brief.html + "</div>" +
      "</div>" +
      '<div class="hearings-card">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">' +
      '<div><div class="brand-kicker">Capitol Committee Schedules &amp; Whip Assignments</div>' +
      '<h2 class="chart-takeaway" style="margin-top:2px;">Upcoming Hearings &amp; Room Coverage Roster</h2></div>' +
      '<button class="btn gold" id="btnLogNewHearing" type="button">+ Log New Hearing Notice</button>' +
      "</div>" +
      '<div class="table-scroll-wrap">' +
      '<table class="hearings-table" aria-label="Upcoming TX Committee Hearings Roster">' +
      "<thead><tr><th style='width:16%'>Date &amp; Window</th><th style='width:22%'>Committee &amp; Room</th><th style='width:18%'>Linked Bills</th><th style='width:24%'>Action / Prep Needed</th><th style='width:20%'>Who Is Covering</th></tr></thead>" +
      "<tbody>" + hearingsRowsHtml + "</tbody>" +
      "</table></div></div>";

    stage.querySelectorAll("[data-brief-prompt]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.briefingQuery = "";
        state.briefingTopicKey = btn.getAttribute("data-brief-prompt");
        renderStateBriefing();
      });
    });
    const form = document.getElementById("askSessionForm");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        state.briefingQuery = document.getElementById("askSessionInput").value.trim();
        renderStateBriefing();
      });
    }
    const btnClr = document.getElementById("btnClearAskQuery");
    if (btnClr) {
      btnClr.addEventListener("click", function () {
        state.briefingQuery = "";
        renderStateBriefing();
      });
    }
    const btnCopyB = document.getElementById("btnCopyBriefing");
    if (btnCopyB) {
      btnCopyB.addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(brief.plain);
        showToast("Copied cited LUPE TX 90R briefing to clipboard.");
      });
    }
    stage.querySelectorAll("[data-brief-bill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openBillDrawer(btn.getAttribute("data-brief-bill"));
      });
    });
    stage.querySelectorAll("[data-hearing-cov]").forEach(function (sel) {
      sel.addEventListener("change", function () {
        const map = loadTxHearingCoverage();
        map[sel.getAttribute("data-hearing-cov")] = sel.value;
        saveTxHearingCoverage(map);
        showToast(sel.value ? "Assigned hearing coverage to " + sel.value : "Cleared hearing coverage.");
      });
    });
    stage.querySelectorAll("[data-del-hearing]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const hid = btn.getAttribute("data-del-hearing");
        saveTxCustomHearings(loadTxCustomHearings().filter(function (x) { return x.id !== hid; }));
        renderStateBriefing();
        showToast("Removed custom hearing notice.");
      });
    });
    const btnLogH = document.getElementById("btnLogNewHearing");
    if (btnLogH) btnLogH.addEventListener("click", openNewTxHearingModal);
  }

  const VIEW_META = {
    radar: {
      heading: "Texas 90th Legislature (90R) State Priority Docket",
      sub: "Strictly Texas State legislation, The Pueblo Agenda, Pop-Up emergent bills, and 89R carryover/enacted benchmarks.",
    },
    pueblo: {
      heading: "THE PUEBLO AGENDA — 90th Texas Legislative Session (La Unión del Pueblo Entero)",
      sub: "Divest from Harm, Invest in El Pueblo: All 7 chapters, 27 legislative recommendations, 11 OLS reinvestment priorities, and 6 defensive red lines.",
    },
    amendments: {
      heading: "Prior Texas Bills to Amend & TLC 90R Statutory Redlines",
      sub: "Diagnoses gaps in prior 88R/89R/90R bills with ready-to-file Texas Legislative Council redline language and 1-click legislator pitches.",
    },
    champions: {
      heading: "TX Policy Champions & Gap Analysis Matrix (90th Legislature)",
      sub: "#1 Primary Author, #2 Senate/House Companion, #3 Committee/Crossover Gatekeeper, and Gap Diagnosis across every State priority.",
    },
    legal: {
      heading: "TxILC-Style Automated Legal & 287(g) Enforcement Tracker",
      sub: "5th Circuit & Texas constitutional litigation dockets (SB 4, FIEL v. Paxton, Dream Act, SB 1) plus 14-county Sheriff 287(g) rapid-response monitor.",
    },
    drafter: {
      heading: "Texas 90R TLC Statutory Bill & GAA Budget Rider Generator",
      sub: "Draft Texas Legislative Council (TLC 90R) bills, GAA budget riders, LBB fiscal memos, and bilingual Capitol witness cards.",
    },
    cumbres: {
      heading: "Official LUPE Cumbre de Miembros & Cumbre de Colonias Resolutions (2026 · 2024 · 2022)",
      sub: "All 26 member-voted Cumbre resolutions posted on lupenet.org—from neighborhood Juntas Caseras to Austin 90R action.",
    },
    delegation: {
      heading: "Rio Grande Valley 2027 Texas State Delegation Whip Board",
      sub: "RGV Texas Senators & Texas House Representatives with 1-click TLC 90R sponsor packet generation.",
    },
    swarm: {
      heading: "5-Agent Legislative Swarm & SQLite Live-Feed Engine",
      sub: "Autonomous Flash subagent architecture and morning Capitol/Legal CLI refresh pipeline.",
    },
    canvas: {
      heading: "Strategy & Precedent 2D Analysis Canvas (Texas 90R)",
      sub: "Visual node-and-edge mapping connecting tracked TX bills, LBB fiscal gatekeepers, judicial precedents, and custom team notes.",
    },
    briefing: {
      heading: "Ask the Session & Capitol Hearings Coverage Roster",
      sub: "Live cited intelligence briefing engine across all tracked TX dockets plus editable Capitol room coverage assignments.",
    },
  };

  function switchView(viewName) {
    state.view = VALID_VIEWS.includes(viewName) ? viewName : "radar";
    document.querySelectorAll(".nav-btn[data-view]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-view") === state.view);
    });
    document.querySelectorAll(".view-panel").forEach(function (panel) {
      panel.classList.toggle("active", panel.id === "view-" + state.view);
    });
    const meta = VIEW_META[state.view] || VIEW_META.radar;
    document.getElementById("viewHeading").textContent = meta.heading;
    document.getElementById("viewSubtitle").textContent = meta.sub;

    const rail = document.getElementById("leftRail");
    if (rail) rail.classList.remove("mobile-open");

    if (state.view === "canvas") {
      requestAnimationFrame(drawStateCanvasEdges);
    }
    if (state.view === "briefing") {
      renderStateBriefing();
    }

    syncUrlState();
  }

  function exportFilteredCsv() {
    const rows = getFilteredBills();
    const headers = [
      "Jurisdiction",
      "Session",
      "Bill_Number",
      "Agenda_Status",
      "LUPE_Stance",
      "Priority_Pillar",
      "Title",
      "Caption",
      "Author",
      "Committee",
      "Hearing_Date",
      "Assigned_Lead",
      "Status",
      "RGV_Colonia_Impact",
      "Whip_Notes",
      "Source_URL",
    ];
    const csvLines = [headers.join(",")];
    rows.forEach(function (b) {
      const vals = [
        "TX",
        b.session,
        b.bill_number,
        isPopUpBill(b) ? "Pop-Up / Off-Agenda" : "Core Pueblo Agenda",
        b.stance,
        PILLAR_SHORT[b.primary_pillar] || b.primary_pillar,
        b.title,
        b.caption,
        b.author,
        b.committee,
        b.hearing_date || "",
        b.assigned_lead || "",
        b.status,
        b.summary,
        b.whip_notes || "",
        b.source_url,
      ].map(function (v) {
        return '"' + String(v || "").replace(/"/g, '""') + '"';
      });
      csvLines.push(vals.join(","));
    });
    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "LUPE_TX_90R_State_Legislative_Docket.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Exported " + rows.length + " Texas dockets to CSV.");
  }

  function initEvents() {
    const pillarSel = document.getElementById("pillarSelect");
    BUNDLE.pillars.forEach(function (p) {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = PILLAR_SHORT[p.id] || p.name;
      pillarSel.appendChild(opt);
    });
    pillarSel.value = state.pillar;

    document.querySelectorAll(".nav-btn[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchView(btn.getAttribute("data-view"));
      });
    });

    const btnOpenMobile = document.getElementById("btnOpenMobileRail");
    const btnCloseMobile = document.getElementById("btnCloseMobileRail");
    const rail = document.getElementById("leftRail");
    if (btnOpenMobile && rail) {
      btnOpenMobile.addEventListener("click", function () { rail.classList.add("mobile-open"); });
    }
    if (btnCloseMobile && rail) {
      btnCloseMobile.addEventListener("click", function () { rail.classList.remove("mobile-open"); });
    }

    const btnPopupTop = document.getElementById("btnOpenPopupTop");
    if (btnPopupTop) btnPopupTop.addEventListener("click", openPopupBillModal);
    const btnPopupInline = document.getElementById("btnOpenPopupInline");
    if (btnPopupInline) btnPopupInline.addEventListener("click", openPopupBillModal);

    const btnFinderTop = document.getElementById("btnOpenFinderTop");
    if (btnFinderTop) btnFinderTop.addEventListener("click", function () { openFinderDrawer(state.q); });
    const btnFinderInline = document.getElementById("btnOpenFinderInline");
    if (btnFinderInline) btnFinderInline.addEventListener("click", function () { openFinderDrawer(state.q); });

    const inlineKwInp = document.getElementById("inlineKeywordDiscoverInput");
    const btnRunInlineKw = document.getElementById("btnRunInlineKeywordDiscover");
    if (inlineKwInp && btnRunInlineKw) {
      function launchInlineKeywordDiscovery() {
        const kw = inlineKwInp.value.trim();
        openFinderDrawer(kw);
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
        renderRadar();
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

    const btnWatchToggle = document.getElementById("btnToggleWatchlistOnly");
    if (btnWatchToggle) {
      btnWatchToggle.addEventListener("click", function () {
        const activeWl = getActiveWatchlistObj();
        if (!state.watchlistOnly && (activeWl.uids || []).length === 0) {
          showToast("Tap + Track on any bill row (or Discover by Keyword) to add bills to " + activeWl.name + ".");
          return;
        }
        state.watchlistOnly = !state.watchlistOnly;
        updateWatchlistUiBadge();
        syncUrlState();
        renderRadar();
      });
    }

    document.getElementById("btnJumpDrafter").addEventListener("click", function () {
      switchView("drafter");
    });

    document.querySelectorAll("#agendaFilterGroup .f-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-agenda") === state.agendaFilter);
      chip.addEventListener("click", function () {
        state.agendaFilter = chip.getAttribute("data-agenda");
        document.querySelectorAll("#agendaFilterGroup .f-chip").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        syncUrlState();
        renderRadar();
      });
    });

    document.querySelectorAll("#stanceFilterGroup .f-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-stance") === state.stance);
      chip.addEventListener("click", function () {
        state.stance = chip.getAttribute("data-stance");
        document.querySelectorAll("#stanceFilterGroup .f-chip").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        syncUrlState();
        renderRadar();
      });
    });

    pillarSel.addEventListener("change", function () {
      state.pillar = pillarSel.value;
      syncUrlState();
      renderRadar();
    });

    const searchInput = document.getElementById("searchBills");
    searchInput.value = state.q;
    searchInput.addEventListener("input", function () {
      state.q = searchInput.value;
      syncUrlState();
      renderRadar();
    });

    document.getElementById("btnCopyShareUrl").addEventListener("click", function () {
      syncUrlState();
      if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
      showToast("Copied team link (includes filters & Pop-Up bills) to clipboard.");
    });
    document.getElementById("btnExportCsv").addEventListener("click", exportFilteredCsv);

    document.getElementById("drawerBackdrop").addEventListener("click", function () {
      closeBillDrawer();
      closeFinderDrawer();
    });
    const popupBackdrop = document.getElementById("popupModalBackdrop");
    if (popupBackdrop) {
      popupBackdrop.addEventListener("click", function (ev) {
        if (ev.target === popupBackdrop) closePopupBillModal();
      });
    }
    const chBackdrop = document.getElementById("canvasHearingModalBackdrop");
    if (chBackdrop) {
      chBackdrop.addEventListener("click", function (ev) {
        if (ev.target === chBackdrop) closeCanvasHearingModal();
      });
    }
    window.addEventListener("resize", function () {
      if (state.view === "canvas") drawStateCanvasEdges();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (state.selectedBillUid) closeBillDrawer();
        if (state.finderOpen) closeFinderDrawer();
        closePopupBillModal();
        closeCanvasHearingModal();
      }
    });

    document.getElementById("draftTemplate").addEventListener("change", function (e) {
      state.draftTemplateId = e.target.value;
      syncUrlState();
      renderDrafterOutput();
    });
    document.getElementById("draftSponsor").addEventListener("change", function (e) {
      state.draftSponsorId = e.target.value;
      renderDrafterOutput();
    });
    document.getElementById("draftColoniaPreset").addEventListener("change", function (e) {
      state.draftColonia = e.target.value;
      renderDrafterOutput();
    });
    document.getElementById("draftAmount").addEventListener("input", renderDrafterOutput);
    document.getElementById("draftCustomClause").addEventListener("input", renderDrafterOutput);

    document.querySelectorAll(".doc-tab").forEach(function (tabBtn) {
      tabBtn.addEventListener("click", function () {
        state.draftTab = tabBtn.getAttribute("data-doctab");
        document.querySelectorAll(".doc-tab").forEach(function (b) {
          b.classList.toggle("active", b === tabBtn);
        });
        renderDrafterOutput();
      });
    });

    document.getElementById("btnCopyDraft").addEventListener("click", function () {
      const res = getActiveGeneratedText();
      if (navigator.clipboard) navigator.clipboard.writeText(res.plain);
      showToast("Copied " + state.draftTab.toUpperCase() + " draft text to clipboard.");
    });

    document.getElementById("btnDownloadDraft").addEventListener("click", function () {
      const res = getActiveGeneratedText();
      const slug = (res.tmpl ? res.tmpl.template_id : "lupe_tx90r") + "_" + state.draftTab + ".md";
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

  // Boot State Workbench
  readUrlState();
  initClocks();
  populateDrafterSelects();
  initEvents();
  renderRadar();
  renderPuebloAgenda();
  renderStateAmendments();
  renderStateChampions();
  renderStateLegal();
  renderCumbresArchive();
  renderDrafterOutput();
  renderDelegation();
  renderSwarm();
  renderStateCanvas();
  renderStateBriefing();
  switchView(state.view);
  if (state.selectedBillUid) {
    openBillDrawer(state.selectedBillUid);
  }
  if (state.finderOpen) {
    openFinderDrawer(state.q);
  }
})();
