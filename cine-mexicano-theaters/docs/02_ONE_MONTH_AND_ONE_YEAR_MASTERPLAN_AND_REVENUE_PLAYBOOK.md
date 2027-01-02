# Borderlands Historical & Cultural GIS Studio: 1-Month Sprint, 1-Year Venture Masterplan & 7-Stream Revenue Playbook

**Prepared for:** Desi Romero & René Ballesteros (Joint Strategic Working Document)  
**Anchor Project:** *Cartografía del Cine Mexicano en EE. UU. (1920–1960)*: 872-Theater Rogelio Agrasánchez Jr. Digital Atlas  
**Horizon:** 30-Day Execution Sprint (January 2027) through 12-Month Studio Build (January 2028)  
**Target Operating Band:** $25,000 to $120,000/yr Sustainable Cultural-Cartography, Historic-Preservation Forensics & Exhibition Studio  

---

## Executive Summary

What begins as a focused collaboration to map **872 historic Spanish-language theaters** documented by Harlingen film historian **Rogelio Agrasánchez Jr. (1946–2025)** across **26 U.S. states and 491 city-state pairs** is actually the prototype for a category-defining **Borderlands Historical & Cultural GIS Studio**.

Most digital humanities projects stall at one of two extremes: either deep archival scholarship trapped inside static spreadsheets with no spatial interface, or slick web maps stripped of historical rigor, primary-source citations, and community stewardship. Together, **René Ballesteros** and **Desi Romero** eliminate both failure modes. René brings primary-source borderlands literacy, archival curation, QGIS attribute discipline, and deep credibility across South Texas museums and historic-preservation circles. Desi brings automated multi-agent OCR and geocoding pipelines, 1910–2026 historical aerial/satellite/LiDAR synthesis, full-stack Leaflet/WebGIS engineering, interactive 3D/AR site twins, and publication-grade bilingual print cartography.

The strategy in this playbook follows a **Trust-First, Revenue-Second** sequence:

1. **Month 1 (January 2027):** Deliver an undeniable flagship artifact without asking for a dime or overstepping René's ownership of his master spreadsheet. Ship **Atlas v2.0** (all 872 theaters structured with confidence tiers, 91 of René's verified pins preserved verbatim, and the remaining 781 records triaged through an optional review queue), plus **12 Rio Grande Valley `1939 Aerial vs. 2026 Satellite` Teatro Survival Plates** and a live showcase for the Agrasánchez Family, Cine El Rey, and MOSTHistory.
2. **Quarter 1 (Jan–Mar 2027):** Parlay the live 872-theater engine into **2 spin-off Borderlands Historical GIS Atlases** drawn from René's project pipeline, submit **2 funded humanities/preservation grant proposals**, and close the **first paid museum kiosk, walking-tour, or archival print commission**.
3. **Year 1 (Jan 2027–Jan 2028):** Scale a repeatable studio model generating **$25,000 to $120,000/yr** across **7 diversified revenue and grant streams**: museum touch-table kiosks, grant-funded lead GIS/historian stipends, archival giclée map prints, Main Street historic tax-credit aerial dossiers, QR walking-tour districts, documentary cartography licensing, and ticketed heritage map nights.

---

## 1. Partnership Vision & Division of Superpowers (René Ballesteros × Desi Romero)

### 1.1 Why This Pairing Is Unmatched in Texas & the Southwest

Across the U.S.–Mexico borderlands, thousands of irreplaceable cultural sites (Spanish-language cinemas, dance halls, mutualista societies, cotton gins, packing sheds, porción ranchos, and mining-town plazas) are disappearing under highway widenings, big-box parking lots, and coastal-plain sprawl. Cities, museums, Main Street boards, documentary filmmakers, and state preservation offices desperately want spatial storytelling about these places, yet very few teams can bridge **deep archival paleography** with **modern geospatial engineering**.

| Dimension | René Ballesteros (Lead Historian & Archival GIS Curator) | Desi Romero (Principal Spatial Architect & Editorial Cartographer) | Combined Studio Advantage |
| :--- | :--- | :--- | :--- |
| **Core Domain** | Borderlands & RGV cultural history, Rogelio Agrasánchez Jr. theater archive, Sanborn maps, city directories, census/railroad context | Multi-agent OCR/geocoding pipelines, 1910–2026 aerial & satellite rectification, LiDAR/3D terrain & building twins, full-stack WebGIS | Verified historical coordinates paired with museum-grade visual storytelling |
| **Software & Craft** | QGIS desktop layer curation, Google Sheets relational cataloging, primary-source cross-referencing, bilingual narrative context | Python/DuckDB/GeoJSON pipelines, Leaflet/MapLibre web apps, headless print compositing, Blender/3D/AR site models, GitHub Pages CI | Seamless pipeline from René's spreadsheet straight to live WebGIS, touch-table kiosks, and 300-DPI giclée wall prints |
| **Institutional Credibility** | Trusted steward of local heritage networks, museum curators, film preservationists, and RGV family archives | Turnkey technical producer who ships complete demos, print layouts, and interactive embeds in days rather than years | Doors open through René's relationships; budgets close because Desi delivers production-grade prototypes fast |
| **Project Role** | Scholarly authority, attribute QA, primary-source verification, narrative copy, curator & community outreach | Pipeline automation, historical imagery overlay engineering, interactive UI/UX, print art direction, grant technical sections | Zero duplication of effort; neither partner carries the whole burden alone |

