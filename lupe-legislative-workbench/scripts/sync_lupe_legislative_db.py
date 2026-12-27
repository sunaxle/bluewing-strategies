#!/usr/bin/env python3
"""
LUPE Legislative Tracker & Bill Generator — SQLite & JSON Sync Pipeline.

Initializes and syncs the local SQLite database (`data/lupe_legislative.sqlite`)
and unified frontend bundles (`data/lupe_legislative_bundle.json` and `.js`) from:
  - tx_bills_and_templates.json
  - dc_bills_and_templates.json
  - lupe_pillars_and_delegation.json

Supports `--fetch-live` for Texas Legislature Online (capitol.texas.gov 90R & 89R),
Congress.gov API (optional `CONGRESS_API_KEY`), Federal Register, GovTrack, and
LegiScan API (optional `LEGISCAN_API_KEY`) with graceful offline/no-key fallback.

Compatible with macOS `/usr/bin/python3` (Python 3.9+).
"""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import os
import re
import sqlite3
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, Iterable, List, Optional, Tuple


SCHEMA_VERSION = "1.0.0"
DEFAULT_TIMEOUT_SEC = 12
USER_AGENT = "LUPE-Legislative-Tracker/1.0 (+https://lupenet.org; civic-research)"

DEFAULT_TX_SESSIONS = ("90R", "89R")
DEFAULT_CONGRESS_SESSIONS = (120, 119)

# Fallback 7 Priority Pillars used if lupe_pillars_and_delegation.json is absent or partial.
DEFAULT_PILLARS: List[Dict[str, Any]] = [
    {
        "id": "pillar_1_colonia_infrastructure",
        "number": 1,
        "name": "Colonia Infrastructure, Drainage, Water & Street Lighting",
        "name_es": "Infraestructura en Colonias, Drenaje, Agua y Alumbrado Publico",
        "description": (
            "Flood mitigation, stormwater drainage, potable water & wastewater hookups, "
            "EDAP/CDBG/306C/NADBank grants, and county street lighting districts."
        ),
        "color": "#1B4332",
        "keywords": [
            "colonia",
            "colonias",
            "drainage",
            "flood",
            "flooding",
            "stormwater",
            "wastewater",
            "sewer",
            "septic",
            "ossf",
            "potable water",
            "drinking water",
            "water supply",
            "street light",
            "streetlight",
            "street lighting",
            "roadway lighting",
            "edap",
            "twdb",
            "cdbg",
            "306c",
            "nadbank",
            "economically distressed",
            "subdivision plat",
            "unincorporated",
            "caliche",
            "paving",
        ],
        "statutes": [
            "Tex. Local Gov't Code Ch. 232",
            "Tex. Water Code Ch. 15",
            "Tex. Water Code Ch. 16",
            "Tex. Water Code Ch. 17",
            "Tex. Transp. Code Ch. 280",
            "Tex. Health & Safety Code Ch. 366",
            "42 U.S.C. 5301",
            "7 U.S.C. 1926c",
        ],
    },
    {
        "id": "pillar_2_immigrant_border_rights",
        "number": 2,
        "name": "Immigrant Justice, Border Civil Rights & Anti-Criminalization",
        "name_es": "Justicia Migrante, Derechos en la Frontera y No Criminalizacion",
        "description": (
            "Due process, community policing guardrails, DACA/TPS/work permits, "
            "opposition to state-level immigration enforcement & border wall seizures."
        ),
        "color": "#9E3B24",
        "keywords": [
            "immigration",
            "immigrant",
            "border",
            "asylum",
            "daca",
            "tps",
            "undocumented",
            "deportation",
            "detainer",
            "287(g)",
            "operation lone star",
            "border wall",
            "eminent domain",
            "port of entry",
            "cbp",
            "ice",
            "drivers license",
            "driver license",
            "identification",
            "sanctuary",
            "naturalization",
            "visa",
            "racial profiling",
        ],
        "statutes": [
            "Tex. Gov't Code Ch. 752",
            "Tex. Penal Code Ch. 51",
            "Tex. Code Crim. Proc. Art. 2.251",
            "8 U.S.C. 1357",
            "8 U.S.C. 1101",
        ],
    },
    {
        "id": "pillar_3_housing_title_equity",
        "number": 3,
        "name": "Housing Equity, Title Security & Contract-for-Deed Reform",
        "name_es": "Equidad de Vivienda, Titulos de Propiedad y Contratos de Venta",
        "description": (
            "Executory contract protections, clear land titles, TDHCA colonia self-help "
            "centers, homestead & property tax relief, and tenant anti-displacement."
        ),
        "color": "#215270",
        "keywords": [
            "housing",
            "contract for deed",
            "executory contract",
            "title",
            "clear title",
            "probate",
            "heir property",
            "tdhca",
            "self-help center",
            "manufactured home",
            "mobile home",
            "tenant",
            "eviction",
            "homestead",
            "property tax",
            "appraisal",
            "affordable housing",
            "low-income housing",
            "etj",
            "disannexation",
        ],
        "statutes": [
            "Tex. Prop. Code Ch. 5",
            "Tex. Gov't Code Ch. 2306",
            "Tex. Tax Code Ch. 11",
            "Tex. Local Gov't Code Ch. 42",
        ],
    },
    {
        "id": "pillar_4_healthcare_environmental_health",
        "number": 4,
        "name": "Healthcare Access, Medicaid Expansion & Environmental Health",
        "name_es": "Acceso a Salud, Expansion de Medicaid y Salud Ambiental",
        "description": (
            "Medicaid/CHIP coverage, community health clinics (FQHCs), maternal care, "
            "air/water contamination monitoring, and extreme heat public health."
        ),
        "color": "#6B4C35",
        "keywords": [
            "medicaid",
            "chip",
            "healthcare",
            "health care",
            "clinic",
            "fqhc",
            "community health worker",
            "promotora",
            "maternal",
            "postpartum",
            "insulin",
            "uninsured",
            "mental health",
            "tceq",
            "air quality",
            "pesticide",
            "toxic",
            "environmental justice",
            "heat illness",
            "drinking water contamination",
        ],
        "statutes": [
            "Tex. Hum. Res. Code Ch. 32",
            "Tex. Health & Safety Code Ch. 48",
            "Tex. Water Code Ch. 26",
            "42 U.S.C. 1396",
        ],
    },
    {
        "id": "pillar_5_education_language_access",
        "number": 5,
        "name": "Public Education Equity, Higher Ed & Language Access",
        "name_es": "Educacion Publica, Educacion Superior y Acceso Linguistico",
        "description": (
            "Public school funding, bilingual/dual-language education, in-state tuition "
            "equity, broadband access in colonias, and adult ESL/workforce pathways."
        ),
        "color": "#4A5D23",
        "keywords": [
            "education",
            "public school",
            "school funding",
            "voucher",
            "esa",
            "bilingual",
            "dual language",
            "emergent bilingual",
            "tuition",
            "higher education",
            "financial aid",
            "tasfa",
            "broadband",
            "digital divide",
            "language access",
            "translation",
            "interpreter",
            "tea",
        ],
        "statutes": [
            "Tex. Educ. Code Ch. 29",
            "Tex. Educ. Code Ch. 48",
            "Tex. Educ. Code Sec. 54.052",
            "20 U.S.C. 6801",
        ],
    },
    {
        "id": "pillar_6_voting_civic_power",
        "number": 6,
        "name": "Voting Rights, Language Ballots & Civic Representation",
        "name_es": "Derecho al Voto, Boletas Bilingues y Representacion Civica",
        "description": (
            "Mail-in and early voting access, bilingual election assistance, redistricting "
            "fairness, and protection of community voter registration drives."
        ),
        "color": "#5B3256",
        "keywords": [
            "voting",
            "voter",
            "ballot",
            "election",
            "early voting",
            "mail ballot",
            "poll",
            "polling",
            "redistricting",
            "census",
            "volunteer deputy registrar",
            "vdr",
            "voter registration",
            "language assistance",
            "section 203",
            "voting rights",
        ],
        "statutes": [
            "Tex. Elec. Code Ch. 13",
            "Tex. Elec. Code Ch. 64",
            "Tex. Elec. Code Ch. 82",
            "52 U.S.C. 10301",
            "52 U.S.C. 10503",
        ],
    },
    {
        "id": "pillar_7_labor_disaster_justice",
        "number": 7,
        "name": "Worker Dignity, Heat Protections & Disaster Recovery Justice",
        "name_es": "Dignidad Laboral, Proteccion contra Calor y Recuperacion de Desastres",
        "description": (
            "Outdoor worker heat rest/water protections, wage-theft enforcement, farmworker "
            "protections, and equitable FEMA/GLO disaster recovery for colonias."
        ),
        "color": "#8C510A",
        "keywords": [
            "worker",
            "labor",
            "wage",
            "wage theft",
            "minimum wage",
            "farmworker",
            "agricultural worker",
            "heat",
            "shade",
            "water break",
            "osha",
            "preemption",
            "disaster",
            "fema",
            "glo",
            "general land office",
            "recovery",
            "unemployment",
            "workers compensation",
            "overtime",
        ],
        "statutes": [
            "Tex. Labor Code Ch. 61",
            "Tex. Labor Code Ch. 91",
            "Tex. Local Gov't Code Sec. 1.005",
            "Tex. Gov't Code Ch. 418",
            "42 U.S.C. 5121",
        ],
    },
]

