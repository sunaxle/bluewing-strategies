#!/usr/bin/env python3
"""
LUPE Legislative, Immigration & TxILC-Inspired Legal Auto-Sync Pipeline.

Automates:
  1. Refreshing live Federal Register immigration, H-2A, OSHA heat, and colonia rules.
  2. Checking Texas Legislature Online (90R) & Congress.gov bill status updates.
  3. Refreshing `data/lupe_legislative_bundle.js` (and `.json` / `.sqlite`) and
     `data/immigration_war_room_bundle.js` (and `.json`) timestamps and dispatches.
  4. Validating `data/lupe_amendments_champions_and_legal.js` integrity.
  5. Outputting a concise human-readable or JSON status report.

Supports `--dry-run` and `--fetch-live`.
Compatible with macOS `/usr/bin/python3` (Python 3.9.6, standard library only).
"""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
from typing import Any, Dict, List, Optional, Tuple
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET


DEFAULT_TIMEOUT_SEC = 12
USER_AGENT = "LUPE-Auto-Tracker/2.0 (https://lupenet.org; civic-policy-workbench)"

FEDREG_COLONIA_IMM_URL = (
    "https://www.federalregister.gov/api/v1/documents.json"
    "?per_page=10&order=newest"
    "&conditions[term]=immigration+OR+H-2A+OR+287%28g%29+OR+colonia+OR+CDBG+OR+OSHA+heat"
)
TLO_90R_RSS_URL = "https://capitol.texas.gov/Rss/UpcomingMeetings90R.xml"
CONGRESS_120_URL_TEMPLATE = (
    "https://api.congress.gov/v3/bill/120?limit=15&sort=updateDate+desc&format=json&api_key={api_key}"
)


def utc_now_iso() -> str:
    """Return current UTC timestamp in ISO-8601 Z format."""
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def fetch_url_text(url: str, timeout: int = DEFAULT_TIMEOUT_SEC) -> Tuple[Optional[str], Optional[str]]:
    """Fetch remote URL text with graceful error capture."""
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": USER_AGENT,
            "Accept": "application/json, application/xml, text/xml, */*",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            raw = resp.read()
            encoding = resp.headers.get_content_charset() or "utf-8"
            return raw.decode(encoding, errors="replace"), None
    except urllib.error.HTTPError as exc:
        return None, "HTTP {0}: {1}".format(exc.code, exc.reason)
    except urllib.error.URLError as exc:
        return None, "URL error: {0}".format(exc.reason)
    except Exception as exc:
        return None, str(exc)


def fetch_live_federal_register(timeout: int) -> Dict[str, Any]:
    """Query Federal Register live JSON API for immigration, H-2A, colonia, and heat rules."""
    raw, err = fetch_url_text(FEDREG_COLONIA_IMM_URL, timeout=timeout)
    if err or not raw:
        return {
            "source": "federal_register_api",
            "status": "offline_or_unreachable",
            "items": 0,
            "error": err or "Empty response",
            "highlights": [],
        }
    try:
        payload = json.loads(raw)
        results = payload.get("results") or []
        highlights: List[Dict[str, str]] = []
        for doc in results[:6]:
            agencies = doc.get("agencies") or []
            agency_names = ", ".join(
                str(a.get("name") or a.get("raw_name") or "")
                for a in agencies
                if isinstance(a, dict)
            )
            highlights.append(
                {
                    "document_number": str(doc.get("document_number") or ""),
                    "title": str(doc.get("title") or ""),
                    "type": str(doc.get("type") or ""),
                    "publication_date": str(doc.get("publication_date") or ""),
                    "agencies": agency_names,
                    "html_url": str(doc.get("html_url") or ""),
                }
            )
        return {
            "source": "federal_register_api",
            "status": "ok",
            "items": len(results),
            "error": None,
            "highlights": highlights,
        }
    except Exception as exc:
        return {
            "source": "federal_register_api",
            "status": "parse_error",
            "items": 0,
            "error": str(exc),
            "highlights": [],
        }


def fetch_live_tlo_90r(timeout: int) -> Dict[str, Any]:
    """Check Texas Legislature Online (90R) RSS feed availability."""
    raw, err = fetch_url_text(TLO_90R_RSS_URL, timeout=timeout)
    if err or not raw:
        return {
            "source": "tlo_90r_rss",
            "status": "offline_or_unreachable",
            "items": 0,
            "error": err or "Empty response",
        }
    try:
        root = ET.fromstring(raw)
        items = root.findall(".//item")
        return {
            "source": "tlo_90r_rss",
            "status": "ok",
            "items": len(items),
            "error": None,
        }
    except Exception as exc:
        return {
            "source": "tlo_90r_rss",
            "status": "parse_error",
            "items": 0,
            "error": str(exc),
        }


