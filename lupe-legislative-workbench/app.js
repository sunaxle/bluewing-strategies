/*
 * LUPE Legislative Workbench & Statutory Bill Generator (90th TX Session & 120th U.S. Congress)
 * Anti-Slop Policy Workbench Controller — Zero External Dependencies
 */
(function () {
  "use strict";

  const BUNDLE = window.LUPE_LEGISLATIVE_BUNDLE || {
    meta: { counts: {}, last_synced_utc: "2026-12-27T15:30:00Z" },
    pillars: [],
    delegation: [],
    bills: [],
    templates: [],
    alerts: [],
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

  const DISCOVERY_CATALOG = window.LUPE_DISCOVERY_CATALOG || [];
  const LS_WATCHLIST_KEY = "lupe_tracked_watchlist_v1";
  const LS_CUSTOM_BILLS_KEY = "lupe_custom_tracked_bills_v1";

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

  function loadCustomBills() {
    try {
      const raw = window.localStorage ? window.localStorage.getItem(LS_CUSTOM_BILLS_KEY) : null;
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveCustomBills(list) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(LS_CUSTOM_BILLS_KEY, JSON.stringify(list));
      }
    } catch (_) {}
  }

  // Merge any persisted user-added bills into BUNDLE.bills at startup
  const persistedCustomBills = loadCustomBills();
  persistedCustomBills.forEach(function (cb) {
    if (cb && cb.bill_uid && !BUNDLE.bills.some(function (b) { return b.bill_uid === cb.bill_uid; })) {
      BUNDLE.bills.unshift(cb);
    }
  });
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

  // Short readable labels for the 8 Pueblo Agenda / Cumbre Priority Pillars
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

  // Map pillar IDs to best default drafting template per chamber
  const PILLAR_DEFAULT_TEMPLATE = {
    TX: {
      luz_para_todos_streetlights_subdivision: "tlc-pueblo-colonia-hydrants-subdivision",
      colonia_drainage_flood_mitigation: "tlc-colonia-edap-fif-waiver",
      broadband_digital_inclusion: "tlc-pueblo-dream-plyler-cdl-licensure",
      immigrant_rights_border_accountability: "tlc-pueblo-imm-omnibus-repeal",
      worker_rights_heat_protections: "tlc-pueblo-18-minimum-wage-utility",
      healthcare_medicaid_community_health: "tlc-pueblo-rgv-hospital-hhsc-rider",
      housing_contract_for_deed_voting_language_access: "tlc-pueblo-voting-sb1-2030-census",
      lgbtq_equality_dignity: "tlc-pueblo-lgbtq-equality-repeal",
    },
    DC: {
      luz_para_todos_streetlights_subdivision: "DC-1",
      colonia_drainage_flood_mitigation: "DC-2",
      broadband_digital_inclusion: "DC-1",
      immigrant_rights_border_accountability: "DC-3",
      worker_rights_heat_protections: "DC-4",
      healthcare_medicaid_community_health: "DC-3",
      housing_contract_for_deed_voting_language_access: "DC-1",
    },
  };

  // Application State
  const state = {
    view: "radar",
    puebloChapter: "ALL",
    cumbreYear: "2026",
    jur: "ALL",
    stance: "ALL",
    pillar: "ALL",
    q: "",
    watchlistOnly: false,
    finderOpen: false,
    selectedBillUid: null,
    draftJur: "TX",
    draftTemplateId: "tlc-luz-para-todos-streetlights",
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
    }, 2600);
  }

  // URL Search Params Sync
  function readUrlState() {
    const sp = new URLSearchParams(window.location.search);
    if (sp.get("view") && ["radar", "pueblo", "cumbres", "drafter", "delegation", "swarm"].includes(sp.get("view"))) {
      state.view = sp.get("view");
    }
    if (sp.get("pch")) {
      state.puebloChapter = sp.get("pch");
    }
    if (sp.get("cumbre") && ["2026", "2024", "2022"].includes(sp.get("cumbre"))) {
      state.cumbreYear = sp.get("cumbre");
    }
    if (sp.get("jur") && ["ALL", "TX", "DC"].includes(sp.get("jur"))) {
      state.jur = sp.get("jur");
    }
    if (sp.get("stance") && ["ALL", "Support", "Amend", "Oppose"].includes(sp.get("stance"))) {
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
    if (sp.get("finder") === "1") {
      state.finderOpen = true;
    }
    if (sp.get("tmpl")) {
      const found = BUNDLE.templates.find(function (t) {
        return t.template_id === sp.get("tmpl");
      });
      if (found) {
        state.draftJur = found.jurisdiction;
        state.draftTemplateId = found.template_id;
      }
    }
  }

  function syncUrlState() {
    const sp = new URLSearchParams();
    if (state.view !== "radar") sp.set("view", state.view);
    if (state.view === "cumbres" && state.cumbreYear !== "2026") sp.set("cumbre", state.cumbreYear);
    if (state.jur !== "ALL") sp.set("jur", state.jur);
    if (state.stance !== "ALL") sp.set("stance", state.stance);
    if (state.pillar !== "ALL") sp.set("pillar", state.pillar);
    if (state.q.trim()) sp.set("q", state.q.trim());
    if (state.watchlistOnly) sp.set("watchlist", "1");
    if (watchlistSet.size > 0) sp.set("watch", Array.from(watchlistSet).slice(0, 25).join(","));
    if (state.view === "drafter" && state.draftTemplateId) sp.set("tmpl", state.draftTemplateId);
    const qs = sp.toString();
    const nextUrl = window.location.pathname + (qs ? "?" + qs : "");
    try {
      window.history.replaceState(null, "", nextUrl);
    } catch (_) {
      // file:// environments ignore replaceState restrictions gracefully
    }
  }

  // Session Countdown Calculation
  function initClocks() {
    const now = new Date();
    // Anchor reference date cleanly so Dec 2026 -> 2027 countdowns are exact
    const filingCutoff = new Date("2027-03-12T17:00:00-06:00");
    const txOpen = new Date("2027-01-12T12:00:00-06:00");
    const dcOpen = new Date("2027-01-03T12:00:00-05:00");

    const daysToCutoff = Math.max(0, Math.ceil((filingCutoff - now) / 86400000));
    const daysToTxOpen = Math.ceil((txOpen - now) / 86400000);
    const daysToDcOpen = Math.ceil((dcOpen - now) / 86400000);

    const elDeadline = document.getElementById("mDaysToDeadline");
    if (elDeadline) elDeadline.textContent = daysToCutoff + "d";

    const elTx = document.getElementById("clockTxOpen");
    if (elTx) {
      elTx.textContent = daysToTxOpen > 0 ? "Jan 12 (" + daysToTxOpen + "d)" : "In Session";
    }
    const elDc = document.getElementById("clockDc");
    if (elDc) {
      elDc.textContent = daysToDcOpen > 0 ? "Jan 3 (" + daysToDcOpen + "d)" : "In Session";
    }

    document.getElementById("navCountBills").textContent = String(BUNDLE.bills.length);
    document.getElementById("navCountTemplates").textContent = String(BUNDLE.templates.length);
    document.getElementById("navCountDelegation").textContent = String(BUNDLE.delegation.length);
  }

  function getFilteredBills() {
    const qLow = state.q.trim().toLowerCase();
    return BUNDLE.bills.filter(function (b) {
      if (state.watchlistOnly && !watchlistSet.has(b.bill_uid)) return false;
      if (state.jur !== "ALL" && b.jurisdiction !== state.jur) return false;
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
    if (stance === "Support") {
      return '<span class="stance-tag stance-Support">▲ Support</span>';
    }
    if (stance === "Oppose") {
      return '<span class="stance-tag stance-Oppose">▼ Oppose</span>';
    }
    return '<span class="stance-tag stance-Amend">◆ Amend / Watch</span>';
  }

  function classifyStageBucket(b) {
    const st = ((b.session || "") + " " + (b.status || "")).toLowerCase();
    if (b.jurisdiction === "TX" && b.session === "90R") {
      return "TX 90R Pre-Filed Bills (Nov–Dec 2026)";
    }
    if (b.jurisdiction === "DC" && (st.includes("rule") || st.includes("cfr") || st.includes("nprm") || st.includes("court"))) {
      return "Federal Rulemakings & Reinstated Grant NOFOs";
    }
    if (b.jurisdiction === "DC") {
      return "Federal 119th/120th Bills & FY27–28 Appropriations";
    }
    if (st.includes("enacted")) {
      return "TX 89R Enacted Implementation & Budget Watch";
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
          '" title="Click to filter bills tied to Cumbre 2026 Priority #' +
          r.rank +
          '">' +
          "<span>#" +
          r.rank +
          " " +
          escHtml(shortTitle) +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    el.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">' +
      '<div style="max-width:760px;">' +
      '<div class="brand-kicker" style="font-size:10.3px;">★ Official 90th Texas Session Platform · THE PUEBLO AGENDA ("Divest from Harm, Invest in El Pueblo") + 2026 Cumbre Yellow-Ballot Vote</div>' +
      '<div style="font-family:var(--serif);font-size:21px;line-height:1.16;margin:3px 0;">7 Pueblo Agenda Chapters · 27 Legislative Demands · 11 OLS-Divestment Budget Priorities · 6 Defensive Red Lines</div>' +
      '<div style="font-size:12px;color:var(--ink-2);font-style:italic;">' +
      escHtml(s2026.quote_en) +
      "</div>" +
      "</div>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
      '<button class="btn primary" id="btnOpenPuebloTab" type="button">★ Open Full Pueblo Agenda (90R) →</button>' +
      '<button class="btn" id="btnOpenCumbresTab" type="button">26 Cumbre Resolutions (lupenet.org) →</button>' +
      "</div>" +
      "</div>" +
      '<div class="yellow-ballot-strip">' +
      chipsHtml +
      "</div>";

    const openPuebloBtn = document.getElementById("btnOpenPuebloTab");
    if (openPuebloBtn) {
      openPuebloBtn.addEventListener("click", function () {
        switchView("pueblo");
      });
    }

    const openBtn = document.getElementById("btnOpenCumbresTab");
    if (openBtn) {
      openBtn.addEventListener("click", function () {
        switchView("cumbres");
      });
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
          '<button type="button" class="btn" data-pueblo-bills="' + escHtml(ch.mapped_pillar) + '">View ' + billCount + " Tracked Bills →</button>" +
          '<button type="button" class="btn primary" data-pueblo-draft="' + escHtml(ch.default_template_id) + '">+ Draft Lead 90R Bill →</button>' +
          "</div>" +
          "</div>" +
          '<p style="font-size:12.8px;color:var(--ink-2);line-height:1.52;margin:10px 0 6px 0;">' + escHtml(ch.narrative) + "</p>" +
          '<div class="pueblo-two-col">' +
          "<div>" +
          '<div class="brand-kicker" style="color:var(--ink);margin-bottom:4px;">Legislative Policy Recommendations (' + (ch.policy_recommendations || []).length + ")</div>" +
          recsHtml +
          "</div>" +
          "<div>" +
          budgetHtml +
          "</div>" +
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
      '<div class="pueblo-manifesto-box">' +
      '<div class="num" style="font-size:10.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#F07160;">' +
      escHtml(PUEBLO.title + " · 90TH TEXAS LEGISLATIVE SESSION") +
      "</div>" +
      '<h2 style="font-family:var(--serif);font-size:30px;margin:4px 0 6px 0;color:#FFFFFF;font-weight:400;">Divest from Harm, Invest in El Pueblo</h2>' +
      '<div style="font-size:12.8px;line-height:1.55;color:#E6E2D8;max-width:980px;">' +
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
      '<div class="redline-grid">' +
      redLinesHtml +
      "</div>" +
      "</div>" +
      '<div style="margin-top:22px;padding:14px 18px;border:1px solid var(--ink);background:var(--bg-elev);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">' +
      "<div>" +
      '<div class="brand-kicker">Contact LUPE Legislative &amp; Civic Team</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:18px;margin-top:6px;">' +
      contactsHtml +
      "</div>" +
      "</div>" +
      '<a class="btn primary" href="https://lupenet.org" target="_blank" rel="noopener noreferrer">lupenet.org ↗</a>' +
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
        loadTemplateIntoDrafter("TX", btn.getAttribute("data-pueblo-draft"), null, "bill");
      });
    });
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
          '<span class="cumbre-tag-inline" style="margin-top:0;">★ ' + escHtml(r.code) + "</span>" +
          '<span class="num" style="font-size:11px;color:var(--ink-muted);">' + billCount + " Tracked TX/DC Bills</span>" +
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
          '<button class="btn primary" data-cumbre-filter="' + escHtml(r.linked_pillar) + '" type="button">Filter ' + billCount + " Bills →</button>" +
          '<button class="btn teal" data-cumbre-draft="' + escHtml(r.linked_pillar) + '" type="button">Draft Bill / Testimony →</button>' +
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
          "<td>" +
          '<a class="btn" href="' + escHtml(c.url_en) + '" target="_blank" rel="noopener noreferrer">lupenet.org Page ↗</a>' +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    stage.innerHTML =
      '<div class="cumbre-process-strip">' +
      procHtml +
      "</div>" +
      '<div style="background:#FFFDF6;border:1.5px solid var(--ink);padding:14px 18px;margin-bottom:14px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">' +
      '<div class="chip-group">' +
      yearTabsHtml +
      "</div>" +
      '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
      '<a class="btn" href="' + escHtml(activeSummit.hub_url_en) + '" target="_blank" rel="noopener noreferrer">Official ' + escHtml(activeSummit.year) + " Cumbre Post (EN) ↗</a>" +
      '<a class="btn" href="' + escHtml(activeSummit.hub_url_es) + '" target="_blank" rel="noopener noreferrer">Publicación Oficial ' + escHtml(activeSummit.year) + " (ES) ↗</a>" +
      "</div>" +
      "</div>" +
      '<h2 style="font-family:var(--serif);font-size:24px;margin:2px 0;">' + escHtml(activeSummit.name_en) + "</h2>" +
      '<div class="num" style="font-size:11.5px;color:var(--ink-2);margin-bottom:6px;">Held ' +
      escHtml(activeSummit.date_held) +
      " · " +
      escHtml(activeSummit.location) +
      " · " +
      escHtml(activeSummit.attendance) +
      "</div>" +
      '<div style="font-size:12.6px;font-style:italic;color:var(--ink);">' + escHtml(activeSummit.quote_en) + "</div>" +
      '<div style="font-size:12px;font-style:italic;color:var(--ink-muted);margin-top:2px;">' + escHtml(activeSummit.quote_es) + "</div>" +
      "</div>" +
      '<div class="cumbre-res-grid">' +
      cardsHtml +
      "</div>" +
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
        const tmpl = (PILLAR_DEFAULT_TEMPLATE.TX && PILLAR_DEFAULT_TEMPLATE.TX[pid]) || "tlc-luz-para-todos-streetlights";
        loadTemplateIntoDrafter("TX", tmpl, null, "bill");
      });
    });
  }

  function updateWatchlistUiBadge() {
    const lbl = document.getElementById("watchlistCountLabel");
    if (lbl) lbl.textContent = String(watchlistSet.size);
    const btn = document.getElementById("btnToggleWatchlistOnly");
    if (btn) {
      btn.classList.toggle("watchlist-active", state.watchlistOnly);
    }
    document.getElementById("navCountBills").textContent = String(BUNDLE.bills.length);
  }

  function toggleBillWatchlist(uid, silent) {
    if (!uid) return;
    if (watchlistSet.has(uid)) {
      watchlistSet.delete(uid);
      if (!silent) showToast("Removed bill from ★ My Watchlist.");
    } else {
      watchlistSet.add(uid);
      if (!silent) showToast("★ Saved bill to My Tracked Watchlist!");
    }
    saveWatchlistSet(watchlistSet);
    updateWatchlistUiBadge();
    syncUrlState();
    renderRadar();
  }

  function autoDetectPillarFromText(txt) {
    const low = String(txt || "").toLowerCase();
    if (low.includes("light") || low.includes("alumbrado") || low.includes("280.003") || low.includes("subdivision")) {
      return "luz_para_todos_streetlights_subdivision";
    }
    if (low.includes("drain") || low.includes("flood") || low.includes("water") || low.includes("edap") || low.includes("sewer")) {
      return "colonia_drainage_flood_mitigation";
    }
    if (low.includes("broadband") || low.includes("internet") || low.includes("bead") || low.includes("fiber")) {
      return "broadband_digital_inclusion";
    }
    if (low.includes("heat") || low.includes("osha") || low.includes("wage") || low.includes("worker") || low.includes("2127") || low.includes("labor")) {
      return "worker_rights_heat_protections";
    }
    if (low.includes("medicaid") || low.includes("health") || low.includes("clinic") || low.includes("fqhc") || low.includes("snap") || low.includes("hospital")) {
      return "healthcare_medicaid_community_health";
    }
    if (low.includes("vot") || low.includes("ballot") || low.includes("election") || low.includes("contract") || low.includes("deed") || low.includes("bilingual") || low.includes("school")) {
      return "housing_contract_for_deed_voting_language_access";
    }
    if (low.includes("immigra") || low.includes("border") || low.includes("287") || low.includes("ice") || low.includes("cbp") || low.includes("asylum") || low.includes("dream") || low.includes("driver") || low.includes("bracero") || low.includes("h-2a")) {
      return "immigrant_rights_border_accountability";
    }
    return "luz_para_todos_streetlights_subdivision";
  }

  function resolveBillNumberUrls(inputStr) {
    const s = String(inputStr || "").trim();
    if (!s) return null;
    // Detect TX bill pattern: HB 151, H.B. 151, SB 61, HJR 21, SJR 5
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
    // Detect Federal bill pattern: H.R. 4367, HR 4498, S. 3348, S 2260
    const dcMatch = s.match(/^(H\.?\s*R\.?|S\.?|H\.?\s*J\.?\s*RES\.?|S\.?\s*J\.?\s*RES\.?)\s*(\d+)$/i);
    if (dcMatch) {
      const rawPref = dcMatch[1].replace(/[\.\s]/g, "").toUpperCase();
      const num = dcMatch[2];
      const isSenate = rawPref.startsWith("S");
      const formatted = (isSenate ? "S. " : "H.R. ") + num;
      const slugType = isSenate ? "senate-bill" : "house-bill";
      return {
        jurisdiction: "DC",
        session: "119th/120th",
        formatted: formatted,
        historyUrl: "https://www.congress.gov/bill/119th-congress/" + slugType + "/" + num,
        search120Url: "https://www.congress.gov/search?q=" + encodeURIComponent(JSON.stringify({ source: "legislation", search: formatted })),
      };
    }
    return null;
  }

  function addNewBillToDocket(record) {
    const jur = record.jurisdiction === "DC" ? "DC" : "TX";
    const sess = record.session || (jur === "TX" ? "90R" : "120th");
    const bnum = (record.bill_number || "CUSTOM-1").trim();
    const uid = "custom_" + jur.toLowerCase() + "_" + bnum.replace(/[^A-Za-z0-9]+/g, "_").toLowerCase();

    const existing = BUNDLE.bills.find(function (b) {
      return b.bill_uid === uid || (b.jurisdiction === jur && b.bill_number.toUpperCase() === bnum.toUpperCase());
    });
    if (existing) {
      watchlistSet.add(existing.bill_uid);
      saveWatchlistSet(watchlistSet);
      updateWatchlistUiBadge();
      closeFinderDrawer();
      showToast("★ " + existing.bill_number + " is now starred in My Watchlist!");
      renderRadar();
      return;
    }

    const resolved = resolveBillNumberUrls(bnum);
    const defaultUrl = resolved
      ? resolved.historyUrl
      : jur === "TX"
      ? "https://capitol.texas.gov/Search/TextSearch.aspx"
      : "https://www.congress.gov/";

    const newBill = {
      bill_uid: uid,
      jurisdiction: jur,
      session: sess,
      bill_number: bnum,
      title: record.title || bnum,
      caption: record.caption || record.title || bnum,
      summary: record.summary || record.caption || "Added by LUPE legislative team for active tracking.",
      author: record.author || "Tracked Docket",
      status: record.status || (jur === "TX" ? "90R Tracked Filing" : "Federal Tracked Docket"),
      last_action: "Added to LUPE Tracked Watchlist",
      last_action_date: new Date().toISOString().slice(0, 10),
      committee: record.committee || "Pending Committee Referral",
      hearing_date: "",
      primary_pillar: record.primary_pillar || autoDetectPillarFromText((record.title || "") + " " + (record.summary || "")),
      relevance_score: 90,
      stance: record.stance || "Amend",
      urgent_flag: true,
      threat_flag: record.stance === "Oppose",
      flag_reasons: [],
      matched_keywords: [],
      matched_statutes: [],
      source: "team_custom",
      source_url: record.source_url || defaultUrl,
      is_custom: true,
      raw: { action_needed: "Review bill text on official docket, assign committee lead, and set LUPE whip position." },
    };

    BUNDLE.bills.unshift(newBill);
    const savedCustom = loadCustomBills();
    savedCustom.unshift(newBill);
    saveCustomBills(savedCustom);

    watchlistSet.add(newBill.bill_uid);
    saveWatchlistSet(watchlistSet);
    updateWatchlistUiBadge();

    state.jur = "ALL";
    state.stance = "ALL";
    state.pillar = "ALL";
    state.q = "";
    document.getElementById("searchBills").value = "";
    document.getElementById("pillarSelect").value = "ALL";

    closeFinderDrawer();
    switchView("radar");
    renderRadar();
    showToast("✓ Added & starred " + newBill.bill_number + " on the LUPE Tracker!");
  }

  // Render View 1: Radar Metrics, Charts & Table
  function renderRadar() {
    updateWatchlistUiBadge();
    renderCumbreHeroRibbon();
    const filtered = getFilteredBills();
    const totalAll = BUNDLE.bills.length;
    const txCount = filtered.filter(function (b) { return b.jurisdiction === "TX"; }).length;
    const dcCount = filtered.filter(function (b) { return b.jurisdiction === "DC"; }).length;
    const supCount = filtered.filter(function (b) { return b.stance === "Support"; }).length;
    const oppThreatCount = filtered.filter(function (b) { return b.stance === "Oppose" || b.threat_flag; }).length;

    document.getElementById("mTotalBills").textContent =
      filtered.length === totalAll ? String(totalAll) : filtered.length + " / " + totalAll;
    document.getElementById("mJurisdictionSplit").textContent =
      txCount + " Texas (90R/89R) · " + dcCount + " Federal (119th/120th)";
    document.getElementById("mSupportCount").textContent = String(supCount);
    document.getElementById("mOpposeCount").textContent = String(oppThreatCount);

    // 1. 7-Pillar Stacked Horizontal Bar Chart
    const scopeForPillars = BUNDLE.bills.filter(function (b) {
      if (state.jur !== "ALL" && b.jurisdiction !== state.jur) return false;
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
        amd: pBills.filter(function (b) { return b.stance === "Amend"; }).length,
        opp: pBills.filter(function (b) { return b.stance === "Oppose"; }).length,
      };
    });

    const chartHtml = pillarRows
      .map(function (row) {
        const isAct = state.pillar === row.pillar.id;
        const wSup = ((row.sup / maxPillarCount) * 100).toFixed(1);
        const wAmd = ((row.amd / maxPillarCount) * 100).toFixed(1);
        const wOpp = ((row.opp / maxPillarCount) * 100).toFixed(1);
        const shortName = PILLAR_SHORT[row.pillar.id] || row.pillar.name;
        return (
          '<div class="pillar-bar-row' +
          (isAct ? " active-pillar" : "") +
          '" data-pillar-click="' +
          escHtml(row.pillar.id) +
          '" title="Click to filter by ' +
          escHtml(row.pillar.name) +
          '">' +
          '<div class="p-name">' +
          escHtml(shortName) +
          "</div>" +
          '<div class="stacked-track">' +
          '<div class="seg-support" style="width:' + wSup + '%"></div>' +
          '<div class="seg-amend" style="width:' + wAmd + '%"></div>' +
          '<div class="seg-oppose" style="width:' + wOpp + '%"></div>' +
          "</div>" +
          '<div class="p-counts">' +
          row.total +
          " (" +
          row.sup +
          "▲)</div>" +
          "</div>"
        );
      })
      .join("");
    document.getElementById("pillarChartStage").innerHTML = chartHtml;

    // Bind pillar row clicks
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
      "Federal 119th/120th Bills & FY27–28 Appropriations",
      "TX 89R Enacted Implementation & Budget Watch",
      "Federal Rulemakings & Reinstated Grant NOFOs",
      "TX 89R Carryover Benchmarks & Threat Watch",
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
          '<div style="font-size:11.8px;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="' +
          escHtml(label) +
          '">' +
          escHtml(label) +
          "</div>" +
          '<div class="stacked-track"><div style="width:' +
          pct +
          '%;background:var(--ink);height:100%;"></div></div>' +
          '<div class="p-counts">' +
          c +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    // 3. Dominant Legislative Table
    const tbody = document.getElementById("billTableBody");
    if (!filtered.length) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="padding:24px;text-align:center;color:var(--ink-muted);">No tracked bills match the current filter combination. Click "All Chambers" or clear the search box to restore all 35 dockets.</td></tr>';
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
        return (
          '<tr data-bill-uid="' +
          escHtml(b.bill_uid) +
          '" class="' +
          (isSel ? "selected-row" : "") +
          '">' +
          "<td>" +
          '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin-bottom:3px;">' +
          '<span class="jur-badge jur-' +
          escHtml(b.jurisdiction) +
          '">' +
          escHtml(b.jurisdiction) +
          "</span>" +
          '<span class="num" style="font-size:10.5px;color:var(--ink-muted);">' +
          escHtml(b.session) +
          "</span>" +
          "</div>" +
          '<div class="bill-code" style="font-weight:700;font-size:12.5px;color:var(--ink);">' +
          escHtml(b.bill_number) +
          (b.is_custom || b.source === "team_custom" ? '<span class="custom-badge">TEAM</span>' : "") +
          "</div>" +
          '<button type="button" class="watch-star-btn' +
          (watchlistSet.has(b.bill_uid) ? " watching" : "") +
          '" data-watch-toggle="' +
          escHtml(b.bill_uid) +
          '" title="Save to My Tracked Watchlist">' +
          (watchlistSet.has(b.bill_uid) ? "★ Tracking" : "☆ Track") +
          "</button>" +
          "</td>" +
          "<td>" +
          stanceBadgeHtml(b.stance) +
          (b.urgent_flag
            ? '<div class="num" style="font-size:10px;color:var(--urgent-fg);margin-top:4px;font-weight:700;">● PRIORITY TIER</div>'
            : "") +
          "</td>" +
          '<td style="font-size:12px;font-weight:600;color:var(--ink-2);">' +
          "<div>" + escHtml(shortPillar) + "</div>" +
          (cBadge
            ? '<div class="cumbre-tag-inline">★ ' + escHtml(cBadge.tag) + "</div>"
            : "") +
          "</td>" +
          "<td>" +
          '<div style="font-size:12.6px;line-height:1.4;margin-bottom:4px;">' +
          displayTitle +
          "</div>" +
          '<div style="font-size:11.8px;color:var(--ink-muted);line-height:1.38;">' +
          escHtml(b.summary.slice(0, 210)) +
          (b.summary.length > 210 ? "…" : "") +
          "</div>" +
          "</td>" +
          "<td>" +
          '<div style="font-weight:600;font-size:12px;">' +
          escHtml(b.author || "Committee / Agency Docket") +
          "</div>" +
          '<div style="font-size:11.3px;color:var(--ink-muted);margin-top:2px;">' +
          escHtml(b.committee || "Pending Referral") +
          "</div>" +
          "</td>" +
          "<td>" +
          '<div class="num" style="font-size:11.2px;font-weight:600;color:var(--ink);">' +
          escHtml(b.status.slice(0, 56)) +
          (b.status.length > 56 ? "…" : "") +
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

  // Slide-Over Right Context Drawer
  function openBillDrawer(uid) {
    const bill = BUNDLE.bills.find(function (b) { return b.bill_uid === uid; });
    if (!bill) return;
    state.selectedBillUid = uid;
    renderRadar();

    const raw = bill.raw || {};
    const pillar = pillarById[bill.primary_pillar] || { name: bill.primary_pillar, name_es: "" };
    const cBadge = (CUMBRES.pillar_to_cumbre_badge && CUMBRES.pillar_to_cumbre_badge[bill.primary_pillar]) || null;
    const noteKey = "lupe_note_" + bill.bill_uid;
    const savedNote = window.localStorage ? window.localStorage.getItem(noteKey) || "" : "";

    const statutes =
      raw.statutory_citations ||
      (bill.matched_statutes && bill.matched_statutes.length ? bill.matched_statutes : []);
    const coauthors = raw.rvg_coauthors || raw.sponsors || [];
    const levers =
      raw.action_levers ||
      (raw.action_needed ? [raw.action_needed] : bill.last_action ? [bill.last_action] : []);

    const drawer = document.getElementById("billDrawer");
    drawer.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1.5px solid var(--ink);padding-bottom:12px;">' +
      "<div>" +
      '<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px;">' +
      '<span class="jur-badge jur-' + escHtml(bill.jurisdiction) + '">' + escHtml(bill.jurisdiction) + " · " + escHtml(bill.session) + "</span>" +
      stanceBadgeHtml(bill.stance) +
      "</div>" +
      '<h2 style="font-family:var(--serif);font-size:24px;margin:0;line-height:1.12;">' +
      escHtml(bill.bill_number) +
      (bill.title && bill.title !== bill.bill_number && bill.title !== bill.caption ? " — " + escHtml(bill.title) : "") +
      "</h2>" +
      "</div>" +
      '<button class="btn" id="btnCloseDrawer" type="button">✕ Close</button>' +
      "</div>" +
      '<div class="drawer-kicker">Priority Pillar &amp; Official Cumbre Mandate (lupenet.org)</div>' +
      '<div style="font-weight:700;font-size:13px;">' + escHtml(pillar.name) + "</div>" +
      (pillar.name_es ? '<div style="font-size:12px;color:var(--ink-muted);font-style:italic;">' + escHtml(pillar.name_es) + "</div>" : "") +
      (cBadge
        ? '<div style="margin-top:5px;"><span class="cumbre-tag-inline">★ ' +
          escHtml(cBadge.tag) +
          '</span> <a href="' +
          escHtml(cBadge.res2024_url || cBadge.url) +
          '" target="_blank" rel="noopener noreferrer" class="num" style="font-size:11px;color:var(--lupe-red);margin-left:6px;">Read Cumbre Resolution on lupenet.org ↗</a></div>'
        : "") +
      '<div class="drawer-kicker">Official Caption / Scope</div>' +
      '<div style="font-size:13px;line-height:1.5;">' + escHtml(bill.caption) + "</div>" +
      '<div class="drawer-kicker">RGV Colonia &amp; Working-Family Impact</div>' +
      '<div style="font-size:13px;line-height:1.52;background:var(--bg-rail);padding:10px 12px;border-left:3px solid var(--lupe-red);">' +
      escHtml(bill.summary) +
      "</div>" +
      '<div class="drawer-kicker">Primary Author, Committee &amp; Co-Sponsors</div>' +
      '<div style="font-size:12.5px;"><strong>Author/Sponsor:</strong> ' + escHtml(bill.author || "Committee Docket") + "</div>" +
      '<div style="font-size:12.5px;margin-top:2px;"><strong>Committee / Agency:</strong> ' + escHtml(bill.committee || "Pending Referral") + "</div>" +
      (coauthors.length
        ? '<div style="font-size:12px;color:var(--ink-2);margin-top:4px;"><strong>Co-Sponsors / Delegation:</strong> ' +
          escHtml(coauthors.join("; ")) +
          "</div>"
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
      (watchlistSet.has(bill.bill_uid) ? "★ Tracking in Watchlist" : "☆ + Track in My Watchlist") +
      "</button>" +
      '<button class="btn primary" id="btnDrawerToDrafter" type="button">Load Matching Bill / Rider Blueprint →</button>' +
      '<button class="btn teal" id="btnDrawerToTestimony" type="button">Bilingual Witness Card (EN | ES) →</button>' +
      (bill.source_url
        ? '<a class="btn" href="' + escHtml(bill.source_url) + '" target="_blank" rel="noopener noreferrer">Official Docket ↗</a>'
        : "") +
      (bill.is_custom || bill.source === "team_custom"
        ? '<button class="btn" id="btnRemoveCustomBill" type="button" style="color:var(--oppose-fg);border-color:var(--oppose-fg);">Remove Custom Bill</button>'
        : "") +
      "</div>" +
      '<div class="drawer-rule-box">' +
      '<label class="drawer-kicker" for="drawerOrganizerNote" style="display:block;margin-top:0;">Organizer &amp; Lobbyist Field Notes (Saved Locally)</label>' +
      '<textarea id="drawerOrganizerNote" style="width:100%;min-height:68px;border:1px solid var(--rule);padding:8px;font-family:var(--sans);font-size:12.5px;" placeholder="Log committee whip count, witness assignments, or amendment requests...">' +
      escHtml(savedNote) +
      "</textarea>" +
      "</div>";

    document.getElementById("drawerBackdrop").classList.add("open");
    drawer.classList.add("open");

    document.getElementById("btnCloseDrawer").addEventListener("click", closeBillDrawer);
    const btnDW = document.getElementById("btnDrawerWatch");
    if (btnDW) {
      btnDW.addEventListener("click", function () {
        toggleBillWatchlist(bill.bill_uid, false);
        openBillDrawer(bill.bill_uid);
      });
    }
    const btnRem = document.getElementById("btnRemoveCustomBill");
    if (btnRem) {
      btnRem.addEventListener("click", function () {
        BUNDLE.bills = BUNDLE.bills.filter(function (x) { return x.bill_uid !== bill.bill_uid; });
        const remCustom = loadCustomBills().filter(function (x) { return x.bill_uid !== bill.bill_uid; });
        saveCustomBills(remCustom);
        watchlistSet.delete(bill.bill_uid);
        saveWatchlistSet(watchlistSet);
        closeBillDrawer();
        showToast("Removed custom bill from tracker.");
      });
    }
    document.getElementById("drawerOrganizerNote").addEventListener("input", function (e) {
      if (window.localStorage) {
        window.localStorage.setItem(noteKey, e.target.value);
      }
    });
    document.getElementById("btnDrawerToDrafter").addEventListener("click", function () {
      const jur = bill.jurisdiction;
      const map = PILLAR_DEFAULT_TEMPLATE[jur] || {};
      const targetTmpl = map[bill.primary_pillar] || (jur === "TX" ? "tlc-luz-para-todos-streetlights" : "DC-1");
      closeBillDrawer();
      loadTemplateIntoDrafter(jur, targetTmpl, null, "bill");
    });
    document.getElementById("btnDrawerToTestimony").addEventListener("click", function () {
      const jur = bill.jurisdiction;
      const map = PILLAR_DEFAULT_TEMPLATE[jur] || {};
      const targetTmpl = map[bill.primary_pillar] || (jur === "TX" ? "tlc-luz-para-todos-streetlights" : "DC-1");
      closeBillDrawer();
      loadTemplateIntoDrafter(jur, targetTmpl, null, "testimony");
    });
  }

  function closeBillDrawer() {
    state.selectedBillUid = null;
    document.getElementById("drawerBackdrop").classList.remove("open");
    document.getElementById("billDrawer").classList.remove("open");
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

    fDrawer.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1.5px solid var(--ink);padding-bottom:12px;">' +
      "<div>" +
      '<div class="brand-kicker">Live Bill Lookup &amp; Watchlist Builder</div>' +
      '<h2 style="font-family:var(--serif);font-size:24px;margin:2px 0 0 0;line-height:1.12;">Find &amp; + Track Any TX 90R or D.C. Bill</h2>' +
      '<div style="font-size:11.8px;color:var(--ink-muted);margin-top:3px;">Search by bill number (<code>HB 151</code>, <code>SB 120</code>, <code>H.R. 4367</code>, <code>S. 3348</code>) or keyword (<code>streetlights</code>, <code>drainage</code>, <code>H-2A</code>, <code>asylum</code>, <code>Medicaid</code>).</div>' +
      "</div>" +
      '<button class="btn" id="btnCloseFinder" type="button">✕ Close</button>' +
      "</div>" +
      '<div style="margin-top:12px;display:flex;gap:6px;flex-wrap:wrap;">' +
      '<input id="finderQueryInput" type="search" style="flex:1;min-width:180px;border:1.5px solid var(--ink);padding:8px 10px;font-family:var(--sans);font-size:13px;" placeholder="Type bill # (HB 415, SB 120, H.R. 4367) or topic keyword..." value="' +
      escHtml(prefillQuery || "") +
      '" />' +
      '<button class="btn primary" id="btnRunFedRegLive" type="button">Search Live Dockets</button>' +
      "</div>" +
      '<div id="finderSmartResolver" style="margin-top:10px;"></div>' +
      '<div class="drawer-kicker">Matching Pre-Indexed &amp; Discovery Catalog Bills (1-Tap + Track)</div>' +
      '<div id="finderCatalogResults"></div>' +
      '<div class="drawer-kicker">Live Federal Register Dockets (DHS · USCIS · DOL H-2A · HUD · EPA · OSHA)</div>' +
      '<div id="finderLiveApiResults" style="font-size:12px;color:var(--ink-muted);">Type a keyword above and tap <strong>Search Live Dockets</strong> to query real-time federal rules &amp; notices.</div>' +
      '<div class="drawer-rule-box" style="background:var(--bg-rail);padding:12px 14px;border:1px solid var(--rule);margin-top:16px;">' +
      '<div class="brand-kicker" style="margin-bottom:6px;">+ Quick-Add Any Brand-New TX 90R or D.C. Bill to Dashboard</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">CHAMBER</label>' +
      '<select id="qaJur" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;"><option value="TX">Texas 90R (Austin)</option><option value="DC">Federal 120th (D.C.)</option></select></div>' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">BILL / DOCKET #</label>' +
      '<input id="qaBillNum" type="text" placeholder="e.g. HB 415 or H.R. 5120" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;" /></div>' +
      "</div>" +
      '<div style="margin-bottom:8px;"><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">TITLE OR CAPTION (PASTE FROM CAPITOL.TEXAS.GOV / CONGRESS.GOV)</label>' +
      '<textarea id="qaCaption" style="width:100%;min-height:52px;padding:6px;border:1px solid var(--rule);background:#FFF;font-family:var(--sans);font-size:12.3px;" placeholder="Relating to... (auto-detects LUPE Priority Pillar &amp; Cumbre Resolution as you type)"></textarea></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">AUTHOR / SPONSOR</label>' +
      '<input id="qaAuthor" type="text" placeholder="e.g. Rep. Martinez / Sen. Hinojosa" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;" /></div>' +
      '<div><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">LUPE STANCE</label>' +
      '<select id="qaStance" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;"><option value="Support">▲ Support</option><option value="Amend" selected>◆ Amend / Watch</option><option value="Oppose">▼ Oppose</option></select></div>' +
      "</div>" +
      '<div style="margin-bottom:10px;"><label style="font-family:var(--mono);font-size:10px;font-weight:700;display:block;margin-bottom:3px;">LUPE CUMBRE PILLAR (AUTO-MATCHED)</label>' +
      '<select id="qaPillar" style="width:100%;padding:6px;border:1px solid var(--rule);background:#FFF;">' +
      pillarOpts +
      "</select></div>" +
      '<button class="btn primary" id="btnSaveCustomBill" type="button" style="width:100%;justify-content:center;">+ Save &amp; Track Bill on Dashboard</button>' +
      "</div>";

    document.getElementById("drawerBackdrop").classList.add("open");
    fDrawer.classList.add("open");

    document.getElementById("btnCloseFinder").addEventListener("click", closeFinderDrawer);

    const qInp = document.getElementById("finderQueryInput");
    const qaCaption = document.getElementById("qaCaption");
    const qaPillar = document.getElementById("qaPillar");
    const qaBillNum = document.getElementById("qaBillNum");
    const qaJur = document.getElementById("qaJur");

    qaCaption.addEventListener("input", function () {
      qaPillar.value = autoDetectPillarFromText(qaCaption.value);
    });

    function renderFinderInstantMatches() {
      const q = qInp.value.trim();
      const qLow = q.toLowerCase();
      const resolved = resolveBillNumberUrls(q);
      const smartBox = document.getElementById("finderSmartResolver");

      if (resolved) {
        qaJur.value = resolved.jurisdiction;
        qaBillNum.value = resolved.formatted;
        smartBox.innerHTML =
          '<div style="background:#FFFDF6;border:1.5px solid var(--ink);border-left:4px solid var(--lupe-red);padding:10px 12px;">' +
          '<div class="num" style="font-size:10.5px;font-weight:700;color:var(--lupe-red);">INSTANT OFFICIAL BILL NUMBER DETECTED: ' +
          escHtml(resolved.jurisdiction + " " + resolved.session + " · " + resolved.formatted) +
          "</div>" +
          '<div style="font-size:12px;margin:4px 0 8px 0;">Open official legislative text/history in a new tab, or tap <strong>Quick-Track</strong> to add ' +
          escHtml(resolved.formatted) +
          " straight onto your dashboard:</div>" +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          '<a class="btn" href="' + escHtml(resolved.historyUrl) + '" target="_blank" rel="noopener noreferrer">Official Bill History ↗</a>' +
          (resolved.textUrl
            ? '<a class="btn" href="' + escHtml(resolved.textUrl) + '" target="_blank" rel="noopener noreferrer">90R Bill Text (HTML) ↗</a>'
            : "") +
          (resolved.search120Url
            ? '<a class="btn" href="' + escHtml(resolved.search120Url) + '" target="_blank" rel="noopener noreferrer">Search Congress.gov ↗</a>'
            : "") +
          '<button class="btn primary" id="btnInstantTrackResolved" type="button">+ Quick-Track ' + escHtml(resolved.formatted) + "</button>" +
          "</div></div>";

        const btnInst = document.getElementById("btnInstantTrackResolved");
        if (btnInst) {
          btnInst.addEventListener("click", function () {
            qaBillNum.focus();
            if (!qaCaption.value.trim()) {
              qaCaption.value = resolved.formatted + " — Tracked via Official " + (resolved.jurisdiction === "TX" ? "Texas Legislature Online (90R)" : "Congress.gov") + " lookup.";
            }
            addNewBillToDocket({
              jurisdiction: resolved.jurisdiction,
              session: resolved.session,
              bill_number: resolved.formatted,
              title: qaCaption.value.trim(),
              caption: qaCaption.value.trim(),
              author: document.getElementById("qaAuthor").value.trim(),
              stance: document.getElementById("qaStance").value,
              primary_pillar: qaPillar.value,
              source_url: resolved.historyUrl,
            });
          });
        }
      } else if (q.length >= 2) {
        const congUrl = "https://www.congress.gov/search?q=" + encodeURIComponent(JSON.stringify({ source: "legislation", search: q }));
        smartBox.innerHTML =
          '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:var(--bg-rail);padding:8px 10px;border:1px solid var(--rule);">' +
          '<span class="num" style="font-size:10.5px;font-weight:700;">OFFICIAL PORTAL SEARCH:</span>' +
          '<a class="btn" href="https://capitol.texas.gov/Search/TextSearch.aspx" target="_blank" rel="noopener noreferrer">Texas Capitol 90R Text Search ↗</a>' +
          '<a class="btn" href="' + escHtml(congUrl) + '" target="_blank" rel="noopener noreferrer">Congress.gov "' + escHtml(q) + '" ↗</a>' +
          "</div>";
      } else {
        smartBox.innerHTML = "";
      }

      // Filter Discovery Catalog + Existing Bills
      const catMatches = DISCOVERY_CATALOG.filter(function (item) {
        if (!qLow) return true;
        return (
          (item.bill_number + " " + item.title + " " + item.summary + " " + item.author)
            .toLowerCase()
            .includes(qLow)
        );
      }).slice(0, 6);

      const catBox = document.getElementById("finderCatalogResults");
      if (!catMatches.length) {
        catBox.innerHTML = '<div style="font-size:12px;color:var(--ink-muted);">No pre-indexed companion bills match "' + escHtml(q) + '" — use <strong>Search Live Dockets</strong> or the <strong>Quick-Add</strong> box below!</div>';
      } else {
        catBox.innerHTML = catMatches
          .map(function (item, idx) {
            const alreadyIn = BUNDLE.bills.some(function (b) {
              return b.jurisdiction === item.jurisdiction && b.bill_number.toUpperCase() === item.bill_number.toUpperCase();
            });
            return (
              '<div class="finder-result-card">' +
              '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">' +
              "<div>" +
              '<span class="jur-badge jur-' + escHtml(item.jurisdiction) + '">' + escHtml(item.jurisdiction + " · " + item.session) + "</span> " +
              '<strong class="num" style="font-size:12.5px;">' + escHtml(item.bill_number) + "</strong> · " +
              stanceBadgeHtml(item.stance) +
              '<div style="font-weight:700;font-size:12.5px;margin-top:4px;">' + escHtml(item.title) + "</div>" +
              '<div style="font-size:11.6px;color:var(--ink-muted);margin-top:2px;">' + escHtml(item.summary) + "</div>" +
              "</div>" +
              '<button type="button" class="btn ' + (alreadyIn ? "watchlist-active" : "primary") + '" data-add-cat="' + idx + '" style="flex-shrink:0;">' +
              (alreadyIn ? "★ Tracked" : "+ Track Bill") +
              "</button>" +
              "</div></div>"
            );
          })
          .join("");

        catBox.querySelectorAll("[data-add-cat]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const item = catMatches[parseInt(btn.getAttribute("data-add-cat"), 10)];
            if (item) addNewBillToDocket(item);
          });
        });
      }
    }

    async function runLiveFederalRegisterSearch() {
      const q = qInp.value.trim() || "colonia OR H-2A OR immigration";
      const box = document.getElementById("finderLiveApiResults");
      box.innerHTML = '<div class="num" style="font-size:11.5px;">Querying live Federal Register API for "' + escHtml(q) + '"…</div>';
      try {
        const url =
          "https://www.federalregister.gov/api/v1/documents.json?per_page=5&order=newest&conditions%5Bterm%5D=" +
          encodeURIComponent(q);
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
              '<button type="button" class="btn teal" data-add-fedreg="' + i + '" style="flex-shrink:0;">+ Track Rule</button>' +
              "</div></div>"
            );
          })
          .join("");

        box.querySelectorAll("[data-add-fedreg]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            const doc = results[parseInt(btn.getAttribute("data-add-fedreg"), 10)];
            if (!doc) return;
            addNewBillToDocket({
              jurisdiction: "DC",
              session: "120th",
              bill_number: "FR " + (doc.document_number || "Rule"),
              title: doc.title || "Federal Register Rulemaking",
              caption: doc.title || "Federal Register Rulemaking",
              summary: doc.abstract || "Tracked from live Federal Register search.",
              author: (doc.agencies && doc.agencies[0] && doc.agencies[0].name) || "Federal Agency",
              committee: "Federal Register / APA Rulemaking",
              status: (doc.type || "Notice") + " (" + (doc.publication_date || "") + ")",
              stance: "Amend",
              primary_pillar: autoDetectPillarFromText((doc.title || "") + " " + (doc.abstract || "")),
              source_url: doc.html_url || "https://www.federalregister.gov/",
            });
          });
        });
      } catch (_) {
        box.innerHTML = '<div style="font-size:12px;color:var(--oppose-fg);">Offline or network blocked — use the Quick-Add form below to track any bill offline.</div>';
      }
    }

    qInp.addEventListener("input", renderFinderInstantMatches);
    document.getElementById("btnRunFedRegLive").addEventListener("click", runLiveFederalRegisterSearch);
    qInp.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        runLiveFederalRegisterSearch();
      }
    });

    document.getElementById("btnSaveCustomBill").addEventListener("click", function () {
      const bnum = qaBillNum.value.trim();
      const cap = qaCaption.value.trim();
      if (!bnum && !cap) {
        showToast("Enter a Bill # (e.g. HB 415) or title to add it to the tracker.");
        qaBillNum.focus();
        return;
      }
      addNewBillToDocket({
        jurisdiction: qaJur.value,
        session: qaJur.value === "TX" ? "90R" : "120th",
        bill_number: bnum || "DRAFT-BILL",
        title: cap || bnum,
        caption: cap || bnum,
        summary: cap || "Custom bill added by LUPE legislative team.",
        author: document.getElementById("qaAuthor").value.trim() || "Sponsor Pending",
        stance: document.getElementById("qaStance").value,
        primary_pillar: qaPillar.value,
      });
    });

    renderFinderInstantMatches();
    setTimeout(function () { qInp.focus(); }, 60);
  }

  // View 2: Statutory Bill, GAA Rider & DC CPF/HOLC Generator
  function populateDrafterSelects() {
    const jurSelect = document.getElementById("draftJurisdiction");
    jurSelect.value = state.draftJur;

    const tmplSelect = document.getElementById("draftTemplate");
    const templatesForJur = BUNDLE.templates.filter(function (t) {
      return t.jurisdiction === state.draftJur;
    });
    if (!templatesForJur.some(function (t) { return t.template_id === state.draftTemplateId; })) {
      state.draftTemplateId = templatesForJur.length ? templatesForJur[0].template_id : "";
    }
    tmplSelect.innerHTML = templatesForJur
      .map(function (t) {
        return (
          '<option value="' +
          escHtml(t.template_id) +
          '">' +
          escHtml(t.title) +
          "</option>"
        );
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
      "TX-34",
      "TX-15",
      "TX-28",
      "TX (Class 2)",
      "TX (Class 1)",
    ];
    const membersForJur = BUNDLE.delegation
      .filter(function (m) {
        return m.jurisdiction === state.draftJur;
      })
      .sort(function (a, b) {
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
          '<option value="' +
          escHtml(m.id) +
          '">' +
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
    const match20 = formatUsd(amountNum * 0.25); // 20% of total project when federal is 80%

    const isSenate = sponsor && sponsor.chamber.toLowerCase().includes("senate");
    const lastName = sponsor ? sponsor.name.replace(/^.*"\s*/, "").split(" ").slice(-1)[0] : "Hinojosa";
    const fullSponsor = sponsor
      ? (isSenate ? "Sen. " : "Rep. ") + sponsor.name + " (" + sponsor.district + ")"
      : "Rep. Armando Martinez";

    // Start from template's own declared defaults
    const map = {};
    const rawVars = (tmpl.raw && (tmpl.raw.parameters || tmpl.raw.variables)) || [];
    rawVars.forEach(function (v) {
      if (v && v.key) map[v.key] = v.default != null ? String(v.default) : "";
    });

    // Override with live workbench controls
    map.BILL_PREFIX = isSenate ? "S.B." : "H.B.";
    map.AUTHOR_NAME = sponsor ? sponsor.name : "Hinojosa";
    map.MEMBER_NAME = fullSponsor;
    map.SPONSOR_NAME = isSenate ? "Mr. " + lastName : "Mr. " + lastName + " of Texas";
    map.MEMBER_OFFICE = fullSponsor;
    map.COSPONSOR_LIST =
      state.draftJur === "DC"
        ? "Mr. Cuellar, Mr. Vicente Gonzalez of Texas, and Mr. Pulido"
        : "Sen. Hinojosa, Rep. Martinez, Rep. Canales, Rep. Muñoz, Rep. Longoria";

    map.ALLOCATION_USD = amountCleanNoSign;
    map.FEDERAL_REQUEST_AMOUNT = amountFormatted;
    map.LOCAL_MATCH_AMOUNT = match20 + " (20% Non-Federal Match / County Drainage & EDAP Credit)";
    map.USDA_306C_AMOUNT = amountFormatted;
    map.USDA_CF_AMOUNT = formatUsd(amountNum * 1.5);
    map.EPA_BWIP_AMOUNT = formatUsd(amountNum * 2.0);
    map.PRE_ENGINEERING_ADVANCE_USD = "750,000";

    map.COLONIA_NAMES = colonia.colonia_names;
    map.COUNTY_NAME = colonia.county_name;
    map.RECIPIENT_ENTITY = colonia.recipient_entity;
    map.HOUSEHOLDS_BENEFITED = colonia.households;
    map.CHAMBER = isSenate ? "Senate" : "House";
    map.FISCAL_YEAR = "2028";
    map.DATE = "January 2027";
    map.COMMENT_DATE = "January 2027";
    if (customClause && customClause.trim()) {
      map.SPECIFIC_ASK = customClause.trim();
    }
    return map;
  }

  function interpolateTemplateText(rawText, paramMap, customClause, jur) {
    let out = String(rawText || "").replace(/\{\{([A-Z0-9_]+)\}\}/g, function (_, key) {
      return paramMap[key] != null && paramMap[key] !== "" ? paramMap[key] : "[Set " + key + "]";
    });

    const trimmedCustom = String(customClause || "").trim();
    if (trimmedCustom && !rawText.includes("{{SPECIFIC_ASK}}")) {
      if (jur === "TX") {
        out +=
          "\n\nSECTION [JUNTA COMUNITARIA PROVISION].  _" +
          trimmedCustom +
          "_";
      } else {
        out +=
          "\n\nADDITIONAL COMMUNITY & JUNTA COMUNITARIA DIRECTIVE:\n" +
          "\"Provided further, That in implementing this section, the administering agency shall: " +
          trimmedCustom +
          "\"";
      }
    }
    return out;
  }

  function formatLegalHtml(plainText, jur) {
    let safe = escHtml(plainText);
    if (jur === "TX") {
      // Protect multi-underscore blank lines (e.g., No. ____) from underline regex
      safe = safe.replace(/_{2,}/g, function (m) {
        return "\u0000BLANK" + m.length + "\u0000";
      });
      // TLC bracketed deletions: [deleted statutory text]
      safe = safe.replace(/\[([^\[\]\n]{1,180})\]/g, function (full, inner) {
        if (inner.startsWith("JUNTA") || inner.startsWith("Set ")) return full;
        return '<span class="strike">[' + inner + "]</span>";
      });
      // TLC underlined insertions: _added statutory text_
      safe = safe.replace(/_([^_]+)_/g, "<u>$1</u>");
      // Restore multi-underscore blanks
      safe = safe.replace(/\u0000BLANK(\d+)\u0000/g, function (_, len) {
        return "_".repeat(parseInt(len, 10));
      });
    }
    return safe;
  }

  function buildFiscalAndGisMemo(tmpl, sponsor, colonia, amountRaw, customClause) {
    const amountNum = parseNumericDollars(amountRaw);
    const perHousehold = Math.round(amountNum / Math.max(1, parseInt(colonia.households.replace(/,/g, ""), 10) || 3500));
    const authority = tmpl.statute_target || "Applicable State / Federal Colonia Statute";
    const bodyLabel =
      tmpl.jurisdiction === "TX"
        ? "LEGISLATIVE BUDGET BOARD (LBB) FISCAL & COLONIA GIS EVIDENCE MEMORANDUM — 90TH TEXAS LEGISLATURE"
        : "CONGRESSIONAL APPROPRIATIONS / CBO NEXUS & COLONIA GIS EVIDENCE PACKET — 120TH U.S. CONGRESS";

    return [
      bodyLabel,
      "================================================================================",
      "BLUEPRINT        : " + tmpl.title,
      "PRIMARY SPONSOR  : " + (sponsor ? sponsor.name + " (" + sponsor.chamber + ", " + sponsor.district + ")" : "RGV Delegation"),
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
      "2. FISCAL IMPACT & COST-OFFSET RATIONALE",
      tmpl.jurisdiction === "TX"
        ? "   • Direct Biennial Appropriation / Fund Allocation: " +
          formatUsd(amountNum) +
          " for the FY 2028–2029 biennium (General Revenue / TWDB EDAP & Flood Infrastructure Fund)."
        : "   • Federal Authorization / CPF Allocation: " +
          formatUsd(amountNum) +
          " for FY 2028, leveraging non-federal county drainage/EDAP in-kind and cash match where non-waivable.",
      "   • Avoided Emergency Disaster Losses: Every $1 invested in colonia outfall drainage,",
      "     all-weather street lighting, and heat/health prevention saves an estimated $4–$6 in",
      "     FEMA Individual Assistance, TxDOT road washout repairs, and uncompensated ER care.",
      "",
      "3. JUNTA COMUNITARIA & EQUITY GUARDRAIL",
      "   • " + (customClause.trim() || "100% distressed-area match relief and 30-day bilingual English/Spanish notice."),
      "",
      "4. DRAFTING COMPLIANCE VERIFICATION",
      ...(((tmpl.raw && (tmpl.raw.tlc_rules_applied || tmpl.raw.drafting_rules)) || [tmpl.summary]).map(function (r) {
        return "   ✓ " + r;
      })),
    ].join("\n");
  }

  function buildBilingualWitnessCard(tmpl, sponsor, colonia, amountRaw, customClause) {
    const sponsorName = sponsor ? sponsor.name + " (" + sponsor.district + ")" : "our Rio Grande Valley delegation";
    const pillar = pillarById[tmpl.target_pillar] || { name: "Colonia Dignity & Infrastructure", name_es: "Dignidad e Infraestructura en las Colonias" };
    return [
      "LUPE BILINGUAL COMMITTEE WITNESS TESTIMONY CARD (2-MINUTE TIMED SCRIPT)",
      "================================================================================",
      "MEASURE / BLUEPRINT : " + tmpl.title,
      "PILLAR              : " + pillar.name + " / " + (pillar.name_es || ""),
      "SPONSOR / TARGET    : " + sponsorName,
      "POSITION            : ▲ FOR / A FAVOR (La Unión del Pueblo Entero — LUPE)",
      "PORTAL              : " + (tmpl.jurisdiction === "TX" ? "https://mytlo.capitol.texas.gov/Home (Texas Capitol Witness Registration)" : "U.S. House / Senate Committee Clerk & Regulations.gov"),
      "--------------------------------------------------------------------------------",
      "",
      "[ENGLISH — 90-SECOND COMMITTEE TESTIMONY]",
      "\"Good morning Chair and members of the Committee. My name is [WITNESS NAME], and I am a",
      "community member representing La Unión del Pueblo Entero (LUPE) and working families across",
      colonia.colonia_names + " in " + colonia.county_name + ".",
      "",
      "I am testifying strongly IN FAVOR of " + tmpl.title + ", championed with " + sponsorName + ".",
      "Right now, roughly " + colonia.households + " households in our area—where family incomes average",
      colonia.mhi_pct + " of the state median—still live with unlit dark streets at night, recurring",
      "floodwaters around our homes after heavy rain, and barriers that price low-income precincts",
      "out of competitive infrastructure grants.",
      "",
      "This measure commits " + amountRaw + " under " + (tmpl.statute_target || "statutory authority") + " and",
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
      "Con una inversión de " + amountRaw + " y garantías claras de aviso bilingüe en inglés y español,",
      "esta medida responde directamente a lo que acordamos en nuestras juntas comunitarias.",
      "Les pedimos con todo respeto su voto A FAVOR para sacar adelante a nuestras colonias. Muchas gracias.\"",
    ].join("\n");
  }

  function getActiveGeneratedText() {
    const tmpl =
      BUNDLE.templates.find(function (t) { return t.template_id === state.draftTemplateId; }) ||
      BUNDLE.templates[0];
    if (!tmpl) return { plain: "No template loaded.", html: "No template loaded.", tmpl: null };

    const sponsor = BUNDLE.delegation.find(function (m) { return m.id === state.draftSponsorId; }) || null;
    const colonia = COLONIA_PRESETS[state.draftColonia] || COLONIA_PRESETS.hidalgo_all;
    const amountRaw = document.getElementById("draftAmount").value || "$25,000,000";
    const customClause = document.getElementById("draftCustomClause").value || "";

    const formatBadge = document.getElementById("draftFormatLabel");
    if (formatBadge) {
      formatBadge.textContent =
        tmpl.jurisdiction === "TX"
          ? "TLC 90R Style (" + tmpl.document_type + ")"
          : "Federal HOLC / CPF Style";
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
    const interpolated = interpolateTemplateText(tmpl.body_text, params, customClause, tmpl.jurisdiction);
    return {
      plain: interpolated,
      html: formatLegalHtml(interpolated, tmpl.jurisdiction),
      tmpl: tmpl,
    };
  }

  function renderDrafterOutput() {
    const res = getActiveGeneratedText();
    document.getElementById("legalPaperOutput").innerHTML = res.html;
  }

  function loadTemplateIntoDrafter(jur, templateId, sponsorId, tab) {
    state.draftJur = jur;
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

  // View 3: RGV Delegation Whip Board
  function renderDelegation() {
    const tbody = document.getElementById("delegationTableBody");
    const orderRank = { "Texas Senate": 1, "Texas House": 2, "U.S. House": 3, "U.S. Senate": 4 };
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
        const defaultTmpl = m.jurisdiction === "TX" ? "tlc-luz-para-todos-streetlights" : "DC-2";
        return (
          "<tr>" +
          "<td>" +
          '<span class="jur-badge jur-' + escHtml(m.jurisdiction) + '">' + escHtml(m.chamber) + "</span>" +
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
            : '<span style="color:var(--ink-muted);">90R / 120th Committee Assignments Pending Jan 2027</span>') +
          "</td>" +
          '<td style="font-size:12px;color:var(--ink-2);max-width:290px;">' + escHtml(roleNote) + "</td>" +
          "<td>" +
          '<button class="btn primary" data-sponsor-jump="' +
          escHtml(m.id) +
          '" data-sponsor-jur="' +
          escHtml(m.jurisdiction) +
          '" data-sponsor-tmpl="' +
          escHtml(defaultTmpl) +
          '" type="button">Draft Sponsor Packet →</button>' +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    tbody.querySelectorAll("[data-sponsor-jump]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        loadTemplateIntoDrafter(
          btn.getAttribute("data-sponsor-jur"),
          btn.getAttribute("data-sponsor-tmpl"),
          btn.getAttribute("data-sponsor-jump"),
          "bill"
        );
      });
    });
  }

  // View 4: 5-Agent Swarm & SQLite Live Sync Architecture
  function renderSwarm() {
    const roles = [
      {
        code: "AGENT 01 · FLASH",
        name: "TX Capitol 90R & TLO Radar Scout",
        feeds: "capitol.texas.gov RSS · BillLookup · MyTLO Witness Postings",
        duty: "Monitors 90R pre-filings, Senate/House referrals, 72-hour committee hearing notices, and GAA Article III/VI/IX budget riders across LUPE's 7 pillars.",
      },
      {
        code: "AGENT 02 · FLASH",
        name: "D.C. Congress & Federal Register Scout",
        feeds: "Congress.gov API v3 · GovTrack · Regulations.gov (OSHA/HUD/EPA)",
        duty: "Tracks 120th Congress colonias reintroductions (H.R. 4498, Valdivia Heat Act, Dream & Promise), THUD/USDA/EPA appropriations, and APA comment deadlines.",
      },
      {
        code: "AGENT 03 · FLASH",
        name: "TLC & HOLC Statutory Bill Counsel",
        feeds: "TLC Drafting Manual (90R) · HOLC Manual on Drafting Style",
        duty: "Generates constitutionally compliant Texas bills ([bracketed] strikes & underlined additions), GAA contingency riders, Floor Amendments, and FY28 CPF packets.",
      },
      {
        code: "AGENT 04 · FLASH",
        name: "Colonia GIS & Fiscal Evidence Auditor",
        feeds: "NASA Black Marble VIIRS · USGS 1m LiDAR · Sentinel-1 SAR · ACS MHI",
        duty: "Attaches parcel-verified dark-zone streetlighting deficits, flood-bowl household counts, and 0%-match EDAP/FIF economic distress justifications.",
      },
      {
        code: "AGENT 05 · FLASH",
        name: "Bilingual Cumbre & Witness Packager",
        feeds: "EN + South Texas Spanish · MyTLO Witness Cards · Delegation Whip",
        duty: "Produces 2-minute timed English and Spanish committee testimony cards and 1-page Capitol drop packets for LUPE community leaders.",
      },
    ];

    const counts = (BUNDLE.meta && BUNDLE.meta.counts) || {};
    const cmdSeed = "python3 scripts/sync_lupe_legislative_db.py";
    const cmdLive = "python3 scripts/sync_lupe_legislative_db.py --fetch-live --sessions 90R,89R --congress 120,119";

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
      '<div class="chart-head">' +
      '<h3 class="chart-takeaway">Morning Capitol Sync Commands (Zero Paid API Required)</h3>' +
      '<p class="chart-sub">Rebuilds <code>data/lupe_legislative.sqlite</code> and refreshes <code>window.LUPE_LEGISLATIVE_BUNDLE</code> in under 3 seconds.</p>' +
      "</div>" +
      '<div style="background:var(--bg-elev);border:1px solid var(--ink);padding:12px 14px;font-family:var(--mono);font-size:12px;">' +
      '<div style="color:var(--ink-muted);margin-bottom:4px;"># 1. Offline / Verified Seed Compile:</div>' +
      "<div>" + escHtml(cmdSeed) + "</div>" +
      '<div style="color:var(--ink-muted);margin:10px 0 4px 0;"># 2. Live TLO RSS + Congress.gov + GovTrack Morning Refresh:</div>' +
      "<div>" + escHtml(cmdLive) + "</div>" +
      '<div style="margin-top:10px;"><button class="btn" id="btnCopySyncCmd" type="button">Copy Live Sync Command</button></div>' +
      "</div>" +
      "</div>" +
      "<div>" +
      '<div class="chart-head">' +
      '<h3 class="chart-takeaway">SQLite Database Inventory (<code>lupe_legislative.sqlite</code>)</h3>' +
      '<p class="chart-sub">Last compiled: <span class="num">' + escHtml(BUNDLE.meta.last_synced_utc || "") + "</span></p>" +
      "</div>" +
      '<table class="delegation-table">' +
      "<thead><tr><th>SQLite Table</th><th>Verified Rows</th><th>Role in Workbench</th></tr></thead>" +
      "<tbody>" +
      '<tr><td class="num">pillars</td><td class="num">' + (counts.pillars || 7) + "</td><td>7 Cumbre de Miembros organizing pillars &amp; statutory keywords</td></tr>" +
      '<tr><td class="num">bills</td><td class="num">' + (counts.bills || 35) + "</td><td>20 TX (90R/89R) + 15 Federal (119th/120th) bills, budgets &amp; rules</td></tr>" +
      '<tr><td class="num">templates</td><td class="num">' + (counts.templates || 10) + "</td><td>6 TLC statutory/GAA blueprints + 4 HOLC/CPF/APA blueprints</td></tr>" +
      '<tr><td class="num">delegation</td><td class="num">' + (counts.delegation || 15) + "</td><td>Jan 2027 RGV TX Senate, TX House &amp; U.S. Congress members</td></tr>" +
      '<tr><td class="num">alerts</td><td class="num">' + (counts.alerts || 0) + "</td><td>Automated urgent docket &amp; defensive preemption/border alerts</td></tr>" +
      "</tbody></table>" +
      "</div>" +
      "</div>" +
      '<div class="chart-head"><h3 class="chart-takeaway">Active Automated Urgent &amp; Defensive Alerts Queue</h3></div>' +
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

  // View Switching
  const VIEW_META = {
    radar: {
      heading: "90th Texas Session & 120th U.S. Congress Priority Docket",
      sub: "Grounded directly in LUPE's August 29, 2026 Cumbre de Miembros yellow-ballot resolutions and 2024/2022 lupenet.org mandates.",
    },
    pueblo: {
      heading: "THE PUEBLO AGENDA — 90th Texas Legislative Session (La Unión del Pueblo Entero)",
      sub: "Divest from Harm, Invest in El Pueblo: All 7 chapters, 27 legislative recommendations, 11 OLS reinvestment priorities, and 6 defensive red lines.",
    },
    cumbres: {
      heading: "Official LUPE Cumbre de Miembros & Cumbre de Colonias Resolutions (2026 · 2024 · 2022)",
      sub: "All 26 member-voted Cumbre resolutions posted on lupenet.org—from neighborhood Juntas Caseras to yellow ballots, Comités, and Austin/D.C. bills.",
    },
    drafter: {
      heading: "Statutory Bill, GAA Budget Rider & D.C. Appropriations Generator",
      sub: "Draft Texas Legislative Council (TLC 90R) bills, GAA budget riders, Federal HOLC amendments, FY28 CPF earmarks, and bilingual witness cards.",
    },
    delegation: {
      heading: "Rio Grande Valley 2027 State & Federal Delegation Whip Board",
      sub: "Verified Jan 2027 RGV Texas Senators, State Representatives, and U.S. Congressional delegation with 1-click sponsor packet generation.",
    },
    swarm: {
      heading: "5-Agent Legislative Swarm & SQLite Live-Feed Engine",
      sub: "Autonomous Flash subagent architecture and morning CLI refresh pipeline documented in SWARM_OPERATIONS_PLAYBOOK.md.",
    },
  };

  function switchView(viewName) {
    state.view = viewName;
    document.querySelectorAll(".nav-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
    });
    document.querySelectorAll(".view-panel").forEach(function (panel) {
      panel.classList.toggle("active", panel.id === "view-" + viewName);
    });
    const meta = VIEW_META[viewName] || VIEW_META.radar;
    document.getElementById("viewHeading").textContent = meta.heading;
    document.getElementById("viewSubtitle").textContent = meta.sub;
    syncUrlState();
  }

  function exportFilteredCsv() {
    const rows = getFilteredBills();
    const headers = [
      "Jurisdiction",
      "Session",
      "Bill_Number",
      "LUPE_Stance",
      "Priority_Pillar",
      "Title",
      "Caption",
      "Author",
      "Committee",
      "Status",
      "RGV_Colonia_Impact",
      "Source_URL",
    ];
    const csvLines = [headers.join(",")];
    rows.forEach(function (b) {
      const vals = [
        b.jurisdiction,
        b.session,
        b.bill_number,
        b.stance,
        PILLAR_SHORT[b.primary_pillar] || b.primary_pillar,
        b.title,
        b.caption,
        b.author,
        b.committee,
        b.status,
        b.summary,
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
    a.download = "LUPE_TX90R_DC120_Legislative_Docket.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Exported " + rows.length + " dockets to CSV.");
  }

  function initEvents() {
    // Populate Pillar Select
    const pillarSel = document.getElementById("pillarSelect");
    BUNDLE.pillars.forEach(function (p) {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = PILLAR_SHORT[p.id] || p.name;
      pillarSel.appendChild(opt);
    });
    pillarSel.value = state.pillar;

    // Nav rail buttons
    document.querySelectorAll(".nav-btn[data-view]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchView(btn.getAttribute("data-view"));
      });
    });

    const btnFinderTop = document.getElementById("btnOpenFinderTop");
    if (btnFinderTop) {
      btnFinderTop.addEventListener("click", function () { openFinderDrawer(state.q); });
    }
    const btnFinderInline = document.getElementById("btnOpenFinderInline");
    if (btnFinderInline) {
      btnFinderInline.addEventListener("click", function () { openFinderDrawer(state.q); });
    }
    const btnWatchToggle = document.getElementById("btnToggleWatchlistOnly");
    if (btnWatchToggle) {
      btnWatchToggle.addEventListener("click", function () {
        if (!state.watchlistOnly && watchlistSet.size === 0) {
          showToast("Tap ☆ Track on any bill row (or + Track in Find Any Bill) to build your Watchlist!");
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

    // Jurisdiction Filter Chips
    document.querySelectorAll("#jurFilterGroup .f-chip").forEach(function (chip) {
      chip.classList.toggle("active", chip.getAttribute("data-jur") === state.jur);
      chip.addEventListener("click", function () {
        state.jur = chip.getAttribute("data-jur");
        document.querySelectorAll("#jurFilterGroup .f-chip").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        syncUrlState();
        renderRadar();
      });
    });

    // Stance Filter Chips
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

    // Topbar Copy Link & CSV
    document.getElementById("btnCopyShareUrl").addEventListener("click", function () {
      syncUrlState();
      if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
      showToast("Copied filtered workbench URL to clipboard.");
    });
    document.getElementById("btnExportCsv").addEventListener("click", exportFilteredCsv);

    // Drawer Backdrop & Escape key
    document.getElementById("drawerBackdrop").addEventListener("click", function () {
      closeBillDrawer();
      closeFinderDrawer();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (state.selectedBillUid) closeBillDrawer();
        if (state.finderOpen) closeFinderDrawer();
      }
    });

    // Drafter Controls
    document.getElementById("draftJurisdiction").addEventListener("change", function (e) {
      state.draftJur = e.target.value;
      populateDrafterSelects();
      syncUrlState();
      renderDrafterOutput();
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
      const slug = (res.tmpl ? res.tmpl.template_id : "lupe_draft") + "_" + state.draftTab + ".md";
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

  // Boot Workbench
  readUrlState();
  initClocks();
  populateDrafterSelects();
  initEvents();
  renderRadar();
  renderPuebloAgenda();
  renderCumbresArchive();
  renderDrafterOutput();
  renderDelegation();
  renderSwarm();
  switchView(state.view);
  if (state.finderOpen) {
    openFinderDrawer(state.q);
  }
})();
