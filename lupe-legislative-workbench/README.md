# LUPE Legislative Workbench & Statutory Bill Generator (90th Texas Session & 120th U.S. Congress)

Interactive legislative tracking workbench, **Texas Legislative Council (`TLC 90R`)** and **U.S. House Office of the Legislative Counsel (`HOLC`)** statutory bill/rider drafter, **Rio Grande Valley Delegation Whip Board**, and **Bilingual (`EN | ES`) Committee Witness Card Generator** built around the 7 community-voted priority pillars of **La Unión del Pueblo Entero (LUPE)**.

## Live Modules

1. **`01 · Austin & D.C. Bill Radar`**
   - Tracks **35 verified legislative & rulemaking dockets** (`20` Texas `90R` pre-filed and `89R` benchmark/threat bills + `15` Federal `119th`/`120th` Congress bills, FY 2027–2028 appropriations programs, and federal agency rulemakings).
   - Interactive 7-pillar Okabe-Ito colorblind-safe stance breakdown (`▲ Support`, `◆ Amend / Watch`, `▼ Oppose`), constitutional session countdowns (`Jan 3, 2027` 120th Congress; `Jan 12, 2027` TX `90R` Opening Day; `Mar 12, 2027` TX Day-60 unrestricted filing cutoff), `URLSearchParams` shareable filters, CSV export, and slide-over `ContextView` drawer.

2. **`02 · Statutory Bill, GAA Budget Rider & D.C. Appropriations Drafter`**
   - **6 Texas `TLC 90R` Blueprints:**
     - *Luz Para Todos* Unincorporated Colonia Streetlight & Assessment Authority Act (`Tex. Transp. Code § 280.003`; `Local Gov't Code § 232.021` & `§ 552.001`; `Tax Code § 31.01`)
     - Colonia Stormwater & TWDB `EDAP`/`FIF` `0%` Match-Waiver Bill (`Tex. Water Code §§ 15.407, 15.531, 15.534, 17.921`)
     - Outdoor & Construction Worker Heat-Illness Rest/Water Standard + `HB 2127` Preemption Carve-Out (`Tex. Labor Code § 1.005` & `Ch. 53`)
     - Colonia Broadband Last-Mile Pole-Attachment & Right-of-Way Act (`Tex. Gov't Code Ch. 490I`; `Util. Code Ch. 252`)
     - General Appropriations Act (`GAA`) Colonia Infrastructure Contingency & Budget Rider
     - Defensive Floor Amendment & Preemption Carve-Out (`FLOOR AMENDMENT NO. ___`)
   - **4 Federal `HOLC` / Appropriations / `APA` Blueprints:**
     - `DC-1`: Cranston-Gonzalez Sec. 916 (`42 U.S.C. 5306 note`) `10%` CDBG Colonia Set-Aside Modernization (`2,000,000` MSA cap + streetlighting, drainage & broadband conduit)
     - `DC-2`: FY 2028 House/Senate Appropriations Community Project Funding (`CPF` / `CDS`) Request (`THUD-EDI` & `EPA STAG`)
     - `DC-3`: Programmatic Appropriations & Committee Report Language Request (`USDA Sec. 306C` & `EPA-NADBank BWIP`)
     - `DC-4`: Administrative Procedure Act (`5 U.S.C. § 553(c)`) Formal Agency Rulemaking Comment (`OSHA Heat 29 CFR § 1910.148`, `Docket No. OSHA-2021-0009`)
   - Outputs **3 tabs per blueprint**: Official Bill/Rider Text (with authentic `TLC` `[bracketed]` strikeout and `underlined` statutory additions), **LBB / CBO Fiscal & Colonia GIS Evidence Note** (pre-wired with verified flood, Black Marble night-radiance, and household presets across *Hidalgo Countywide*, *Alton*, *Las Milpas*, *Indian Hills*, *Cameron Park*, and *Las Lomas*), and **2-Minute Bilingual (`English | Español`) Committee Witness Testimony Cards**.

3. **`03 · RGV Delegation Whip Board`**
   - Covers all **15 verified January 2027 Rio Grande Valley State & Federal Legislators** (`SD-20`, `SD-27`, `HD-31`, `HD-35`–`HD-41`, `TX-15`, `TX-28`, `TX-34`, and U.S. Senators) with 1-click `"Draft Sponsor Packet →"` pre-configuration.

4. **`04 · SQLite & Live Capitol / Congress Sync Pipeline`**
   - Zero paid API keys required (`python3` standard library only; Python 3.9+ compatible):
     ```bash
     # Rebuild SQLite database & browser JS bundle from verified JSON seeds
     python3 scripts/sync_lupe_legislative_db.py

     # Refresh live feeds from Texas Legislature Online (90R/89R RSS), Congress.gov, GovTrack & LegiScan
     python3 scripts/sync_lupe_legislative_db.py --fetch-live --sessions 90R,89R --congress 120,119
     ```