### 1.2 Protecting René's Stewardship & Defining Clean IP Boundaries

A partnership fails quickly if the technical partner makes the historian feel like their years of painstaking curation have been absorbed or overwritten. From Day 1, the studio operates under four explicit boundary rules:

1. **Spreadsheet Sovereignty:** René's master Google Sheet / CSV (`MexicanTheaters_live_gsheet.csv`) remains **his authoritative primary catalog**. Automated enrichment scripts never mutate his original columns silently. Every AI-assisted coordinate or address match writes to separate `suggested_*` and `review_status` fields, preserving all **91 of René's existing coordinates** and original citations untouched.
2. **Co-Equal Attribution on Public Outputs:** Every map, print, kiosk, and web embed carries dual credit: *"Historical Research & Curation by René Ballesteros | Spatial Engineering & Cartography by Desi Romero"*, alongside explicit tribute to **Rogelio Agrasánchez Jr. (1946–2025)** and the **Agrasánchez Film Archive** on the theater atlas.
3. **Clear Separation of Data vs. Engine:**
   - **Archival Datasets & Historical Research Notes:** Jointly stewarded or retained by the originating researcher, with non-exclusive licensing granted to joint commercial/exhibition products.
   - **Software Templates, Geocoding Pipelines & Cartographic Layouts:** Reusable studio infrastructure developed by Desi, licensed to joint projects without transferring underlying codebase IP away from the studio.
4. **Simple Pre-Agreed Project Split Templates:** Before pitching paid civic work or grants, both partners agree in writing (a 1-page Project Deal Memo) on revenue splits calibrated to actual workload:
   - **Standard Co-Built Commission (50/50 Net):** Equal curation + spatial build effort (e.g., joint museum kiosk, walking-tour district, or print edition after print/ad costs).
   - **Grant Stipends (Line-Item Budgeted):** Paid directly per role written into the grant (e.g., Lead Historian stipend to René, Lead GIS & Interactive Developer fee to Desi).
   - **Archival-Heavy vs. Forensics-Heavy Splits (60/40 or 40/60):** Flexible depending on whether an assignment is 70% archival digging (René lead) or 70% LiDAR/aerial orthorectification and tax-credit CAD/PDF drafting (Desi lead).

---

## 2. Concrete Goal Architecture (3 Tiered Goals)

### Goal 1: 30-Day Execution Sprint (January 2027)
**Objective:** Complete 100% of the **872-theater Agrasánchez Digital Atlas (`v2.0` GitHub Embed Release)**, produce **12 Rio Grande Valley `1939 Aerial vs. 2026 Satellite` Teatro Survival Plates**, and host a private showcase for the **Agrasánchez Family, Cine El Rey, and MOSTHistory**.

#### Current Baseline (Observed in Project Workspace)
- **Total Records Normalized:** **872** theaters across **26 states** and **491 city-state pairs** (`all_872_normalized.json`).
- **Geographic Distribution:** Texas (**462**), California (**107**), New Mexico (**90**), Colorado (**71**), Arizona (**41**), New York (**31**), Nebraska (**12**), Illinois (**11**), Florida (**9**), Kansas (**6**), Michigan (**5**), Indiana (**3**), plus 14 additional states.
- **Attribute Coverage:** **91** rows already have René's verified coordinates; **781** rows await geocoding and verification across 5 prepared workspace slices (`slice_01_rgv_and_south_texas.json`: 163 rows; `slice_02_california_ungeocoded.json`: 80 rows; `slice_03_nm_co_ghost_and_mining_towns.json`: 165 rows; `slice_04_greater_texas_ungeocoded.json`: 289 rows; `slice_05_ny_chicago_midwest_east.json`: 94 rows). **344** rows contain street/location addresses, **517** contain owner/operator records, and **661** record seating or drive-in car capacity.
- **Working Codebase:** Standalone Leaflet WebGIS (`index.html`, `styles.css`, `app.js`), 42-theater verified seed GeoJSON (`data/theaters_seed.geojson`), QGIS 3.x symbology (`data/agrasanchez_qgis_style.qml`), and one-command GitHub Pages deployment (`publish_github_pages.sh`).

#### Week-by-Week January 2027 Execution Plan