# Threat & urgency detectors applied across bill text/status/actions.
THREAT_INDICATORS: List[Tuple[str, float, str]] = [
    ("preempt", 2.0, "Local ordinance preemption risk"),
    ("prohibit a municipality", 2.5, "Municipal authority preemption"),
    ("prohibit a county", 2.5, "County authority preemption"),
    ("english-only", 2.5, "Language access restriction"),
    ("official language", 2.0, "Language access restriction"),
    ("repeal", 1.5, "Statutory repeal watch"),
    ("tuition", 1.2, "Check in-state tuition eligibility impact"),
    ("alien", 2.0, "Immigration restriction terminology"),
    ("illegal alien", 3.0, "Anti-immigrant framing"),
    ("unauthorized immigrant", 2.5, "Anti-immigrant restriction"),
    ("unlawful presence", 2.5, "Immigration criminalization risk"),
    ("detainer", 2.0, "Mandatory ICE detainer expansion"),
    ("287(g)", 2.5, "Local-federal immigration enforcement mandate"),
    ("sanctuary", 1.8, "Anti-sanctuary enforcement penalty"),
    ("proof of citizenship", 2.5, "Voter registration barrier"),
    ("voter roll", 2.0, "Voter purge / eligibility challenge"),
    ("disannex", 2.0, "ETJ / municipal service disannexation risk"),
    ("voucher", 2.0, "Public school funding diversion"),
    ("education savings account", 2.0, "Public school funding diversion"),
    ("defund", 2.0, "Program defunding risk"),
    ("eliminate", 1.5, "Program elimination watch"),
    ("penalty", 1.2, "Civil/criminal penalty escalation"),
    ("felony", 1.5, "Criminalization escalation"),
    ("e-verify", 2.0, "Mandatory E-Verify workplace burden"),
]

URGENT_HEARING_INDICATORS: List[Tuple[str, str]] = [
    ("public hearing", "Public hearing posted"),
    ("hearing scheduled", "Committee hearing scheduled"),
    ("scheduled for public hearing", "Committee hearing scheduled"),
    ("notice of hearing", "Hearing notice issued"),
    ("committee substitute", "Committee substitute advancing"),
    ("placed on general state calendar", "House calendar placement"),
    ("placed on intent calendar", "Senate intent calendar placement"),
    ("witness", "Witness registration window active"),
    ("markup", "Federal committee markup scheduled"),
    ("comment deadline", "Federal docket comment deadline"),
    ("comment period", "Federal Register comment period"),
    ("cpf deadline", "Congressional CPF deadline"),
]


def utc_now_iso() -> str:
    """Return current UTC timestamp in ISO-8601 format with Z suffix."""
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def clean_text(value: Any) -> str:
    """Normalize arbitrary text safely without backslashes inside f-strings."""
    if value is None:
        return ""
    text = str(value)
    text = html.unescape(text)
    text = re.sub(r"<[^>]+>", " ", text)
    return " ".join(text.split())


def slug_id(raw: str) -> str:
    """Create a deterministic safe identifier from an arbitrary string."""
    cleaned = re.sub(r"[^A-Za-z0-9_.-]+", "_", raw.strip())
    return cleaned.strip("_") or hashlib.sha1(raw.encode("utf-8")).hexdigest()[:12]


def resolve_project_root(cli_root: Optional[str]) -> Path:
    """Locate project root relative to script path or user override."""
    if cli_root:
        return Path(cli_root).expanduser().resolve()
    script_path = Path(__file__).resolve()
    if script_path.parent.name == "scripts":
        return script_path.parent.parent
    return script_path.parent


def find_input_file(root: Path, data_dir: Path, filename: str) -> Optional[Path]:
    """Check data_dir first, then project root, for an input JSON file."""
    for candidate in (data_dir / filename, root / filename):
        if candidate.is_file():
            return candidate
    return None


def load_json_safe(path: Optional[Path]) -> Tuple[Any, Optional[str]]:
    """Load JSON from disk, returning (data, error_message)."""
    if path is None:
        return None, "file not found"
    try:
        with path.open("r", encoding="utf-8") as fh:
            return json.load(fh), None
    except (OSError, json.JSONDecodeError) as exc:
        return None, str(exc)


def build_tlo_urls(session: str, bill_number: str) -> Dict[str, str]:
    """Build Texas Legislature Online (capitol.texas.gov) lookup & text URLs."""
    sess = session.strip().upper()
    bill_compact = re.sub(r"\s+", "", bill_number.strip().upper())
    bill_padded = ""
    match = re.match(r"^([A-Z]+)(\d+)$", bill_compact)
    if match:
        prefix, num = match.group(1), match.group(2)
        bill_padded = "{}{:05d}".format(prefix, int(num))
    else:
        bill_padded = bill_compact

    qs = urllib.parse.urlencode({"LegSess": sess, "Bill": bill_compact})
    history_url = "https://capitol.texas.gov/BillLookup/History.aspx?" + qs
    text_url = "https://capitol.texas.gov/tlodocs/{}/billtext/html/{}I.htm".format(
        sess, bill_padded
    )
    witness_url = "https://mytlo.capitol.texas.gov/Home"
    return {
        "history_url": history_url,
        "text_url": text_url,
        "witness_url": witness_url,
    }


def extract_records(
    payload: Any,
    bill_keys: Tuple[str, ...] = (
        "bills",
        "tx_bills",
        "dc_bills",
        "federal_legislation_and_rulemakings",
        "items",
        "records",
    ),
    template_keys: Tuple[str, ...] = (
        "templates",
        "tlc_templates",
        "drafting_templates",
        "bill_templates",
        "draft_templates",
        "model_bills",
        "cpf_templates",
    ),
) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    """Flexibly extract bills and templates lists from dict or list JSON payloads."""
    bills: List[Dict[str, Any]] = []
    templates: List[Dict[str, Any]] = []

    if payload is None:
        return bills, templates

    if isinstance(payload, list):
        for item in payload:
            if not isinstance(item, dict):
                continue
            item_type = str(item.get("record_type") or item.get("type") or "").lower()
            if "template" in item_type or "draft" in item_type:
                templates.append(item)
            else:
                bills.append(item)
        return bills, templates

    if isinstance(payload, dict):
        for key in bill_keys:
            val = payload.get(key)
            if isinstance(val, list):
                bills.extend([x for x in val if isinstance(x, dict)])
        for key in template_keys:
            val = payload.get(key)
            if isinstance(val, list):
                templates.extend([x for x in val if isinstance(x, dict)])

        # Support single-object or keyed-dict shapes if neither list matched.
        if not bills and not templates:
            for k, v in payload.items():
                if isinstance(v, dict) and ("bill_number" in v or "title" in v or "caption" in v):
                    item = dict(v)
                    item.setdefault("id", k)
                    bills.append(item)

    return bills, templates


PILLAR_ALIAS_MAP: Dict[str, str] = {
    "colonia_streetlights": "luz_para_todos_streetlights_subdivision",
    "luz_para_todos": "luz_para_todos_streetlights_subdivision",
    "colonia_drainage_water": "colonia_drainage_flood_mitigation",
    "colonia_drainage": "colonia_drainage_flood_mitigation",
    "broadband_access": "broadband_digital_inclusion",
    "immigration_enforcement": "immigrant_rights_border_accountability",
    "worker_heat_preemption": "worker_rights_heat_protections",
    "healthcare_medicaid": "healthcare_medicaid_community_health",
    "voting_language_access": "housing_contract_for_deed_voting_language_access",
    "bilingual_education": "broadband_digital_inclusion",
    "youth_higher_education": "broadband_digital_inclusion",
    "pueblo_6_youth_higher_ed": "broadband_digital_inclusion",
    "lgbtq_equality": "lgbtq_equality_dignity",
    "lgbtq_equality_dignity": "lgbtq_equality_dignity",
    "pueblo_7_lgbtq_dignity": "lgbtq_equality_dignity",
    "pueblo_1_immigration_border": "immigrant_rights_border_accountability",
    "pueblo_2_economy_wages": "worker_rights_heat_protections",
    "pueblo_3_health_care": "healthcare_medicaid_community_health",
    "pueblo_4_colonia_infrastructure": "luz_para_todos_streetlights_subdivision",
    "pueblo_5_civic_voting": "housing_contract_for_deed_voting_language_access",
}


def resolve_pillar_alias(raw_pid: str, title_hint: str = "") -> str:
    """Resolve short or legacy pillar slugs to one of the 7 canonical LUPE pillar IDs."""
    slug = (raw_pid or "").strip().lower()
    hint_low = (title_hint or "").lower()
    if "contract" in hint_low and ("colonia" in hint_low or "residential" in hint_low or "deed" in hint_low):
        return "housing_contract_for_deed_voting_language_access"
    if slug in PILLAR_ALIAS_MAP:
        return PILLAR_ALIAS_MAP[slug]
    return raw_pid.strip()


def normalize_pillars(payload: Any) -> List[Dict[str, Any]]:
    """Load pillars from JSON payload or fall back to DEFAULT_PILLARS."""
    raw_pillars: List[Dict[str, Any]] = []
    if isinstance(payload, list):
        raw_pillars = [p for p in payload if isinstance(p, dict)]
    elif isinstance(payload, dict):
        for key in ("pillars", "priority_pillars", "lupe_pillars"):
            if isinstance(payload.get(key), list):
                raw_pillars = [p for p in payload[key] if isinstance(p, dict)]
                break

    if not raw_pillars:
        return [dict(p) for p in DEFAULT_PILLARS]

    normalized: List[Dict[str, Any]] = []
    for idx, p in enumerate(raw_pillars, start=1):
        fallback = DEFAULT_PILLARS[(idx - 1) % len(DEFAULT_PILLARS)]
        pid = str(p.get("id") or p.get("pillar_id") or p.get("slug") or fallback["id"])
        name = clean_text(p.get("name_en") or p.get("name") or p.get("title") or fallback["name"])
        demands = p.get("core_demands") if isinstance(p.get("core_demands"), list) else []
        desc = clean_text(
            p.get("description")
            or p.get("summary")
            or (demands[0] if demands else "")
            or fallback["description"]
        )
        keywords = p.get("keywords") if isinstance(p.get("keywords"), list) else []
        if not keywords and demands:
            # Build keyword tokens from name + campaign_brand + demands
            seed_words = " ".join([name, str(p.get("campaign_brand") or "")] + [str(d) for d in demands])
            keywords = [
                w.lower()
                for w in re.findall(r"[A-Za-z0-9()/-]{4,}", seed_words)
                if w.lower() not in ("across", "through", "require", "protect", "expand", "state", "federal", "texas")
            ][:35]
        if not keywords:
            keywords = fallback["keywords"]

        statutes: List[str] = []
        if isinstance(p.get("statutes"), list):
            statutes.extend([str(s) for s in p["statutes"]])
        if isinstance(p.get("key_statutes_tx"), list):
            statutes.extend([str(s) for s in p["key_statutes_tx"]])
        if isinstance(p.get("key_statutes_dc"), list):
            statutes.extend([str(s) for s in p["key_statutes_dc"]])
        if not statutes:
            statutes = fallback["statutes"]

        normalized.append(
            {
                "id": pid,
                "number": int(p.get("number") or p.get("rank") or idx),
                "name": name,
                "name_es": clean_text(p.get("name_es") or p.get("title_es") or fallback.get("name_es", "")),
                "campaign_brand": clean_text(p.get("campaign_brand") or ""),
                "description": desc,
                "color": str(p.get("color") or fallback.get("color") or "#215270"),
                "keywords": [str(k).lower() for k in keywords if str(k).strip()],
                "statutes": [str(s) for s in statutes if str(s).strip()],
            }
        )
    return normalized


