#!/usr/bin/env python3
"""
LUPE Legislative Workbench — 2-Researcher Autonomous Immigration Briefing & Bundle Compiler.

Executes two specialized research desks:
  - Researcher 01: Floor, H-2A & Federal Register Docket Monitor
  - Researcher 02: Member Persuasion & Daily Briefing Desk Writer

Loads `data/immigration_national_reps.json` and
`data/immigration_strategy_and_rapid_response.json` (with graceful fallback defaults
if either file is absent or mid-write), optionally queries public Federal Register,
GovTrack, and Congress.gov APIs (`--fetch-live`), classifies dispatches into LUPE
action tiers (`RAPID_REBUTTAL`, `HEAT_SINK_WHIP`, `COMMENT_DEADLINE`, `ALLY_AMPLIFY`),
and compiles:
  - `briefings/YYYY-MM-DD_immigration_daily_brief.md`
  - `briefings/latest_immigration_daily_brief.md`
  - `data/immigration_war_room_bundle.json`
  - `data/immigration_war_room_bundle.js` (window.LUPE_IMMIGRATION_BUNDLE)

Compatible with macOS `/usr/bin/python3` (Python 3.9.6, standard library only).
"""
from __future__ import annotations

import argparse
from collections import Counter
from datetime import datetime, timezone
import hashlib
import html
import json
import os
from pathlib import Path
import re
import sys
from typing import Any, Dict, List, Optional, Tuple
import urllib.error
import urllib.parse
import urllib.request


SCHEMA_VERSION = "1.0.0"
DEFAULT_TIMEOUT_SEC = 12
USER_AGENT = "LUPE-Immigration-Research-Desk/1.0 (civic-policy-workbench)"

FEDREG_URL = (
    "https://www.federalregister.gov/api/v1/documents.json"
    "?per_page=12&order=newest"
    "&conditions[term]=immigration+OR+H-2A+OR+asylum+OR+border"
)
GOVTRACK_URL = (
    "https://www.govtrack.us/api/v2/bill"
    "?congress=119&q=immigration&limit=10"
)
CONGRESS_BILL_URL_TEMPLATE = (
    "https://api.congress.gov/v3/bill/{congress}"
    "?limit=20&sort=updateDate+desc&format=json&api_key={api_key}"
)

ACTION_TIERS = (
    "RAPID_REBUTTAL",
    "HEAT_SINK_WHIP",
    "COMMENT_DEADLINE",
    "ALLY_AMPLIFY",
)

US_STATE_NAMES: Dict[str, str] = {
    "AL": "Alabama",
    "AK": "Alaska",
    "AZ": "Arizona",
    "AR": "Arkansas",
    "CA": "California",
    "CO": "Colorado",
    "CT": "Connecticut",
    "DE": "Delaware",
    "FL": "Florida",
    "GA": "Georgia",
    "HI": "Hawaii",
    "ID": "Idaho",
    "IL": "Illinois",
    "IN": "Indiana",
    "IA": "Iowa",
    "KS": "Kansas",
    "KY": "Kentucky",
    "LA": "Louisiana",
    "ME": "Maine",
    "MD": "Maryland",
    "MA": "Massachusetts",
    "MI": "Michigan",
    "MN": "Minnesota",
    "MS": "Mississippi",
    "MO": "Missouri",
    "MT": "Montana",
    "NE": "Nebraska",
    "NV": "Nevada",
    "NH": "New Hampshire",
    "NJ": "New Jersey",
    "NM": "New Mexico",
    "NY": "New York",
    "NC": "North Carolina",
    "ND": "North Dakota",
    "OH": "Ohio",
    "OK": "Oklahoma",
    "OR": "Oregon",
    "PA": "Pennsylvania",
    "RI": "Rhode Island",
    "SC": "South Carolina",
    "SD": "South Dakota",
    "TN": "Tennessee",
    "TX": "Texas",
    "UT": "Utah",
    "VT": "Vermont",
    "VA": "Virginia",
    "WA": "Washington",
    "WV": "West Virginia",
    "WI": "Wisconsin",
    "WY": "Wyoming",
}

ZONE_PRIORITY_ORDER: Tuple[str, ...] = (
    "heat_sink_swing",
    "guestworker_wedge",
    "appropriations_gatekeeper",
    "solid_ally",
    "hard_opposition",
)

DEFAULT_PERSUASION_ZONES: List[Dict[str, Any]] = [
    {
        "id": "heat_sink_swing",
        "label": "Heat-Sink Swing Targets",
        "color": "#B45309",
        "description": (
            "Border, swing-district, and bipartisan-negotiation members whose votes "
            "absorb floor pressure and decide whether harmful enforcement riders or "
            "clean protections move."
        ),
        "playbook": "High-touch district accountability, economic impact briefs, and direct constituent whip calls.",
    },
    {
        "id": "guestworker_wedge",
        "label": "Guestworker & Ag-Wedge Targets",
        "color": "#7C2D12",
        "description": (
            "Agricultural-district and farm-state lawmakers torn between grower labor "
            "supply demands (Bracero 2.0 / H-2A) and restrictionist caucus pressure."
        ),
        "playbook": "Pair grower stability facts with non-negotiable farmworker wage, portability, and heat-safety floors.",
    },
    {
        "id": "appropriations_gatekeeper",
        "label": "DHS Appropriations Gatekeepers",
        "color": "#1D4ED8",
        "description": (
            "House and Senate Appropriations members controlling ICE detention bed caps, "
            "CBP oversight riders, and legal orientation funding."
        ),
        "playbook": "Target markup riders, body-worn camera compliance language, and sensitive-locations guardrails.",
    },
    {
        "id": "solid_ally",
        "label": "Solid Coalition Allies",
        "color": "#15803D",
        "description": (
            "Consistent pro-immigrant champions sponsoring Dreamer, TPS, Sensitive Locations, "
            "and worker-protection bills."
        ),
        "playbook": "Amplify floor speeches, co-host town halls, and hold firm against poison-pill concessions.",
    },
    {
        "id": "hard_opposition",
        "label": "Enforcement-Only Opposition",
        "color": "#991B1B",
        "description": (
            "Members advancing mass-detention, expedited-removal, or wage-cut mandates "
            "requiring rapid public rebuttal."
        ),
        "playbook": "Rapid-rebuttal fact sheets exposing economic, constitutional, and community harms.",
    },
]

DEFAULT_BRACERO_2_SPOTLIGHT: Dict[str, Any] = {
    "id": "bracero_2_h2a_spotlight",
    "title": "Bracero 2.0 / H-2A Guestworker Expansion Watch",
    "subtitle": "Guarding against employer-tied guestworker expansion without earned status or wage floors",
    "risk_level": "HIGH",
    "status": "Active Committee & Grower-Coalition Negotiation Entering 120th Congress",
    "core_threat": (
        "Proposals modeled as 'Bracero 2.0' expand employer-tied H-2A temporary agricultural "
        "visas into year-round sectors while freezing or cutting Adverse Effect Wage Rates (AEWR), "
        "weakening domestic recruitment rules, and omitting a pathway to permanent legal status."
    ),
    "worker_red_lines": [
        "No employer-bound visa expansion without worker portability across certified employers.",
        "Preserve DOL Adverse Effect Wage Rate (AEWR) methodology and oppose wage-freeze riders.",
        "Require enforceable heat-safety, housing inspection, and anti-retaliation protections.",
        "Pair any agricultural labor modernization with earned permanent status for existing farmworkers.",
    ],
    "key_vehicles": ["H-2A / AEWR Rulemaking", "Farm Workforce Modernization Act", "Dignity Act"],
}