| Week | Dates | Key Deliverables & Technical Tasks | Done / Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| **Week 1: Trust & Foundation** | Jan 2 – Jan 8 | Deliver Atlas v1.1 walkthrough + GitHub Pages/Leaflet tutorial to René; stand up the **Optional AI-Assisted Review Queue** (CSV + visual map inspector) separating René's 91 golden pins from candidate geocodes; complete **Slice 01 (163 RGV & South Texas theaters)** at rooftop/corridor precision. | René successfully opens, inspects, and approves/overrides Slice 01 candidates in <30 minutes; zero overwritten user coordinates; GitHub repo + live embed URL live. |
| **Week 2: National 872 Sweep** | Jan 9 – Jan 15 | Execute batch + historical-directory geocoding across Slices 02–05 (CA 80, NM/CO 165, Greater TX 289, Midwest/East 94); tag every record with explicit `geocode_precision` (`ROOFTOP`, `STREET_INTERSECTION`, `DOWNTOWN_CORRIDOR`, `CITY_CENTROID_NEEDS_REVIEW`) and `building_status_2026` (`INTACT_ACTIVE`, `INTACT_ADAPTIVE_REUSE`, `DEMOLISHED_PARKING_LOT`, `UNVERIFIED`). | 100% of **872 theaters** plotted in `theaters_v2.geojson` with zero unparsed rows, strict RFC-7946 validity, and clear visual distinction between rooftop-verified pins and city-level historical placeholders. |
| **Week 3: 12 RGV Survival Plates** | Jan 16 – Jan 22 | Acquire and georeference 1939–1950s historic USDA/TxDOT aerial frames for 12 anchor RGV cities/sites (e.g., McAllen Cine El Rey & Azteca, Brownsville Capitol/Victoria/Dittmann, Harlingen Grande/Rialto, San Benito Juárez/Rivoli, Mission Lomita/Mission, Edinburg Citrus/Azteca, Mercedes Rio/Rex, Weslaco Ritz/Nacional, Pharr Texas, Donna Plaza, Raymondville Texas, Rio Grande City G&G/Mexico); build 12 side-by-side **`1939 Aerial vs. 2026 Satellite` Survival Plates** + interactive swipe-slider mode in Atlas v2.0. | 12 print-ready 300-DPI plates (English + South Texas Spanish captions) + interactive before/after slider live inside the web app. |
| **Week 4: Showcase & Lock** | Jan 23 – Jan 31 | Run preflight QA (broken links, mobile layout, attribution lock, embed iframe responsiveness); assemble a 6-page **Showcase Briefing Deck**; host private preview session with **Agrasánchez Family**, **Cine El Rey** leadership, and **MOSTHistory** curatorial staff. | Atlas `v2.0` tagged on GitHub; at least 2 institutional follow-up meetings booked for February (exhibit embed, print gift-shop trial, or grant Letter of Support). |

---

### Goal 2: 90-Day Expansion (Q1 2027: January to March 2027)
**Objective:** Transition from a single flagship map to a multi-project studio by launching **2 spin-off Borderlands Historical GIS Atlases** from René's wider pipeline, submitting **2 funded humanities/preservation grant proposals**, and landing the **first paid municipal/museum interactive kiosk or archival print edition**.

#### Q1 Milestones (February – March 2027)
1. **Launch Spin-Off Atlas #1 (February 2027):** *Salones de Baile, Conjunto & Tejano Music Circuit Atlas (1930–1980)* (seeded with 60–100 documented South Texas dance halls, carpas, and radio stations starting with RGV and San Antonio corridors, reusing the exact Atlas v2.0 Leaflet + swipe-aerial engine).
2. **Launch Spin-Off Atlas #2 (March 2027):** *Vanished Packing Sheds, Cotton Gins, Ice Houses & Railroad Depots of the Magic Valley (1904–1970)* OR *1919–1949 Sanborn Fire Insurance 3D Downtown Time-Machine* (1 anchor corridor, e.g., Harlingen Jackson Street or Brownsville Elizabeth Street), chosen directly with René based on whichever archival binder he already has 70% digitized.
3. **Submit 2 Grant Proposals (By March 31, 2027):**
   - **Proposal A (State / Regional):** **Humanities Texas** Media / Public Humanities Grant (Mini-Grant up to `$2,500` for rapid turn or Major Grant `$10,000–$20,000` with 501(c)(3) sponsor such as Cine El Rey Foundation or local historical society) for *Cartografía del Cine Mexicano Traveling Exhibition & Interactive Kiosk*.
   - **Proposal B (Preservation / Historical Marker):** **Texas Historical Commission (THC) Undertold Marker** nomination package or **National Film Preservation Foundation / Texas Preservation Trust Fund** planning grant anchored by the 12 RGV Teatro Survival Plates.
4. **Close First Paid Commercial/Civic Deliverable (By March 31, 2027):**
   - Target **$3,500 to $8,500** initial win via one of three fast-close wedges: (a) museum web-embed + kiosk license (`MOSTHistory` or `Guadalupe Cultural Arts Center`), (b) limited-run 50-print bilingual giclée batch sold via museum gift shop + Cine El Rey launch night (`$2,500–$5,000` gross), or (c) Main Street / EDC downtown historic building aerial forensics dossier (`$2,500–$4,500`).

---

### Goal 3: 12-Month Studio Horizon (January 2027 to January 2028)
**Objective:** Build a self-sustaining **$25,000 to $120,000/yr** independent cultural-cartography, historic-preservation forensics, and grant-backed exhibition studio serving museums, municipalities, filmmakers, and cultural nonprofits across Texas and the Southwest.

#### Quarterly Studio Roadmap (2027)

