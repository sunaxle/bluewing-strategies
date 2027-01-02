# Cartografía del Cine Mexicano en EE. UU. (1920 to 1960) · Atlas v2.0 (872 Theaters)

An interactive historical WebGIS, website-embeddable `<iframe>` release, and QGIS 3.x collaboration workbench honoring Harlingen film historian **Rogelio Agrasánchez Jr. (1946 to 2025)**, founder of the **Agrasánchez Film Archive**, mapping all **872 U.S. Spanish-language exhibition venues across 26 states** from *Mexican Movies in the United States: A History of the Films, Theaters and Audiences, 1920 to 1960* (McFarland, 2006) in partnership with **René Ballesteros**.

## Live Entry Points

- **`index.html` (`Full 872-Theater WebGIS & QGIS Workbench`):** 60-FPS Leaflet Canvas Geo-Atlas across all 26 U.S. states (`462` in Texas, `107` in California, `90` in New Mexico, `71` in Colorado, `41` in Arizona, `31` in New York, plus `40` Drive-In clearings), preserving René's `91` hand-verified pins untouched alongside tiered street/storefront corroborations, 1-click `z19` Esri World Imagery rooftop inspection, Street View, Cinema Treasures, Library of Congress Sanborn Maps, and client-side CSV/GeoJSON drag-and-drop merging.
- **`embed.html` (`Chromeless Website Embed Release`):** Drop-in responsive `<iframe src=".../embed.html?state=Texas">` map release supporting URL query filters (`?state=`, `?region=rgv`, `?basemap=satellite|paper|topo|dark`, `?tier=RENE_VERIFIED|DRIVE_IN|GHOST_MINING`).
- **`studio-command-center.html` (`Studio Command Center & Embed Builder`):** Live HTML `<iframe>` embed configurator, 7-front specialist research dossiers, 6 spin-off Borderlands historical GIS project blueprints, and 1-month to 1-year roadmap.

## Datasets & QGIS Layers (`data/`)

- `data/theaters_872_master.geojson` & `data/theaters_872_master.js` — Complete `EPSG:4326` RFC-7946 `FeatureCollection` of all **872 theaters** with explicit `precision_tier` (`RENE_VERIFIED`, `AI_STOREFRONT_CORROBORATED`, `STREET_ADDRESS_GEOCODED`, `GHOST_OR_MINING_TOWN_SITE`, `TOWN_MAIN_ST_BASELINE`).
- `data/MexicanTheaters_872_Enriched_QGIS.csv` — Preserves René's exact 11 spreadsheet columns (`state, city, theater_name, address, owner, number_of_seats, seats_or_cars, showing_mexican_films_since, latitude, longitude, reference`) untouched in columns 1 to 11, appending non-destructive candidate coordinates, addresses, references, and notes in columns 12 to 17.
- `data/agrasanchez_qgis_style.qml` — QGIS 3.x Categorized Vector Style XML.

## Specialist Research & Architecture Dossiers (`docs/`)

1. `docs/01_LEAFLET_ESRI_GITHUB_AND_EMBED_ARCHITECTURE_FOR_RENE.md` — QGIS-to-Leaflet, free Esri XYZ basemaps, GitHub Pages hosting, `<iframe>` website embeds, and live Google Sheet sync guide.
2. `docs/02_ONE_MONTH_AND_ONE_YEAR_MASTERPLAN_AND_REVENUE_PLAYBOOK.md` — 30-day sprint, 12-month Borderlands Historical GIS Studio roadmap, 6 spin-off atlases, and 7 grant and commercial revenue streams.
3. `docs/03_RGV_AND_SOUTH_TEXAS_TEATROS_FIELD_DOSSIER.md` — 163 RGV and South Texas theaters, Miguel Benítez circuit, and historical aerial targets.
4. `docs/04_CALIFORNIA_NYC_CHICAGO_AND_MIGRANT_CORRIDORS_DOSSIER.md` — Frank Fouce LA palaces, Guadalupe Royal Theater, NYC Spanish Harlem, Chicago Pilsen, and sugar-beet migrant circuits.
5. `docs/05_VANISHED_GHOST_TOWNS_MINING_CAMPS_AND_RENAMED_STREETS_ATLAS.md` — Open-pit-swallowed mining towns (`Santa Rita NM`, `Bingham Canyon UT`, `Sonora AZ`), demolished coal camps, and pre-911 street-renumbering forensics.
6. `docs/06_GREATER_TEXAS_CIRCUITS_AND_40_DRIVE_INS_DOSSIER.md` — San Antonio, El Paso, Houston, Dallas, Austin, West Texas cotton circuits, *carpas*, and all 40 Spanish-language Drive-In clearings.
7. `docs/07_RENE_10X_CORROBORATION_WORKFLOW_PLAYBOOK.md` — High-speed QGIS + Sanborn + USGS 1:24,000 HTMC corroboration workflow.
8. `docs/08_rgv_historic_teatros_aerial_vs_2026_satellite_proof.png` — Retina forensic proof plate (`Cine El Rey`, `Fiesta Drive-In` 1972 speaker-ramp fossil, and `Teatro Juárez` `"222 E. Harriman"` solved on the `1963` USGS Edinburg quadrangle).