DEFAULT_NATIONAL_FLOOR_VEHICLES: List[Dict[str, Any]] = [
    {
        "id": "veh_bracero_2_h2a",
        "bill_number": "H-2A / Bracero 2.0",
        "title": "Bracero 2.0 / H-2A Guestworker & AEWR Proposals",
        "category": "Guestworker & Agricultural Labor",
        "status": "Active legislative & DOL regulatory watch entering 120th Congress",
        "lupe_posture": "Oppose wage cuts / employer lock-in; demand portability & earned status",
        "action_tier": "HEAT_SINK_WHIP",
        "priority": 1,
        "summary": (
            "Tracks legislative riders and DOL rulemaking modifying H-2A Adverse Effect Wage Rates, "
            "year-round ag guestworker caps, and employer housing obligations."
        ),
    },
    {
        "id": "veh_dignity_act",
        "bill_number": "H.R. 4393",
        "title": "Dignity Act (Salazar-Escobar Bipartisan Framework)",
        "category": "Comprehensive / Border & Status",
        "status": "Bipartisan negotiating benchmark for 120th Congress reintroduction",
        "lupe_posture": "Amend & Guardrail: protect Dreamers, reject E-Verify & citizenship bar",
        "action_tier": "HEAT_SINK_WHIP",
        "priority": 1,
        "summary": (
            "Combines Dreamer LPR relief and a 7-year renewable Dignity work status with mandatory "
            "nationwide E-Verify, expedited 60-day border asylum screening, and restitution fees."
        ),
    },
    {
        "id": "veh_farm_workforce",
        "bill_number": "H.R. 3227",
        "title": "Farm Workforce Modernization Act",
        "category": "Agricultural Workers & CAW Status",
        "status": "Bipartisan ag-coalition vehicle positioned for 120th Congress",
        "lupe_posture": "Support CAW green-card path with wage, housing & E-Verify safeguards",
        "action_tier": "HEAT_SINK_WHIP",
        "priority": 2,
        "summary": (
            "Creates Certified Agricultural Worker (CAW) renewable status and an earned green-card "
            "pathway alongside H-2A electronic filing and housing investments."
        ),
    },
    {
        "id": "veh_sensitive_locations",
        "bill_number": "H.R. 1061 / S. 455",
        "title": "Protecting Sensitive Locations Act",
        "category": "Enforcement Guardrails & Civil Rights",
        "status": "Carryover priority for immediate 120th Congress reintroduction",
        "lupe_posture": "Strong Support & Coalition Amplification",
        "action_tier": "ALLY_AMPLIFY",
        "priority": 1,
        "summary": (
            "Codifies restrictions on immigration enforcement actions at schools, hospitals, "
            "places of worship, courthouses, and emergency shelters."
        ),
    },
    {
        "id": "veh_dhs_approps",
        "bill_number": "FY2027 DHS Approps",
        "title": "DHS Appropriations, Detention Caps & CBP Oversight Riders",
        "category": "Appropriations & Oversight",
        "status": "Active Q1 2027 appropriations leverage point",
        "lupe_posture": "Whip against detention surge; defend legal orientation & oversight",
        "action_tier": "HEAT_SINK_WHIP",
        "priority": 1,
        "summary": (
            "Annual Homeland Security funding bill governing ICE detention bed levels, CBP "
            "body-worn cameras, Alternatives to Detention, and Legal Orientation Programs."
        ),
    },
]

DEFAULT_REPRESENTATIVES: List[Dict[str, Any]] = [
    {
        "id": "rep_tx_15",
        "name": "Rep. Monica De La Cruz",
        "chamber": "House",
        "state": "TX",
        "district": "TX-15",
        "party": "R",
        "persuasion_zone": "heat_sink_swing",
        "ally_score": 38,
        "heat_sink_urgency": 96,
        "committees": ["Financial Services"],
        "whip_hook": "Border economy, ag workforce stability, and clean Dreamer/family unity protections.",
    },
    {
        "id": "rep_tx_28",
        "name": "Rep. Henry Cuellar",
        "chamber": "House",
        "state": "TX",
        "district": "TX-28",
        "party": "D",
        "persuasion_zone": "appropriations_gatekeeper",
        "ally_score": 64,
        "heat_sink_urgency": 94,
        "committees": ["Appropriations (Homeland Security Ranking)"],
        "whip_hook": "DHS Appropriations detention guardrails, port-of-entry staffing, and due-process funding.",
    },
    {
        "id": "rep_tx_34",
        "name": "Rep. Vicente Gonzalez",
        "chamber": "House",
        "state": "TX",
        "district": "TX-34",
        "party": "D",
        "persuasion_zone": "heat_sink_swing",
        "ally_score": 74,
        "heat_sink_urgency": 88,
        "committees": ["Financial Services"],
        "whip_hook": "Hold line against mandatory E-Verify and border militarization riders in bipartisan bills.",
    },
    {
        "id": "rep_tx_16",
        "name": "Rep. Veronica Escobar",
        "chamber": "House",
        "state": "TX",
        "district": "TX-16",
        "party": "D",
        "persuasion_zone": "solid_ally",
        "ally_score": 88,
        "heat_sink_urgency": 82,
        "committees": ["Armed Services", "Judiciary"],
        "whip_hook": "Dignity Act co-lead; press for stripping citizenship exclusion & E-Verify mandates.",
    },
    {
        "id": "rep_fl_27",
        "name": "Rep. Maria Elvira Salazar",
        "chamber": "House",
        "state": "FL",
        "district": "FL-27",
        "party": "R",
        "persuasion_zone": "heat_sink_swing",
        "ally_score": 52,
        "heat_sink_urgency": 93,
        "committees": ["Foreign Affairs", "Small Business"],
        "whip_hook": "Dignity Act co-lead; leverage TPS/Dreamer community pressure to soften enforcement triggers.",
    },
    {
        "id": "rep_wa_04",
        "name": "Rep. Dan Newhouse",
        "chamber": "House",
        "state": "WA",
        "district": "WA-04",
        "party": "R",
        "persuasion_zone": "guestworker_wedge",
        "ally_score": 49,
        "heat_sink_urgency": 91,
        "committees": ["Appropriations", "Agriculture"],
        "whip_hook": "Farm Workforce Republican lead; keep CAW green-card path and block wage-cut amendments.",
    },
    {
        "id": "rep_ca_22",
        "name": "Rep. David Valadao",
        "chamber": "House",
        "state": "CA",
        "district": "CA-22",
        "party": "R",
        "persuasion_zone": "guestworker_wedge",
        "ally_score": 51,
        "heat_sink_urgency": 92,
        "committees": ["Appropriations"],
        "whip_hook": "Central Valley ag-district Appropriations vote; key bridge on Farm Workforce & DHS riders.",
    },
    {
        "id": "rep_az_06",
        "name": "Rep. Juan Ciscomani",
        "chamber": "House",
        "state": "AZ",
        "district": "AZ-06",
        "party": "R",
        "persuasion_zone": "heat_sink_swing",
        "ally_score": 41,
        "heat_sink_urgency": 89,
        "committees": ["Appropriations"],
        "whip_hook": "Border swing appropriator; press on Sensitive Locations and due-process protections.",
    },
    {
        "id": "rep_ny_13",
        "name": "Rep. Adriano Espaillat",
        "chamber": "House",
        "state": "NY",
        "district": "NY-13",
        "party": "D",
        "persuasion_zone": "solid_ally",
        "ally_score": 97,
        "heat_sink_urgency": 75,
        "committees": ["Appropriations"],
        "whip_hook": "Protecting Sensitive Locations sponsor; anchor DHS Appropriations oversight floor fight.",
    },
    {
        "id": "rep_id_02",
        "name": "Rep. Mike Simpson",
        "chamber": "House",
        "state": "ID",
        "district": "ID-02",
        "party": "R",
        "persuasion_zone": "guestworker_wedge",
        "ally_score": 44,
        "heat_sink_urgency": 84,
        "committees": ["Appropriations"],
        "whip_hook": "Dairy/ag labor vulnerability; leverage against Bracero 2.0 wage-freeze riders.",
    },
]

DEFAULT_IDEA_BOARD_SOLUTIONS: List[Dict[str, Any]] = [
    {
        "id": "idea_h2a_portability",
        "title": "H-2A Portability & AEWR Floor Counter-Proposal",
        "tier": "HEAT_SINK_WHIP",
        "summary": (
            "Replace employer-locked Bracero 2.0 expansions with portable 3-year ag work "
            "permits, binding AEWR floors, and earned green-card credit."
        ),
    },
    {
        "id": "idea_sensitive_locations_rider",
        "title": "DHS Appropriations Sensitive-Locations Guardrail Rider",
        "tier": "HEAT_SINK_WHIP",
        "summary": (
            "Attach funding prohibitions barring ICE/CBP enforcement within 1,000 feet of "
            "schools, clinics, churches, and disaster shelters."
        ),
    },
    {
        "id": "idea_clean_dream_tps",
        "title": "Clean Dreamer, Documented Dreamer & TPS Stability Package",
        "tier": "ALLY_AMPLIFY",
        "summary": (
            "Advance standalone Dream & Promise / Dream Act relief uncoupled from mandatory "
            "E-Verify or punitive border detention triggers."
        ),
    },
    {
        "id": "idea_rapid_apa_comments",
        "title": "48-Hour APA Federal Register Comment Rapid-Response Pipeline",
        "tier": "COMMENT_DEADLINE",
        "summary": (
            "Pre-staged legal, economic, and worker-testimony comment modules ready whenever "
            "DOL, DHS, or USCIS opens a 30-day docket."
        ),
    },
]