| Quarter | Strategic Focus | Operational Milestones | Revenue Target (Base Case) |
| :--- | :--- | :--- | :--- |
| **Q1 (Jan–Mar)** | **Flagship Proof & Institutional Entry** | Ship 872-Theater Atlas v2.0 + 12 RGV Survival Plates; launch 2 spin-off prototypes; submit 2 grants; sign 1-page Studio Joint Venture MOU; close 1st paid commission or print drop. | **$3,500 – $8,500** |
| **Q2 (Apr–Jun)** | **Civic & Museum Productization** | Deploy first live museum touch-table kiosk or CVB QR walking-tour district; formalize wholesale print fulfillment (archival cotton rag giclée partner); pitch 4 Main Street / EDC directors with sample `1939 vs. 2026` downtown building dossiers. | **$12,000 – $22,000** |
| **Q3 (Jul–Sep)** | **Grant Awards & Regional Scaling** | Execute funded Humanities / Preservation exhibition or documentary cartography contract; release Spin-Off Atlas #3 or #4 (Sanborn 3D Downtown Time-Machine or Mining Ghost-Town Map covering NM/AZ/CO); host second ticketed *Época de Oro* live map night. | **$18,000 – $35,000** |
| **Q4 (Oct–Jan)** | **Multi-State Expansion & Recurring Pipeline** | Package **NEH Digital Projects for the Public** (Discovery/Prototyping `$30,000–$100,000`) with a 501(c)(3) fiscal sponsor; expand sales outreach to California (107 theaters), New Mexico (90), Colorado (71), and Arizona (41) cultural centers; holiday print edition campaign. | **$15,000 – $54,500** |

#### Three 12-Month Financial Scenarios

| Scenario | Annual Studio Gross | Revenue Mix | What Must Be True |
| :--- | :--- | :--- | :--- |
| **Conservative Floor** | **$25,000 – $35,000** | 1 museum web/kiosk license (`$6k`), 2 Main Street forensic dossiers (`$5k`), 1 Humanities Texas grant (`$10k`), 120 giclée prints (`$7k`), 1 live screening/zine event (`$2k`). | Both partners treat studio as part-time nights/weekends venture with steady RGV/San Antonio traction. |
| **Base Execution Target** | **$55,000 – $75,000** | 2 museum kiosks (`$16k`), 1 major grant + 1 marker/archive grant (`$22k`), 1 QR walking-tour city contract (`$8k`), 3 Main Street dossiers (`$9k`), 2 documentary map licenses (`$6k`), 200 prints (`$11k`). | 1–2 municipal/museum contracts close in Q2–Q3 plus one `$20k+` funded grant award. |
| **Upside Studio Year** | **$100,000 – $120,000+** | 3 museum kiosks (`$32k`), NEH/Mellon-scale planning grant via 501(c)(3) (`$45k`), 2 downtown QR tour districts (`$16k`), 4 preservation dossiers (`$12k`), PBS/doc licensing (`$8k`), gift-shop wholesale + D2C prints (`$12k`). | Multi-state museum adoption (TX + CA/NM/AZ) and successful large federal/philanthropic humanities award. |

---

## 3. Six High-Potential Spin-Off Historical GIS Projects to Pitch & Co-Build With René

René's mind naturally connects borderlands spaces across eras. Rather than letting those ideas stay scattered in notebooks, these **6 concrete spin-off atlases** reuse the studio's WebGIS, aerial-rectification, and 3D-twin stack while tapping entirely new buyer budgets.

### Project (a): *Salones de Baile, Conjunto & Tejano Music Circuit Atlas (1930–1980)*
- **Spatial Thesis:** Map the vanished and surviving dance halls, open-air *plataformas*, union halls, radio stations (like KGBT / XERF border blasters), and recording studios (Falcon, Ideal, Hacienda, Freddie Records) that carried *conjunto*, *orquesta*, and early Tejano music from South Texas cotton fields to Midwest migrant circuits.
- **Primary & Spatial Sources:** René's oral-history networks, Spanish-language newspaper dance ads (*La Prensa*, *El Porvenir*, *Monitor* archives), Texas Music History records, historic highway maps, 1940–1970 aerials.
- **Why René + Desi Win:** Every theater in Agrasánchez's book shares overlapping barrio corridors, promoters, and weekend audiences with *salones de baile* (many theaters doubled as live music venues for Lydia Mendoza, Narciso Martínez, and Beto Villa). Interactive tour-circuit lines plus embedded archival audio clips make this irresistible to museums.
- **Primary Buyers / Funders:** Guadalupe Cultural Arts Center (San Antonio), Tejano R.O.O.T.S. Hall of Fame (Alice), Texas Folklife, Humanities Texas, PBS/music documentary producers, and print collectors.
- **Prototype Effort:** 3–4 weeks for a 75-venue RGV + San Antonio–Corpus Christi v1.0 pilot.