def normalize_delegation(payload: Any) -> List[Dict[str, Any]]:
    """Extract TX and Congressional delegation records from JSON payload."""
    if not isinstance(payload, dict):
        return []
    members: List[Dict[str, Any]] = []

    def _push(items: Any, default_jurisdiction: str, default_chamber: str) -> None:
        if not isinstance(items, list):
            return
        for idx, m in enumerate(items, start=1):
            if not isinstance(m, dict):
                continue
            name = clean_text(m.get("name") or m.get("member") or m.get("official") or "")
            if not name:
                continue
            chamber = str(m.get("chamber") or m.get("body") or default_chamber)
            jur_raw = str(m.get("jurisdiction") or default_jurisdiction).upper()
            if "U.S." in chamber or "US " in chamber or jur_raw in ("US", "DC", "FEDERAL"):
                jurisdiction = "DC"
            else:
                jurisdiction = "TX"
            district = str(m.get("district") or m.get("seat") or "")
            mid = str(m.get("id") or slug_id(jurisdiction + "_" + chamber + "_" + district + "_" + name))
            committees = (
                m.get("committees")
                if isinstance(m.get("committees"), list)
                else (m.get("key_committees") if isinstance(m.get("key_committees"), list) else [])
            )
            contact = m.get("contact") if isinstance(m.get("contact"), dict) else {}
            if m.get("email") and "email" not in contact:
                contact["email"] = m.get("email")
            if m.get("phone") and "phone" not in contact:
                contact["phone"] = m.get("phone")
            if m.get("office") and "office" not in contact:
                contact["office"] = m.get("office")
            if m.get("role_note") and "role_note" not in contact:
                contact["role_note"] = clean_text(m.get("role_note"))
            counties_raw = m.get("colonia_footprint") or m.get("counties") or ""
            if isinstance(counties_raw, list):
                footprint = ", ".join(str(c) for c in counties_raw)
            else:
                footprint = clean_text(counties_raw)
            members.append(
                {
                    "id": mid,
                    "name": name,
                    "chamber": chamber,
                    "jurisdiction": jurisdiction,
                    "district": district,
                    "party": str(m.get("party") or ""),
                    "committees": committees,
                    "contact": contact,
                    "colonia_footprint": footprint,
                    "raw": m,
                }
            )

    _push(payload.get("delegation"), "TX", "")
    _push(payload.get("members"), "TX", "")
    _push(payload.get("tx_house") or payload.get("texas_house"), "TX", "Texas House")
    _push(payload.get("tx_senate") or payload.get("texas_senate"), "TX", "Texas Senate")
    _push(payload.get("us_house"), "DC", "U.S. House")
    _push(payload.get("us_senate"), "DC", "U.S. Senate")
    _push(payload.get("us_congress"), "DC", "U.S. Congress")

    # Handle nested delegation dict like {"delegation": {"texas_senate": [...], ...}}
    nested = payload.get("delegation")
    if isinstance(nested, dict):
        _push(nested.get("texas_senate") or nested.get("tx_senate"), "TX", "Texas Senate")
        _push(nested.get("texas_house") or nested.get("tx_house"), "TX", "Texas House")
        _push(nested.get("us_congress") or nested.get("congress"), "DC", "U.S. Congress")
        _push(nested.get("us_house"), "DC", "U.S. House")
        _push(nested.get("us_senate"), "DC", "U.S. Senate")
        _push(nested.get("texas_legislature"), "TX", "Texas Legislature")

    # Deduplicate by id preserving order
    seen: Dict[str, Dict[str, Any]] = {}
    for m in members:
        seen[m["id"]] = m
    return list(seen.values())


def score_bill_against_pillars(
    bill: Dict[str, Any],
    pillars: List[Dict[str, Any]],
) -> Dict[str, Any]:
    """
    Score a bill's caption, title, summary, statutes, and action text against
    LUPE's 7 Priority Pillars using keyword + statute matching, and flag urgent
    committee hearings or defensive threats.
    """
    combined_parts = [
        clean_text(bill.get("title")),
        clean_text(bill.get("caption")),
        clean_text(bill.get("summary")),
        clean_text(bill.get("description")),
        clean_text(bill.get("last_action")),
        clean_text(bill.get("status")),
        clean_text(bill.get("committee")),
        clean_text(bill.get("statutes")),
        clean_text(bill.get("tags")),
    ]
    haystack = " ".join(p for p in combined_parts if p).lower()

    pillar_scores: Dict[str, float] = {}
    matched_keywords: List[str] = []
    matched_statutes: List[str] = []

    for p in pillars:
        score = 0.0
        for kw in p.get("keywords", []):
            kw_low = kw.lower().strip()
            if not kw_low:
                continue
            # Word-boundary preference for short tokens, substring for multi-word phrases
            if len(kw_low) <= 4 and kw_low.isalpha():
                found = bool(re.search(r"\b" + re.escape(kw_low) + r"\b", haystack))
            else:
                found = kw_low in haystack
            if found:
                weight = 14.0 if " " in kw_low else 10.0
                score += weight
                if kw_low not in matched_keywords:
                    matched_keywords.append(kw_low)

        for st in p.get("statutes", []):
            st_low = st.lower().strip()
            if not st_low:
                continue
            # Match full citation or chapter/section token (e.g., "ch. 232", "306c", "5301")
            if st_low in haystack:
                score += 22.0
                if st not in matched_statutes:
                    matched_statutes.append(st)
            else:
                parts = re.findall(r"(?:ch\.|sec\.|art\.|u\.s\.c\.)\s*[0-9a-z.]+", st_low)
                for part in parts:
                    if part in haystack:
                        score += 12.0
                        if st not in matched_statutes:
                            matched_statutes.append(st)
                        break

        pillar_scores[p["id"]] = round(min(score, 100.0), 1)

    # Determine primary pillar and overall relevance score
    best_pillar = ""
    best_score = 0.0
    for pid, val in pillar_scores.items():
        if val > best_score:
            best_score = val
            best_pillar = pid

    # Respect explicit seed pillar hint when valid
    explicit_raw = str(bill.get("primary_pillar") or bill.get("pillar") or bill.get("pillar_id") or "").strip()
    explicit_pillar = resolve_pillar_alias(explicit_raw, clean_text(bill.get("caption") or bill.get("title")))
    valid_pillar_ids = {p["id"] for p in pillars}
    if explicit_pillar in valid_pillar_ids:
        best_pillar = explicit_pillar
        pillar_scores[explicit_pillar] = max(pillar_scores.get(explicit_pillar, 0.0), 85.0)
        best_score = max(best_score, pillar_scores[explicit_pillar])
    elif not best_pillar and pillars:
        best_pillar = pillars[0]["id"]

    # Threat & stance normalization
    threat_score = 0.0
    flag_reasons: List[str] = []
    for phrase, weight, reason in THREAT_INDICATORS:
        if phrase in haystack:
            threat_score += weight
            label = "DEFENSIVE_THREAT: " + reason
            if label not in flag_reasons:
                flag_reasons.append(label)

    existing_stance = str(bill.get("stance") or bill.get("lupe_stance") or bill.get("lupe_position") or bill.get("position") or "").strip().lower()
    if existing_stance.startswith("oppose") or existing_stance in ("defensive", "threat", "defensive_oppose"):
        stance = "Oppose"
        threat_flag = 1
    elif "monitor" in existing_stance or existing_stance.startswith("amend") or "oppose p.l. 119-21" in existing_stance:
        stance = "Amend"
        threat_flag = 1 if ("oppose" in existing_stance or threat_score >= 2.5) else 0
    elif existing_stance.startswith("support") or existing_stance in ("proactive", "priority", "endorse", "proactive_support"):
        stance = "Support"
        threat_flag = 0
    elif threat_score >= 2.0:
        stance = "Oppose"
        threat_flag = 1
    elif best_score >= 25.0:
        stance = "Amend"
        threat_flag = 0
    else:
        stance = "Amend"
        threat_flag = 0

    # Urgent committee hearing / deadline detection
    urgent_flag = 0
    for phrase, reason in URGENT_HEARING_INDICATORS:
        if phrase in haystack:
            urgent_flag = 1
            label = "URGENT_HEARING: " + reason
            if label not in flag_reasons:
                flag_reasons.append(label)

    hearing_date_raw = clean_text(bill.get("hearing_date") or "")
    if hearing_date_raw:
        urgent_flag = 1
        label = "URGENT_HEARING: Hearing date " + hearing_date_raw
        if label not in flag_reasons:
            flag_reasons.append(label)

    if bill.get("urgent") in (True, 1, "true", "True"):
        urgent_flag = 1

    return {
        "primary_pillar": best_pillar,
        "relevance_score": round(min(best_score, 100.0), 1),
        "pillar_scores": pillar_scores,
        "stance": stance,
        "urgent_flag": urgent_flag,
        "threat_flag": threat_flag,
        "flag_reasons": flag_reasons,
        "matched_keywords": matched_keywords[:20],
        "matched_statutes": matched_statutes[:10],
    }