DEFAULT_RAPID_RESPONSE_KITS: List[Dict[str, Any]] = [
    {
        "id": "kit_bracero_rebuttal",
        "title": "Bracero 2.0 & H-2A Wage-Cut Rebuttal Kit",
        "action_tier": "RAPID_REBUTTAL",
        "audience": "Farmworkers, local press, ag-district congressional offices",
        "turnaround": "Same-day (<4 hrs)",
        "key_points": [
            "Employer-tied guestworker programs without portability drive wage suppression and retaliation.",
            "Existing experienced farmworkers need an earned green-card path, not permanent temporary status.",
        ],
    },
    {
        "id": "kit_sensitive_locations",
        "title": "Sensitive Locations & Know-Your-Rights Community Kit",
        "action_tier": "ALLY_AMPLIFY",
        "audience": "Schools, clinics, faith partners, mixed-status families",
        "turnaround": "Immediate",
        "key_points": [
            "Community institutions remain vital spaces for health, education, and emergency relief.",
            "Document and report any enforcement anomalies near schools, clinics, or shelters.",
        ],
    },
    {
        "id": "kit_apa_docket",
        "title": "Federal Register APA Comment Mobilization Kit",
        "action_tier": "COMMENT_DEADLINE",
        "audience": "Legal coalitions, worker centers, municipal allies",
        "turnaround": "72-hour filing window",
        "key_points": [
            "Submit unique organizational comments citing economic, family-unity, and due-process impacts.",
            "Build an administrative record for judicial review under 5 U.S.C. 553 and 706.",
        ],
    },
]

DEFAULT_CALENDAR_2027: List[Dict[str, Any]] = [
    {
        "window": "Jan 2027",
        "milestone": "120th Congress Convenes & Bill Reintroduction Sprint",
        "focus": "Reintroduce Dream & Promise, Protecting Sensitive Locations, and Farm Workforce safeguards.",
    },
    {
        "window": "Jan - Mar 2027",
        "milestone": "FY2027 DHS Appropriations & Continuing Resolution Deadlines",
        "focus": "Whip Appropriations gatekeepers on detention caps, CBP oversight, and legal access.",
    },
    {
        "window": "Spring 2027",
        "milestone": "DOL H-2A / AEWR & OSHA Heat Rulemaking Comment Windows",
        "focus": "File APA comments defending farmworker wages and enforceable heat protections.",
    },
    {
        "window": "Summer 2027",
        "milestone": "House/Senate Judiciary & Ag Workforce Markup Battles",
        "focus": "Deploy Heat-Sink Swing & Guestworker Wedge pressure against Bracero 2.0 poison pills.",
    },
]

DEFAULT_COALITION_SUPPORT_GUIDE: Dict[str, Any] = {
    "principles": [
        "Center directly impacted mixed-status families and farmworkers in every legislative trade-off.",
        "Never trade away due process, asylum access, or mandatory E-Verify for narrow temporary relief.",
        "Verify bill text, RIN dockets, and member committee assignments before issuing whip alerts.",
    ],
    "escalation_protocol": [
        "1. Researcher 01 flags docket/floor trigger and assigns action tier.",
        "2. Researcher 02 pairs target Heat-Sink Swing / Guestworker Wedge members with talking points.",
        "3. Coalition desk deploys rapid-response kit and logs district outreach feedback.",
    ],
}


def clean_text(value: Any) -> str:
    """Normalize whitespace and decode HTML entities safely."""
    if value is None:
        return ""
    text = html.unescape(str(value))
    text = re.sub(r"\s+", " ", text).strip()
    return text


def make_id(prefix: str, seed_text: str) -> str:
    """Create a deterministic short identifier from text."""
    digest = hashlib.sha256(seed_text.encode("utf-8")).hexdigest()[:10]
    return "{0}_{1}".format(prefix, digest)


def safe_float(value: Any, default: float = 0.0) -> float:
    """Convert value to float without raising."""
    try:
        return float(value)
    except (TypeError, ValueError):
        return default


def safe_int(value: Any, default: int = 0) -> int:
    """Convert value to int without raising."""
    try:
        return int(round(float(value)))
    except (TypeError, ValueError):
        return default


def http_get_json(url: str, timeout: int) -> Tuple[Optional[Any], Optional[str]]:
    """Fetch JSON over HTTP/HTTPS with clean timeout and error reporting."""
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
        return json.loads(raw), None
    except urllib.error.HTTPError as exc:
        return None, "HTTP {0}: {1}".format(exc.code, exc.reason)
    except urllib.error.URLError as exc:
        return None, "URL error: {0}".format(exc.reason)
    except (TimeoutError, OSError, json.JSONDecodeError, ValueError) as exc:
        return None, str(exc)


def load_json_with_fallback(
    path: Path,
    label: str,
) -> Tuple[Optional[Dict[str, Any]], Dict[str, Any]]:
    """
    Attempt to load a JSON file gracefully.

    If the file does not exist or is mid-write (invalid JSON), return None and a
    structured status record so the desk falls back cleanly to defaults.
    """
    rel_name = "data/{0}".format(path.name)
    if not path.exists():
        return None, {
            "file": rel_name,
            "label": label,
            "status": "missing_using_fallback",
            "detail": "File not present yet; using built-in fallback dataset.",
        }
    try:
        raw = path.read_text(encoding="utf-8")
        if not raw.strip():
            return None, {
                "file": rel_name,
                "label": label,
                "status": "empty_using_fallback",
                "detail": "File is currently empty; using built-in fallback dataset.",
            }
        parsed = json.loads(raw)
        if not isinstance(parsed, dict):
            return None, {
                "file": rel_name,
                "label": label,
                "status": "unexpected_shape_using_fallback",
                "detail": "Expected top-level JSON object; using built-in fallback dataset.",
            }
        return parsed, {
            "file": rel_name,
            "label": label,
            "status": "loaded",
            "detail": "Loaded and merged from disk.",
        }
    except (OSError, json.JSONDecodeError) as exc:
        return None, {
            "file": rel_name,
            "label": label,
            "status": "unreadable_using_fallback",
            "detail": "Could not parse ({0}); using built-in fallback dataset.".format(exc),
        }


def classify_action_tier(item: Dict[str, Any]) -> Tuple[str, str, int]:
    """
    Classify a legislative, regulatory, or research item into one of the four
    LUPE action tiers: RAPID_REBUTTAL, HEAT_SINK_WHIP, COMMENT_DEADLINE, ALLY_AMPLIFY.
    Returns (action_tier, rationale, urgency_score).
    """
    explicit = str(item.get("action_tier") or "").strip().upper()
    if explicit in ACTION_TIERS:
        urgency = safe_int(item.get("urgency_score"), 82)
        return explicit, str(item.get("tier_rationale") or "Matched explicit vehicle tier."), urgency

    text_blob = " ".join(
        [
            clean_text(item.get("title")),
            clean_text(item.get("summary")),
            clean_text(item.get("doc_type")),
            clean_text(item.get("status")),
            clean_text(item.get("comments_close_on")),
        ]
    ).lower()

    has_comment_window = bool(clean_text(item.get("comments_close_on")))
    if (
        has_comment_window
        or "proposed rule" in text_blob
        or "interim final" in text_blob
        or "nprm" in text_blob
        or "comment period" in text_blob
        or "comments close" in text_blob
        or ("federal register" in str(item.get("source") or "").lower() and "notice" in text_blob)
    ):
        return (
            "COMMENT_DEADLINE",
            "Federal Register / APA regulatory or comment-window action detected.",
            88 if has_comment_window else 78,
        )

    rebuttal_terms = (
        "expedited removal",
        "asylum ban",
        "mass deportation",
        "detention expansion",
        "e-verify mandate",
        "mandatory e-verify",
        "aewr freeze",
        "wage freeze",
        "wage cut",
        "birthright",
        "terminate tps",
        "border wall",
        "criminaliz",
        "287(g)",
        "rebuttal",
        "bracero 2.0",
    )
    if any(term in text_blob for term in rebuttal_terms):
        return (
            "RAPID_REBUTTAL",
            "High-risk enforcement, wage-suppression, or rapid-rebuttal trigger detected.",
            92,
        )

    ally_terms = (
        "dream and promise",
        "dream act",
        "sensitive locations",
        "protecting sensitive",
        "body-worn camera",
        "legal orientation",
        "citizenship",
        "family unity",
        "farmworker protection",
        "heat standard",
        "tps protection",
    )
    if any(term in text_blob for term in ally_terms):
        return (
            "ALLY_AMPLIFY",
            "Pro-worker or pro-immigrant affirmative protection vehicle for coalition amplification.",
            80,
        )

    whip_terms = (
        "h-2a",
        "h2a",
        "guestworker",
        "dignity act",
        "farm workforce",
        "appropriations",
        "dhs",
        "border",
        "visa",
        "asylum",
        "immigration",
        "committee",
        "markup",
    )
    if any(term in text_blob for term in whip_terms):
        return (
            "HEAT_SINK_WHIP",
            "Active legislative/appropriations vehicle requiring member whip pressure.",
            84,
        )

    return (
        "HEAT_SINK_WHIP",
        "General immigration legislative/docket item queued for whip tracking.",
        70,
    )