### Project (b): *Vanished Packing Sheds, Cotton Gins, Ice Houses & Railroad Depots of the Magic Valley (1904–1970)*
- **Spatial Thesis:** Reconstruct the agricultural-industrial spine of the Rio Grande Valley along the St. Louis, Brownsville & Mexico Railway (Missouri Pacific) and Southern Pacific spurs: every citrus/vegetable packing shed, cotton gin, ice plant, and depot that anchored Valley towns from Mission to Brownsville.
- **Primary & Spatial Sources:** 1920s–1950s Sanborn Fire Insurance maps (which draw every shed, conveyor, rail siding, and water tower to scale), 1939 USDA aerial photography, Texas Railroad Commission valuation maps, and county deed/tax rolls.
- **Why René + Desi Win:** Packing sheds and ice houses are vanishing fast, yet economic development corporations, rail-trail planners, and heritage growers care deeply about them. Comparing 1939 rail-siding aerials against 2026 LiDAR/satellite footprints produces jaw-dropping civic storytelling.
- **Primary Buyers / Funders:** City EDCs and Main Street boards (Harlingen, San Benito, Mercedes, Pharr, Donna, Mission), Texas Historical Commission markers, industrial/agro-heritage museum exhibits, and historic adaptive-reuse developers converting old brick sheds into food halls and lofts.
- **Prototype Effort:** 4 weeks for a 100-site Cameron & Hidalgo County Rail-Corridor Atlas.

### Project (c): *1767 Spanish Porciones, Old Ranch Settlements & River-Bend Shifts of the Rio Grande*
- **Spatial Thesis:** Overlay the original 1767 *Visita General* Spanish land-grant *porciones* (long narrow river-fronting strips from Laredo through Starr, Hidalgo, and Cameron counties) with 1853 Emory Boundary Survey maps, historic *resaca* and *banco* river-meander shifts, and 19th-century *ranchería* cemeteries and chapels.
- **Primary & Spatial Sources:** Texas General Land Office (GLO) Spanish Archive surveys, IBWC historic river-channel surveys, USGS 1890s–1930s topographic quads, and LiDAR bare-earth DEMs revealing buried oxbow channels beneath modern subdivisions.
- **Why René + Desi Win:** Desi's LiDAR terrain hillshades combined with René's deep family-ranch and *porción* historical knowledge create a one-of-a-kind visual product. Families tracing 250-year-old roots and regional museums have almost no modern high-resolution interactive tool for reading *porciones* against today's streets.
- **Primary Buyers / Funders:** MOSTHistory, Laredo/Webb County Heritage Foundation, Rio Grande City / Roma historic preservation groups, title/land-heritage symposiums, documentary filmmakers, and high-margin fine-art wall prints (*"Las Porciones del Bravo"*).
- **Prototype Effort:** 5–6 weeks for a Roma–Rio Grande City–Edinburg–Brownsville flagship river-corridor layer.

### Project (d): *Barrio Baseball Diamonds & Mutualista Halls of South Texas*
- **Spatial Thesis:** Document the semi-pro Mexican American baseball leagues (*Ligas Obreras*, church and ranch teams), segregated *sandlots*, and *Sociedades Mutualistas* (Zaragoza, Juárez, Miguel Hidalgo, Alianza Hispano-Americana) that served as civic sanctuaries, mutual-aid insurers, and cultural anchors across Texas and the Southwest.
- **Primary & Spatial Sources:** Local Spanish-language sports pages, *mutualista* charters and cornerstones, Sanborn maps showing lodge halls, and historic neighborhood aerials.
- **Why René + Desi Win:** Many *mutualista* halls doubled as silent-film screening rooms or community theater spaces before purpose-built *teatros* opened. Visually pairing lost neighborhood diamonds with surviving brick halls sparks intense local pride and multi-generational crowds at library and museum events.
- **Primary Buyers / Funders:** Society for American Baseball Research (SABR) Latino Baseball Research Committee grants, Humanities Texas, city Parks & Heritage departments (for interpretive park plaques), and local cultural centers.
- **Prototype Effort:** 3–4 weeks for a 50-site South Texas + San Antonio pilot.

### Project (e): *1919–1949 Sanborn Fire Insurance 3D Downtown Time-Machines*
- **Spatial Thesis:** Georeference multi-decade Sanborn Fire Insurance sheets (1919, 1929, 1939, 1949) for **Brownsville, Harlingen, San Benito, McAllen, Edinburg, Mission, and Laredo**, extrude the color-coded brick/adobe/frame building heights into interactive **3D downtown streetscapes**, and link every storefront parcel to historic businesses, theaters, hotels, and surviving facades.
- **Primary & Spatial Sources:** Library of Congress Sanborn Collection, university/state digital map repositories, 1939–1950 aerials, and 2026 street-level photography + LiDAR building footprints.
- **Why René + Desi Win:** City Main Street managers, architects applying for Federal/Texas Historic Preservation Tax Credits, and downtown revitalization boards spend thousands of dollars hiring out-of-state consultants to verify what stood on a lot in 1929. Turning Sanborn sheets into clickable 3D time-machines is both a breathtaking museum centerpiece and a high-ticket B2B preservation tool.
- **Primary Buyers / Funders:** City Main Street Programs, Downtown TIRZ/EDC boards, preservation architecture firms, Texas Historical Commission, and municipal CVBs.
- **Prototype Effort:** 4 weeks per downtown core (starting with a 4-block Harlingen or Brownsville showcase block).

