# LUPE Legislative Swarm Operations Playbook
**Operational Horizon:** January – May 2027 (90th Texas Legislature Regular Session `90R` & 120th U.S. Congress)  
**Scope:** Rio Grande Valley Colonias (Hidalgo, Cameron, Starr, and Willacy Counties) — State Capitol (`capitol.texas.gov`) & Federal (`TX-15`, `TX-28`, `TX-34`, U.S. Senate, Federal Agencies)

---

## 1. Mission & System Architecture

The **5-Role LUPE Legislative Swarm** converts organizing demands voiced by colonia families in *juntas comunitarias* into statutory bills, General Appropriations Act (GAA) budget riders, floor amendments, Congressional Community Project Funding (CPF) packets, bilingual committee testimony cards, and GIS-backed fiscal notes—while simultaneously running early-warning defense against hostile preemption, anti-immigrant, or disannexation legislation.

All 5 roles read from and write back to one local source of truth maintained by [`scripts/sync_lupe_legislative_db.py`](scripts/sync_lupe_legislative_db.py):

- **Seed Inputs:**
  - `tx_bills_and_templates.json`
  - `dc_bills_and_templates.json`
  - `lupe_pillars_and_delegation.json`
- **Canonical Store:** `data/lupe_legislative.sqlite` (`pillars`, `delegation`, `bills`, `templates`, `alerts`, `sync_runs`)
- **Frontend Bundles:** `data/lupe_legislative_bundle.json` and `data/lupe_legislative_bundle.js`

### Sync Commands
```bash
# Offline/seed sync (initializes SQLite + rebuilds JSON/JS frontend bundles)
python3 scripts/sync_lupe_legislative_db.py

# Live radar sync (TLO 90R/89R RSS + Congress.gov + Federal Register + GovTrack + LegiScan)
CONGRESS_API_KEY="..." LEGISCAN_API_KEY="..." python3 scripts/sync_lupe_legislative_db.py --fetch-live

# Build direct TLO bill history, text, and MyTLO witness URLs
python3 scripts/sync_lupe_legislative_db.py --lookup-bill 90R:HB101 --lookup-bill 90R:SB4
```

> **Graceful Fallback Rule:** `--fetch-live` never halts if `CONGRESS_API_KEY` or `LEGISCAN_API_KEY` are unset or if a Capitol feed is temporarily unreachable. Unconfigured or offline endpoints are logged in `sync_runs` and `meta.live_sources` alongside the exact `last_synced_utc` timestamp.

---

## 2. The 7 LUPE Priority Pillars (Auto-Scoring Matrix)

Every incoming caption, committee notice, and federal docket is scored by `sync_lupe_legislative_db.py` against weighted keywords and statutory citations across LUPE's 7 Priority Pillars:

1. **Colonia Infrastructure, Drainage, Water & Street Lighting** (`Tex. Local Gov't Code Ch. 232`, `Tex. Water Code Ch. 15/16/17`, `Tex. Transp. Code Ch. 280`, `EDAP`, `CDBG`, `306C`, `NADBank`)
2. **Immigrant Justice, Border Civil Rights & Anti-Criminalization** (`Tex. Gov't Code Ch. 752`, `Tex. Penal Code Ch. 51`, `8 U.S.C. 1357`)
3. **Housing Equity, Title Security & Contract-for-Deed Reform** (`Tex. Prop. Code Ch. 5`, `Tex. Gov't Code Ch. 2306`, `Tex. Local Gov't Code Ch. 42`)
4. **Healthcare Access, Medicaid Expansion & Environmental Health** (`Tex. Hum. Res. Code Ch. 32`, `Tex. Health & Safety Code Ch. 48`, `Tex. Water Code Ch. 26`)
5. **Public Education Equity, Higher Ed & Language Access** (`Tex. Educ. Code Ch. 29/48`, `Tex. Educ. Code Sec. 54.052`, `20 U.S.C. 6801`)
6. **Voting Rights, Language Ballots & Civic Representation** (`Tex. Elec. Code Ch. 13/64/82`, `52 U.S.C. 10301/10503`)
7. **Worker Dignity, Heat Protections & Disaster Recovery Justice** (`Tex. Labor Code Ch. 61/91`, `Tex. Local Gov't Code Sec. 1.005`, `Tex. Gov't Code Ch. 418`)

---

## 3. The 5-Role Swarm Roster & Responsibilities

