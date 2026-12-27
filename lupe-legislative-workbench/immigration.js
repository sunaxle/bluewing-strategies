/*
 * LUPE National Immigration War Room, Persuasion Heat-Sink Atlas & Rapid-Response Controller
 * Zero External Dependencies — Synchronized to URLSearchParams & LocalStorage
 */
(function () {
  "use strict";

  const DATA = window.LUPE_IMMIGRATION_BUNDLE || {
    meta: { counts: {}, researchers: {} },
    live_dispatches: [],
    daily_brief_markdown: "",
    bracero_2_spotlight: {},
    national_floor_vehicles: [],
    persuasion_zones: [],
    representatives: [],
    idea_board_solutions: [],
    rapid_response_kits: [],
    calendar_2027: [],
    coalition_support_guide: {},
    states_summary: {},
  };

  // Standard 12-col x 8-row U.S. Geographic State Cartogram Coordinates (row 1..8, col 1..12)
  const US_CARTOGRAM_COORDS = [
    { st: "AK", r: 1, c: 1 }, { st: "ME", r: 1, c: 12 },
    { st: "VT", r: 2, c: 10 }, { st: "NH", r: 2, c: 11 },
    { st: "WA", r: 3, c: 2 }, { st: "ID", r: 3, c: 3 }, { st: "MT", r: 3, c: 4 }, { st: "ND", r: 3, c: 5 },
    { st: "MN", r: 3, c: 6 }, { st: "WI", r: 3, c: 7 }, { st: "MI", r: 3, c: 8 }, { st: "NY", r: 3, c: 10 },
    { st: "MA", r: 3, c: 11 }, { st: "RI", r: 3, c: 12 },
    { st: "OR", r: 4, c: 2 }, { st: "NV", r: 4, c: 3 }, { st: "WY", r: 4, c: 4 }, { st: "SD", r: 4, c: 5 },
    { st: "IA", r: 4, c: 6 }, { st: "IL", r: 4, c: 7 }, { st: "IN", r: 4, c: 8 }, { st: "OH", r: 4, c: 9 },
    { st: "PA", r: 4, c: 10 }, { st: "NJ", r: 4, c: 11 }, { st: "CT", r: 4, c: 12 },
    { st: "CA", r: 5, c: 2 }, { st: "UT", r: 5, c: 3 }, { st: "CO", r: 5, c: 4 }, { st: "NE", r: 5, c: 5 },
    { st: "MO", r: 5, c: 6 }, { st: "KY", r: 5, c: 7 }, { st: "WV", r: 5, c: 8 }, { st: "VA", r: 5, c: 9 },
    { st: "MD", r: 5, c: 10 }, { st: "DE", r: 5, c: 11 },
    { st: "AZ", r: 6, c: 3 }, { st: "NM", r: 6, c: 4 }, { st: "KS", r: 6, c: 5 }, { st: "AR", r: 6, c: 6 },
    { st: "TN", r: 6, c: 7 }, { st: "NC", r: 6, c: 8 }, { st: "SC", r: 6, c: 9 },
    { st: "OK", r: 7, c: 5 }, { st: "LA", r: 7, c: 6 }, { st: "MS", r: 7, c: 7 }, { st: "AL", r: 7, c: 8 },
    { st: "GA", r: 7, c: 9 },
    { st: "HI", r: 8, c: 1 }, { st: "TX", r: 8, c: 5 }, { st: "FL", r: 8, c: 10 },
  ];

  const ZONE_COLORS = {
    heat_sink_swing: "#C85A00",
    border_frontline_allies: "#033E8C",
    champion_co_leads: "#038C65",
    guestworker_wedge: "#8C4A08",
    immovable_opposition: "#C82333",
  };

  const ZONE_SHORT = {
    heat_sink_swing: "◆ Heat-Sink Swing Target",
    border_frontline_allies: "■ Border / Frontline Ally",
    champion_co_leads: "▲ Core Champion",
    guestworker_wedge: "◈ Ag / Bracero 2.0 Wedge",
    immovable_opposition: "▼ Hardline Architect",
  };

  const VIEW_HEADERS = {
    heatmap: {
      h: "National Congressional Persuasion Heat-Sink Map & Member Dossiers",
      s: "Identifies who needs the most constituency pressure & policy help right now, who can become an ally, and who requires rapid-response defense.",
    },
    bracero: {
      h: "Floor Immigration Radar & \"Bracero 2.0\" (H.R. 4367 / H.R. 9535) Forensic Audit",
      s: "Structural side-by-side audit of captive single-employer H-2A guestworker bills vs. portable visas, wage floors, and earned residency.",
    },
    ideaboard: {
      h: "Immigration Problem-Solving Idea Board (10 Root-Cause Policy Blueprints)",
      s: "Contrasts false enforcement/guestworker traps against practical legislative, executive, and municipal solutions backed by real constituency coalitions.",
    },
    rapid: {
      h: "<2-Hour Rapid-Response Press Release, Op-Ed, Hill Whip & WhatsApp Studio",
      s: "Instant bilingual English & South Texas Spanish media, Capitol Hill whip memos, and community alerts when immigration bills drop.",
    },
    calendar: {
      h: "2027 Legislative Mobilization Calendar & Ally Support Architecture",
      s: "Month-by-month 120th Congress, Texas 90R & district recess windows + legal 501(c)(3) / 501(c)(4) playbook on how coalitions back allied lawmakers.",
    },
    researchers: {
      h: "Active 2-Researcher Daily Immigration Briefing Desk (Live Dispatches)",
      s: "Researcher 01 monitors Federal Register / H-2A / floor filings while Researcher 02 compiles daily persuasion briefings.",
    },
  };

  const state = {
    wview: "heatmap",
    mapMode: "urgency", // "urgency" | "ally"
    selectedState: "ALL",
    selectedZone: "ALL",
    selectedParty: "ALL",
    repQuery: "",
    activeRepId: null,
    ideaCat: "ALL",
    rrKitId: "",
    rrRepId: "",
    rrTab: "press_release_en",
    calVenue: "ALL",
    dispatchTier: "ALL",
  };

  function esc(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function svgIcon(name, size) {
    const px = size || 12;
    const base = '<svg class="ui-ico" width="' + px + '" height="' + px + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    if (name === "target") {
      return base + '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>';
    }
    if (name === "bolt") {
      return base + '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
    }
    if (name === "close") {
      return base + '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
    }
    if (name === "check") {
      return base + '<polyline points="20 6 9 17 4 12"/></svg>';
    }
    if (name === "shield") {
      return base + '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>';
    }
    return base + '<circle cx="12" cy="12" r="9"/></svg>';
  }

  function toast(text) {
    const prev = document.querySelector(".toast-msg");
    if (prev) prev.remove();
    const d = document.createElement("div");
    d.className = "toast-msg";
    d.textContent = text;
    document.body.appendChild(d);
    setTimeout(function () {
      if (d.parentNode) d.remove();
    }, 2600);
  }

  function readUrlParams() {
    const sp = new URLSearchParams(window.location.search);
    const vParam = sp.get("wview") || sp.get("view");
    if (vParam && VIEW_HEADERS[vParam]) state.wview = vParam;
    if (sp.get("state")) state.selectedState = sp.get("state");
    if (sp.get("zone")) state.selectedZone = sp.get("zone");
    if (sp.get("party") && ["ALL", "D", "R"].includes(sp.get("party"))) state.selectedParty = sp.get("party");
    if (sp.get("q")) state.repQuery = sp.get("q");
  }

  function syncUrlParams() {
    const sp = new URLSearchParams();
    if (state.wview !== "heatmap") sp.set("wview", state.wview);
    if (state.selectedState !== "ALL") sp.set("state", state.selectedState);
    if (state.selectedZone !== "ALL") sp.set("zone", state.selectedZone);
    if (state.selectedParty !== "ALL") sp.set("party", state.selectedParty);
    if (state.repQuery.trim()) sp.set("q", state.repQuery.trim());
    const qs = sp.toString();
    try {
      window.history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : ""));
    } catch (_) {}
  }

  function switchWorkspace(v) {
    state.wview = v;
    document.querySelectorAll(".r-item[data-wview]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-wview") === v);
    });
    document.querySelectorAll(".w-panel").forEach(function (p) {
      p.classList.toggle("active", p.id === "wview-" + v);
    });
    const meta = VIEW_HEADERS[v] || VIEW_HEADERS.heatmap;
    document.getElementById("wHeading").textContent = meta.h;
    document.getElementById("wSubheading").textContent = meta.s;
    document.getElementById("expRail").classList.remove("mobile-open");
    if (!state.activeRepId) {
      document.getElementById("drawerMask").classList.remove("open");
    }
    syncUrlParams();
  }

  // Color ramp helpers for 50-state cartogram (WCAG AA compliant)
  function tileStyleForState(stInfo) {
    if (!stInfo || !stInfo.rep_count) {
      return { bg: "#E8E4D8", fg: "#565F6D", label: "—" };
    }
    if (state.mapMode === "urgency") {
      const u = Number(stInfo.max_heat_sink_urgency || 0);
      if (u >= 90) return { bg: "#A83E00", fg: "#FFFFFF", label: String(u) };
      if (u >= 80) return { bg: "#C85A00", fg: "#FFFFFF", label: String(u) };
      if (u >= 65) return { bg: "#F2B705", fg: "#14275E", label: String(u) };
      return { bg: "#F7DF99", fg: "#14275E", label: String(u) };
    }
    const a = Math.round(Number(stInfo.avg_ally_score || 0));
    if (a >= 75) return { bg: "#026E4F", fg: "#FFFFFF", label: a + "▲" };
    if (a >= 55) return { bg: "#033E8C", fg: "#FFFFFF", label: a + "↗" };
    if (a >= 35) return { bg: "#B54D00", fg: "#FFFFFF", label: a + "◆" };
    return { bg: "#8F1824", fg: "#FFFFFF", label: a + "▼" };
  }

  function getFilteredReps() {
    const q = state.repQuery.trim().toLowerCase();
    return DATA.representatives
      .filter(function (r) {
        if (state.selectedState !== "ALL" && r.state !== state.selectedState) return false;
        if (state.selectedZone !== "ALL" && r.persuasion_zone !== state.selectedZone) return false;
        if (state.selectedParty !== "ALL" && r.party !== state.selectedParty) return false;
        if (q) {
          const hay = [
            r.name,
            r.state,
            r.district,
            r.status_2027,
            r.district_economy_drivers,
            (r.signature_bills || []).join(" "),
            r.rhetoric_profile,
            r.briefing_summary,
            r.wedge_opportunity,
          ]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort(function (a, b) {
        return Number(b.heat_sink_urgency || 0) - Number(a.heat_sink_urgency || 0);
      });
  }

  // Render Workspace 01: Cartogram + Zones + Member Briefing Roster
  function renderHeatmapWorkspace() {
    const allReps = DATA.representatives || [];
    const filtered = getFilteredReps();

    const activeStates = new Set(allReps.map(function (r) { return r.state; }));
    const heatSinkTotal = filtered.filter(function (r) {
      return r.persuasion_zone === "heat_sink_swing" || r.persuasion_zone === "guestworker_wedge";
    }).length;
    const alliesTotal = filtered.filter(function (r) {
      return r.persuasion_zone === "champion_co_leads" || r.persuasion_zone === "border_frontline_allies";
    }).length;
    const oppTotal = filtered.filter(function (r) {
      return r.persuasion_zone === "immovable_opposition" || r.persuasion_zone === "guestworker_wedge";
    }).length;

    document.getElementById("kTotalReps").textContent =
      filtered.length === allReps.length ? String(allReps.length) : filtered.length + " / " + allReps.length;
    document.getElementById("kStateSpan").textContent =
      activeStates.size + " priority floor states · 50-state cartogram";
    document.getElementById("kHeatSinkCount").textContent = String(heatSinkTotal);
    document.getElementById("kAlliesCount").textContent = String(alliesTotal);
    document.getElementById("kOppositionCount").textContent = String(oppTotal);

    // 1. Render 50-state cartogram grid
    const stSummary = DATA.states_summary || {};
    const gridEl = document.getElementById("usTileGrid");
    gridEl.innerHTML = US_CARTOGRAM_COORDS.map(function (coord) {
      const info = stSummary[coord.st];
      const sty = tileStyleForState(info);
      const isSel = state.selectedState === coord.st;
      const titleTip = info && info.rep_count
        ? info.state_name + " (" + info.rep_count + " profiled) · Max Heat-Sink: " + info.max_heat_sink_urgency + " · Avg Ally Score: " + info.avg_ally_score
        : coord.st + " (No primary floor lead currently profiled — click to inspect)";
      return (
        '<div class="state-tile' +
        (isSel ? " selected-state" : "") +
        '" data-st="' +
        coord.st +
        '" style="grid-row:' +
        coord.r +
        ";grid-column:" +
        coord.c +
        ";background:" +
        sty.bg +
        ";color:" +
        sty.fg +
        ';" title="' +
        esc(titleTip) +
        '">' +
        '<span class="st-code">' +
        coord.st +
        "</span>" +
        '<span class="st-val">' +
        esc(sty.label) +
        "</span>" +
        "</div>"
      );
    }).join("");

    gridEl.querySelectorAll(".state-tile").forEach(function (tile) {
      tile.addEventListener("click", function () {
        const code = tile.getAttribute("data-st");
        state.selectedState = state.selectedState === code ? "ALL" : code;
        document.getElementById("stateFilterSelect").value = state.selectedState;
        syncUrlParams();
        renderHeatmapWorkspace();
      });
    });

    const hintEl = document.getElementById("mapSelectionHint");
    if (state.selectedState !== "ALL") {
      const sInfo = stSummary[state.selectedState];
      hintEl.innerHTML =
        "<strong>Filtered to " +
        esc((sInfo && sInfo.state_name) || state.selectedState) +
        "</strong> (" +
        filtered.length +
        " briefings shown) — click state tile again to reset national view.";
    } else {
      hintEl.textContent =
        state.mapMode === "urgency"
          ? "Click any state tile to filter member briefings · Darker amber = higher Heat-Sink persuasion urgency"
          : "Click any state tile to filter member briefings · Emerald/Cobalt = higher Ally Alignment score";
    }

    // 2. Render 5-Zone Persuasion Legend Stack
    const zonesEl = document.getElementById("zoneLegendStack");
    zonesEl.innerHTML = (DATA.persuasion_zones || [])
      .map(function (z) {
        const zid = z.id;
        const count = allReps.filter(function (r) { return r.persuasion_zone === zid; }).length;
        const color = ZONE_COLORS[zid] || "#14275E";
        const isAct = state.selectedZone === zid;
        return (
          '<div class="zone-row-card' +
          (isAct ? " active-zone" : "") +
          '" data-zone-click="' +
          esc(zid) +
          '" style="border-left-color:' +
          color +
          ';">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">' +
          '<strong style="font-size:12.4px;">' +
          esc(z.label) +
          "</strong>" +
          '<span class="num" style="font-size:11px;font-weight:700;color:' +
          color +
          ';">' +
          count +
          " members · Ally " +
          esc(z.score_range || "") +
          "</span>" +
          "</div>" +
          '<div style="font-size:11.3px;color:var(--ink-muted);margin-top:2px;line-height:1.36;">' +
          esc((z.strategic_playbook || z.description || "").slice(0, 145)) +
          "…</div>" +
          "</div>"
        );
      })
      .join("");

    zonesEl.querySelectorAll("[data-zone-click]").forEach(function (card) {
      card.addEventListener("click", function () {
        const zid = card.getAttribute("data-zone-click");
        state.selectedZone = state.selectedZone === zid ? "ALL" : zid;
        syncUrlParams();
        renderHeatmapWorkspace();
      });
    });

    // 3. Render Representative Briefings Table
    const tbody = document.getElementById("repTableBody");
    if (!filtered.length) {
      tbody.innerHTML =
        '<tr><td colspan="6" style="padding:24px;text-align:center;color:var(--ink-muted);">No profiled representatives match that state/zone filter. Click "Reset Filters" to view all 32 national floor profiles.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered
      .map(function (r) {
        const zColor = ZONE_COLORS[r.persuasion_zone] || "#14275E";
        const zLabel = ZONE_SHORT[r.persuasion_zone] || r.persuasion_zone;
        const billsStr = (r.signature_bills || []).slice(0, 2).join(" · ");
        return (
          '<tr data-rep-id="' +
          esc(r.id) +
          '">' +
          "<td>" +
          '<div style="font-weight:700;font-size:13px;color:var(--lupe-navy);">' +
          esc(r.name) +
          "</div>" +
          '<div class="num" style="font-size:11px;color:var(--ink-2);margin-top:2px;">' +
          esc(r.district) +
          " · " +
          esc(r.party) +
          " · " +
          esc(r.chamber) +
          "</div>" +
          '<div style="font-size:10.8px;color:var(--ink-muted);margin-top:2px;">' +
          esc(r.status_2027 || "") +
          "</div>" +
          "</td>" +
          "<td>" +
          '<span class="zone-pill z-' +
          esc(r.persuasion_zone) +
          '">' +
          esc(zLabel) +
          "</span>" +
          "</td>" +
          "<td>" +
          '<div class="num" style="font-size:11.5px;display:flex;align-items:center;gap:4px;">' +
          svgIcon("target", 11) +
          "<strong>" +
          r.heat_sink_urgency +
          "</strong> Urgency</div>" +
          '<div class="meter-track"><div class="meter-fill" style="width:' +
          r.heat_sink_urgency +
          "%;background:" +
          zColor +
          ';"></div></div>' +
          '<div class="num" style="font-size:11px;color:var(--ink-muted);margin-top:4px;">Ally Score: <strong>' +
          r.ally_score +
          "/100</strong></div>" +
          "</td>" +
          '<td style="font-size:11.8px;">' +
          '<div class="num"><strong>' +
          r.latino_voter_pct +
          '%</strong> Latino · <strong>' +
          r.foreign_born_pct +
          "%</strong> Foreign-Born</div>" +
          '<div style="color:var(--ink-muted);margin-top:3px;line-height:1.35;">' +
          esc((r.district_economy_drivers || "").slice(0, 95)) +
          "</div>" +
          "</td>" +
          "<td>" +
          (billsStr
            ? '<div class="num" style="font-size:11px;font-weight:700;color:var(--ink);margin-bottom:3px;">' +
              esc(billsStr) +
              "</div>"
            : "") +
          '<div style="font-size:11.9px;color:var(--ink-2);line-height:1.38;">' +
          esc((r.rhetoric_profile || r.briefing_summary || "").slice(0, 155)) +
          "…</div>" +
          "</td>" +
          "<td>" +
          '<div style="font-size:11.9px;line-height:1.38;margin-bottom:4px;">' +
          esc((r.recommended_action || "").slice(0, 115)) +
          "…</div>" +
          '<span style="font-size:11.2px;font-weight:700;color:var(--lupe-cobalt);">Open Full Briefing →</span>' +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    tbody.querySelectorAll("tr[data-rep-id]").forEach(function (tr) {
      tr.addEventListener("click", function () {
        openRepDossier(tr.getAttribute("data-rep-id"));
      });
    });
  }

  // Slide-Over Representative Briefing Dossier
  function openRepDossier(repId) {
    const rep = (DATA.representatives || []).find(function (r) { return r.id === repId; });
    if (!rep) return;
    state.activeRepId = repId;
    const noteKey = "lupe_imm_rep_note_" + rep.id;
    const saved = window.localStorage ? window.localStorage.getItem(noteKey) || "" : "";

    const drawer = document.getElementById("repDrawer");
    drawer.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1.5px solid var(--lupe-navy);padding-bottom:12px;">' +
      "<div>" +
      '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:6px;">' +
      '<span class="zone-pill z-' + esc(rep.persuasion_zone) + '">' + esc(ZONE_SHORT[rep.persuasion_zone] || rep.persuasion_zone) + "</span>" +
      '<span class="num" style="font-size:11px;font-weight:700;">' + esc(rep.district) + " (" + esc(rep.party) + ")</span>" +
      "</div>" +
      '<h2 style="font-family:var(--serif);font-size:25px;margin:0;line-height:1.1;color:var(--lupe-navy);">' + esc(rep.name) + "</h2>" +
      '<div style="font-size:11.8px;color:var(--ink-muted);margin-top:3px;">' + esc(rep.status_2027 || "") + "</div>" +
      "</div>" +
      '<button class="btn" id="btnCloseRepDrawer" type="button">' + svgIcon("close", 12) + " Close</button>" +
      "</div>" +
      '<div style="display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--rule);padding:10px 0;gap:8px;" class="num">' +
      '<div><div style="font-size:9.8px;color:var(--ink-muted);">HEAT-SINK</div><div style="font-size:18px;font-weight:700;color:var(--heatsink-amber);">' + rep.heat_sink_urgency + "/100</div></div>" +
      '<div><div style="font-size:9.8px;color:var(--ink-muted);">ALLY SCORE</div><div style="font-size:18px;font-weight:700;color:var(--lupe-navy);">' + rep.ally_score + "/100</div></div>" +
      '<div><div style="font-size:9.8px;color:var(--ink-muted);">LATINO VOTERS</div><div style="font-size:18px;font-weight:700;">' + rep.latino_voter_pct + "%</div></div>" +
      '<div><div style="font-size:9.8px;color:var(--ink-muted);">FOREIGN-BORN</div><div style="font-size:18px;font-weight:700;">' + rep.foreign_born_pct + "%</div></div>" +
      "</div>" +
      '<div style="margin-top:12px;font-family:var(--mono);font-size:10.3px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">District Economic &amp; Constituency Drivers</div>' +
      '<div style="font-size:12.8px;margin-top:3px;">' + esc(rep.district_economy_drivers) + "</div>" +
      '<div style="margin-top:12px;font-family:var(--mono);font-size:10.3px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Floor Bills &amp; Legislative Vehicles</div>' +
      '<div class="num" style="font-size:11.8px;margin-top:3px;color:var(--ink-2);">' +
      esc((rep.signature_bills || []).join(" · ")) +
      "</div>" +
      '<div style="margin-top:12px;font-family:var(--mono);font-size:10.3px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Rhetoric vs. Floor Record Audit</div>' +
      '<div style="font-size:12.9px;line-height:1.5;margin-top:3px;">' + esc(rep.rhetoric_profile) + "</div>" +
      '<div style="margin-top:12px;font-family:var(--mono);font-size:10.3px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">Executive Briefing Summary</div>' +
      '<div style="font-size:12.9px;line-height:1.5;margin-top:3px;">' + esc(rep.briefing_summary) + "</div>" +
      '<div style="margin-top:12px;font-family:var(--mono);font-size:10.3px;font-weight:700;text-transform:uppercase;color:var(--lupe-red);">Constituency Wedge &amp; Recommended LUPE Move</div>' +
      '<div style="background:var(--bg-subtle);border-left:3px solid var(--lupe-red);padding:10px 12px;margin-top:4px;font-size:12.8px;line-height:1.5;">' +
      "<div><strong>Wedge:</strong> " + esc(rep.wedge_opportunity) + "</div>" +
      '<div style="margin-top:6px;"><strong>Action:</strong> ' + esc(rep.recommended_action) + "</div>" +
      "</div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;padding-top:12px;border-top:1px solid var(--rule);">' +
      '<button class="btn amber" id="btnRepToRapid" type="button">' + svgIcon("bolt", 13) + " Generate Rapid-Response Press / Whip Packet →</button>" +
      "</div>" +
      '<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--rule);">' +
      '<label for="repFieldNotes" style="display:block;font-family:var(--mono);font-size:10.3px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:4px;">Researcher &amp; Coalition Whip Notes (Saved Locally)</label>' +
      '<textarea id="repFieldNotes" style="width:100%;min-height:66px;border:1px solid var(--rule);padding:8px;font-family:var(--sans);font-size:12.5px;" placeholder="Log staffer contacts, local grower/faith allies, or rapid-response notes...">' +
      esc(saved) +
      "</textarea>" +
      "</div>";

    document.getElementById("drawerMask").classList.add("open");
    drawer.classList.add("open");

    document.getElementById("btnCloseRepDrawer").addEventListener("click", closeRepDossier);
    document.getElementById("repFieldNotes").addEventListener("input", function (e) {
      if (window.localStorage) window.localStorage.setItem(noteKey, e.target.value);
    });
    document.getElementById("btnRepToRapid").addEventListener("click", function () {
      let kitId = "mass_enforcement_floor_bill";
      const sig = (rep.signature_bills || []).join(" ").toLowerCase();
      if (sig.includes("bracero") || sig.includes("4367") || sig.includes("9535") || rep.persuasion_zone === "guestworker_wedge") {
        kitId = "bracero_2_captive_labor";
      } else if (rep.ally_score >= 70) {
        kitId = "proactive_champion_bill_drop";
      } else if (sig.includes("appropriations") || rep.name.includes("Cuellar")) {
        kitId = "dhs_or_ols_budget_markup";
      }
      const billHint = (rep.signature_bills && rep.signature_bills[0]) || "120th Congress Floor Immigration Vehicle";
      closeRepDossier();
      jumpToRapidResponse(kitId, rep.id, billHint);
    });
  }

  function closeRepDossier() {
    state.activeRepId = null;
    document.getElementById("drawerMask").classList.remove("open");
    document.getElementById("repDrawer").classList.remove("open");
  }

  // Render Workspace 02: Bracero 2.0 Spotlight & Floor Vehicles
  function renderBraceroWorkspace() {
    const b = DATA.bracero_2_spotlight || {};
    const dangers = (b.five_structural_dangers_for_workers || [])
      .map(function (d) { return "<li style='margin-bottom:5px;'>" + esc(d) + "</li>"; })
      .join("");
    const compRows = (b.side_by_side_comparison || [])
      .map(function (row) {
        return (
          "<tr>" +
          '<td style="font-weight:700;">' + esc(row.dimension) + "</td>" +
          '<td style="background:#FCEBEE;color:#6E141E;">' + esc(row.bracero_2_h2a) + "</td>" +
          '<td style="background:#EEF4F8;">' + esc(row.farm_workforce_hr3227) + "</td>" +
          '<td style="background:#E4F5EF;color:#044A36;font-weight:500;">' + esc(row.lupe_dignidad_standard) + "</td>" +
          "</tr>"
        );
      })
      .join("");

    document.getElementById("braceroSpotlightStage").innerHTML =
      '<div style="border:1.5px solid var(--lupe-navy);background:var(--bg-elev);padding:18px 20px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;border-bottom:1px solid var(--rule);padding-bottom:12px;">' +
      "<div>" +
      '<div class="rail-kicker" style="color:var(--lupe-red);">Forensic Policy Audit · Captive Guestworker Alert</div>' +
      '<h2 style="font-family:var(--serif);font-size:24px;margin:4px 0;color:var(--lupe-navy);">' + esc(b.headline || "Monica De La Cruz's \"Bracero 2.0\" (H.R. 4367) & House Ag H-2A Wage-Cut Push") + "</h2>" +
      '<div style="font-size:12px;color:var(--ink-muted);"><strong>Architects &amp; Vehicles:</strong> ' + esc((b.proponents || []).join(" · ")) + "</div>" +
      "</div>" +
      '<button class="btn crimson" id="btnBraceroRapid" type="button">' + svgIcon("bolt", 13) + " Generate Anti-Bracero 2.0 Press &amp; Op-Ed Kit →</button>" +
      "</div>" +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:14px;" class="bracero-two-col">' +
      "<div>" +
      '<div class="num" style="font-size:10.5px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);">What H.R. 4367 / H.R. 9535 Proposes &amp; 1942–1964 Historical Precedent</div>' +
      '<p style="font-size:12.6px;line-height:1.5;margin:6px 0 10px 0;">' + esc(b.what_it_proposes || "") + "</p>" +
      '<p style="font-size:12.3px;line-height:1.48;color:var(--ink-2);background:var(--bg-subtle);padding:9px 11px;border-left:3px solid var(--lupe-navy);margin:0;">' +
      esc(b.historical_context_1942_1964 || "") +
      "</p>" +
      "</div>" +
      "<div>" +
      '<div class="num" style="font-size:10.5px;font-weight:700;text-transform:uppercase;color:var(--lupe-red);">5 Structural Dangers for Farmworkers &amp; Border Families</div>' +
      '<ul style="font-size:12.4px;line-height:1.45;padding-left:18px;margin:6px 0 10px 0;">' + dangers + "</ul>" +
      "</div>" +
      "</div>" +
      '<div style="margin-top:14px;">' +
      '<div class="num" style="font-size:10.5px;font-weight:700;text-transform:uppercase;color:var(--lupe-navy);margin-bottom:6px;">Side-by-Side Statutory Comparison Matrix</div>' +
      '<div class="table-scroll-wrap"><table class="data-table"><thead><tr>' +
      '<th style="width:17%">Policy Dimension</th>' +
      '<th style="width:28%">Bracero 2.0 / SAWA (H.R. 4367 / H.R. 9535)</th>' +
      '<th style="width:27%">Farm Workforce Modernization (H.R. 3227)</th>' +
      '<th style="width:28%">LUPE Dignidad &amp; Portable Labor Standard</th>' +
      "</tr></thead><tbody>" +
      compRows +
      "</tbody></table></div>" +
      "</div>" +
      "</div>";

    const btnBr = document.getElementById("btnBraceroRapid");
    if (btnBr) {
      btnBr.addEventListener("click", function () {
        const dlc = (DATA.representatives || []).find(function (r) { return r.name.includes("De La Cruz"); });
        jumpToRapidResponse("bracero_2_captive_labor", dlc ? dlc.id : "", "H.R. 4367 (Bracero Program 2.0 Act) & H.R. 9535 (SAWA)");
      });
    }

    // Floor vehicles table
    const fBody = document.getElementById("floorVehiclesBody");
    fBody.innerHTML = (DATA.national_floor_vehicles || [])
      .map(function (v) {
        const stCls =
          v.lupe_stance === "Support"
            ? "z-champion_co_leads"
            : v.lupe_stance === "Oppose"
            ? "z-immovable_opposition"
            : "z-heat_sink_swing";
        const icon = v.lupe_stance === "Support" ? "▲ " : v.lupe_stance === "Oppose" ? "▼ " : "◆ ";
        return (
          "<tr>" +
          '<td class="num" style="font-weight:700;font-size:12px;color:var(--lupe-navy);">' + esc(v.bill_code) + "</td>" +
          '<td><span class="zone-pill ' + stCls + '">' + icon + esc(v.lupe_stance) + "</span></td>" +
          "<td>" +
          '<div style="font-weight:700;font-size:12.8px;">' + esc(v.title) + "</div>" +
          '<div style="font-size:11.4px;color:var(--ink-muted);margin-top:2px;">' +
          esc(Array.isArray(v.lead_sponsors) ? v.lead_sponsors.join(", ") : v.lead_sponsors) +
          "</div>" +
          "</td>" +
          "<td>" +
          '<div style="font-size:12.2px;line-height:1.42;">' + esc(v.summary) + "</div>" +
          '<div class="num" style="font-size:10.8px;color:var(--ink-muted);margin-top:4px;">Momentum: ' + esc(v.floor_risk_or_momentum) + "</div>" +
          "</td>" +
          '<td style="font-size:12px;color:var(--ink-2);line-height:1.4;">' + esc(v.lupe_rapid_angle) + "</td>" +
          "<td>" +
          '<button class="btn primary" data-floor-rr="' + esc(v.bill_code + " — " + v.title) + '" data-floor-stance="' + esc(v.lupe_stance) + '" type="button">Respond →</button>' +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    fBody.querySelectorAll("[data-floor-rr]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const billLabel = btn.getAttribute("data-floor-rr");
        const st = btn.getAttribute("data-floor-stance");
        let kit = "mass_enforcement_floor_bill";
        if (billLabel.toLowerCase().includes("bracero") || billLabel.includes("4367")) kit = "bracero_2_captive_labor";
        else if (billLabel.toLowerCase().includes("appropriations")) kit = "dhs_or_ols_budget_markup";
        else if (billLabel.toLowerCase().includes("sensitive")) kit = "sensitive_locations_or_287g_raid";
        else if (st === "Support") kit = "proactive_champion_bill_drop";
        jumpToRapidResponse(kit, "", billLabel);
      });
    });
  }

  // Render Workspace 03: Policy Solutions Idea Board
  function renderIdeaBoard() {
    const items = (DATA.idea_board_solutions || []).filter(function (s) {
      return state.ideaCat === "ALL" || s.category === state.ideaCat;
    });

    document.getElementById("ideaBoardGrid").innerHTML = items
      .map(function (s) {
        return (
          '<article class="idea-cell">' +
          "<div>" +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">' +
          '<span class="rail-kicker" style="color:var(--lupe-red);">' + esc(s.id + " · " + s.category) + "</span>" +
          '<span class="num" style="font-size:10.3px;background:var(--bg-subtle);padding:2px 6px;border:1px solid var(--rule);">' + esc(s.horizon) + "</span>" +
          "</div>" +
          '<h3 style="font-family:var(--serif);font-size:21px;margin:2px 0;line-height:1.15;color:var(--lupe-navy);">' + esc(s.title) + "</h3>" +
          '<div style="font-size:11.8px;color:var(--ink-muted);font-style:italic;margin-bottom:8px;">' + esc(s.title_es || "") + "</div>" +
          '<div style="font-size:12.3px;color:var(--ink-2);line-height:1.45;"><strong>Today\'s Bottleneck:</strong> ' + esc(s.problem_diagnosis) + "</div>" +
          '<div class="idea-compare">' +
          '<div class="trap-box"><strong>' + svgIcon("close", 11) + " False-Solution Trap:</strong><br/>" + esc(s.false_solution_trap) + "</div>" +
          '<div class="fix-box"><strong>' + svgIcon("check", 11) + " LUPE Structural Fix:</strong><br/>" + esc(s.lupe_structural_fix) + "</div>" +
          "</div>" +
          "</div>" +
          '<div style="border-top:1px dotted var(--rule);padding-top:8px;font-size:11.8px;">' +
          '<div><strong>Vehicle:</strong> <span class="num" style="font-size:11.2px;">' + esc(s.statutory_or_exec_vehicle) + "</span></div>" +
          '<div style="margin-top:3px;"><strong>Unexpected Coalition Allies:</strong> ' +
          esc(Array.isArray(s.unexpected_coalition_allies) ? s.unexpected_coalition_allies.join(", ") : s.unexpected_coalition_allies) +
          "</div>" +
          '<div style="margin-top:3px;color:var(--ally-champion);font-weight:600;">Impact: ' + esc(s.impact_metric) + "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  // Render Workspace 04: Rapid-Response Studio
  function initRapidSelects() {
    const kits = DATA.rapid_response_kits || [];
    const kitSel = document.getElementById("rrPlaybookSelect");
    if (!state.rrKitId && kits.length) state.rrKitId = kits[0].id;
    kitSel.innerHTML = kits
      .map(function (k) {
        return '<option value="' + esc(k.id) + '">' + esc(k.name) + "</option>";
      })
      .join("");
    kitSel.value = state.rrKitId;

    const reps = DATA.representatives || [];
    const repSel = document.getElementById("rrTargetRepSelect");
    if (!state.rrRepId && reps.length) {
      const dlc = reps.find(function (r) { return r.name.includes("De La Cruz"); });
      state.rrRepId = dlc ? dlc.id : reps[0].id;
    }
    repSel.innerHTML = reps
      .map(function (r) {
        return (
          '<option value="' +
          esc(r.id) +
          '">' +
          esc(r.name + " (" + r.party + "-" + r.district + ") · " + (ZONE_SHORT[r.persuasion_zone] || "")) +
          "</option>"
        );
      })
      .join("");
    repSel.value = state.rrRepId;
  }

  function buildRapidText() {
    const kits = DATA.rapid_response_kits || [];
    const kit = kits.find(function (k) { return k.id === state.rrKitId; }) || kits[0];
    if (!kit) return "No rapid-response kit loaded.";

    const rep = (DATA.representatives || []).find(function (r) { return r.id === state.rrRepId; });
    const repLabel = rep ? rep.name + " (" + rep.party + "-" + rep.district + ")" : "Congressional Sponsors";

    const slaBadge = document.getElementById("rrSlaBadge");
    if (slaBadge) slaBadge.textContent = "SLA: " + (kit.turnaround_sla || "< 2 Hours");

    const rawStat = (document.getElementById("rrStatInput").value || "").trim().replace(/\.+$/, "");
    const rawQuote = (document.getElementById("rrQuoteInput").value || "").trim().replace(/^"+|"+$/g, "");
    const tokens = {
      BILL_OR_ACTION: document.getElementById("rrBillInput").value || "(H.R. 4367 & H.R. 9535)",
      TARGET_REP: repLabel,
      DISTRICT_OR_REGION: document.getElementById("rrRegionInput").value || "Rio Grande Valley & Agricultural Districts",
      LUPE_SPOKESPERSON: document.getElementById("rrSpokespersonInput").value || "LUPE Executive Leadership",
      KEY_LOCAL_STAT: rawStat,
      CUSTOM_QUOTE: rawQuote,
    };

    const rawTemplate = String(kit[state.rrTab] || kit.press_release_en || "");
    return rawTemplate.replace(/\{\{([A-Z0-9_]+)\}\}/g, function (_, k) {
      return tokens[k] != null ? tokens[k] : "[" + k + "]";
    });
  }

  function renderRapidOutput() {
    document.getElementById("rrOutputPaper").textContent = buildRapidText();
  }

  function jumpToRapidResponse(kitId, repId, billText) {
    if (kitId) state.rrKitId = kitId;
    if (repId) state.rrRepId = repId;
    initRapidSelects();
    if (billText) document.getElementById("rrBillInput").value = billText;
    const rep = (DATA.representatives || []).find(function (r) { return r.id === state.rrRepId; });
    if (rep && rep.district_economy_drivers) {
      document.getElementById("rrRegionInput").value =
        rep.district + " (" + rep.state + ") — " + rep.district_economy_drivers.slice(0, 72);
    }
    switchWorkspace("rapid");
    renderRapidOutput();
  }

  // Render Workspace 05: 2027 Calendar & How Coalitions Support Allies (501c3 vs 501c4 Branded Guardrails)
  function renderCalendarAndPlaybook() {
    const guide = DATA.coalition_support_guide || {};
    const c3 = guide.c3_permissible_support_levers || [];
    const c4 = guide.c4_and_coalition_accountability_levers || {};
    const compareRows = c4.c3_allowed_vs_c4_exclusive || [];
    const checklist = c4.operational_checklist || [];
    const partners = guide.national_and_texas_partner_matrix || [];

    document.getElementById("allyPlaybookStage").innerHTML =
      '<div style="border-top:2px solid var(--lupe-navy);border-bottom:1.5px solid var(--lupe-navy);padding:14px 0 18px 0;">' +
      '<div class="rail-kicker" style="color:var(--lupe-red);">Coalition Representative-Support Architecture &amp; IRS Compliance Firewall</div>' +
      '<h2 style="font-family:var(--serif);font-size:23px;margin:3px 0 8px 0;color:var(--lupe-navy);">How Immigration Organizations Legally Support, Move &amp; Protect Representatives</h2>' +
      '<div style="background:var(--bg-subtle);border-left:4px solid var(--lupe-navy);padding:10px 13px;font-size:12.3px;margin-bottom:14px;">' +
      "<strong>501(c)(3) vs. 501(c)(4) Legal Firewall:</strong> " +
      esc(c4.legal_firewall_principle || "501(c)(3) nonpartisan policy advocacy, constituent story delegations, and economic research remain strictly separated from independent 501(c)(4) electoral accountability.") +
      "</div>" +
      '<div class="c3-c4-compare-grid">' +
      '<div class="entity-col-card">' +
      '<div class="entity-col-header c3-header">' +
      '<img src="assets/lupe_logo_blue_trim.png" alt="La Unión del Pueblo Entero 501(c)(3)" style="height:26px;width:auto;display:block;" />' +
      '<span class="entity-status-badge c3-badge">501(c)(3) LA UNIÓN DEL PUEBLO ENTERO</span>' +
      "</div>" +
      '<div class="entity-col-body">' +
      compareRows
        .map(function (row) {
          return (
            '<div class="entity-rule-row">' +
            '<div style="font-weight:700;color:var(--lupe-navy);margin-bottom:2px;">' + esc(row.activity) + "</div>" +
            '<div style="color:var(--ink-2);"><strong>501(c)(3) Rule:</strong> ' + esc(row.c3_status) + "</div>" +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      "</div>" +
      '<div class="entity-col-card">' +
      '<div class="entity-col-header c4-header">' +
      '<img src="assets/lupe_votes_dark_trim.png" alt="LUPE Votes 501(c)(4)" style="height:22px;width:auto;display:block;" />' +
      '<span class="entity-status-badge c4-badge">501(c)(4) LUPE VOTES</span>' +
      "</div>" +
      '<div class="entity-col-body">' +
      compareRows
        .map(function (row) {
          return (
            '<div class="entity-rule-row">' +
            '<div style="font-weight:700;color:var(--lupe-navy);margin-bottom:2px;">' + esc(row.activity) + "</div>" +
            '<div style="color:var(--ink-2);"><strong>501(c)(4) Rule:</strong> ' + esc(row.c4_status) + "</div>" +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      "</div>" +
      "</div>" +
      (checklist.length
        ? '<div style="background:#FFFDF6;border:1px solid var(--lupe-navy);padding:10px 13px;margin-bottom:14px;">' +
          '<div class="num" style="font-size:10.2px;font-weight:700;text-transform:uppercase;color:var(--lupe-navy);margin-bottom:5px;">Staff Firewall Operational Checklist</div>' +
          '<ul style="margin:0;padding-left:18px;font-size:12px;color:var(--ink-2);line-height:1.45;">' +
          checklist.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") +
          "</ul></div>"
        : "") +
      '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;" class="c3-grid">' +
      c3
        .map(function (lv) {
          return (
            '<div style="background:var(--bg-elev);border:1px solid var(--rule);border-top:2.5px solid var(--ally-champion);padding:11px 13px;">' +
            '<div style="font-weight:700;font-size:12.8px;color:var(--ally-champion);margin-bottom:4px;display:flex;align-items:center;gap:5px;">' + svgIcon("check", 13) + " " + esc(lv.lever || lv.title) + "</div>" +
            '<div style="font-size:12px;color:var(--ink-2);line-height:1.42;margin-bottom:6px;">' + esc(lv.description) + "</div>" +
            '<div class="num" style="font-size:10.5px;color:var(--ink-muted);">' + esc(lv.legal_guardrail || "") + "</div>" +
            "</div>"
          );
        })
        .join("") +
      "</div>" +
      '<div style="margin-top:16px;">' +
      '<h3 style="font-family:var(--serif);font-size:19px;margin:0 0 8px 0;color:var(--lupe-navy);">National &amp; Texas Immigration Coalition Table Matrix</h3>' +
      '<div class="table-scroll-wrap"><table class="data-table"><thead><tr><th style="width:26%">Coalition Partner</th><th style="width:37%">Core Legislative &amp; Legal Specialty</th><th style="width:37%">How LUPE Plugs In</th></tr></thead><tbody>' +
      partners
        .map(function (p) {
          return (
            "<tr>" +
            '<td style="font-weight:700;color:var(--lupe-navy);">' + esc(p.partner) + "</td>" +
            "<td>" + esc(p.specialty) + "</td>" +
            "<td>" + esc(p.how_lupe_plugs_in) + "</td>" +
            "</tr>"
          );
        })
        .join("") +
      "</tbody></table></div>" +
      "</div>" +
      "</div>";

    const calRows = (DATA.calendar_2027 || []).filter(function (c) {
      if (state.calVenue === "ALL") return true;
      const v = String(c.venue || "");
      if (state.calVenue === "D.C.") return v.includes("D.C.");
      if (state.calVenue === "Austin") return v.includes("Austin");
      return v.includes("District") || v.includes("Coalition");
    });

    document.getElementById("calendarTableBody").innerHTML = calRows
      .map(function (c) {
        return (
          "<tr>" +
          "<td>" +
          '<div style="font-weight:700;color:var(--lupe-navy);">' + esc(c.month) + "</div>" +
          '<div class="num" style="font-size:11px;color:var(--ink-muted);">' + esc(c.date_window) + "</div>" +
          "</td>" +
          '<td><span class="zone-pill z-border_frontline_allies">' + esc(c.venue) + "</span></td>" +
          '<td style="font-weight:700;">' + esc(c.event_title) + "</td>" +
          '<td style="font-size:12.2px;color:var(--ink-2);">' + esc(c.immigration_stakes) + "</td>" +
          '<td style="font-size:12.2px;">' + esc(c.lupe_and_coalition_action) + "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  // Render Workspace 06: Active 2-Researcher Daily Briefing Desk
  function renderResearchersDesk() {
    const rMeta = (DATA.meta && DATA.meta.researchers) || {};
    const r1 = rMeta.researcher_01 || {};
    const r2 = rMeta.researcher_02 || {};
    const dispatches = (DATA.live_dispatches || []).filter(function (d) {
      return state.dispatchTier === "ALL" || d.action_tier === state.dispatchTier;
    });

    const cmdLive = "python3 scripts/run_immigration_research_desk.py --fetch-live";

    document.getElementById("researcherDeskHeader").innerHTML =
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:18px;" class="bracero-two-col">' +
      '<div style="background:var(--bg-elev);border:1px solid var(--lupe-navy);border-top:3px solid var(--ally-frontline);padding:14px 16px;">' +
      '<div class="rail-kicker" style="color:var(--ally-frontline);">ACTIVE RESEARCHER 01 · AUTOMATED MONITOR</div>' +
      '<h3 style="font-family:var(--serif);font-size:21px;margin:3px 0;color:var(--lupe-navy);">' + esc(r1.name || "Floor, H-2A & Federal Register Docket Monitor") + "</h3>" +
      '<div style="font-size:12.2px;color:var(--ink-2);margin-bottom:8px;">' + esc(r1.focus || "") + "</div>" +
      '<div class="num" style="font-size:11.2px;background:var(--bg-subtle);padding:6px 9px;">Items Triaged Today: <strong>' +
      (r1.items_produced || 19) +
      "</strong> (Live Federal Register DHS / USCIS / DOL H-2A / CBP dockets + Floor Watch)</div>" +
      "</div>" +
      '<div style="background:var(--bg-elev);border:1px solid var(--lupe-navy);border-top:3px solid var(--lupe-red);padding:14px 16px;">' +
      '<div class="rail-kicker" style="color:var(--lupe-red);">ACTIVE RESEARCHER 02 · BRIEFING WRITER</div>' +
      '<h3 style="font-family:var(--serif);font-size:21px;margin:3px 0;color:var(--lupe-navy);">' + esc(r2.name || "Member Persuasion & Daily Briefing Desk Writer") + "</h3>" +
      '<div style="font-size:12.2px;color:var(--ink-2);margin-bottom:8px;">' + esc(r2.focus || "") + "</div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
      '<button class="btn primary" id="btnDownloadDailyMd" type="button">Download Today\'s Briefing (.md)</button>' +
      '<button class="btn" id="btnCopyDeskCmd" type="button">Copy Live Refresh CLI</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="filter-strip" style="margin-bottom:10px;">' +
      '<div class="seg-group" id="dispatchTierGroup">' +
      '<button class="seg-btn' + (state.dispatchTier === "ALL" ? " active" : "") + '" data-dtier="ALL" type="button">All Live Dispatches (' + (DATA.live_dispatches || []).length + ")</button>" +
      '<button class="seg-btn' + (state.dispatchTier === "RAPID_REBUTTAL" ? " active" : "") + '" data-dtier="RAPID_REBUTTAL" type="button">▼ RAPID_REBUTTAL</button>' +
      '<button class="seg-btn' + (state.dispatchTier === "HEAT_SINK_WHIP" ? " active" : "") + '" data-dtier="HEAT_SINK_WHIP" type="button">◆ HEAT_SINK_WHIP</button>' +
      '<button class="seg-btn' + (state.dispatchTier === "COMMENT_DEADLINE" ? " active" : "") + '" data-dtier="COMMENT_DEADLINE" type="button">◈ COMMENT_DEADLINE</button>' +
      '<button class="seg-btn' + (state.dispatchTier === "ALLY_AMPLIFY" ? " active" : "") + '" data-dtier="ALLY_AMPLIFY" type="button">▲ ALLY_AMPLIFY</button>' +
      "</div>" +
      "</div>" +
      '<div class="table-scroll-wrap" style="margin-bottom:24px;">' +
      '<table class="data-table">' +
      "<thead><tr><th style='width:14%'>Action Tier</th><th style='width:13%'>Researcher &amp; Date</th><th style='width:31%'>Docket / Dispatch Title</th><th style='width:27%'>Summary &amp; Stakes</th><th style='width:15%'>Recommended Move</th></tr></thead>" +
      "<tbody>" +
      dispatches
        .map(function (d) {
          const cls =
            d.action_tier === "RAPID_REBUTTAL"
              ? "z-immovable_opposition"
              : d.action_tier === "HEAT_SINK_WHIP"
              ? "z-heat_sink_swing"
              : d.action_tier === "ALLY_AMPLIFY"
              ? "z-champion_co_leads"
              : "z-border_frontline_allies";
          return (
            "<tr>" +
            '<td><span class="zone-pill ' + cls + '">' + esc(d.action_tier) + "</span></td>" +
            '<td class="num" style="font-size:11px;"><div>' + esc(d.researcher || "R-01") + "</div><div style='color:var(--ink-muted);'>" + esc(d.date || "") + "</div></td>" +
            "<td>" +
            '<div style="font-weight:700;color:var(--lupe-navy);">' + esc(d.title) + "</div>" +
            (d.url ? '<a href="' + esc(d.url) + '" target="_blank" rel="noopener noreferrer" class="num" style="font-size:10.8px;color:var(--lupe-cobalt);">Official Source ↗</a>' : "") +
            "</td>" +
            '<td style="font-size:12px;color:var(--ink-2);">' + esc((d.summary || "").slice(0, 210)) + "</td>" +
            '<td style="font-size:11.8px;">' + esc(d.recommended_action || "") + "</td>" +
            "</tr>"
          );
        })
        .join("") +
      "</tbody></table></div>" +
      '<div class="output-sheet">' +
      '<div class="output-bar"><strong>Compiled Daily Briefing Memorandum (briefings/latest_immigration_daily_brief.md)</strong><span class="num" style="font-size:11px;color:var(--ink-muted);">CLI: ' + esc(cmdLive) + "</span></div>" +
      '<div class="press-paper" style="font-family:var(--mono);font-size:12.2px;">' +
      esc(DATA.daily_brief_markdown || "Run scripts/run_immigration_research_desk.py to generate daily briefing.") +
      "</div>" +
      "</div>";

    document.querySelectorAll("#dispatchTierGroup .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.dispatchTier = btn.getAttribute("data-dtier");
        renderResearchersDesk();
      });
    });

    const dlBtn = document.getElementById("btnDownloadDailyMd");
    if (dlBtn) {
      dlBtn.addEventListener("click", function () {
        const blob = new Blob([DATA.daily_brief_markdown || ""], { type: "text/markdown;charset=utf-8;" });
        const u = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = u;
        a.download = (DATA.meta.brief_date || "2026-12-27") + "_LUPE_Immigration_Daily_Brief.md";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(u);
        toast("Downloaded daily researcher briefing (.md).");
      });
    }

    const cpCmd = document.getElementById("btnCopyDeskCmd");
    if (cpCmd) {
      cpCmd.addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(cmdLive);
        toast("Copied 2-researcher live refresh command.");
      });
    }
  }

  function wireControls() {
    // Badges
    document.getElementById("badgeRepCount").textContent = String((DATA.representatives || []).length);
    document.getElementById("badgeFloorCount").textContent = String((DATA.national_floor_vehicles || []).length);
    document.getElementById("badgeIdeaCount").textContent = String((DATA.idea_board_solutions || []).length);
    document.getElementById("badgeDispatchCount").textContent = String((DATA.live_dispatches || []).length);

    // Populate state dropdown
    const stateSel = document.getElementById("stateFilterSelect");
    const uniqueStates = Array.from(new Set((DATA.representatives || []).map(function (r) { return r.state; }))).sort();
    uniqueStates.forEach(function (st) {
      const info = (DATA.states_summary && DATA.states_summary[st]) || {};
      const opt = document.createElement("option");
      opt.value = st;
      opt.textContent = (info.state_name || st) + " (" + (info.rep_count || 1) + ")";
      stateSel.appendChild(opt);
    });
    stateSel.value = state.selectedState;

    // Collapsible Icon Rail & Mobile Overlay
    document.getElementById("btnToggleRail").addEventListener("click", function () {
      const shell = document.getElementById("warroomShell");
      if (window.innerWidth <= 980) {
        document.getElementById("expRail").classList.remove("mobile-open");
        document.getElementById("drawerMask").classList.remove("open");
      } else {
        shell.classList.toggle("rail-collapsed");
      }
    });

    document.getElementById("btnMobileDrawer").addEventListener("click", function () {
      document.getElementById("expRail").classList.add("mobile-open");
      document.getElementById("drawerMask").classList.add("open");
    });

    document.querySelectorAll(".r-item[data-wview]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchWorkspace(btn.getAttribute("data-wview"));
      });
    });

    document.getElementById("btnJumpRapid").addEventListener("click", function () {
      switchWorkspace("rapid");
    });
    document.getElementById("btnJumpDailyBrief").addEventListener("click", function () {
      switchWorkspace("researchers");
    });
    document.getElementById("btnShareWarroom").addEventListener("click", function () {
      syncUrlParams();
      if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
      toast("Copied filtered War Room URL to clipboard.");
    });

    // Map metric toggle
    document.querySelectorAll("#mapMetricToggle .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.mapMode = btn.getAttribute("data-mapmode");
        document.querySelectorAll("#mapMetricToggle .seg-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderHeatmapWorkspace();
      });
    });

    // Party, State & Search filters
    document.querySelectorAll("#partyFilterGrp .seg-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-party") === state.selectedParty);
      btn.addEventListener("click", function () {
        state.selectedParty = btn.getAttribute("data-party");
        document.querySelectorAll("#partyFilterGrp .seg-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        syncUrlParams();
        renderHeatmapWorkspace();
      });
    });

    stateSel.addEventListener("change", function () {
      state.selectedState = stateSel.value;
      syncUrlParams();
      renderHeatmapWorkspace();
    });

    const repInp = document.getElementById("repSearchInput");
    repInp.value = state.repQuery;
    repInp.addEventListener("input", function () {
      state.repQuery = repInp.value;
      syncUrlParams();
      renderHeatmapWorkspace();
    });

    document.getElementById("btnResetRepFilters").addEventListener("click", function () {
      state.selectedState = "ALL";
      state.selectedZone = "ALL";
      state.selectedParty = "ALL";
      state.repQuery = "";
      stateSel.value = "ALL";
      repInp.value = "";
      document.querySelectorAll("#partyFilterGrp .seg-btn").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-party") === "ALL");
      });
      syncUrlParams();
      renderHeatmapWorkspace();
    });

    // Idea board category filter
    document.querySelectorAll("#ideaCatGroup .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.ideaCat = btn.getAttribute("data-ideacat");
        document.querySelectorAll("#ideaCatGroup .seg-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderIdeaBoard();
      });
    });

    // Rapid-response controls
    initRapidSelects();
    document.getElementById("rrPlaybookSelect").addEventListener("change", function (e) {
      state.rrKitId = e.target.value;
      renderRapidOutput();
    });
    document.getElementById("rrTargetRepSelect").addEventListener("change", function (e) {
      state.rrRepId = e.target.value;
      renderRapidOutput();
    });
    ["rrBillInput", "rrRegionInput", "rrSpokespersonInput", "rrStatInput", "rrQuoteInput"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", renderRapidOutput);
    });
    document.querySelectorAll("#rrTabStrip .out-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        state.rrTab = tab.getAttribute("data-rrtab");
        document.querySelectorAll("#rrTabStrip .out-tab").forEach(function (t) {
          t.classList.toggle("active", t === tab);
        });
        renderRapidOutput();
      });
    });

    document.getElementById("btnCopyRapid").addEventListener("click", function () {
      const txt = buildRapidText();
      if (navigator.clipboard) navigator.clipboard.writeText(txt);
      toast("Copied " + state.rrTab + " output to clipboard.");
    });
    document.getElementById("btnDownloadRapid").addEventListener("click", function () {
      const txt = buildRapidText();
      const blob = new Blob([txt], { type: "text/markdown;charset=utf-8;" });
      const u = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = u;
      a.download = "LUPE_Rapid_Response_" + state.rrKitId + "_" + state.rrTab + ".md";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(u);
      toast("Downloaded rapid-response packet (.md).");
    });

    // Calendar filter
    document.querySelectorAll("#calVenueGroup .seg-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.calVenue = btn.getAttribute("data-calvenue");
        document.querySelectorAll("#calVenueGroup .seg-btn").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderCalendarAndPlaybook();
      });
    });

    // Backdrop & Escape
    document.getElementById("drawerMask").addEventListener("click", function () {
      document.getElementById("expRail").classList.remove("mobile-open");
      closeRepDossier();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        document.getElementById("expRail").classList.remove("mobile-open");
        closeRepDossier();
      }
    });
  }

  readUrlParams();
  wireControls();
  renderHeatmapWorkspace();
  renderBraceroWorkspace();
  renderIdeaBoard();
  renderRapidOutput();
  renderCalendarAndPlaybook();
  renderResearchersDesk();
  switchWorkspace(state.wview);
})();