### Project (f): *Open-Pit & Ghost-Town Borderlands Memory Map (Mexican Mining & Agricultural Company Towns Across AZ, NM, CO, TX)*
- **Spatial Thesis:** Notice an extraordinary signal already sitting inside René's 872-theater dataset: **New Mexico (90 theaters)** and **Colorado (71 theaters)** alone account for **161 theaters**, many in vanished coal camps, copper pits, smelter towns, and beet-sugar colonias (Dawson, Morley, Segundo, Starkville, Fierro, Clifton-Morenci, Bisbee, Jerome, Terlingua). Map the vanished company towns, segregated Mexican *barrios*, company stores, and *cines* eaten by open-pit expansion or erased after mine closures.
- **Primary & Spatial Sources:** Our existing `slice_03_nm_co_ghost_and_mining_towns.json` (165 records), USGS historic topo quads (1900–1960), mining company plats, historic aerials vs. 2026 pit-mine satellite imagery, and Census/company payroll records.
- **Why René + Desi Win:** We already own the theater spine for this across AZ, NM, CO, and West Texas! Side-by-side satellite sliders showing a thriving 1935 mining-camp plaza and *teatro* erased into a modern terraced open-pit crater or sagebrush prairie create viral-grade public history and immediate national grant appeal.
- **Primary Buyers / Funders:** NEH Digital Projects for the Public, New Mexico Humanities Council, Arizona Humanities, History Colorado State Historical Fund, El Paso Museum of History, and national documentary/journalism outlets.
- **Prototype Effort:** 4–5 weeks building directly on `slice_03` (zero cold start).

---

## 4. Seven Concrete Monetization, Grant & Productization Streams

Below is the complete commercial and philanthropic engine designed to move the studio from **$0 to $25k–$120k/yr** without sacrificing archival integrity.

### Stream 1: Museum & Cultural Center Interactive Touch-Table Kiosks + Web Embed Licenses
- **Price Band:** **$3,500 to $18,000** per institution
  - *Tier A (Web Embed + Curated Regional Slice):* **$3,500 – $5,500** (custom-branded iframe/sub-app for museum website + 1-year maintenance/data updates).
  - *Tier B (Turnkey Gallery Touch-Table Kiosk Software + Hardware Spec):* **$8,500 – $18,000** (offline-capable Chromium kiosk build running on 43"–55" touchscreen, bilingual EN/ES attract loop, high-res aerial swipe plates, QR "take this map home" phone handoff, and staff update guide).
- **Target Buyers:** Museum of South Texas History (MOSTHistory, Edinburg), Cine El Rey Historic Film Foundation (McAllen), Guadalupe Cultural Arts Center (San Antonio), Mexican Cultural Institutes (San Antonio, Los Angeles, Austin), El Paso Museum of History, Academy Museum / independent film archives and public special collections.
- **Delivery Effort:** 25–60 hours after Atlas v2.0 exists (mostly regional asset curation, bilingual exhibition copy, kiosk attract screen, and offline tile packaging).
- **Sales Cycle & Margin:** 2–5 months; **80%+ gross margin** on software licensing once core kiosk template is built.

### Stream 2: Humanities & Preservation Project Grants Paying Lead GIS & Lead Historian Stipends
- **Price Band:** **$10,000 to $150,000** per funded project
  - *Humanities Texas Mini-Grants / Major Grants:* **$2,500 – $20,000** (rapid regional exhibitions, bilingual interpretive panels, traveling showcases).
  - *Texas Historical Commission (THC) Undertold Markers & Texas Preservation Trust Fund:* **$5,000 – $30,000** (historic site surveys, GIS inventory, marker dossiers).
  - *National Film Preservation Foundation / Regional Arts Councils:* **$10,000 – $40,000** (paired film/theater cultural preservation).
  - *NEH Digital Projects for the Public (Discovery / Prototyping) & Mellon Public Knowledge (via 501(c)(3) Fiscal Sponsor):* **$30,000 – $150,000** (multi-state 872-theater interactive archive or Borderlands Memory Map).
- **Structure:** Partner with an established 501(c)(3) fiscal sponsor or museum co-applicant (such as Cine El Rey Historic Film Foundation, local heritage foundations, or regional historical societies) where René is budgeted as **Lead Project Historian** and Desi is budgeted as **Principal GIS & Interactive Developer** at standard consultant/stipend rates (`$75–$125/hr` or flat phase fees).
- **Delivery Effort:** 20–35 hours per serious grant package; Atlas v2.0 serves as a **live working prototype**, which dramatically increases win rates over paper-only pitches.

### Stream 3: Archival Fine-Art Giclée Cartographic Wall Prints & Bilingual Exhibition Posters
- **Price Band:** **$45 to $145** direct-to-consumer (D2C); **$22 to $68** museum gift-shop wholesale (50% keystone markup)
  - *18"×24" Bilingual Exhibition Poster (Heavy Matte Cotton):* **$45 – $65** retail
  - *24"×36" Archival Giclée Cartographic Plate:* **$95 – $145** retail (unframed, signed/numbered first edition of 100)
- **Flagship SKUs:**
  1. *"Los 872 Cines Mexicanos en EE. UU. (1920–1960)"* (national archival gold-and-crimson plate with state breakdowns and architectural vignettes).
  2. *"Teatros Históricos del Valle del Río Grande (1939 vs. 2026)"* (12-panel RGV survival montage).
  3. Spin-off plates: *"Salones de Baile del Valle"* and *"Las Porciones del Río Bravo"*.