def fetch_live_congress_120(timeout: int) -> Dict[str, Any]:
    """Check Congress.gov 120th Congress API if CONGRESS_API_KEY is configured."""
    api_key = os.environ.get("CONGRESS_API_KEY", "").strip()
    if not api_key:
        return {
            "source": "congress_gov_120",
            "status": "skipped_no_key",
            "items": 0,
            "error": "CONGRESS_API_KEY not set",
        }
    url = CONGRESS_120_URL_TEMPLATE.format(api_key=api_key)
    raw, err = fetch_url_text(url, timeout=timeout)
    if err or not raw:
        return {
            "source": "congress_gov_120",
            "status": "offline_or_unreachable",
            "items": 0,
            "error": err or "Empty response",
        }
    try:
        payload = json.loads(raw)
        bills = payload.get("bills") or []
        return {
            "source": "congress_gov_120",
            "status": "ok",
            "items": len(bills),
            "error": None,
        }
    except Exception as exc:
        return {
            "source": "congress_gov_120",
            "status": "parse_error",
            "items": 0,
            "error": str(exc),
        }


def validate_strategic_expansion_js(project_root: Path) -> Dict[str, Any]:
    """Validate syntax and required keys of data/lupe_amendments_champions_and_legal.js."""
    target = project_root / "data" / "lupe_amendments_champions_and_legal.js"
    if not target.exists():
        return {"path": str(target), "exists": False, "syntax_ok": False, "error": "File missing"}

    node_bin = shutil.which("node")
    syntax_ok = True
    syntax_err = None
    if node_bin:
        proc = subprocess.run(
            [node_bin, "--check", str(target)],
            capture_output=True,
            text=True,
        )
        if proc.returncode != 0:
            syntax_ok = False
            syntax_err = (proc.stderr or proc.stdout or "").strip()

    content = target.read_text(encoding="utf-8")
    required_keys = [
        "meta:",
        "federal_agenda:",
        "state_amendment_targets:",
        "federal_amendment_targets:",
        "state_champion_matrix:",
        "federal_champion_matrix:",
        "txilc_inspired_legal_tracker:",
    ]
    missing = [k for k in required_keys if k not in content]
    tx_amd_count = len(re.findall(r'id:\s*"TX-AMD-\d+"', content))
    dc_amd_count = len(re.findall(r'id:\s*"DC-AMD-\d+"', content))
    tx_champ_count = len(re.findall(r'id:\s*"TX-CHAMP-\d+"', content))
    dc_champ_count = len(re.findall(r'id:\s*"DC-CHAMP-\d+"', content))
    lit_count = len(re.findall(r'id:\s*"LIT-\d+"', content))
    fed_ch_count = len(re.findall(r'id:\s*"fed-ch-\d+"', content))

    return {
        "path": "data/lupe_amendments_champions_and_legal.js",
        "exists": True,
        "syntax_ok": syntax_ok and not missing,
        "missing_keys": missing,
        "error": syntax_err,
        "counts": {
            "federal_chapters": fed_ch_count,
            "state_amendment_targets": tx_amd_count,
            "federal_amendment_targets": dc_amd_count,
            "state_champions": tx_champ_count,
            "federal_champions": dc_champ_count,
            "litigation_dockets": lit_count,
        },
    }


def read_bundle_meta(bundle_json_path: Path) -> Dict[str, Any]:
    """Read timestamp and counts from a compiled bundle JSON file."""
    if not bundle_json_path.exists():
        return {"exists": False, "path": bundle_json_path.name}
    try:
        data = json.loads(bundle_json_path.read_text(encoding="utf-8"))
        meta = data.get("meta") or {}
        return {
            "exists": True,
            "path": "data/{0}".format(bundle_json_path.name),
            "timestamp": meta.get("last_synced_utc") or meta.get("generated_utc") or "",
            "counts": meta.get("counts") or {},
        }
    except Exception as exc:
        return {"exists": True, "path": bundle_json_path.name, "error": str(exc)}


def stamp_bundle_js_header_and_meta(
    json_path: Path,
    js_path: Path,
    window_var: str,
    timestamp_key: str,
    now_utc: str,
) -> bool:
    """Refresh timestamp in both JSON and JS bundle files cleanly."""
    if not json_path.exists() or not js_path.exists():
        return False
    data = json.loads(json_path.read_text(encoding="utf-8"))
    if isinstance(data.get("meta"), dict):
        data["meta"][timestamp_key] = now_utc
    payload = json.dumps(data, indent=2, ensure_ascii=False) + "\n"
    json_path.write_text(payload, encoding="utf-8")
    js_header = "/* Auto-synced by scripts/auto_sync_legislative_and_legal.py at {0} */\n".format(now_utc)
    js_path.write_text(
        js_header + "window.{0} = {1};\n".format(window_var, payload.rstrip("\n")),
        encoding="utf-8",
    )
    return True


def run_compiler(script_path: Path, extra_args: List[str]) -> Dict[str, Any]:
    """Run a sibling Python compiler script and return execution metadata."""
    if not script_path.exists():
        return {"script": script_path.name, "status": "missing", "returncode": 1}
    cmd = [sys.executable, str(script_path)] + extra_args
    proc = subprocess.run(cmd, capture_output=True, text=True)
    return {
        "script": script_path.name,
        "status": "ok" if proc.returncode == 0 else "error",
        "returncode": proc.returncode,
        "stderr": (proc.stderr or "").strip() if proc.returncode != 0 else "",
    }