def infer_dc_pillar(raw: Dict[str, Any]) -> str:
    """Infer exact canonical LUPE pillar for federal items cleanly."""
    head = " ".join(
        str(raw.get(k) or "")
        for k in ("id", "bill_number_or_citation", "title")
    ).lower()
    body = " ".join(
        str(raw.get(k) or "")
        for k in ("summary", "rgv_colonia_impact")
    ).lower()

    if "4498" in head or "5306" in head or "916" in head or "streetlighting" in head:
        return "luz_para_todos_streetlights_subdivision"
    if "1926c" in head or "306c" in head or "119-74" in head or "border water" in head or "fema" in head or "4669" in head or "bric" in head:
        return "colonia_drainage_flood_mitigation"
    if "1702" in head or "bead" in head or "digital equity" in head or "broadband" in head:
        return "broadband_digital_inclusion"
    if "h.r. 14" in head or "voting rights" in head or "john r. lewis" in head or "section 203" in head:
        return "housing_contract_for_deed_voting_language_access"
    if "4443" in head or "1910.148" in head or "osha" in head or "heat" in head or "valdivia" in head or "3227" in head or "farm workforce" in head:
        return "worker_rights_heat_protections"
    if "1589" in head or "dream" in head or "4393" in head or "dignity" in head or "1061" in head or "sensitive locations" in head or "body-worn" in head:
        return "immigrant_rights_border_accountability"
    if "119-21" in head or "medicaid" in head or "fqhc" in head or "6088" in head or "food security" in head or "snap" in head:
        return "healthcare_medicaid_community_health"

    # Fallback keyword scan on body
    if "streetlight" in body:
        return "luz_para_todos_streetlights_subdivision"
    if "broadband" in body:
        return "broadband_digital_inclusion"
    if "voting" in body or "contract for deed" in body:
        return "housing_contract_for_deed_voting_language_access"
    if "osha" in body or "heat illness" in body:
        return "worker_rights_heat_protections"
    if "medicaid" in body or "snap" in body:
        return "healthcare_medicaid_community_health"
    if "immigration" in body or "cbp" in body or "ice" in body:
        return "immigrant_rights_border_accountability"
    return "colonia_drainage_flood_mitigation"


def normalize_bill(
    raw: Dict[str, Any],
    default_jurisdiction: str,
    default_session: str,
    pillars: List[Dict[str, Any]],
) -> Dict[str, Any]:
    """Normalize a seeded or live-fetched bill record and attach auto-scores."""
    jur_raw = str(raw.get("jurisdiction") or default_jurisdiction).upper()
    jurisdiction = "DC" if jur_raw in ("US", "DC", "FED", "FEDERAL") else "TX"
    sess_raw = str(raw.get("session") or raw.get("congress") or default_session)
    if jurisdiction == "DC":
        session = "119th/120th" if "119" in sess_raw else "120th"
    else:
        session = sess_raw.strip().upper()

    bill_number = clean_text(
        raw.get("bill_number")
        or raw.get("bill_number_or_citation")
        or raw.get("number")
        or raw.get("bill_id")
        or raw.get("id")
        or ""
    )
    title = clean_text(raw.get("title") or raw.get("short_title") or raw.get("caption") or bill_number)
    caption = clean_text(raw.get("caption") or raw.get("official_title") or raw.get("summary") or title)
    summary = clean_text(
        raw.get("colonia_impact_summary")
        or raw.get("rgv_colonia_impact")
        or raw.get("summary")
        or raw.get("description")
        or ""
    )
    sponsors_list = raw.get("sponsors") if isinstance(raw.get("sponsors"), list) else []
    author = clean_text(
        raw.get("author")
        or raw.get("sponsor")
        or (sponsors_list[0] if sponsors_list else "")
    )
    status = clean_text(
        raw.get("status_stage")
        or raw.get("status_as_of_dec_2026")
        or raw.get("status")
        or raw.get("stage")
        or "Pre-filed"
    )
    action_levers = raw.get("action_levers") if isinstance(raw.get("action_levers"), list) else []
    last_action = clean_text(
        raw.get("action_needed")
        or (action_levers[0] if action_levers else "")
        or raw.get("120th_congress_outlook")
        or raw.get("last_action")
        or raw.get("latest_action")
        or ""
    )
    last_action_date = clean_text(
        raw.get("last_action_date")
        or raw.get("introduced_or_effective_date")
        or raw.get("latest_action_date")
        or ""
    )
    committee = clean_text(raw.get("committee") or raw.get("committee_or_agency") or "")
    hearing_date = clean_text(raw.get("hearing_date") or "")
    source = str(raw.get("source") or "seed_json")
    source_url = str(raw.get("source_url") or raw.get("url") or "")

    tlo_lookup_url = ""
    if jurisdiction == "TX" and bill_number:
        tlo_urls = build_tlo_urls(session, bill_number)
        tlo_lookup_url = tlo_urls["history_url"]
        if not source_url:
            source_url = tlo_lookup_url
    elif jurisdiction == "DC" and not source_url:
        hr_match = re.search(r"\bH\.?\s*R\.?\s*(\d+)\b", bill_number, re.I)
        s_match = re.search(r"\bS\.?\s*(\d+)\b", bill_number, re.I)
        if hr_match:
            source_url = "https://www.congress.gov/bill/119th-congress/house-bill/" + hr_match.group(1)
        elif s_match:
            source_url = "https://www.congress.gov/bill/119th-congress/senate-bill/" + s_match.group(1)
        elif "OSHA" in bill_number.upper():
            source_url = "https://www.regulations.gov/docket/OSHA-2021-0009"
        else:
            source_url = "https://www.congress.gov/"

    uid_seed = "{}_{}_{}".format(jurisdiction, session, raw.get("id") or bill_number or title)
    bill_uid = str(raw.get("bill_uid") or slug_id(uid_seed))

    seed_pillar = str(raw.get("primary_pillar") or raw.get("pillar") or raw.get("pillar_id") or "").strip()
    if not seed_pillar and jurisdiction == "DC":
        seed_pillar = infer_dc_pillar(raw)

    urg_str = str(raw.get("urgency") or raw.get("priority_tier") or "").lower()
    is_urgent = bool(raw.get("urgent") in (True, 1, "true", "True") or "critical" in urg_str or "urgent" in urg_str or "tier 1" in urg_str)

    statutes_val = raw.get("statutes") or raw.get("statutory_citation") or raw.get("statutory_citations") or ""
    if isinstance(statutes_val, list):
        statutes_val = "; ".join(str(x) for x in statutes_val)

    scored = score_bill_against_pillars(
        {
            "title": title,
            "caption": caption,
            "summary": summary,
            "last_action": last_action,
            "status": status,
            "committee": committee,
            "hearing_date": hearing_date,
            "statutes": statutes_val,
            "tags": raw.get("tags") or raw.get("category") or "",
            "primary_pillar": seed_pillar,
            "stance": raw.get("stance") or raw.get("lupe_stance") or raw.get("lupe_position") or raw.get("position") or "",
            "urgent": is_urgent,
        },
        pillars,
    )

    return {
        "bill_uid": bill_uid,
        "jurisdiction": jurisdiction,
        "session": session,
        "bill_number": bill_number,
        "title": title,
        "caption": caption,
        "summary": summary,
        "author": author,
        "status": status,
        "last_action": last_action,
        "last_action_date": last_action_date,
        "committee": committee,
        "hearing_date": hearing_date,
        "primary_pillar": scored["primary_pillar"],
        "relevance_score": scored["relevance_score"],
        "pillar_scores": scored["pillar_scores"],
        "stance": scored["stance"],
        "urgent_flag": scored["urgent_flag"],
        "threat_flag": scored["threat_flag"],
        "flag_reasons": scored["flag_reasons"],
        "matched_keywords": scored["matched_keywords"],
        "matched_statutes": scored["matched_statutes"],
        "source": source,
        "source_url": source_url,
        "tlo_lookup_url": tlo_lookup_url,
        "updated_utc": utc_now_iso(),
        "raw": raw,
    }


def normalize_template(raw: Dict[str, Any], default_jurisdiction: str, idx: int) -> Dict[str, Any]:
    """Normalize a statutory bill, GAA rider, amendment, or CPF request template."""
    jur_raw = str(raw.get("jurisdiction") or default_jurisdiction).upper()
    jurisdiction = "DC" if jur_raw in ("US", "DC", "FED", "FEDERAL") else "TX"
    title = clean_text(raw.get("title") or raw.get("template_name") or raw.get("name") or "Draft Template {}".format(idx))
    tid = str(raw.get("template_id") or raw.get("id") or slug_id(jurisdiction + "_" + title))
    raw_pillar = str(raw.get("target_pillar") or raw.get("pillar_id") or raw.get("pillar") or "")
    target_pillar = resolve_pillar_alias(raw_pillar, title)
    if not target_pillar and jurisdiction == "DC":
        target_pillar = infer_dc_pillar({"title": title, "summary": raw.get("statutory_or_procedural_authority") or ""})
    statutes_raw = raw.get("statute_target") or raw.get("target_statutes") or raw.get("statutory_or_procedural_authority") or raw.get("statute") or ""
    if isinstance(statutes_raw, list):
        statute_target = "; ".join(str(s) for s in statutes_raw)
    else:
        statute_target = clean_text(statutes_raw)
    doc_type = clean_text(
        raw.get("document_type")
        or raw.get("template_type")
        or raw.get("format_standard")
        or raw.get("type")
        or "Bill Draft"
    )
    rules_list = raw.get("tlc_rules_applied") or raw.get("drafting_rules") or []
    summary = clean_text(
        raw.get("summary")
        or raw.get("description")
        or raw.get("target_audience")
        or (rules_list[0] if isinstance(rules_list, list) and rules_list else "")
    )
    return {
        "template_id": tid,
        "jurisdiction": jurisdiction,
        "target_pillar": target_pillar,
        "title": title,
        "title_es": clean_text(raw.get("title_es") or ""),
        "document_type": doc_type,
        "statute_target": statute_target,
        "summary": summary,
        "summary_es": clean_text(raw.get("summary_es") or ""),
        "body_text": str(raw.get("body_text") or raw.get("template_text") or raw.get("draft") or ""),
        "raw": raw,
    }


# ---------------------------------------------------------------------------
# Live Network Fetchers (Graceful Offline / No-Key Fallback)
# ---------------------------------------------------------------------------

