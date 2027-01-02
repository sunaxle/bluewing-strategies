# The 10x Corroboration Playbook: Scaling from 91 Verified Rows to All 872 Theaters

**Prepared for:** René Ballesteros
**Dataset Snapshot:** 872 total spreadsheet rows (`MexicanTheaters.csv`) | **91** verified by René (`latitude`, `longitude`) | **781** remaining (**287** with a street address or intersection, **494** without a street address yet) | **40** drive-in / car-capacity entries

Looking closely at the 91 rows you have already verified in your spreadsheet, your standard of care is unmistakable:
- You pin **exact storefronts** when street numbers survive (like *208 S. Arizona Blvd.* in Coolidge or *304 N. Main Street* in Eloy).
- You pin **historic intersections** when blocks were renumbered (like *12th & G Street* in Douglas).
- You pin **drive-in footprints** for outdoor car cinemas (`seats_or_cars = cars`).
- You record **source URLs** (`reference`) back to *Cinema Treasures* or local historic venues whenever available.

Doing that level of detective work one row at a time across the remaining **781 theaters** would easily take 150+ hours. This playbook shows how to keep your exact scholarly standards while cutting the manual legwork by **85%**: by batching by evidence type, using free historical map archives for renumbered streets and ghost towns, and adopting a 3-tier precision system so all **872 theaters** appear on the map immediately without ever muddying your verified pins.

---

## 1. The 3-Tier Precision System (`v2.0`): Map All 872 Now, Never Blur Confidence

The biggest trap in historical GIS is mixing a guessed town-center coordinate into the same bucket as a verified rooftop pin. Instead of leaving 781 theaters invisible on the map until every last street number is solved, we tag every row in a `geocode_precision` column with one of three transparent tiers:

| Tier Tag | Current Count | What It Means | Map Symbology & Role |
| :--- | :--- | :--- | :--- |
| **`RENE_VERIFIED`** | **91** | Directly verified by René at the storefront, intersection, or drive-in parcel (often with a `reference` link). | Gold-standard anchor points. Locked against automated overwrites. |
| **`AI_STOREFRONT_CORROBORATED`** | *Next wave* | Automated or assisted lookup cross-checked against *Cinema Treasures*, Sanborn maps, municipal directories, or historic parcels for the **287 rows with addresses** and the **40 drive-ins**. | Ready for your 5-second `z18` satellite + Street View thumbs-up to promote to `RENE_VERIFIED`. |
| **`BASELINE_CITY_MAIN_ST_NEEDS_CHECK`** | *Remaining pool* | Temporary historical-downtown or Main Street anchor for rows currently missing a street number (**494 rows**) so every community is visible on the national atlas while queued for archival lookup. | Clearly styled as "Needs Check" so scholars and viewers see confidence honestly. |

**Why this saves massive time:** You never have to start from a blank coordinate box again. Instead of searching a city from scratch, you open a city in the dashboard, see the `AI_STOREFRONT_CORROBORATED` pin already sitting near the historic block, click **Zoom to 2026 Rooftop Satellite (z18)** or **Open Google Street View**, verify in 5 seconds, and promote it.

---

## 2. Triage the Remaining 781 Rows into 4 Fast-Track Buckets

Do not work down the spreadsheet alphabetically by state one single row at a time. Group the 781 remaining rows into four evidence buckets and tackle them in order of speed:

1. **Bucket A: Storefronts with Street Addresses or Intersections (287 rows)**
   *Fastest win.* Batch-geocode these first, then verify city-by-city so you stay inside one city's street grid and one open *Cinema Treasures* / Sanborn browser tab at a time.
2. **Bucket B: Drive-Ins & Highway Theaters (40 car-capacity entries overall)**
   *Easy aerial signature.* Even when demolished, mid-century drive-ins leave unmistakable fan-shaped grading scars, half-moon ramps, or curved perimeter roads on 1950s–1970s aerials and USGS topographic maps (which literally label drive-in theaters with a small screen icon or *"Drive-In Theater"* text!).
3. **Bucket C: Missing Street Address in Intact Downtowns (part of the 494 no-address rows)**
   *Sanborn + City Directory batch.* Most 1920–1960 Mexican-American theaters in small Texas, Arizona, and California towns sat within two blocks of either the main railroad depot, the courthouse square, or the historic *barrio* commercial street (like *El Paso St.*, *Guadalupe St.*, *W. Commerce St.*, *Harrison Ave.*).
4. **Bucket D: Vanished Mining Camps, Company Towns & Ghost Towns (subset of the 494 no-address rows)**
   *Historical Topo + GNIS batch.* Modern Google Maps often has no street grid left for these places. Use USGS Historical Topos and GNIS instead of modern address geocoders.

---

## 3. Solving Pre-1960 vs. Post-911 Street Renumbering & Urban Renewal

A classic headache in 1920–1960 research is entering `"312 S. Main St."` into Google Maps and landing in an empty field or a suburban strip mall because:
- Rural and small-town streets were renumbered in the 1980s–1990s for 9-1-1 emergency dispatch.
- Urban renewal or 1960s–1970s interstate highways (like I-10, I-35, I-37, or US-77/I-69E) demolished whole downtown Mexican-American commercial blocks.