- **Unit Economics:** Fine-art giclée print + rigid mailer costs ~$14–$28 at 24"×36" via pro print lab (Printful Fine Art / Bay Photo / local Texas giclée press), leaving **$65–$110 net contribution per D2C print** and **$20–$35 per wholesale shop unit**. Selling 150 prints/year = **$9,000–$15,000** high-margin cashflow plus organic marketing for museum and municipal contracts.

### Stream 4: Main Street / EDC Historic Building Tax-Credit & Adaptive-Reuse Forensic Aerial Dossiers
- **Price Band:** **$1,500 to $7,500** per building or downtown corridor
  - *Single Historic Building Chronology & Aerial Dossier (PDF + Georeferenced CAD/GIS Pack):* **$1,500 – $2,800**
  - *Full Downtown Corridor Survival & Infill Audit (8–20 parcels, 1919–1949 Sanborn + 1939–2026 Aerials + LiDAR Massing):* **$4,500 – $7,500**
- **Target Buyers:** Texas Main Street Program directors (Harlingen, Brownsville, San Benito, Pharr, Weslaco, Laredo, Seguin, San Marcos), city Economic Development Corporations (EDCs), preservation architects, and commercial real-estate developers pursuing **20% Federal + 25% Texas Historic Preservation Tax Credits** (which require rigorous photographic and historic-footprint documentation of integrity and alterations).
- **Why It Sells:** Historic tax-credit consultants charge `$15,000–$40,000` for full Part 1/Part 2 applications; supplying verified georeferenced Sanborn footprints, 1939–1970 aerial change timelines, and current LiDAR facade geometry saves architects weeks of archival legwork.

### Stream 5: QR-to-Mobile Downtown Heritage Walking Tour Plaques & Audio/Map Passports
- **Price Band:** **$2,500 to $12,000** per city Convention & Visitors Bureau (CVB) or Downtown District
  - *10-Stop Downtown Walking Tour (Mobile WebGIS + Bilingual Audio/Text Cards + Print-Ready Anodized Plaque Artwork):* **$4,500 – $7,500**
  - *Multi-District Heritage Trail / Printed Bilingual Passport + Mobile GPS Trigger Tour:* **$8,500 – $12,000**
- **Target Buyers:** City CVBs, Downtown Management Districts, Chambers of Commerce, and Heritage Tourism Alliances across RGV, Laredo, San Antonio, El Paso, and New Mexico/Arizona border towns.
- **Delivery Effort:** 30–50 hours per city; every stop uses a mobile-first vertical card view showing the `1939` theater/building photo or aerial right where the pedestrian is standing in `2027`. Optional `$600–$1,200/yr` hosting & seasonal event update retainer.

### Stream 6: Documentary Film, PBS & Author Cartography Licensing
- **Price Band:** **$1,500 to $10,000** per production or book project
  - *Print Book Map Suite (3–6 custom archival maps in 300-DPI CMYK/grayscale):* **$1,500 – $3,000**
  - *Documentary 4K Animated Aerial Dissolves & Circuit Maps (1939 aerial morphing smoothly into 2026 satellite/3D terrain, delivered in ProRes 422 HQ):* **$3,000 – $10,000**
- **Target Buyers:** Independent borderlands documentary filmmakers, Texas/Southwest PBS affiliates, Latino film-history documentarians, and trade/academic book authors needing clean legal clearances and cinematic 4K spatial animations rather than blurry scanned JPEGs.
- **Delivery Effort:** 12–35 hours using our georeferenced QGIS/Blender/HTML5 animation stack.

### Stream 7: Ticketed Live Heritage Screenings & Bilingual Historical Zine / Substack Sponsorships
- **Price Band:** **$800 to $3,500 net per live event** + **$3,000 to $10,000/yr** local sponsor/member revenue
  - *Signature Format:* **"*Época de Oro* Map Night" at Cine El Rey (McAllen) or historic theaters in Brownsville / San Antonio:** Pair a classic restored Golden Age film (Cantinflas, Pedro Infante, María Félix, Tin Tan) with a 25-minute live big-screen spatial walkthrough of that city's vanished theaters, door prizes, and an on-site giclée print + bilingual zine pop-up table.
  - *Ticket + Zine Bundle:* `$20–$35` per seat (150 seats = `$3,000–$5,250` box office split with venue) + `$500–$1,000` local heritage business / law-firm / brewery sponsorships for the printed 16-page *Cartografía Zine* and Substack dispatch.
- **Strategic Role:** Builds an enthusiastic local email list, sells Stream 3 prints in person with zero shipping cost, and puts museum directors and city council members in the front row.

### Summary Matrix of All 7 Streams

| Stream | Unit Price Range | Primary Buyer | Effort / Unit | Time to First Dollar | Target Year-1 Share (Base) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Museum Kiosks & Web Embeds** | `$3,500 – $18,000` | Regional museums & cultural institutes | 25–60 hrs | 60–120 days | `$16,000` |
| **2. Humanities & Preservation Grants** | `$10,000 – $150,000` | Humanities TX, THC, NEH, NFPF (via 501c3) | 20–35 hrs/app | 90–210 days | `$22,000` |
| **3. Fine-Art Giclée Prints & Posters** | `$45 – $145` (`$22–$68` ws) | Collectors, diaspora, museum gift shops | 15 hrs setup | 15–30 days | `$11,000` |
| **4. Main Street Tax-Credit Dossiers** | `$1,500 – $7,500` | Main Street boards, EDCs, architects | 15–35 hrs | 30–60 days | `$9,000` |
| **5. QR Walking Tour Districts** | `$2,500 – $12,000` | City CVBs & downtown districts | 30–50 hrs | 45–90 days | `$8,000` |
| **6. Documentary & Book Cartography** | `$1,500 – $10,000` | Filmmakers, PBS, authors | 12–35 hrs | 45–90 days | `$6,000` |
| **7. Live Map Nights & Zine Sponsors** | `$800 – $3,500` / event | General public + local civic sponsors | 15 hrs/event | 30–60 days | `$3,000+` |

