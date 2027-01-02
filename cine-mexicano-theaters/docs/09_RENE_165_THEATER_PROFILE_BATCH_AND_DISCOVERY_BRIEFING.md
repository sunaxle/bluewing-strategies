# 165-Theater Standardized Discovery Profiles — Historian Review Briefing for René Ballesteros

**Prepared for:** René Ballesteros (`retonio107@gmail.com`)  
**Collaborator:** Desi Romero  
**Interactive Review Tool:** `theater.html` (`165` Standardized Dossiers · `data/theater_profiles_batch1.json`)  
**Master Spreadsheet:** Rogelio Agrasánchez Jr. *Cine Mexicano en EE. UU. (1920–1960)* (`872` total rows; all original 11 columns preserved untouched)

---

## 1. Purpose of This Briefing

To make reviewing the `872`-theater dataset fast, transparent, and consistent, we built a **Standardized 5-Step Historical Discovery & Geolocation Protocol** and ran **Batch 1 (`165` theaters)** through it. Every site now has its own dedicated profile view (`theater.html?id=AG-xxx`) showing:

1. **Identity & Circuit Lineage** (Agrasánchez 2006 row, owner/circuit, seating/car capacity, active era)
2. **Interactive `z19` Esri Satellite & USGS Topo Mini-Map** centered on the exact coordinate
3. **Transparent 5-Step Discovery Log** documenting *how* the latitude and longitude were verified or triaged
4. **Historical Context, Stories & Photo Status** (strictly cited—no invented narratives)
5. **1-Click Historian Review Bar** (`✓ Approve Pin & Profile`, `✎ Adjust Lat/Lon`, `⚑ Needs Story/Photo`, plus **Export René Review Log (JSON)**)

---

## 2. Batch 1 Composition (`165` Unique Theaters)

| Batch Group | Count | What Is Included | Review Goal for René |
| :--- | :---: | :--- | :--- |
| **Batch A · All Rio Grande Valley (`is_rgv`)** | **72** | 100% of RGV theaters (`5` already René-verified + `67` corroborated/baseline sites across McAllen, Brownsville, Harlingen, Edinburg, San Benito, Weslaco, Mission, Donna, Pharr, Mercedes, Rio Grande City, Roma, etc.) | Confirm regional RGV pin placements and flag local marquee photos or oral histories |
| **Batch B · René Verified 50% Sample** | **46** | `50.5%` of your `91` hand-verified pins (`5` in RGV + `41` sampled proportionally across AZ, CA, TX, AR, AL) | Baseline calibration check—confirming your original coordinates remain 100% untouched |
| **Batch C · Unverified Discovery Showcase** | **52** | Non-RGV unverified sites across San Antonio, El Paso, Los Angeles, Chicago, NYC, Drive-Ins (`10`), and vanished mining/coal towns (`12` in NM, CO, UT, AZ) | Review and approve/reject our automated discovery workflow on the hardest edge cases |

*(Total unique profiles: `72 + 41 + 52 = 165` theaters.)*

---

## 3. How the 5-Step Lat/Long Discovery Protocol Works

Every theater in `theater.html` is documented using the exact same five-step audit trail so you never have to guess where a coordinate came from:

### Step 1: Appendix Baseline & Schema Lock
- Pulls the verbatim record from your Google Sheet (`gsheet_row`, `raw_address`, `owner`, `number_of_seats`, `showing_mexican_films_since`) without altering any of your original 11 columns.

### Step 2: Archival Address & Pre-911 Street Resolution
Depending on the theater's `precision_tier`, the discovery pipeline routes through one of four transparent paths:
- **`RENE_VERIFIED` (Locked Baseline):** Preserves your exact WGS84 coordinate untouched and links your primary reference (`Cinema Treasures`, etc.).
- **`AI_STOREFRONT_CORROBORATED` / `STREET_ADDRESS_GEOCODED`:** Cross-references raw appendix addresses against city directories, Cinema Treasures entries, and pre-911 street-rename records (for example, solving *Teatro Juárez* at `"222 E. Harriman"` in Edinburg where Harriman St. was later renamed SH 107).
- **`GHOST_OR_MINING_TOWN_SITE`:** Where modern geocoders fail completely (e.g., **Santa Rita, NM**, **Bingham Canyon, UT**, **Sonora, AZ**, **Dawson, NM**, **Old Zapata, TX**), triangulates the pre-excavation or pre-inundation townsite using **USGS 1:24,000 Historical Topographic Map Collection (HTMC)** quadrangles and GNIS historic gazetteer coordinates.
- **`TOWN_MAIN_ST_BASELINE`:** When the appendix lists no street number at all, anchors the pin honestly to the town's historic downtown Main Street / Railroad Plaza rather than fabricating a false rooftop, and queues a **Library of Congress Sanborn Fire Insurance Map (1919–1949)** lookup for `"Moving Pictures"` or `"Theatre"` parcels.

### Step 3: `z19` Esri Satellite & Historical Aerial Inspection
- Plots the candidate pin directly over **Esri World Imagery (`zoom 19`)** so you can visually inspect rooftop footprints, historic commercial storefronts, or **Drive-In fan-shaped speaker ramps** (such as Pharr/Edinburg's *Fiesta Drive-In* on `1972` vs. `2026` imagery).

### Step 4: `2026` Building Survival & Visual Evidence Tagging
- Records current site status (`Intact / Active`, `Repurposed`, `Demolished / Parking Lot`, `Open-Pit / Submerged`, or `Needs Aerial / Field Verification`) and links **Plate 08** (`1939/1963/1972` vs. `2026` aerial comparisons) where already produced.

### Step 5: Historian Review & Master Sheet Sign-Off
- Nothing is promoted to `RENE_VERIFIED` without your sign-off. Inside `theater.html`, you can click **`✓ Approve Pin & Profile`**, **`✎ Adjust Lat/Lon`**, or **`⚑ Needs Story/Photo`**, add any field note, and click **`Export René Review Log (JSON)`** to send your approvals back cleanly.

---

## 4. Recommended Review Order (15–20 Minutes)

1. Open **`theater.html`** and filter to **`All RGV (72)`** to spot-check your home-region theaters (start with `AG-595` *Cine El Rey*, `AG-534` *Teatro Juárez*, and `AG-628` *Fiesta Drive-In*).
2. Switch to **`Discovery Queue (52)`** to inspect how the protocol handled vanished mining towns (e.g., *El Cobre* in Santa Rita, NM; *Princess* in Bingham Canyon, UT) and Spanish-language Drive-Ins.
3. Click **Export René Review Log (JSON)** whenever you finish a pass so we can lock approved pins into `v2.1` and queue any adjustments!