def http_get_text(
    url: str,
    headers: Optional[Dict[str, str]] = None,
    timeout: int = DEFAULT_TIMEOUT_SEC,
) -> Tuple[Optional[str], Optional[str]]:
    """Fetch URL body as UTF-8 text; never raises, returns (body, error)."""
    req_headers = {"User-Agent": USER_AGENT, "Accept": "application/json, application/xml, text/xml, */*"}
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw_bytes = resp.read()
            encoding = resp.headers.get_content_charset() or "utf-8"
            return raw_bytes.decode(encoding, errors="replace"), None
    except urllib.error.HTTPError as exc:
        return None, "HTTP {}: {}".format(exc.code, exc.reason)
    except urllib.error.URLError as exc:
        return None, "URL error: {}".format(exc.reason)
    except (OSError, TimeoutError, ValueError) as exc:
        return None, str(exc)


def fetch_tlo_rss_feeds(sessions: Iterable[str], timeout: int) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    """
    Query Texas Legislature Online (capitol.texas.gov) public RSS endpoints for
    specified sessions (90R, 89R) with graceful fallback if unavailable/blocked.
    """
    fetched_bills: List[Dict[str, Any]] = []
    source_logs: List[Dict[str, Any]] = []

    for sess in sessions:
        sess_clean = sess.strip().upper()
        # Public TLO RSS URL patterns (Meetings & Recent Filings)
        candidate_urls = [
            ("tlo_house_meetings", "https://capitol.texas.gov/MyTLO/RSS/RSS.aspx?Type=HouseUpcomingMeetings&LegSess=" + sess_clean),
            ("tlo_senate_meetings", "https://capitol.texas.gov/MyTLO/RSS/RSS.aspx?Type=SenateUpcomingMeetings&LegSess=" + sess_clean),
            ("tlo_bill_filings", "https://capitol.texas.gov/MyTLO/RSS/RSS.aspx?Type=TodaysFilings&LegSess=" + sess_clean),
        ]
        for label, url in candidate_urls:
            body, err = http_get_text(url, timeout=timeout)
            if err or not body:
                source_logs.append(
                    {
                        "source": "{}_{}".format(label, sess_clean),
                        "url": url,
                        "status": "offline_or_unreachable",
                        "detail": err or "empty response",
                        "items": 0,
                    }
                )
                continue

            if "<rss" not in body.lower() and "<feed" not in body.lower():
                source_logs.append(
                    {
                        "source": "{}_{}".format(label, sess_clean),
                        "url": url,
                        "status": "non_rss_response",
                        "detail": "TLO returned HTML notice or inactive session feed",
                        "items": 0,
                    }
                )
                continue

            count = 0
            try:
                root = ET.fromstring(body)
                for item in root.findall(".//item"):
                    title = clean_text(item.findtext("title"))
                    desc = clean_text(item.findtext("description"))
                    link = clean_text(item.findtext("link"))
                    pub_date = clean_text(item.findtext("pubDate"))
                    bill_match = re.search(r"\b([HS][BJR]{1,2}\s*\d+)\b", title + " " + desc, re.IGNORECASE)
                    bill_num = re.sub(r"\s+", "", bill_match.group(1).upper()) if bill_match else ""
                    fetched_bills.append(
                        {
                            "jurisdiction": "TX",
                            "session": sess_clean,
                            "bill_number": bill_num or slug_id(title)[:16],
                            "title": title,
                            "caption": desc or title,
                            "summary": desc,
                            "last_action": desc,
                            "last_action_date": pub_date,
                            "committee": "Texas Legislature Committee Notice" if "meetings" in label else "",
                            "status": "Committee Notice" if "meetings" in label else "Filed / RSS",
                            "source": "capitol_texas_gov_rss",
                            "source_url": link or build_tlo_urls(sess_clean, bill_num)["history_url"] if bill_num else url,
                            "urgent": "meetings" in label,
                        }
                    )
                    count += 1
                source_logs.append(
                    {
                        "source": "{}_{}".format(label, sess_clean),
                        "url": url,
                        "status": "ok",
                        "detail": "parsed RSS items",
                        "items": count,
                    }
                )
            except ET.ParseError as exc:
                source_logs.append(
                    {
                        "source": "{}_{}".format(label, sess_clean),
                        "url": url,
                        "status": "parse_error",
                        "detail": str(exc),
                        "items": 0,
                    }
                )

    return fetched_bills, source_logs


def fetch_congress_gov(congress_sessions: Iterable[int], timeout: int) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    """
    Fetch bills from Congress.gov v3 API if `CONGRESS_API_KEY` is set; otherwise
    check public Congress.gov RSS/Federal Register dockets without failing.
    """
    fetched_bills: List[Dict[str, Any]] = []
    source_logs: List[Dict[str, Any]] = []
    api_key = os.environ.get("CONGRESS_API_KEY", "").strip()

    if api_key:
        for cong in congress_sessions:
            url = "https://api.congress.gov/v3/bill/{}?limit=25&sort=updateDate+desc&format=json&api_key={}".format(
                int(cong), urllib.parse.quote(api_key)
            )
            redacted_url = "https://api.congress.gov/v3/bill/{}?limit=25&sort=updateDate+desc&format=json".format(int(cong))
            body, err = http_get_text(url, timeout=timeout)
            if err or not body:
                source_logs.append(
                    {
                        "source": "congress_gov_v3_{}".format(cong),
                        "url": redacted_url,
                        "status": "offline_or_unreachable",
                        "detail": err or "empty response",
                        "items": 0,
                    }
                )
                continue
            try:
                data = json.loads(body)
                bills = data.get("bills") or []
                for b in bills:
                    btype = str(b.get("type") or "").upper()
                    bnum = str(b.get("number") or "")
                    latest = b.get("latestAction") or {}
                    fetched_bills.append(
                        {
                            "jurisdiction": "US",
                            "session": "{}TH".format(cong),
                            "bill_number": "{}{}".format(btype, bnum),
                            "title": clean_text(b.get("title")),
                            "caption": clean_text(b.get("title")),
                            "last_action": clean_text(latest.get("text")),
                            "last_action_date": clean_text(latest.get("actionDate")),
                            "status": clean_text(latest.get("text") or "Introduced"),
                            "source": "congress_gov_api_v3",
                            "source_url": str(b.get("url") or "https://www.congress.gov/"),
                        }
                    )
                source_logs.append(
                    {
                        "source": "congress_gov_v3_{}".format(cong),
                        "url": redacted_url,
                        "status": "ok",
                        "detail": "fetched via CONGRESS_API_KEY",
                        "items": len(bills),
                    }
                )
            except (json.JSONDecodeError, TypeError) as exc:
                source_logs.append(
                    {
                        "source": "congress_gov_v3_{}".format(cong),
                        "url": redacted_url,
                        "status": "parse_error",
                        "detail": str(exc),
                        "items": 0,
                    }
                )
    else:
        source_logs.append(
            {
                "source": "congress_gov_v3",
                "url": "https://api.congress.gov/v3/bill",
                "status": "skipped_no_key",
                "detail": "CONGRESS_API_KEY not set; falling back to public RSS/Federal Register/GovTrack",
                "items": 0,
            }
        )

    # Public Federal Register API (no API key required) for colonia-relevant dockets
    fr_query = urllib.parse.urlencode(
        {
            "conditions[term]": "colonia OR CDBG OR border water OR NADBank",
            "per_page": "10",
            "order": "newest",
        }
    )
    fr_url = "https://www.federalregister.gov/api/v1/documents.json?" + fr_query
    fr_body, fr_err = http_get_text(fr_url, timeout=timeout)
    if fr_err or not fr_body:
        source_logs.append(
            {
                "source": "federal_register_public",
                "url": fr_url,
                "status": "offline_or_unreachable",
                "detail": fr_err or "empty response",
                "items": 0,
            }
        )
    else:
        try:
            fr_data = json.loads(fr_body)
            results = fr_data.get("results") or []
            for doc in results:
                doc_num = str(doc.get("document_number") or "")
                fetched_bills.append(
                    {
                        "jurisdiction": "US",
                        "session": "FEDREG",
                        "bill_number": "FR-" + doc_num if doc_num else "FR-DOC",
                        "title": clean_text(doc.get("title")),
                        "caption": clean_text(doc.get("title")),
                        "summary": clean_text(doc.get("abstract")),
                        "status": clean_text(doc.get("type") or "Federal Register Notice"),
                        "last_action": "Federal Register publication; check comment deadline",
                        "last_action_date": clean_text(doc.get("publication_date")),
                        "source": "federal_register_api",
                        "source_url": str(doc.get("html_url") or ""),
                    }
                )
            source_logs.append(
                {
                    "source": "federal_register_public",
                    "url": fr_url,
                    "status": "ok",
                    "detail": "fetched public Federal Register notices",
                    "items": len(results),
                }
            )
        except (json.JSONDecodeError, TypeError) as exc:
            source_logs.append(
                {
                    "source": "federal_register_public",
                    "url": fr_url,
                    "status": "parse_error",
                    "detail": str(exc),
                    "items": 0,
                }
            )

    return fetched_bills, source_logs


def fetch_govtrack_public(congress_sessions: Iterable[int], timeout: int) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    """Query public GovTrack.us v2 API (no key required) with graceful fallback."""
    fetched_bills: List[Dict[str, Any]] = []
    source_logs: List[Dict[str, Any]] = []
    target_congress = next(iter(congress_sessions), 119)
    url = "https://www.govtrack.us/api/v2/bill?congress={}&order_by=-current_status_date&limit=20".format(
        int(target_congress)
    )
    body, err = http_get_text(url, timeout=timeout)
    if err or not body:
        source_logs.append(
            {
                "source": "govtrack_public",
                "url": url,
                "status": "offline_or_unreachable",
                "detail": err or "empty response",
                "items": 0,
            }
        )
        return fetched_bills, source_logs

    try:
        data = json.loads(body)
        objects = data.get("objects") or []
        for obj in objects:
            disp = clean_text(obj.get("display_number") or "")
            fetched_bills.append(
                {
                    "jurisdiction": "US",
                    "session": "{}TH".format(obj.get("congress") or target_congress),
                    "bill_number": re.sub(r"[.\s]+", "", disp.upper()) or str(obj.get("id") or ""),
                    "title": clean_text(obj.get("title_without_number") or obj.get("title")),
                    "caption": clean_text(obj.get("title")),
                    "status": clean_text(obj.get("current_status_label") or obj.get("current_status")),
                    "last_action": clean_text(obj.get("current_status_description")),
                    "last_action_date": clean_text(obj.get("current_status_date")),
                    "source": "govtrack_api_v2",
                    "source_url": str(obj.get("link") or ""),
                }
            )
        source_logs.append(
            {
                "source": "govtrack_public",
                "url": url,
                "status": "ok",
                "detail": "fetched public GovTrack records",
                "items": len(objects),
            }
        )
    except (json.JSONDecodeError, TypeError) as exc:
        source_logs.append(
            {
                "source": "govtrack_public",
                "url": url,
                "status": "parse_error",
                "detail": str(exc),
                "items": 0,
            }
        )
    return fetched_bills, source_logs