### Role 1: `TX Capitol Radar Scout`
- **Jurisdiction:** Texas House & Senate (`90R` active session; `89R` precedent/veto/interim baseline).
- **Core Duties:**
  - Runs `sync_lupe_legislative_db.py --fetch-live --sessions 90R,89R` at **07:30 CT**, **12:30 CT**, and **17:30 CT** during session days.
  - Monitors TLO (`capitol.texas.gov`) daily filings, House/Senate committee hearing postings, Committee Substitutes (`CSSB`/`CSHB`), House Calendars, and Senate Intent Calendar placements.
  - Tracks **witness registration windows** on MyTLO (`https://mytlo.capitol.texas.gov/Home`) — especially 5-day House hearing notices vs. 24-hour Senate hearing notices — and triggers `URGENT_HEARING` alerts.
  - Flags hostile bills (`DEFENSIVE_THREAT`) touching municipal/county preemption, ETJ disannexation, local street-lighting/drainage authority, voter roll restrictions, or immigration enforcement mandates.
- **Handoff Output:** Prioritized `alerts` queue (`URGENT_HEARING` + `DEFENSIVE_THREAT`) pushed to Roles 3, 4, and 5 within 2 hours of TLO posting.

### Role 2: `DC Appropriations & Federal Rule Scout`
- **Jurisdiction:** 120th U.S. Congress (`TX-15`, `TX-28`, `TX-34`, U.S. Senate) and federal executive rulemaking.
- **Core Duties:**
  - Tracks House & Senate Appropriations subcommittee **Community Project Funding (CPF) / Congressionally Directed Spending (CDS)** portal openings and member office deadlines for `TX-15`, `TX-28`, and `TX-34` (typically **February–April 2027**).
  - Monitors funding authorization & rules for **HUD CDBG / Colonia Set-Aside**, **USDA Rural Development Section 306C** (Colonia Water & Waste Disposal), **EPA / Border Environment Cooperation / NADBank** water/wastewater grants, and **FEMA BRIC / HMGP** flood mitigation.
  - Sweeps `federalregister.gov` and `Congress.gov` for Notice of Proposed Rulemaking (NPRM) comment deadlines affecting border infrastructure, Title VI language access, farmworker H-2A/heat standards, and immigrant benefit eligibility.
- **Handoff Output:** Federal docket matrix with exact agency docket numbers, comment cutoffs, and RGV congressional office CPF eligibility checklists passed to Role 3 & Role 5.

### Role 3: `TLC & HOLC Statutory Bill Drafter`
- **Jurisdiction:** Texas Legislative Council (TLC) bill/rider format & House/Senate Office of the Legislative Counsel (HOLC/OLC) federal format.
- **Core Duties:**
  - Translates organizing priorities gathered in colonia *juntas comunitarias* into legally structured drafting packages:
    1. **TX Standalone Bills & Joint Resolutions** (proper *A BILL TO BE ENTITLED AN ACT* enacting clauses, exact `Tex. Water Code`, `Local Gov't Code`, `Transp. Code`, `Prop. Code`, or `Elec. Code` section-by-section amendments, and effective-date clauses).
    2. **Texas General Appropriations Act (GAA) Riders** (TWDB EDAP debt-service/grant riders, TDHCA Colonia Self-Help Center funding riders, TCEQ/TxDOT rural street-lighting & drainage riders).
    3. **Floor & Committee Amendments** (surgical line/page amendments ready for RGV delegation allies during House 2nd Reading or Senate Committee markup).
    4. **Federal CPF Requests & Bill/Report Language** (for House Appropriations THUD, Agriculture/Rural Development, Energy & Water, and Interior/EPA subcommittees).
- **Handoff Output:** Versioned statutory drafts stored in `templates` (`tx_bills_and_templates.json` / `dc_bills_and_templates.json`) and synced to `data/lupe_legislative_bundle.json`, paired with a plain-language summary for Role 4.

### Role 4: `Bilingual Testimony & Colonia Action Packager`
- **Jurisdiction:** Public witness rooms (Austin Capitol & district field hearings) + RGV colonia organizing base.
- **Core Duties:**
  - Converts Role 3 statutory summaries and Role 1 hearing alerts into **2-minute oral committee witness testimony cards** (~250–280 spoken words) in **English** and **natural South Texas Spanish** (avoiding stiff textbook translations; honoring lived community terminology such as *caliche*, *zanjas*, *alumbrado*, *fosa séptica*, *contrato de venta*).
  - Builds **Colonia Action Alerts** (SMS/WhatsApp/email-ready) with exact bill number, committee room, hearing date/time, MyTLO witness-registration instructions (*"Testifying For / Against / On"*), and targeted RGV delegation phone scripts.
  - Produces **1-page Leave-Behind Briefs** for Austin Capitol visits and District Director meetings in Edinburg, McAllen, Pharr, Brownsville, Harlingen, and Rio Grande City.
- **Handoff Output:** Ready-to-deliver bilingual witness packet (`EN` + `ES`) delivered at least 24 hours before committee gavel.