Here is the 3-step archival workflow to solve renumbered streets in under 2 minutes per city:

### Tool 1: Library of Congress Sanborn Fire Insurance Maps (`loc.gov/collections/sanborn-maps`)
- **What it solves:** Exact building footprints, parcel numbers, and old street numbers from the 1910s through the 1950s.
- **How to search fast:** Filter by State -> City -> latest available year (1920s–1950s). Open **Sheet 1 (Index Map)** first to see the downtown block numbers and street names (plus any historic *"Colored"* or *"Mexican Quarter"* commercial corridors near the tracks).
- **What to look for:** Sanborn surveyors literally labeled theaters on the building footprint as **"Moving Pictures"**, **"M.P."**, **"Theater"**, or **"Opera House"**, complete with the pre-1960 street number printed on the curb line.
- **Bonus for Texas:** Also check **The Portal to Texas History** (`texashistory.unt.edu`) for high-resolution Sanborn sheets, historic city directories, and local newspaper *carteleras* (movie ads).

### Tool 2: USGS Historical Topographic Map Explorer / TopoView (`ngmdb.usgs.gov/topoview`)
- **What it solves:** Pre-freeway road alignments, vanished drive-in sites along old US highways, and exact street grids from **1910–1965** at `1:24,000` (7.5-minute) and `1:62,500` scales.
- **QGIS Power Tip:** You can load USGS Historical Topos or download GeoTIFFs straight from TopoView and drop them into QGIS beneath your theater points! Setting layer opacity to 50% over modern Esri World Imagery immediately reveals where an old 1950s highway curve or demolished block used to sit before an interstate cut through it.

### Tool 3: Your Storefront & Intersection Convention
- If the Sanborn map confirms the building stood on an intact block today, place the pin on the **modern rooftop** and record the modern parcel/address in `notes` while keeping the historical address in `address`.
- If the block was cleared for a freeway or parking lot, drop the pin at the **closest surviving street intersection** (matching your `12th & G Street` pattern) and note `"Cleared for [Highway/Urban Renewal]; pinned to historic corner via [Year] Sanborn Sheet [#]"`.

---

## 4. Handling Vanished Mining Camps & Ghost Towns (NM, CO, AZ, West TX)

For company coal, copper, and silver towns that disappeared after World War II (such as Dawson, Madrid, Fierro, or Santa Rita in New Mexico; Ludlow, Segundo, or Aguilar in Colorado; or Thurber and Shafter in Texas), modern street geocoders fail completely.

Use this two-step workflow instead:

1. **USGS GNIS (Geographic Names Information System):** Search the place name on the USGS National Map Gazetteer (`edits.nationalmap.gov/apps/gaz-domestic`), including **Historical** feature classes. GNIS gives the authoritative coordinates of the former post office, town plaza, or mining camp center.
2. **USGS 1930s–1950s Topographic Quads (TopoView):** Open the `1:24,000` or `1:62,500` quad from the active decade of the theater. Locate the camp's main commercial cluster (often near the company store, railroad spur, or recreation hall) and place the pin there.
3. **Document the Provenance in `reference`:** Paste the TopoView sheet URL or GNIS Feature ID in your `reference` column (for example, `USGS 1948 Santa Rita 1:24k Quad` or the GNIS URL). That turns an otherwise unmappable ghost-town row into a defensible historical coordinate.

---

## 5. The 15-Minute City-Batch Routine (How to Fly Through Verification)

When you sit down for a 15-minute verification session, use this repeatable rhythm:

1. **Pick one city or corridor** (for example, all 10 theaters in El Paso, or all 8 in Corpus Christi) rather than hopping across states.
2. **Open two tabs side-by-side:**
   - Tab 1: Our live WebGIS dashboard filtered to that city, switched to **2026 Satellite** (`z18`).
   - Tab 2: Your Google Sheet (`MexicanTheaters.csv`), plus *Cinema Treasures* or Sanborn Maps when needed.
3. **Check `AI_STOREFRONT_CORROBORATED` pins first:**
   - Click a theater in the sidebar -> click **"Zoom to 2026 Rooftop Satellite (z18)"** -> click **"Open Google Street View"** if the building still stands.
   - If the pin sits cleanly on the marquee/storefront or historic corner, copy/confirm the `latitude`, `longitude`, and `reference` URL into your Google Sheet and mark it `RENE_VERIFIED`.
4. **Run a 60-Second Coordinate Sanity Check Before Saving:**
   - **Sign check:** Every U.S. theater longitude must be **negative** (between `-66.0` and `-125.0`), and latitude must be **positive** (between `24.0` and `49.5`).
   - **State-bounds check:** Watch out for single-digit typos when pasting coordinates (for example, typing `38.198` instead of `35.198` puts an Arizona theater up in Utah!). In QGIS, a quick **Select by Location** against a U.S. States polygon layer catches any out-of-state typo in two seconds.
   - **Reference check:** Make sure your `reference` column links to *Cinema Treasures*, a Sanborn sheet, a USGS quad, or a local historic register URL so nobody ever has to re-research the same theater twice.

By letting automated scripts pre-stage the 287 addressed rows and 494 baseline city anchors into the 3-tier system, your rare human expertise goes straight to high-value historical detective work instead of repetitive copy-pasting.