def fetch_legiscan(timeout: int) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    """Query LegiScan MasterList for TX & US if `LEGISCAN_API_KEY` is configured."""
    api_key = os.environ.get("LEGISCAN_API_KEY", "").strip()
    if not api_key:
        return [], [
            {
                "source": "legiscan_api",
                "url": "https://api.legiscan.com/",
                "status": "skipped_no_key",
                "detail": "LEGISCAN_API_KEY not set; skipping LegiScan",
                "items": 0,
            }
        ]

    fetched_bills: List[Dict[str, Any]] = []
    source_logs: List[Dict[str, Any]] = []

    for state in ("TX", "US"):
        url = "https://api.legiscan.com/?key={}&op=getMasterList&state={}".format(
            urllib.parse.quote(api_key), state
        )
        redacted_url = "https://api.legiscan.com/?op=getMasterList&state=" + state
        body, err = http_get_text(url, timeout=timeout)
        if err or not body:
            source_logs.append(
                {
                    "source": "legiscan_" + state.lower(),
                    "url": redacted_url,
                    "status": "offline_or_unreachable",
                    "detail": err or "empty response",
                    "items": 0,
                }
            )
            continue
        try:
            data = json.loads(body)
            if data.get("status") != "OK":
                source_logs.append(
                    {
                        "source": "legiscan_" + state.lower(),
                        "url": redacted_url,
                        "status": "api_error",
                        "detail": clean_text((data.get("alert") or {}).get("message") or "LegiScan error"),
                        "items": 0,
                    }
                )
                continue
            master = data.get("masterlist") or {}
            session_info = master.get("session") or {}
            sess_label = clean_text(session_info.get("session_name") or state)
            count = 0
            for k, item in master.items():
                if k == "session" or not isinstance(item, dict):
                    continue
                fetched_bills.append(
                    {
                        "jurisdiction": state,
                        "session": sess_label,
                        "bill_number": clean_text(item.get("number")),
                        "title": clean_text(item.get("title")),
                        "caption": clean_text(item.get("description") or item.get("title")),
                        "last_action": clean_text(item.get("last_action")),
                        "last_action_date": clean_text(item.get("last_action_date")),
                        "status": clean_text(item.get("status_desc") or "Active"),
                        "source": "legiscan_api",
                        "source_url": str(item.get("url") or ""),
                    }
                )
                count += 1
                if count >= 50:
                    break
            source_logs.append(
                {
                    "source": "legiscan_" + state.lower(),
                    "url": redacted_url,
                    "status": "ok",
                    "detail": "fetched masterlist sample",
                    "items": count,
                }
            )
        except (json.JSONDecodeError, TypeError) as exc:
            source_logs.append(
                {
                    "source": "legiscan_" + state.lower(),
                    "url": redacted_url,
                    "status": "parse_error",
                    "detail": str(exc),
                    "items": 0,
                }
            )
    return fetched_bills, source_logs


# ---------------------------------------------------------------------------
# SQLite Storage & Unified Bundle Builder
# ---------------------------------------------------------------------------

def init_sqlite(conn: sqlite3.Connection) -> None:
    """Create SQLite schema tables and indexes if they do not exist."""
    conn.executescript(
        """
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;

        CREATE TABLE IF NOT EXISTS meta (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS pillars (
            id TEXT PRIMARY KEY,
            number INTEGER NOT NULL,
            name TEXT NOT NULL,
            name_es TEXT,
            description TEXT,
            color TEXT,
            keywords_json TEXT NOT NULL,
            statutes_json TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS delegation (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            chamber TEXT,
            jurisdiction TEXT,
            district TEXT,
            party TEXT,
            committees_json TEXT,
            contact_json TEXT,
            colonia_footprint TEXT,
            raw_json TEXT
        );

        CREATE TABLE IF NOT EXISTS bills (
            bill_uid TEXT PRIMARY KEY,
            jurisdiction TEXT NOT NULL,
            session TEXT NOT NULL,
            bill_number TEXT NOT NULL,
            title TEXT NOT NULL,
            caption TEXT,
            summary TEXT,
            author TEXT,
            status TEXT,
            last_action TEXT,
            last_action_date TEXT,
            committee TEXT,
            hearing_date TEXT,
            primary_pillar TEXT,
            relevance_score REAL DEFAULT 0.0,
            pillar_scores_json TEXT,
            stance TEXT,
            urgent_flag INTEGER DEFAULT 0,
            threat_flag INTEGER DEFAULT 0,
            flag_reasons_json TEXT,
            matched_keywords_json TEXT,
            matched_statutes_json TEXT,
            source TEXT,
            source_url TEXT,
            tlo_lookup_url TEXT,
            updated_utc TEXT,
            raw_json TEXT
        );

        CREATE TABLE IF NOT EXISTS templates (
            template_id TEXT PRIMARY KEY,
            jurisdiction TEXT NOT NULL,
            target_pillar TEXT,
            title TEXT NOT NULL,
            title_es TEXT,
            document_type TEXT,
            statute_target TEXT,
            summary TEXT,
            summary_es TEXT,
            body_text TEXT,
            raw_json TEXT
        );

        CREATE TABLE IF NOT EXISTS alerts (
            alert_id TEXT PRIMARY KEY,
            bill_uid TEXT NOT NULL,
            alert_type TEXT NOT NULL,
            severity TEXT NOT NULL,
            title TEXT NOT NULL,
            detail TEXT,
            detected_utc TEXT NOT NULL,
            resolved INTEGER DEFAULT 0
        );

        CREATE TABLE IF NOT EXISTS sync_runs (
            run_id INTEGER PRIMARY KEY AUTOINCREMENT,
            started_utc TEXT NOT NULL,
            finished_utc TEXT NOT NULL,
            mode TEXT NOT NULL,
            sources_json TEXT NOT NULL,
            bills_synced INTEGER NOT NULL,
            templates_synced INTEGER NOT NULL,
            alerts_flagged INTEGER NOT NULL,
            notes TEXT
        );

        CREATE INDEX IF NOT EXISTS idx_bills_jurisdiction_session ON bills (jurisdiction, session);
        CREATE INDEX IF NOT EXISTS idx_bills_pillar ON bills (primary_pillar);
        CREATE INDEX IF NOT EXISTS idx_bills_flags ON bills (urgent_flag, threat_flag);
        """
    )
    conn.commit()


