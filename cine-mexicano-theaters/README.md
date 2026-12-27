# Cartografía del Cine Mexicano en EE. UU. (1920–1960)

An interactive historical WebGIS and QGIS collaboration workbench honoring Harlingen film historian **Rogelio Agrasánchez Jr. (1946–2025)**, founder of the **Agrasánchez Film Archive**, inspired by the ~840-theater directory in *Mexican Movies in the United States: A History of the Films, Theaters and Audiences, 1920–1960* (McFarland, 2006) and built for collaborative GIS mapping with **René Ballesteros**.

## Contents

- `index.html`, `styles.css`, `app.js` — Standalone *Época de Oro* editorial Geo-Atlas & QGIS workbench (Archival Dark, Warm Historical Paper, and 2026 Esri World Imagery satellite rooftop inspection at zoom 18–19; URL-synced filters; live browser-only CSV/GeoJSON dropzone; 1-click GeoJSON/CSV/QML downloads).
- `data/theaters_seed.geojson` & `data/theaters_seed.js` — Valid `EPSG:4326` RFC-7946 `FeatureCollection` containing **42 historically documented 1920–1960 U.S. Spanish-language theaters** across the Rio Grande Valley (14), Greater Texas (12), and California, the Southwest, Midwest, and New York (16), using an 18+ field QGIS-ready attribute schema with explicit `geocode_precision` (`ROOFTOP`, `STREET_INTERSECTION`, `DOWNTOWN_CORRIDOR`).
- `data/agrasanchez_qgis_style.qml` — QGIS 3.x Categorized Vector Style XML categorizing `building_status_2026` into four high-contrast cinema symbology classes with Georgia serif labels.

## Quick Start in QGIS 3.x

1. Open QGIS 3.x and drag `data/theaters_seed.geojson` onto the map canvas (`EPSG:4326`).
2. Open **Layer Properties -> Symbology -> Style -> Load Style...** and select `data/agrasanchez_qgis_style.qml`.
3. To merge your local ~100-row CSV or GeoJSON layer directly in the browser, open `index.html` (via a local HTTP server or directly in a browser), switch to the **QGIS Export & Dropzone** tab, drop your file, and download the combined `EPSG:4326` GeoJSON.