---

## 5. Tactful Collaboration Etiquette With René (The Trust-First Operating Protocol)

All of this commercial and civic upside evaporates if Week 1 feels like a hostile takeover of René's life's work. René did not hand over his spreadsheet looking for someone to hijack his project; he shared it because he trusted Desi's craft, wanted to learn how GitHub and Leaflet work, and recognized that the 872-theater catalog deserves to live in the world rather than sit inside a CSV.

### 5.1 Week-1 Non-Negotiables: Generosity, Transparency & Craft Respect

1. **Teach What He Asked to Learn:** Start the very first working session by walking René clearly through the exact GitHub Pages + Leaflet + GeoJSON workflow (`index.html`, `data/theaters_seed.geojson`, `publish_github_pages.sh`). Keep it jargon-light and empowering: show him how a simple CSV export from his Google Sheet plugs straight into the browser dropzone or updates the repository cleanly.
2. **Never Steamroll His Spreadsheet:** Present all automated geocoding of the 781 ungeocoded rows strictly as an **Optional AI-Assisted Review Queue**, never as a replacement for his research.
   - Show his **91 hand-verified coordinates** locked at the top with a green *"René Verified"* badge.
   - Place every machine-matched coordinate in a clearly labeled *"Candidate Match: Needs Historian Sign-Off"* column with its confidence score, source address string, and a 1-click satellite preview link so he can confirm or drag-adjust pins in seconds.
3. **Give Before Pitching:** Deliver Atlas `v2.0` + 2–3 teaser `1939 Aerial vs. 2026 Satellite` plates (for example, McAllen's Cine El Rey and Brownsville's Teatro Capitol) **as pure acts of shared craft** before ever uttering the words *"grant"* or *"retainer"*. Let the live map do 80% of the persuasion.

### 5.2 Exact Conversational Bridge (Week 1 to Week 4)

- **Week 1 Framing (Pure Craft & Teaching):**  
  *"René, I kept every single one of your 91 verified pins untouched and built a clean review sheet for the other 781 rows so nothing ever overrides your work. Here is how the GitHub + Leaflet engine reads it, and here is a quick satellite inspector so you can check or override any pin in ten seconds."*
- **Week 2–3 Framing (Visual Impact & Agrasánchez Tribute):**  
  *"Wait until you see what happens when we lay the 1939 Valley aerials underneath your RGV theater coordinates. Some of these buildings are still standing under modern stucco, and some are completely gone under parking lots. If we pair 12 of these plates with the live 872-theater map, the Agrasánchez family and MOSTHistory are going to be floored."*
- **Week 4 Framing (Natural Pivot to Grants, Exhibits & Revenue):**  
  *"Now that the 872-theater engine and the 12 Valley survival plates are actually running live, we are sitting on something museums and cities normally pay $10,000+ to build from scratch. Before we show MOSTHistory or Cine El Rey, I want to make sure you and I are aligned: if a museum wants a kiosk license, or if Humanities Texas wants to fund a traveling exhibit or one of your other projects (like the dance halls or old Valley packing sheds), how would you like us to structure credit and split the stipends?"*

### 5.3 Concrete Operating Rhythm (Low-Friction Weekly Cadence)
- **One 30-Minute Weekly Sync (Same Day/Time):** Review 1 prioritized batch of questionable addresses, look at new aerial overlays together, and pick the next micro-milestone.
- **Asynchronous Review Queue:** René reviews flagged rows on his own schedule via a clean Google Sheet / interactive map preview; Desi handles all code, raster georeferencing, print prepress, and deployment automation.
- **Written 1-Page Deal Memo Before Any External Proposal Leaves the Building:** Whenever an institution says *"Send us a proposal/quote,"* René and Desi sign off on scope, attribution, and dollar split first, eliminating ambiguity before any money arrives.

---

## 6. Immediate Next 72-Hour Action Checklist

1. **Today (Jan 2):** Verify `slice_01_rgv_and_south_texas.json` (163 RGV & South Texas theaters) and separate René's 91 existing coordinates cleanly from the candidate review queue.
2. **By Jan 4:** Ship interactive Leaflet Walkthrough + GitHub Repo Guide for René with **3 teaser RGV `1939 Aerial vs. 2026 Satellite` views** as a gift-first demonstration of what the studio stack produces.
3. **By Jan 7:** Hold 30-minute Week-1 sync with René: teach the GitHub/Leaflet workflow, walk through the optional review queue etiquette, and confirm his top 2 preferred spin-off atlases from Section 3 for the Q1 90-day expansion pipeline.