def extract_state_code(rep: Dict[str, Any]) -> str:
    """Resolve 2-letter U.S. state abbreviation from representative metadata."""
    for key in ("state", "state_code", "st"):
        val = clean_text(rep.get(key)).upper()
        if len(val) == 2 and val.isalpha():
            return val
    district = clean_text(rep.get("district") or rep.get("seat")).upper()
    match = re.match(r"^([A-Z]{2})(?:-\d+|-AL|-AT-LARGE)?$", district)
    if match:
        return match.group(1)
    return ""


def normalize_rep(rep: Dict[str, Any], idx: int) -> Dict[str, Any]:
    """Return a normalized copy of a representative record for consistent aggregation."""
    state = extract_state_code(rep)
    zone = clean_text(
        rep.get("persuasion_zone")
        or rep.get("zone")
        or rep.get("zone_id")
        or rep.get("tier")
        or "unassigned"
    )
    ally_score = safe_float(
        rep.get("ally_score")
        if rep.get("ally_score") is not None
        else (rep.get("lupe_ally_score") if rep.get("lupe_ally_score") is not None else rep.get("alignment_score")),
        0.0,
    )
    urgency = safe_int(
        rep.get("heat_sink_urgency")
        if rep.get("heat_sink_urgency") is not None
        else (
            rep.get("urgency_score")
            if rep.get("urgency_score") is not None
            else (rep.get("heat_sink_score") if rep.get("heat_sink_score") is not None else rep.get("persuasion_urgency"))
        ),
        0,
    )
    district = clean_text(rep.get("district") or rep.get("seat") or "")
    chamber = clean_text(rep.get("chamber") or "")
    if not chamber:
        chamber = "Senate" if "SEN" in district.upper() else "House"
    name = clean_text(rep.get("name") or rep.get("full_name") or "Member {0}".format(idx + 1))
    rep_id = clean_text(rep.get("id")) or make_id("rep", "{0}:{1}:{2}".format(state, district, name))

    normalized = dict(rep)
    normalized.update(
        {
            "id": rep_id,
            "name": name,
            "state": state,
            "district": district,
            "chamber": chamber,
            "party": clean_text(rep.get("party")),
            "persuasion_zone": zone,
            "ally_score": round(ally_score, 1),
            "heat_sink_urgency": urgency,
        }
    )
    return normalized


def pick_dominant_zone(zone_counts: Counter) -> str:
    """Select the dominant persuasion zone with deterministic priority tie-breaking."""
    if not zone_counts:
        return "untracked"
    max_count = max(zone_counts.values())
    tied = [zone for zone, cnt in zone_counts.items() if cnt == max_count]
    for preferred in ZONE_PRIORITY_ORDER:
        if preferred in tied:
            return preferred
    return sorted(tied)[0]


def compute_states_summary(representatives: List[Dict[str, Any]]) -> Dict[str, Dict[str, Any]]:
    """
    Aggregate per-state metrics across all 50 U.S. states (plus any extra codes in data)
    so the 50-state Heat-Sink Map renders immediately without missing keys.
    """
    grouped: Dict[str, List[Dict[str, Any]]] = {code: [] for code in US_STATE_NAMES}
    for rep in representatives:
        st = rep.get("state") or ""
        if st:
            grouped.setdefault(st, []).append(rep)

    summary: Dict[str, Dict[str, Any]] = {}
    for st in sorted(grouped.keys()):
        members = grouped[st]
        state_name = US_STATE_NAMES.get(st, st)
        if not members:
            summary[st] = {
                "state": st,
                "state_name": state_name,
                "rep_count": 0,
                "avg_ally_score": 0.0,
                "max_heat_sink_urgency": 0,
                "dominant_zone": "untracked",
                "zone_counts": {},
                "top_members": [],
            }
            continue

        avg_ally = round(sum(safe_float(m.get("ally_score")) for m in members) / len(members), 1)
        max_urgency = max(safe_int(m.get("heat_sink_urgency")) for m in members)
        zone_counter = Counter(str(m.get("persuasion_zone") or "unassigned") for m in members)
        dominant_zone = pick_dominant_zone(zone_counter)

        ranked = sorted(
            members,
            key=lambda m: (
                -safe_int(m.get("heat_sink_urgency")),
                abs(safe_float(m.get("ally_score")) - 50.0),
                clean_text(m.get("name")),
            ),
        )
        top_members = [
            {
                "id": m["id"],
                "name": m["name"],
                "chamber": m["chamber"],
                "district": m["district"],
                "party": m["party"],
                "persuasion_zone": m["persuasion_zone"],
                "ally_score": m["ally_score"],
                "heat_sink_urgency": m["heat_sink_urgency"],
            }
            for m in ranked[:5]
        ]

        summary[st] = {
            "state": st,
            "state_name": state_name,
            "rep_count": len(members),
            "avg_ally_score": avg_ally,
            "max_heat_sink_urgency": max_urgency,
            "dominant_zone": dominant_zone,
            "zone_counts": dict(sorted(zone_counter.items())),
            "top_members": top_members,
        }

    return summary