### Role 5: `Fiscal & Colonia GIS Evidence Auditor`
- **Jurisdiction:** Empirical verification across **Hidalgo, Cameron, Starr, and Willacy Counties**.
- **Core Duties:**
  - Audits every Legislative Budget Board (LBB) Fiscal Note, committee testimony claim, and CPF justification before publication.
  - Attaches verified county- and colonia-level GIS evidence to fiscal notes and CPF applications, including:
    - **Flood & Drainage Exposure:** historical inundation footprints, impervious cover growth, canal/resaca bottlenecks, and lot-level drainage deficits (e.g., Mid-Valley / Indian Hills, Las Milpas, Cameron Park, Las Lomas).
    - **Night-Light & Street Lighting Deficits:** VIIRS/satellite night-light darkness gaps across unincorporated plats compared to adjacent incorporated municipal corridors, supporting county street-lighting district and `Tex. Transp. Code` bills.
    - **Verified Household, Population & Plat Counts:** sourced strictly from official Texas Secretary of State Colonia Initiatives / TWDB EDAP / Census ACS / county plat records—never estimated or rounded without citing the underlying dataset and vintage year.
- **Verification Gate (Hard Stop):** No fiscal note rebuttal, CPF narrative, or committee card may cite a household count, acreage, flood statistic, or dollar figure without a verified source tag and date attached by Role 5.

---

## 4. Swarm Workflow & Cadence (Jan – May 2027)

### A. Daily Session Rhythm (Tuesday – Thursday Peak Days)
1. **07:30 CT — Radar Sweep:** Role 1 runs `sync_lupe_legislative_db.py --fetch-live` and triages new `URGENT_HEARING` and `DEFENSIVE_THREAT` flags. Role 2 runs Federal Register & `TX-15/28/34` CPF/agency checks.
2. **09:00 CT — Triage Huddle (15 min):** Swarm assigns priority bills (`relevance_score >= 40` or `threat_flag = true`) to Role 3 (drafting/amendment) and Role 5 (GIS/fiscal verification).
3. **13:00 CT — Drafting & Evidence Lock:** Role 3 finalizes bill/rider/amendment text; Role 5 signs off on verified Hidalgo/Cameron/Starr/Willacy data tables.
4. **16:00 CT — Bilingual Packaging:** Role 4 generates 2-minute EN/ES witness cards and member call-to-action briefs for any hearing inside the 72-hour window.
5. **18:00 CT — Bundle Sync:** Re-run `python3 scripts/sync_lupe_legislative_db.py` so the frontend tracker displays updated statuses, alerts, and templates.

### B. 72-Hour Committee Hearing Sprint
| Window | Lead Role(s) | Deliverable |
| :--- | :--- | :--- |
| **T − 72h to T − 48h** | Role 1 + Role 5 | Hearing notice logged; bill text diffed; GIS flood/night-light/household exhibit locked |
| **T − 48h to T − 24h** | Role 3 + Role 4 | Committee substitute/amendment drafted (if needed); 2-min EN/ES witness cards finalized |
| **T − 24h to T − 2h** | Role 4 + Role 1 | Colonia residents & organizers briefed; MyTLO electronic/kiosk witness registration verified |
| **Post-Hearing (+4h)** | Role 1 | Vote tally (`Ayes/Nays/Left Pending`) logged in SQLite & synced to bundle |

### C. Session Milestone Calendar (Jan – May 2027)
- **January 2027:** 90th TX Legislature convenes (`90R`); 120th U.S. Congress convenes. Role 3 loads pre-filed LUPE priority bills & GAA rider templates; Role 5 pre-builds county colonia baseline sheets (Hidalgo, Cameron, Starr, Willacy).
- **February – Early March 2027:** TX bill-filing deadline (60th day of session, early March 2027). Role 1 indexes all filed RGV & priority bills; Role 2 locks `TX-15`, `TX-28`, `TX-34` CPF/CDS applications for FY2028 Water/Wastewater, CDBG, and 306C projects.
- **March – April 2027:** Peak TX committee hearings & House/Senate budget markups. Rapid 72-hour witness sprints and GAA Article VI/VII/IX rider defense.
- **May 2027:** House/Senate floor calendar deadlines & *Sine Die* (late May 2027, 140th day). Role 1 tracks conference committee reports & Governor veto window; Role 2 continues federal appropriations markup & summer Federal Register dockets.

---

## 5. Quality & Integrity Guardrails

1. **Zero Hallucinated Metrics:** Every household count, flood figure, night-light contrast, and fiscal appropriation in testimony or fiscal notes must carry a verifiable source and year audited by Role 5.
2. **Exact Statutory Precision:** Role 3 must verify current Texas Code chapters/sections on `statutes.capitol.texas.gov` and U.S. Code titles before finalizing bill or amendment language.
3. **Plain, Non-Generic Bilingual Voice:** Role 4 Spanish testimony must sound natural to Rio Grande Valley families—concise, respectful, and concrete—never stiff machine-translated prose.
4. **Offline-Safe Tooling:** All pipeline updates must pass `python3 scripts/sync_lupe_legislative_db.py` cleanly on macOS Python 3.9+ without external paid dependencies.