def sync_to_sqlite(
    conn: sqlite3.Connection,
    pillars: List[Dict[str, Any]],
    delegation: List[Dict[str, Any]],
    bills: List[Dict[str, Any]],
    templates: List[Dict[str, Any]],
    alerts: List[Dict[str, Any]],
    last_synced_utc: str,
    started_utc: str,
    mode: str,
    source_logs: List[Dict[str, Any]],
    notes: str,
) -> None:
    """Upsert pillars, delegation, bills, templates, alerts, and run metadata."""
    cur = conn.cursor()

    for p in pillars:
        cur.execute(
            """
            INSERT INTO pillars (id, number, name, name_es, description, color, keywords_json, statutes_json)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
                number = excluded.number,
                name = excluded.name,
                name_es = excluded.name_es,
                description = excluded.description,
                color = excluded.color,
                keywords_json = excluded.keywords_json,
                statutes_json = excluded.statutes_json
            """,
            (
                p["id"],
                p["number"],
                p["name"],
                p.get("name_es", ""),
                p.get("description", ""),
                p.get("color", "#215270"),
                json.dumps(p.get("keywords", []), ensure_ascii=False),
                json.dumps(p.get("statutes", []), ensure_ascii=False),
            ),
        )

    for m in delegation:
        cur.execute(
            """
            INSERT INTO delegation (
                id, name, chamber, jurisdiction, district, party,
                committees_json, contact_json, colonia_footprint, raw_json
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
                name = excluded.name,
                chamber = excluded.chamber,
                jurisdiction = excluded.jurisdiction,
                district = excluded.district,
                party = excluded.party,
                committees_json = excluded.committees_json,
                contact_json = excluded.contact_json,
                colonia_footprint = excluded.colonia_footprint,
                raw_json = excluded.raw_json
            """,
            (
                m["id"],
                m["name"],
                m["chamber"],
                m["jurisdiction"],
                m["district"],
                m["party"],
                json.dumps(m["committees"], ensure_ascii=False),
                json.dumps(m["contact"], ensure_ascii=False),
                m["colonia_footprint"],
                json.dumps(m["raw"], ensure_ascii=False),
            ),
        )

    for b in bills:
        cur.execute(
            """
            INSERT INTO bills (
                bill_uid, jurisdiction, session, bill_number, title, caption, summary,
                author, status, last_action, last_action_date, committee, hearing_date,
                primary_pillar, relevance_score, pillar_scores_json, stance,
                urgent_flag, threat_flag, flag_reasons_json, matched_keywords_json,
                matched_statutes_json, source, source_url, tlo_lookup_url, updated_utc, raw_json
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(bill_uid) DO UPDATE SET
                jurisdiction = excluded.jurisdiction,
                session = excluded.session,
                bill_number = excluded.bill_number,
                title = excluded.title,
                caption = excluded.caption,
                summary = excluded.summary,
                author = excluded.author,
                status = excluded.status,
                last_action = excluded.last_action,
                last_action_date = excluded.last_action_date,
                committee = excluded.committee,
                hearing_date = excluded.hearing_date,
                primary_pillar = excluded.primary_pillar,
                relevance_score = excluded.relevance_score,
                pillar_scores_json = excluded.pillar_scores_json,
                stance = excluded.stance,
                urgent_flag = excluded.urgent_flag,
                threat_flag = excluded.threat_flag,
                flag_reasons_json = excluded.flag_reasons_json,
                matched_keywords_json = excluded.matched_keywords_json,
                matched_statutes_json = excluded.matched_statutes_json,
                source = excluded.source,
                source_url = excluded.source_url,
                tlo_lookup_url = excluded.tlo_lookup_url,
                updated_utc = excluded.updated_utc,
                raw_json = excluded.raw_json
            """,
            (
                b["bill_uid"],
                b["jurisdiction"],
                b["session"],
                b["bill_number"],
                b["title"],
                b["caption"],
                b["summary"],
                b["author"],
                b["status"],
                b["last_action"],
                b["last_action_date"],
                b["committee"],
                b["hearing_date"],
                b["primary_pillar"],
                b["relevance_score"],
                json.dumps(b["pillar_scores"], ensure_ascii=False),
                b["stance"],
                b["urgent_flag"],
                b["threat_flag"],
                json.dumps(b["flag_reasons"], ensure_ascii=False),
                json.dumps(b["matched_keywords"], ensure_ascii=False),
                json.dumps(b["matched_statutes"], ensure_ascii=False),
                b["source"],
                b["source_url"],
                b["tlo_lookup_url"],
                b["updated_utc"],
                json.dumps(b["raw"], ensure_ascii=False),
            ),
        )

    for t in templates:
        cur.execute(
            """
            INSERT INTO templates (
                template_id, jurisdiction, target_pillar, title, title_es,
                document_type, statute_target, summary, summary_es, body_text, raw_json
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(template_id) DO UPDATE SET
                jurisdiction = excluded.jurisdiction,
                target_pillar = excluded.target_pillar,
                title = excluded.title,
                title_es = excluded.title_es,
                document_type = excluded.document_type,
                statute_target = excluded.statute_target,
                summary = excluded.summary,
                summary_es = excluded.summary_es,
                body_text = excluded.body_text,
                raw_json = excluded.raw_json
            """,
            (
                t["template_id"],
                t["jurisdiction"],
                t["target_pillar"],
                t["title"],
                t["title_es"],
                t["document_type"],
                t["statute_target"],
                t["summary"],
                t["summary_es"],
                t["body_text"],
                json.dumps(t["raw"], ensure_ascii=False),
            ),
        )

    for a in alerts:
        cur.execute(
            """
            INSERT INTO alerts (alert_id, bill_uid, alert_type, severity, title, detail, detected_utc, resolved)
            VALUES (?, ?, ?, ?, ?, ?, ?, 0)
            ON CONFLICT(alert_id) DO UPDATE SET
                severity = excluded.severity,
                title = excluded.title,
                detail = excluded.detail,
                detected_utc = excluded.detected_utc
            """,
            (
                a["alert_id"],
                a["bill_uid"],
                a["alert_type"],
                a["severity"],
                a["title"],
                a["detail"],
                a["detected_utc"],
            ),
        )

    meta_pairs = {
        "schema_version": SCHEMA_VERSION,
        "last_synced_utc": last_synced_utc,
        "last_mode": mode,
        "bills_count": str(len(bills)),
        "templates_count": str(len(templates)),
        "alerts_count": str(len(alerts)),
    }
    for k, v in meta_pairs.items():
        cur.execute(
            "INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
            (k, v),
        )

    cur.execute(
        """
        INSERT INTO sync_runs (
            started_utc, finished_utc, mode, sources_json,
            bills_synced, templates_synced, alerts_flagged, notes
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            started_utc,
            last_synced_utc,
            mode,
            json.dumps(source_logs, ensure_ascii=False),
            len(bills),
            len(templates),
            len(alerts),
            notes,
        ),
    )
    conn.commit()


def build_alerts(bills: List[Dict[str, Any]], now_utc: str) -> List[Dict[str, Any]]:
    """Build actionable committee hearing & defensive threat alerts from scored bills."""
    alerts: List[Dict[str, Any]] = []
    for b in bills:
        if b["urgent_flag"]:
            alerts.append(
                {
                    "alert_id": slug_id("hearing_" + b["bill_uid"]),
                    "bill_uid": b["bill_uid"],
                    "bill_number": b["bill_number"],
                    "jurisdiction": b["jurisdiction"],
                    "alert_type": "URGENT_HEARING",
                    "severity": "high",
                    "title": "{} ({}) — Hearing / Deadline Alert".format(b["bill_number"], b["session"]),
                    "detail": "; ".join(b["flag_reasons"]) or b["last_action"] or b["title"],
                    "detected_utc": now_utc,
                }
            )
        if b["threat_flag"]:
            alerts.append(
                {
                    "alert_id": slug_id("threat_" + b["bill_uid"]),
                    "bill_uid": b["bill_uid"],
                    "bill_number": b["bill_number"],
                    "jurisdiction": b["jurisdiction"],
                    "alert_type": "DEFENSIVE_THREAT",
                    "severity": "critical" if b["relevance_score"] >= 20.0 else "medium",
                    "title": "{} ({}) — Defensive Threat Watch".format(b["bill_number"], b["session"]),
                    "detail": "; ".join(b["flag_reasons"]) or b["caption"],
                    "detected_utc": now_utc,
                }
            )
    return alerts


def read_bundle_from_sqlite(
    conn: sqlite3.Connection,
    last_synced_utc: str,
    sessions: Iterable[str],
    congress_sessions: Iterable[int],
    source_logs: List[Dict[str, Any]],
) -> Dict[str, Any]:
    """Assemble the unified frontend JSON bundle directly from SQLite state."""
    conn.row_factory = sqlite3.Row
    cur = conn.cursor()

    pillars_rows = cur.execute("SELECT * FROM pillars ORDER BY number ASC").fetchall()
    pillars_out = [
        {
            "id": r["id"],
            "number": r["number"],
            "name": r["name"],
            "name_es": r["name_es"],
            "description": r["description"],
            "color": r["color"],
            "keywords": json.loads(r["keywords_json"]),
            "statutes": json.loads(r["statutes_json"]),
        }
        for r in pillars_rows
    ]

    deleg_rows = cur.execute("SELECT * FROM delegation ORDER BY jurisdiction, chamber, district, name").fetchall()
    deleg_out = [
        {
            "id": r["id"],
            "name": r["name"],
            "chamber": r["chamber"],
            "jurisdiction": r["jurisdiction"],
            "district": r["district"],
            "party": r["party"],
            "committees": json.loads(r["committees_json"] or "[]"),
            "contact": json.loads(r["contact_json"] or "{}"),
            "colonia_footprint": r["colonia_footprint"],
        }
        for r in deleg_rows
    ]

    bill_rows = cur.execute(
        """
        SELECT * FROM bills
        ORDER BY urgent_flag DESC, threat_flag DESC, relevance_score DESC, jurisdiction ASC, bill_number ASC
        """
    ).fetchall()
    bills_out = [
        {
            "bill_uid": r["bill_uid"],
            "jurisdiction": r["jurisdiction"],
            "session": r["session"],
            "bill_number": r["bill_number"],
            "title": r["title"],
            "caption": r["caption"],
            "summary": r["summary"],
            "author": r["author"],
            "status": r["status"],
            "last_action": r["last_action"],
            "last_action_date": r["last_action_date"],
            "committee": r["committee"],
            "hearing_date": r["hearing_date"],
            "primary_pillar": r["primary_pillar"],
            "relevance_score": r["relevance_score"],
            "pillar_scores": json.loads(r["pillar_scores_json"] or "{}"),
            "stance": r["stance"],
            "urgent_flag": bool(r["urgent_flag"]),
            "threat_flag": bool(r["threat_flag"]),
            "flag_reasons": json.loads(r["flag_reasons_json"] or "[]"),
            "matched_keywords": json.loads(r["matched_keywords_json"] or "[]"),
            "matched_statutes": json.loads(r["matched_statutes_json"] or "[]"),
            "source": r["source"],
            "source_url": r["source_url"],
            "tlo_lookup_url": r["tlo_lookup_url"],
            "updated_utc": r["updated_utc"],
            "raw": json.loads(r["raw_json"] or "{}"),
        }
        for r in bill_rows
    ]

    tmpl_rows = cur.execute("SELECT * FROM templates ORDER BY jurisdiction DESC, template_id ASC").fetchall()
    tmpl_out = [
        {
            "template_id": r["template_id"],
            "jurisdiction": r["jurisdiction"],
            "target_pillar": r["target_pillar"],
            "title": r["title"],
            "title_es": r["title_es"],
            "document_type": r["document_type"],
            "statute_target": r["statute_target"],
            "summary": r["summary"],
            "summary_es": r["summary_es"],
            "body_text": r["body_text"],
            "raw": json.loads(r["raw_json"] or "{}"),
        }
        for r in tmpl_rows
    ]

    alert_rows = cur.execute(
        "SELECT * FROM alerts WHERE resolved = 0 ORDER BY detected_utc DESC, severity ASC"
    ).fetchall()
    alerts_out = [
        {
            "alert_id": r["alert_id"],
            "bill_uid": r["bill_uid"],
            "alert_type": r["alert_type"],
            "severity": r["severity"],
            "title": r["title"],
            "detail": r["detail"],
            "detected_utc": r["detected_utc"],
        }
        for r in alert_rows
    ]

    url_builders = {
        "tlo_lookup_template": "https://capitol.texas.gov/BillLookup/History.aspx?LegSess={session}&Bill={bill}",
        "tlo_90R_home": "https://capitol.texas.gov/Home.aspx?LegSess=90R",
        "tlo_89R_home": "https://capitol.texas.gov/Home.aspx?LegSess=89R",
        "tlo_witness_registration": "https://mytlo.capitol.texas.gov/Home",
        "congress_gov_search": "https://www.congress.gov/search?q=%7B%22source%22%3A%22legislation%22%7D",
        "federal_register": "https://www.federalregister.gov/",
    }

    return {
        "meta": {
            "schema_version": SCHEMA_VERSION,
            "last_synced_utc": last_synced_utc,
            "sessions": list(sessions),
            "congress_sessions": [int(c) for c in congress_sessions],
            "counts": {
                "pillars": len(pillars_out),
                "delegation": len(deleg_out),
                "bills": len(bills_out),
                "templates": len(tmpl_out),
                "alerts": len(alerts_out),
                "urgent_hearings": sum(1 for b in bills_out if b["urgent_flag"]),
                "defensive_threats": sum(1 for b in bills_out if b["threat_flag"]),
            },
            "live_sources": source_logs,
        },
        "url_builders": url_builders,
        "pillars": pillars_out,
        "delegation": deleg_out,
        "bills": bills_out,
        "templates": tmpl_out,
        "alerts": alerts_out,
    }


def write_bundles(data_dir: Path, bundle: Dict[str, Any]) -> Tuple[Path, Path]:
    """Write unified JSON bundle and browser-ready window global JS bundle."""
    json_path = data_dir / "lupe_legislative_bundle.json"
    js_path = data_dir / "lupe_legislative_bundle.js"

    serialized = json.dumps(bundle, indent=2, ensure_ascii=False)
    json_path.write_text(serialized + "\n", encoding="utf-8")

    js_header = (
        "/* Auto-generated by scripts/sync_lupe_legislative_db.py at "
        + bundle["meta"]["last_synced_utc"]
        + " */\n"
    )
    js_path.write_text(
        js_header + "window.LUPE_LEGISLATIVE_BUNDLE = " + serialized + ";\n",
        encoding="utf-8",
    )
    return json_path, js_path


def parse_args(argv: Optional[List[str]] = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    parser = argparse.ArgumentParser(
        description="Sync LUPE legislative JSON seeds & optional live feeds into SQLite and frontend bundles."
    )
    parser.add_argument(
        "--root",
        default=None,
        help="Project root directory (defaults to parent of scripts/).",
    )
    parser.add_argument(
        "--db",
        default=None,
        help="Path to SQLite database (default: <root>/data/lupe_legislative.sqlite).",
    )
    parser.add_argument(
        "--fetch-live",
        action="store_true",
        help="Fetch live updates from TLO (capitol.texas.gov), Congress.gov, Federal Register, GovTrack, and LegiScan.",
    )
    parser.add_argument(
        "--sessions",
        default=",".join(DEFAULT_TX_SESSIONS),
        help="Comma-separated Texas Legislature sessions for TLO lookup/RSS (default: 90R,89R).",
    )
    parser.add_argument(
        "--congress",
        default=",".join(str(c) for c in DEFAULT_CONGRESS_SESSIONS),
        help="Comma-separated U.S. Congress numbers (default: 120,119).",
    )
    parser.add_argument(
        "--lookup-bill",
        action="append",
        default=[],
        help="Print TLO lookup URLs for a bill (e.g. --lookup-bill 90R:HB101) and exit unless --fetch-live or --root is set.",
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=DEFAULT_TIMEOUT_SEC,
        help="HTTP request timeout in seconds for --fetch-live (default: 12).",
    )
    parser.add_argument(
        "--json-summary",
        action="store_true",
        help="Print machine-readable JSON sync summary to stdout.",
    )
    return parser.parse_args(argv)


def main(argv: Optional[List[str]] = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)

    if args.lookup_bill:
        results = []
        for spec in args.lookup_bill:
            if ":" in spec:
                sess, bnum = spec.split(":", 1)
            else:
                sess, bnum = "90R", spec
            urls = build_tlo_urls(sess, bnum)
            urls["session"] = sess.upper()
            urls["bill"] = bnum.upper()
            results.append(urls)
        print(json.dumps(results, indent=2))
        if not args.fetch_live and not args.root:
            return 0

    started_utc = utc_now_iso()
    root = resolve_project_root(args.root)
    data_dir = root / "data"
    data_dir.mkdir(parents=True, exist_ok=True)
    db_path = Path(args.db).expanduser().resolve() if args.db else (data_dir / "lupe_legislative.sqlite")
    db_path.parent.mkdir(parents=True, exist_ok=True)

    sessions = [s.strip().upper() for s in args.sessions.split(",") if s.strip()]
    congress_sessions: List[int] = []
    for tok in args.congress.split(","):
        tok_c = tok.strip()
        if tok_c.isdigit():
            congress_sessions.append(int(tok_c))
    if not congress_sessions:
        congress_sessions = list(DEFAULT_CONGRESS_SESSIONS)

    # 1. Load seed files
    pillars_path = find_input_file(root, data_dir, "lupe_pillars_and_delegation.json")
    tx_path = find_input_file(root, data_dir, "tx_bills_and_templates.json")
    dc_path = find_input_file(root, data_dir, "dc_bills_and_templates.json")

    pillars_raw, pillars_err = load_json_safe(pillars_path)
    tx_raw, tx_err = load_json_safe(tx_path)
    dc_raw, dc_err = load_json_safe(dc_path)

    warnings: List[str] = []
    if pillars_err:
        warnings.append("lupe_pillars_and_delegation.json: {} (using built-in 7-pillar defaults)".format(pillars_err))
    if tx_err:
        warnings.append("tx_bills_and_templates.json: {} (skipping TX seed)".format(tx_err))
    if dc_err:
        warnings.append("dc_bills_and_templates.json: {} (skipping DC seed)".format(dc_err))

    pillars = normalize_pillars(pillars_raw)
    delegation = normalize_delegation(pillars_raw)

    tx_raw_bills, tx_raw_templates = extract_records(tx_raw)
    dc_raw_bills, dc_raw_templates = extract_records(dc_raw)

    normalized_bills: List[Dict[str, Any]] = []
    for rb in tx_raw_bills:
        normalized_bills.append(normalize_bill(rb, "TX", "90R", pillars))
    for rb in dc_raw_bills:
        normalized_bills.append(normalize_bill(rb, "US", "120TH", pillars))

    normalized_templates: List[Dict[str, Any]] = []
    for idx, rt in enumerate(tx_raw_templates, start=1):
        normalized_templates.append(normalize_template(rt, "TX", idx))
    for idx, rt in enumerate(dc_raw_templates, start=1):
        normalized_templates.append(normalize_template(rt, "US", idx))

    # 2. Optional live feed fetch
    source_logs: List[Dict[str, Any]] = [
        {"source": "seed_pillars", "status": "ok" if not pillars_err else "default_fallback", "items": len(pillars)},
        {"source": "seed_tx", "status": "ok" if not tx_err else "missing_or_invalid", "items": len(tx_raw_bills) + len(tx_raw_templates)},
        {"source": "seed_dc", "status": "ok" if not dc_err else "missing_or_invalid", "items": len(dc_raw_bills) + len(dc_raw_templates)},
    ]

    mode = "seed_sync"
    if args.fetch_live:
        mode = "live_and_seed_sync"
        tlo_bills, tlo_logs = fetch_tlo_rss_feeds(sessions, timeout=args.timeout)
        cong_bills, cong_logs = fetch_congress_gov(congress_sessions, timeout=args.timeout)
        gt_bills, gt_logs = fetch_govtrack_public(congress_sessions, timeout=args.timeout)
        ls_bills, ls_logs = fetch_legiscan(timeout=args.timeout)

        source_logs.extend(tlo_logs)
        source_logs.extend(cong_logs)
        source_logs.extend(gt_logs)
        source_logs.extend(ls_logs)

        for lb in tlo_bills + cong_bills + gt_bills + ls_bills:
            default_jur = str(lb.get("jurisdiction") or "TX")
            default_sess = str(lb.get("session") or ("90R" if default_jur == "TX" else "120TH"))
            normalized_bills.append(normalize_bill(lb, default_jur, default_sess, pillars))

    # Deduplicate bills by bill_uid (preferring latest/seed metadata merged cleanly)
    deduped_bills: Dict[str, Dict[str, Any]] = {}
    for b in normalized_bills:
        uid = b["bill_uid"]
        if uid not in deduped_bills:
            deduped_bills[uid] = b
        else:
            existing = deduped_bills[uid]
            # Preserve seed caption/summary if live item has shorter text, update action/status
            if not b.get("summary") and existing.get("summary"):
                b["summary"] = existing["summary"]
            if not b.get("author") and existing.get("author"):
                b["author"] = existing["author"]
            deduped_bills[uid] = b

    final_bills = list(deduped_bills.values())
    finished_utc = utc_now_iso()
    alerts = build_alerts(final_bills, finished_utc)

    # 3. Persist to SQLite and export bundles
    conn = sqlite3.connect(str(db_path))
    try:
        init_sqlite(conn)
        sync_to_sqlite(
            conn=conn,
            pillars=pillars,
            delegation=delegation,
            bills=final_bills,
            templates=normalized_templates,
            alerts=alerts,
            last_synced_utc=finished_utc,
            started_utc=started_utc,
            mode=mode,
            source_logs=source_logs,
            notes="; ".join(warnings),
        )
        bundle = read_bundle_from_sqlite(
            conn=conn,
            last_synced_utc=finished_utc,
            sessions=sessions,
            congress_sessions=congress_sessions,
            source_logs=source_logs,
        )
    finally:
        conn.close()

    json_path, js_path = write_bundles(data_dir, bundle)

    summary = {
        "status": "ok",
        "mode": mode,
        "last_synced_utc": finished_utc,
        "sqlite_path": str(db_path),
        "bundle_json": str(json_path),
        "bundle_js": str(js_path),
        "counts": bundle["meta"]["counts"],
        "warnings": warnings,
        "live_sources": source_logs if args.fetch_live else [],
    }

    if args.json_summary:
        print(json.dumps(summary, indent=2, ensure_ascii=False))
    else:
        print("[LUPE SYNC] {} complete at {}".format(mode, finished_utc))
        print("  SQLite : {}".format(db_path))
        print("  JSON   : {}".format(json_path))
        print("  JS     : {}".format(js_path))
        counts = bundle["meta"]["counts"]
        print(
            "  Counts : {} pillars | {} delegation | {} bills | {} templates | {} alerts ({} urgent, {} threats)".format(
                counts["pillars"],
                counts["delegation"],
                counts["bills"],
                counts["templates"],
                counts["alerts"],
                counts["urgent_hearings"],
                counts["defensive_threats"],
            )
        )
        for w in warnings:
            print("  WARN   : {}".format(w))
        if args.fetch_live:
            for log in source_logs:
                if log.get("source", "").startswith("seed_"):
                    continue
                print("  LIVE   : {} -> {} ({} items) [{}]".format(
                    log["source"], log["status"], log.get("items", 0), log.get("detail", "")
                ))

    return 0


if __name__ == "__main__":
    sys.exit(main())