class FloorH2AFedRegMonitor:
    """Researcher 01: Floor, H-2A & Federal Register Docket Monitor."""

    researcher_id = "researcher_01"
    researcher_name = "Floor, H-2A & Federal Register Docket Monitor"

    def __init__(self, fetch_live: bool, timeout: int, brief_date: str) -> None:
        self.fetch_live = fetch_live
        self.timeout = timeout
        self.brief_date = brief_date

    def _seeded_dispatches(self, floor_vehicles: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """Generate baseline Researcher 01 dispatches from floor vehicles and H-2A watchlists."""
        dispatches: List[Dict[str, Any]] = [
            {
                "id": "r01_seed_h2a_aewr",
                "title": "DOL H-2A Adverse Effect Wage Rate (AEWR) & Bracero 2.0 Rider Watch",
                "summary": (
                    "Monitor Department of Labor H-2A rulemaking and congressional riders seeking "
                    "to freeze farmworker AEWR wages or expand year-round employer-tied guestworker visas."
                ),
                "source": "researcher_01_seeded_docket",
                "doc_type": "Regulatory & Floor Watch",
                "date": self.brief_date,
                "url": "https://www.federalregister.gov/",
                "tags": ["H-2A", "Bracero 2.0", "AEWR", "Farmworkers"],
                "recommended_action": (
                    "Pre-stage APA wage impact comments and brief Guestworker Wedge offices on portability red lines."
                ),
                "action_tier": "RAPID_REBUTTAL",
                "urgency_score": 95,
            },
            {
                "id": "r01_seed_apa_asylum_tps",
                "title": "DHS / USCIS Asylum, TPS & Fee Rulemaking Comment Docket Scan",
                "summary": (
                    "Daily scan of Federal Register immigration notices, interim final rules, and "
                    "TPS designation/comment windows affecting mixed-status border households."
                ),
                "source": "researcher_01_seeded_docket",
                "doc_type": "Proposed Rule / Comment Watch",
                "date": self.brief_date,
                "comments_close_on": "Check active 30/60-day docket window",
                "url": "https://www.federalregister.gov/",
                "tags": ["Federal Register", "TPS", "Asylum", "APA"],
                "recommended_action": "Queue 48-hour coalition APA comment template if a new NPRM drops.",
                "action_tier": "COMMENT_DEADLINE",
                "urgency_score": 88,
            },
        ]

        for idx, veh in enumerate(floor_vehicles[:5]):
            bill_num = clean_text(veh.get("bill_number") or veh.get("bill") or "VEHICLE-{0}".format(idx + 1))
            title = clean_text(veh.get("title") or bill_num)
            summary = clean_text(veh.get("summary") or veh.get("status") or "")
            raw_item = {
                "title": "{0}: {1}".format(bill_num, title),
                "summary": summary,
                "status": clean_text(veh.get("status")),
                "source": "floor_vehicle_monitor",
                "action_tier": veh.get("action_tier"),
            }
            tier, rationale, urgency = classify_action_tier(raw_item)
            dispatches.append(
                {
                    "id": make_id("r01_veh", "{0}:{1}".format(bill_num, title)),
                    "title": raw_item["title"],
                    "summary": summary,
                    "source": "researcher_01_floor_monitor",
                    "doc_type": clean_text(veh.get("category") or "Floor Vehicle"),
                    "date": self.brief_date,
                    "url": clean_text(veh.get("url") or "https://www.congress.gov/"),
                    "tags": [bill_num, clean_text(veh.get("category") or "Congress")],
                    "recommended_action": clean_text(veh.get("lupe_posture") or rationale),
                    "action_tier": tier,
                    "tier_rationale": rationale,
                    "urgency_score": urgency,
                }
            )
        return dispatches

    def _fetch_federal_register(self) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
        """Query public Federal Register REST API (no API key required)."""
        data, err = http_get_json(FEDREG_URL, timeout=self.timeout)
        if err or not isinstance(data, dict):
            return [], {
                "source": "federal_register_api",
                "url": FEDREG_URL,
                "status": "offline_or_unreachable",
                "items": 0,
                "detail": err or "Empty response",
            }
        results = data.get("results") or []
        dispatches: List[Dict[str, Any]] = []
        for doc in results:
            if not isinstance(doc, dict):
                continue
            doc_num = clean_text(doc.get("document_number"))
            title = clean_text(doc.get("title")) or "Federal Register Document {0}".format(doc_num)
            abstract = clean_text(doc.get("abstract"))
            doc_type = clean_text(doc.get("type") or "Federal Register Notice")
            pub_date = clean_text(doc.get("publication_date") or self.brief_date)
            comments_close = clean_text(doc.get("comments_close_on"))
            agencies = [
                clean_text(a.get("name"))
                for a in (doc.get("agencies") or [])
                if isinstance(a, dict) and clean_text(a.get("name"))
            ]
            item = {
                "title": "[FR {0}] {1}".format(doc_num, title) if doc_num else title,
                "summary": abstract or "{0} ({1})".format(doc_type, ", ".join(agencies) or "Federal Agency"),
                "doc_type": doc_type,
                "comments_close_on": comments_close,
                "source": "federal_register_api",
            }
            tier, rationale, urgency = classify_action_tier(item)
            dispatches.append(
                {
                    "id": make_id("r01_fr", doc_num or title),
                    "researcher": self.researcher_id,
                    "researcher_name": self.researcher_name,
                    "source": "federal_register_api",
                    "doc_type": doc_type,
                    "date": pub_date,
                    "comments_close_on": comments_close or None,
                    "title": item["title"],
                    "summary": item["summary"],
                    "url": clean_text(doc.get("html_url") or "https://www.federalregister.gov/"),
                    "tags": ["Federal Register", doc_type] + agencies[:2],
                    "action_tier": tier,
                    "tier_rationale": rationale,
                    "urgency_score": urgency,
                    "recommended_action": (
                        "Prepare APA comment before {0}".format(comments_close)
                        if comments_close
                        else "Review docket notice for H-2A, asylum, or border enforcement impacts."
                    ),
                }
            )
        return dispatches, {
            "source": "federal_register_api",
            "url": FEDREG_URL,
            "status": "ok",
            "items": len(dispatches),
            "detail": "Fetched live Federal Register immigration/H-2A/asylum/border documents.",
        }

    def _fetch_govtrack(self) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
        """Query public GovTrack v2 API (no API key required)."""
        data, err = http_get_json(GOVTRACK_URL, timeout=self.timeout)
        if err or not isinstance(data, dict):
            return [], {
                "source": "govtrack_api",
                "url": GOVTRACK_URL,
                "status": "offline_or_unreachable",
                "items": 0,
                "detail": err or "Empty response",
            }
        objects = data.get("objects") or []
        dispatches: List[Dict[str, Any]] = []
        for obj in objects:
            if not isinstance(obj, dict):
                continue
            disp = clean_text(obj.get("display_number") or "Bill")
            title = clean_text(obj.get("title_without_number") or obj.get("title"))
            status_label = clean_text(obj.get("current_status_label") or obj.get("current_status"))
            status_desc = clean_text(obj.get("current_status_description"))
            status_date = clean_text(obj.get("current_status_date") or self.brief_date)
            item = {
                "title": "[GovTrack {0}] {1}".format(disp, title),
                "summary": status_desc or status_label or "119th Congress immigration bill record.",
                "status": status_label,
                "source": "govtrack_api",
            }
            tier, rationale, urgency = classify_action_tier(item)
            dispatches.append(
                {
                    "id": make_id("r01_gt", "{0}:{1}".format(disp, title)),
                    "researcher": self.researcher_id,
                    "researcher_name": self.researcher_name,
                    "source": "govtrack_api",
                    "doc_type": "Congressional Bill (119th)",
                    "date": status_date,
                    "title": item["title"],
                    "summary": item["summary"],
                    "url": clean_text(obj.get("link") or "https://www.govtrack.us/"),
                    "tags": ["GovTrack", disp, status_label or "Bill"],
                    "action_tier": tier,
                    "tier_rationale": rationale,
                    "urgency_score": urgency,
                    "recommended_action": "Track sponsor movement and carryover status for 120th Congress reintroduction.",
                }
            )
        return dispatches, {
            "source": "govtrack_api",
            "url": GOVTRACK_URL,
            "status": "ok",
            "items": len(dispatches),
            "detail": "Fetched live GovTrack 119th Congress immigration bills.",
        }

    def _fetch_congress_gov(self) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
        """Query Congress.gov v3 API when CONGRESS_API_KEY is set."""
        api_key = os.environ.get("CONGRESS_API_KEY", "").strip()
        redacted_url = "https://api.congress.gov/v3/bill/119?limit=20&sort=updateDate+desc&format=json"
        if not api_key:
            return [], {
                "source": "congress_gov_v3",
                "url": redacted_url,
                "status": "skipped_no_key",
                "items": 0,
                "detail": "CONGRESS_API_KEY not set; Federal Register and GovTrack public endpoints used.",
            }
        url = CONGRESS_BILL_URL_TEMPLATE.format(
            congress=119,
            api_key=urllib.parse.quote(api_key),
        )
        data, err = http_get_json(url, timeout=self.timeout)
        if err or not isinstance(data, dict):
            return [], {
                "source": "congress_gov_v3",
                "url": redacted_url,
                "status": "offline_or_unreachable",
                "items": 0,
                "detail": err or "Empty response",
            }

        keywords = (
            "immigration",
            "immigrant",
            "border",
            "asylum",
            "h-2a",
            "farmworker",
            "dhs",
            "homeland security",
            "visa",
            "daca",
            "tps",
            "citizenship",
        )
        dispatches: List[Dict[str, Any]] = []
        for bill in (data.get("bills") or []):
            if not isinstance(bill, dict):
                continue
            btype = clean_text(bill.get("type")).upper()
            bnum = clean_text(bill.get("number"))
            title = clean_text(bill.get("title"))
            latest = bill.get("latestAction") or {}
            action_text = clean_text(latest.get("text"))
            action_date = clean_text(latest.get("actionDate") or self.brief_date)
            combined = (title + " " + action_text).lower()
            if not any(kw in combined for kw in keywords):
                continue
            label = "{0} {1}".format(btype, bnum).strip()
            item = {
                "title": "[Congress.gov {0}] {1}".format(label, title),
                "summary": action_text or "Recent 119th Congress bill update.",
                "status": action_text,
                "source": "congress_gov_v3",
            }
            tier, rationale, urgency = classify_action_tier(item)
            dispatches.append(
                {
                    "id": make_id("r01_cg", "{0}:{1}".format(label, title)),
                    "researcher": self.researcher_id,
                    "researcher_name": self.researcher_name,
                    "source": "congress_gov_v3",
                    "doc_type": "Congress.gov Bill Update",
                    "date": action_date,
                    "title": item["title"],
                    "summary": item["summary"],
                    "url": "https://www.congress.gov/",
                    "tags": ["Congress.gov", label],
                    "action_tier": tier,
                    "tier_rationale": rationale,
                    "urgency_score": urgency,
                    "recommended_action": "Evaluate floor/committee movement for LUPE delegation whip memo.",
                }
            )
        return dispatches, {
            "source": "congress_gov_v3",
            "url": redacted_url,
            "status": "ok",
            "items": len(dispatches),
            "detail": "Fetched immigration-filtered bills via Congress.gov v3 API.",
        }

    def run(self, floor_vehicles: List[Dict[str, Any]]) -> Tuple[List[Dict[str, Any]], Dict[str, Any]]:
        """Execute Researcher 01 and return dispatches plus researcher metadata."""
        source_logs: List[Dict[str, Any]] = []
        dispatches: List[Dict[str, Any]] = []

        if self.fetch_live:
            fr_items, fr_log = self._fetch_federal_register()
            gt_items, gt_log = self._fetch_govtrack()
            cg_items, cg_log = self._fetch_congress_gov()
            dispatches.extend(fr_items)
            dispatches.extend(gt_items)
            dispatches.extend(cg_items)
            source_logs.extend([fr_log, gt_log, cg_log])
        else:
            source_logs.append(
                {
                    "source": "live_apis",
                    "url": "offline_mode",
                    "status": "skipped_offline_mode",
                    "items": 0,
                    "detail": "Run with --fetch-live to query Federal Register, GovTrack, and Congress.gov.",
                }
            )

        seeded = self._seeded_dispatches(floor_vehicles)
        for s in seeded:
            s.setdefault("researcher", self.researcher_id)
            s.setdefault("researcher_name", self.researcher_name)
            tier, rationale, urgency = classify_action_tier(s)
            s["action_tier"] = tier
            s.setdefault("tier_rationale", rationale)
            s.setdefault("urgency_score", urgency)
        dispatches.extend(seeded)

        # Deduplicate by normalized title while preserving highest urgency items first.
        seen_titles = set()
        unique_dispatches: List[Dict[str, Any]] = []
        for item in sorted(dispatches, key=lambda d: -safe_int(d.get("urgency_score"))):
            norm = clean_text(item.get("title")).lower()
            if norm in seen_titles:
                continue
            seen_titles.add(norm)
            unique_dispatches.append(item)

        tier_counts = Counter(str(d.get("action_tier")) for d in unique_dispatches)
        meta = {
            "id": self.researcher_id,
            "name": self.researcher_name,
            "focus": "Federal Register immigration/H-2A dockets, GovTrack/Congress.gov floor bills, and action-tier triage",
            "status": "completed",
            "fetch_live": self.fetch_live,
            "sources_checked": source_logs,
            "items_produced": len(unique_dispatches),
            "action_tier_breakdown": {tier: tier_counts.get(tier, 0) for tier in ACTION_TIERS},
        }
        return unique_dispatches, meta


class MemberPersuasionBriefingWriter:
    """Researcher 02: Member Persuasion & Daily Briefing Desk Writer."""

    researcher_id = "researcher_02"
    researcher_name = "Member Persuasion & Daily Briefing Desk Writer"

    def __init__(self, brief_date: str) -> None:
        self.brief_date = brief_date

    def select_top_heat_sink_targets(
        self,
        representatives: List[Dict[str, Any]],
        limit: int = 10,
    ) -> List[Dict[str, Any]]:
        """Rank top `heat_sink_swing` and `guestworker_wedge` persuasion targets."""
        primary = [
            r
            for r in representatives
            if str(r.get("persuasion_zone") or "") in ("heat_sink_swing", "guestworker_wedge")
        ]
        pool = primary if primary else list(representatives)
        ranked = sorted(
            pool,
            key=lambda r: (
                0 if r.get("persuasion_zone") == "heat_sink_swing" else 1,
                -safe_int(r.get("heat_sink_urgency")),
                abs(safe_float(r.get("ally_score")) - 50.0),
                clean_text(r.get("name")),
            ),
        )
        return ranked[:limit]

    def build_top_three_priorities(
        self,
        r01_dispatches: List[Dict[str, Any]],
        top_targets: List[Dict[str, Any]],
        floor_vehicles: List[Dict[str, Any]],
        rapid_kits: List[Dict[str, Any]],
    ) -> List[Dict[str, Any]]:
        """Synthesize today's top 3 rapid-response priorities."""
        rebuttal = next((d for d in r01_dispatches if d.get("action_tier") == "RAPID_REBUTTAL"), None)
        comment = next((d for d in r01_dispatches if d.get("action_tier") == "COMMENT_DEADLINE"), None)
        ally = next((d for d in r01_dispatches if d.get("action_tier") == "ALLY_AMPLIFY"), None)

        lead_target = top_targets[0] if top_targets else {}
        lead_target_label = (
            "{0} ({1})".format(lead_target.get("name"), lead_target.get("district") or lead_target.get("state"))
            if lead_target
            else "Heat-Sink Swing Delegation"
        )
        wedge_target = next(
            (t for t in top_targets if t.get("persuasion_zone") == "guestworker_wedge"),
            lead_target,
        )
        wedge_label = (
            "{0} ({1})".format(wedge_target.get("name"), wedge_target.get("district") or wedge_target.get("state"))
            if wedge_target
            else "Guestworker Wedge Members"
        )

        kit_names = [clean_text(k.get("title")) for k in rapid_kits[:3] if clean_text(k.get("title"))]
        veh_titles = [clean_text(v.get("title")) for v in floor_vehicles[:3] if clean_text(v.get("title"))]

        priorities = [
            {
                "rank": 1,
                "action_tier": "RAPID_REBUTTAL",
                "title": "Counter Bracero 2.0 / H-2A Wage-Freeze & Enforcement Riders",
                "target": wedge_label,
                "kit": kit_names[0] if kit_names else "Bracero 2.0 & H-2A Wage-Cut Rebuttal Kit",
                "detail": (
                    rebuttal.get("summary")
                    if rebuttal
                    else "Deploy worker-portability and AEWR wage-floor briefs to stop employer-locked guestworker expansions."
                ),
            },
            {
                "rank": 2,
                "action_tier": "HEAT_SINK_WHIP",
                "title": "Whip Heat-Sink Swing & Appropriations Gatekeepers on Dignity / DHS Guardrails",
                "target": lead_target_label,
                "kit": kit_names[1] if len(kit_names) > 1 else "Heat-Sink District Whip Memo",
                "detail": (
                    "Anchor district pressure around {0}; block mandatory nationwide E-Verify, "
                    "expedited asylum cuts, and detention bed surges."
                ).format(", ".join(veh_titles) if veh_titles else "active floor packages"),
            },
            {
                "rank": 3,
                "action_tier": "COMMENT_DEADLINE" if comment else "ALLY_AMPLIFY",
                "title": (
                    "Mobilize APA Comment Docket & Sensitive Locations Coalition Amplification"
                ),
                "target": "Coalition Legal & Community Partners",
                "kit": kit_names[2] if len(kit_names) > 2 else "APA Comment & Sensitive Locations Kit",
                "detail": (
                    (comment.get("title") + " — " + comment.get("recommended_action", ""))
                    if comment
                    else (
                        ally.get("summary")
                        if ally
                        else "Coordinate Sensitive Locations and clean Dream Act coalition sign-ons."
                    )
                ),
            },
        ]
        return priorities

    def render_daily_brief_markdown(
        self,
        mode: str,
        r01_meta: Dict[str, Any],
        top_targets: List[Dict[str, Any]],
        top_priorities: List[Dict[str, Any]],
        bracero_spotlight: Dict[str, Any],
        floor_vehicles: List[Dict[str, Any]],
        all_dispatches: List[Dict[str, Any]],
        states_summary: Dict[str, Dict[str, Any]],
        calendar_2027: List[Dict[str, Any]],
    ) -> str:
        """Compile the formatted daily briefing Markdown document."""
        lines: List[str] = []
        lines.append("# LUPE Immigration War Room — Daily Research & Rapid-Response Briefing")
        lines.append("")
        lines.append("- **Brief Date:** `{0}`".format(self.brief_date))
        lines.append("- **Desk Mode:** `{0}`".format(mode))
        lines.append(
            "- **Active Researchers:** Researcher 01 (`{0}`) & Researcher 02 (`{1}`)".format(
                r01_meta.get("name"), self.researcher_name
            )
        )
        tier_bd = r01_meta.get("action_tier_breakdown") or {}
        lines.append(
            "- **Researcher 01 Triage Counts:** RAPID_REBUTTAL={0} | HEAT_SINK_WHIP={1} | COMMENT_DEADLINE={2} | ALLY_AMPLIFY={3}".format(
                tier_bd.get("RAPID_REBUTTAL", 0),
                tier_bd.get("HEAT_SINK_WHIP", 0),
                tier_bd.get("COMMENT_DEADLINE", 0),
                tier_bd.get("ALLY_AMPLIFY", 0),
            )
        )
        lines.append("")

        lines.append("## 1. Today's Top 3 Rapid-Response Priorities")
        lines.append("")
        for pri in top_priorities:
            lines.append(
                "### Priority {0} [{1}] — {2}".format(
                    pri["rank"], pri["action_tier"], pri["title"]
                )
            )
            lines.append("- **Primary Target:** {0}".format(pri["target"]))
            lines.append("- **Rapid-Response Kit:** {0}".format(pri["kit"]))
            lines.append("- **Briefing Directive:** {0}".format(pri["detail"]))
            lines.append("")

        lines.append("## 2. Top Heat-Sink Swing & Guestworker Wedge Targets")
        lines.append("")
        lines.append("| Member | District / State | Zone | Ally Score | Heat-Sink Urgency | Whip Angle |")
        lines.append("|---|---|---|---:|---:|---|")
        for rep in top_targets:
            whip = clean_text(
                rep.get("whip_hook")
                or rep.get("persuasion_angle")
                or rep.get("notes")
                or "District economic & family-unity accountability"
            )
            lines.append(
                "| {0} ({1}) | {2} | `{3}` | {4} | {5} | {6} |".format(
                    clean_text(rep.get("name")),
                    clean_text(rep.get("party") or "-"),
                    clean_text(rep.get("district") or rep.get("state")),
                    clean_text(rep.get("persuasion_zone")),
                    rep.get("ally_score", 0),
                    rep.get("heat_sink_urgency", 0),
                    whip,
                )
            )
        lines.append("")

        lines.append("## 3. Active Floor Vehicles & Bracero 2.0 / H-2A Watch")
        lines.append("")
        lines.append(
            "### Spotlight: {0} (Risk: {1})".format(
                clean_text(bracero_spotlight.get("title") or "Bracero 2.0 / H-2A"),
                clean_text(bracero_spotlight.get("risk_level") or "HIGH"),
            )
        )
        lines.append(clean_text(bracero_spotlight.get("core_threat") or ""))
        lines.append("")
        red_lines = bracero_spotlight.get("worker_red_lines") or []
        if red_lines:
            lines.append("**Non-Negotiable Worker Red Lines:**")
            for rl in red_lines:
                lines.append("- {0}".format(clean_text(rl)))
            lines.append("")

        lines.append("### Tracked National Floor Vehicles")
        lines.append("")
        for veh in floor_vehicles:
            lines.append(
                "- **{0} — {1}** (`{2}`): {3} *Posture:* {4}".format(
                    clean_text(veh.get("bill_number") or veh.get("bill") or "Vehicle"),
                    clean_text(veh.get("title")),
                    clean_text(veh.get("action_tier") or "HEAT_SINK_WHIP"),
                    clean_text(veh.get("status") or ""),
                    clean_text(veh.get("lupe_posture") or veh.get("summary") or ""),
                )
            )
        lines.append("")

        lines.append("## 4. Researcher 01 & 02 Dispatch Feed (By Action Tier)")
        lines.append("")
        for tier in ACTION_TIERS:
            items = [d for d in all_dispatches if d.get("action_tier") == tier]
            if not items:
                continue
            lines.append("### `{0}` ({1})".format(tier, len(items)))
            for d in items[:6]:
                lines.append(
                    "- **{0}** *(Source: `{1}` | Urgency: {2} | Date: {3})* — {4}".format(
                        clean_text(d.get("title")),
                        clean_text(d.get("source")),
                        safe_int(d.get("urgency_score")),
                        clean_text(d.get("date") or self.brief_date),
                        clean_text(d.get("recommended_action") or d.get("summary")),
                    )
                )
            lines.append("")

        active_states = sorted(
            (s for s in states_summary.values() if s["rep_count"] > 0),
            key=lambda s: (-s["max_heat_sink_urgency"], -s["rep_count"], s["state"]),
        )
        lines.append("## 5. 50-State Heat-Sink Map Snapshot")
        lines.append("")
        lines.append(
            "States with active tracked members: **{0}** / 50 (all 50 states indexed in `states_summary`).".format(
                sum(1 for code, s in states_summary.items() if code in US_STATE_NAMES and s["rep_count"] > 0)
            )
        )
        lines.append("")
        for st in active_states[:10]:
            lines.append(
                "- **{0} ({1})**: {2} member(s), dominant zone `{3}`, avg ally `{4}`, max urgency `{5}`".format(
                    st["state_name"],
                    st["state"],
                    st["rep_count"],
                    st["dominant_zone"],
                    st["avg_ally_score"],
                    st["max_heat_sink_urgency"],
                )
            )
        lines.append("")

        if calendar_2027:
            lines.append("## 6. 2027 Strategic Calendar Checkpoints")
            lines.append("")
            for item in calendar_2027[:6]:
                lines.append(
                    "- **{0} — {1}**: {2}".format(
                        clean_text(item.get("window") or item.get("date") or "2027"),
                        clean_text(item.get("milestone") or item.get("title") or "Checkpoint"),
                        clean_text(item.get("focus") or item.get("summary") or ""),
                    )
                )
            lines.append("")

        return "\n".join(lines).strip() + "\n"

    def run(
        self,
        mode: str,
        r01_dispatches: List[Dict[str, Any]],
        r01_meta: Dict[str, Any],
        representatives: List[Dict[str, Any]],
        bracero_spotlight: Dict[str, Any],
        floor_vehicles: List[Dict[str, Any]],
        rapid_kits: List[Dict[str, Any]],
        calendar_2027: List[Dict[str, Any]],
        states_summary: Dict[str, Dict[str, Any]],
    ) -> Tuple[List[Dict[str, Any]], str, Dict[str, Any]]:
        """Execute Researcher 02 synthesis, returning new dispatches, Markdown brief, and metadata."""
        top_targets = self.select_top_heat_sink_targets(representatives, limit=10)
        top_priorities = self.build_top_three_priorities(
            r01_dispatches=r01_dispatches,
            top_targets=top_targets,
            floor_vehicles=floor_vehicles,
            rapid_kits=rapid_kits,
        )

        r02_dispatches: List[Dict[str, Any]] = []
        for pri in top_priorities:
            r02_dispatches.append(
                {
                    "id": make_id("r02_pri", "{0}:{1}".format(pri["rank"], pri["title"])),
                    "researcher": self.researcher_id,
                    "researcher_name": self.researcher_name,
                    "source": "researcher_02_briefing_desk",
                    "doc_type": "Daily Rapid-Response Priority #{0}".format(pri["rank"]),
                    "date": self.brief_date,
                    "title": "[Priority #{0}] {1}".format(pri["rank"], pri["title"]),
                    "summary": pri["detail"],
                    "url": "",
                    "tags": ["Priority #{0}".format(pri["rank"]), pri["target"], pri["kit"]],
                    "action_tier": pri["action_tier"],
                    "tier_rationale": "Synthesized by Member Persuasion & Daily Briefing Desk Writer.",
                    "urgency_score": 98 - (pri["rank"] * 2),
                    "recommended_action": "Deploy {0} toward {1}".format(pri["kit"], pri["target"]),
                }
            )

        if top_targets:
            target_names = ", ".join(
                "{0} ({1})".format(t["name"], t.get("district") or t.get("state"))
                for t in top_targets[:4]
            )
            r02_dispatches.append(
                {
                    "id": make_id("r02_whip", target_names),
                    "researcher": self.researcher_id,
                    "researcher_name": self.researcher_name,
                    "source": "researcher_02_persuasion_desk",
                    "doc_type": "Heat-Sink Whip Slate",
                    "date": self.brief_date,
                    "title": "Daily Heat-Sink & Guestworker Wedge Whip Slate ({0} Targets)".format(len(top_targets)),
                    "summary": "Lead persuasion targets: {0}.".format(target_names),
                    "url": "",
                    "tags": ["Heat-Sink Swing", "Guestworker Wedge", "Whip Slate"],
                    "action_tier": "HEAT_SINK_WHIP",
                    "tier_rationale": "Daily ranking of top heat_sink_swing and guestworker_wedge offices.",
                    "urgency_score": 91,
                    "recommended_action": "Assign rapid district whip calls and economic fact sheets.",
                }
            )

        combined_dispatches = list(r01_dispatches) + r02_dispatches
        daily_brief_md = self.render_daily_brief_markdown(
            mode=mode,
            r01_meta=r01_meta,
            top_targets=top_targets,
            top_priorities=top_priorities,
            bracero_spotlight=bracero_spotlight,
            floor_vehicles=floor_vehicles,
            all_dispatches=combined_dispatches,
            states_summary=states_summary,
            calendar_2027=calendar_2027,
        )

        meta = {
            "id": self.researcher_id,
            "name": self.researcher_name,
            "focus": "Heat-Sink Swing & Guestworker Wedge targeting, active floor-vehicle synthesis, and daily briefing compilation",
            "status": "completed",
            "top_heat_sink_targets_count": len(top_targets),
            "top_priorities_count": len(top_priorities),
            "items_produced": len(r02_dispatches),
        }
        return r02_dispatches, daily_brief_md, meta


def resolve_section(
    raw: Optional[Dict[str, Any]],
    keys: Tuple[str, ...],
    fallback: Any,
) -> Any:
    """Return the first non-empty matching section from a loaded JSON dict, or fallback."""
    if isinstance(raw, dict):
        for key in keys:
            val = raw.get(key)
            if val is not None and val != [] and val != {}:
                return val
    return fallback


def compile_war_room_bundle(
    project_root: Path,
    fetch_live: bool,
    timeout: int,
    brief_date: str,
    dry_run: bool,
) -> Tuple[Dict[str, Any], List[str]]:
    """Run both researchers, merge inputs, compute 50-state stats, and write outputs."""
    data_dir = project_root / "data"
    briefings_dir = project_root / "briefings"

    reps_raw, reps_log = load_json_with_fallback(
        data_dir / "immigration_national_reps.json",
        "national_reps",
    )
    strat_raw, strat_log = load_json_with_fallback(
        data_dir / "immigration_strategy_and_rapid_response.json",
        "strategy_and_rapid_response",
    )

    bracero_spotlight = resolve_section(
        reps_raw,
        ("bracero_2_spotlight", "bracero_spotlight"),
        DEFAULT_BRACERO_2_SPOTLIGHT,
    )
    national_floor_vehicles = resolve_section(
        reps_raw,
        ("national_floor_vehicles", "floor_vehicles", "vehicles"),
        DEFAULT_NATIONAL_FLOOR_VEHICLES,
    )
    persuasion_zones = resolve_section(
        reps_raw,
        ("persuasion_zones", "zones"),
        DEFAULT_PERSUASION_ZONES,
    )
    raw_reps = resolve_section(
        reps_raw,
        ("representatives", "members", "reps"),
        DEFAULT_REPRESENTATIVES,
    )
    representatives = [
        normalize_rep(rep, idx)
        for idx, rep in enumerate(raw_reps)
        if isinstance(rep, dict)
    ]

    idea_board_solutions = resolve_section(
        strat_raw,
        ("idea_board_solutions", "idea_board", "solutions"),
        DEFAULT_IDEA_BOARD_SOLUTIONS,
    )
    rapid_response_kits = resolve_section(
        strat_raw,
        ("rapid_response_kits", "rapid_response", "kits"),
        DEFAULT_RAPID_RESPONSE_KITS,
    )
    calendar_2027 = resolve_section(
        strat_raw,
        ("calendar_2027", "calendar", "strategic_calendar"),
        DEFAULT_CALENDAR_2027,
    )
    coalition_support_guide = resolve_section(
        strat_raw,
        ("coalition_support_guide", "coalition_guide", "support_guide"),
        DEFAULT_COALITION_SUPPORT_GUIDE,
    )

    states_summary = compute_states_summary(representatives)
    mode = "live_fetch" if fetch_live else "offline_seeded"

    r01 = FloorH2AFedRegMonitor(
        fetch_live=fetch_live,
        timeout=timeout,
        brief_date=brief_date,
    )
    r01_dispatches, r01_meta = r01.run(national_floor_vehicles)

    r02 = MemberPersuasionBriefingWriter(brief_date=brief_date)
    r02_dispatches, daily_brief_md, r02_meta = r02.run(
        mode=mode,
        r01_dispatches=r01_dispatches,
        r01_meta=r01_meta,
        representatives=representatives,
        bracero_spotlight=bracero_spotlight,
        floor_vehicles=national_floor_vehicles,
        rapid_kits=rapid_response_kits,
        calendar_2027=calendar_2027,
        states_summary=states_summary,
    )

    live_dispatches = sorted(
        r01_dispatches + r02_dispatches,
        key=lambda d: (-safe_int(d.get("urgency_score")), clean_text(d.get("title"))),
    )
    tier_counts = Counter(str(d.get("action_tier")) for d in live_dispatches)
    generated_utc = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    bundle: Dict[str, Any] = {
        "meta": {
            "schema_version": SCHEMA_VERSION,
            "generated_utc": generated_utc,
            "brief_date": brief_date,
            "mode": mode,
            "researchers": {
                "researcher_01": r01_meta,
                "researcher_02": r02_meta,
            },
            "input_sources": [reps_log, strat_log],
            "counts": {
                "representatives": len(representatives),
                "states_indexed": len(states_summary),
                "states_with_reps": sum(1 for s in states_summary.values() if s["rep_count"] > 0),
                "national_floor_vehicles": len(national_floor_vehicles),
                "persuasion_zones": len(persuasion_zones),
                "live_dispatches": len(live_dispatches),
                "idea_board_solutions": len(idea_board_solutions),
                "rapid_response_kits": len(rapid_response_kits),
                "calendar_2027": len(calendar_2027),
                "action_tiers": {tier: tier_counts.get(tier, 0) for tier in ACTION_TIERS},
            },
        },
        "live_dispatches": live_dispatches,
        "daily_brief_markdown": daily_brief_md,
        "bracero_2_spotlight": bracero_spotlight,
        "national_floor_vehicles": national_floor_vehicles,
        "persuasion_zones": persuasion_zones,
        "representatives": representatives,
        "idea_board_solutions": idea_board_solutions,
        "rapid_response_kits": rapid_response_kits,
        "calendar_2027": calendar_2027,
        "coalition_support_guide": coalition_support_guide,
        "states_summary": states_summary,
        "state_Rollup": states_summary,
    }

    written_files: List[str] = []
    if not dry_run:
        briefings_dir.mkdir(parents=True, exist_ok=True)
        data_dir.mkdir(parents=True, exist_ok=True)

        dated_brief_path = briefings_dir / "{0}_immigration_daily_brief.md".format(brief_date)
        latest_brief_path = briefings_dir / "latest_immigration_daily_brief.md"
        bundle_json_path = data_dir / "immigration_war_room_bundle.json"
        bundle_js_path = data_dir / "immigration_war_room_bundle.js"

        dated_brief_path.write_text(daily_brief_md, encoding="utf-8")
        latest_brief_path.write_text(daily_brief_md, encoding="utf-8")

        json_payload = json.dumps(bundle, indent=2, ensure_ascii=False) + "\n"
        bundle_json_path.write_text(json_payload, encoding="utf-8")

        js_header = "/* Auto-generated by scripts/run_immigration_research_desk.py at {0} */\n".format(
            generated_utc
        )
        js_payload = js_header + "window.LUPE_IMMIGRATION_BUNDLE = " + json_payload.rstrip("\n") + ";\n"
        bundle_js_path.write_text(js_payload, encoding="utf-8")

        written_files = [
            "briefings/{0}".format(dated_brief_path.name),
            "briefings/{0}".format(latest_brief_path.name),
            "data/{0}".format(bundle_json_path.name),
            "data/{0}".format(bundle_js_path.name),
        ]

    return bundle, written_files


def parse_args(argv: Optional[List[str]] = None) -> argparse.Namespace:
    """Parse CLI arguments for the LUPE immigration research desk."""
    parser = argparse.ArgumentParser(
        description=(
            "LUPE Legislative Workbench — 2-Researcher Autonomous Immigration Briefing "
            "& War Room Bundle Compiler."
        )
    )
    parser.add_argument(
        "--fetch-live",
        action="store_true",
        help=(
            "Query public Federal Register, GovTrack, and Congress.gov (if CONGRESS_API_KEY "
            "is set) APIs with graceful offline fallback."
        ),
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Run both researchers and validate bundle compilation in memory without writing output files.",
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=DEFAULT_TIMEOUT_SEC,
        help="HTTP request timeout in seconds for --fetch-live (default: 12).",
    )
    parser.add_argument(
        "--date",
        default=datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        help="Override briefing date in YYYY-MM-DD format (default: current UTC date).",
    )
    return parser.parse_args(argv)


def main(argv: Optional[List[str]] = None) -> int:
    """CLI entrypoint."""
    args = parse_args(argv)
    if not re.match(r"^\d{4}-\d{2}-\d{2}$", str(args.date)):
        print("Error: --date must be in YYYY-MM-DD format.", file=sys.stderr)
        return 2

    project_root = Path(__file__).resolve().parent.parent
    bundle, written_files = compile_war_room_bundle(
        project_root=project_root,
        fetch_live=bool(args.fetch_live),
        timeout=max(1, int(args.timeout)),
        brief_date=str(args.date),
        dry_run=bool(args.dry_run),
    )

    meta = bundle["meta"]
    counts = meta["counts"]
    summary = {
        "status": "ok",
        "mode": meta["mode"],
        "dry_run": bool(args.dry_run),
        "brief_date": meta["brief_date"],
        "generated_utc": meta["generated_utc"],
        "input_sources": meta["input_sources"],
        "counts": counts,
        "researchers": {
            "researcher_01_items": meta["researchers"]["researcher_01"]["items_produced"],
            "researcher_02_items": meta["researchers"]["researcher_02"]["items_produced"],
        },
        "written_files": written_files,
    }
    print(json.dumps(summary, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