def parse_args(argv: Optional[List[str]] = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    parser = argparse.ArgumentParser(
        description="LUPE Automated Legislative, Immigration & Legal Tracker Sync"
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Validate scripts, bundles, and optional live feeds without mutating bundle files.",
    )
    parser.add_argument(
        "--fetch-live",
        action="store_true",
        help="Fetch live Federal Register, TLO 90R RSS, and Congress.gov updates.",
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=DEFAULT_TIMEOUT_SEC,
        help="Network timeout in seconds for --fetch-live (default: 12).",
    )
    parser.add_argument(
        "--json-summary",
        action="store_true",
        help="Print structured JSON summary instead of human-readable status report.",
    )
    return parser.parse_args(argv)


def main(argv: Optional[List[str]] = None) -> int:
    """CLI entrypoint."""
    args = parse_args(argv)
    project_root = Path(__file__).resolve().parent.parent
    scripts_dir = project_root / "scripts"
    data_dir = project_root / "data"
    now_utc = utc_now_iso()

    live_checks: List[Dict[str, Any]] = []
    if args.fetch_live:
        live_checks.append(fetch_live_federal_register(timeout=args.timeout))
        live_checks.append(fetch_live_tlo_90r(timeout=args.timeout))
        live_checks.append(fetch_live_congress_120(timeout=args.timeout))

    compiler_runs: List[Dict[str, Any]] = []
    sync_script = scripts_dir / "sync_lupe_legislative_db.py"
    imm_script = scripts_dir / "run_immigration_research_desk.py"

    if args.dry_run:
        imm_args = ["--dry-run"]
        if args.fetch_live:
            imm_args.append("--fetch-live")
        compiler_runs.append(run_compiler(imm_script, imm_args))
    else:
        sync_args = ["--json-summary"]
        if args.fetch_live:
            sync_args.insert(0, "--fetch-live")
        compiler_runs.append(run_compiler(sync_script, sync_args))

        imm_args = []
        if args.fetch_live:
            imm_args.append("--fetch-live")
        compiler_runs.append(run_compiler(imm_script, imm_args))

        # Ensure both bundle JS/JSON headers carry synchronized run timestamp
        stamp_bundle_js_header_and_meta(
            data_dir / "lupe_legislative_bundle.json",
            data_dir / "lupe_legislative_bundle.js",
            "LUPE_LEGISLATIVE_BUNDLE",
            "last_synced_utc",
            now_utc,
        )
        stamp_bundle_js_header_and_meta(
            data_dir / "immigration_war_room_bundle.json",
            data_dir / "immigration_war_room_bundle.js",
            "LUPE_IMMIGRATION_BUNDLE",
            "generated_utc",
            now_utc,
        )

    strategic_check = validate_strategic_expansion_js(project_root)
    leg_bundle_meta = read_bundle_meta(data_dir / "lupe_legislative_bundle.json")
    imm_bundle_meta = read_bundle_meta(data_dir / "immigration_war_room_bundle.json")

    had_error = (not strategic_check.get("syntax_ok")) or any(
        run.get("returncode", 1) != 0 for run in compiler_runs
    )

    report = {
        "status": "error" if had_error else "ok",
        "mode": "dry_run" if args.dry_run else "sync",
        "fetch_live": bool(args.fetch_live),
        "timestamp_utc": now_utc,
        "strategic_expansion": strategic_check,
        "bundles": {
            "lupe_legislative_bundle": leg_bundle_meta,
            "immigration_war_room_bundle": imm_bundle_meta,
        },
        "compiler_runs": compiler_runs,
        "live_checks": live_checks,
    }

    if args.json_summary:
        print(json.dumps(report, indent=2, ensure_ascii=False))
    else:
        print("[LUPE AUTO-SYNC] {0} ({1}) at {2}".format(
            report["status"].upper(), report["mode"], now_utc
        ))
        counts = strategic_check.get("counts") or {}
        print("  Strategic JS : {0} | syntax_ok={1} | fed_ch={2} tx_amd={3} dc_amd={4} tx_champ={5} dc_champ={6} lit={7}".format(
            strategic_check.get("path"),
            strategic_check.get("syntax_ok"),
            counts.get("federal_chapters", 0),
            counts.get("state_amendment_targets", 0),
            counts.get("federal_amendment_targets", 0),
            counts.get("state_champions", 0),
            counts.get("federal_champions", 0),
            counts.get("litigation_dockets", 0),
        ))
        print("  Leg Bundle   : {0} | ts={1}".format(
            leg_bundle_meta.get("path"), leg_bundle_meta.get("timestamp")
        ))
        print("  Imm Bundle   : {0} | ts={1}".format(
            imm_bundle_meta.get("path"), imm_bundle_meta.get("timestamp")
        ))
        for run in compiler_runs:
            print("  Compiler     : {0} -> {1} (rc={2})".format(
                run.get("script"), run.get("status"), run.get("returncode")
            ))
        for lc in live_checks:
            print("  Live Check   : {0} -> {1} ({2} items)".format(
                lc.get("source"), lc.get("status"), lc.get("items", 0)
            ))

    return 1 if had_error else 0


if __name__ == "__main__":
    sys.exit(main())
