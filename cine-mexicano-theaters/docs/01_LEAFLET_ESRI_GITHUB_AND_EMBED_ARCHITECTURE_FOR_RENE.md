# How This Dashboard Works: Leaflet, Esri Basemaps, GitHub Pages & Website Embedding

**Prepared for:** René Ballesteros
**Project:** *Cartografía del Cine Mexicano en EE. UU. (1920–1960)* (Tribute to Rogelio Agrasánchez Jr.)
**Codebase Reference:** `index.html`, `app.js`, `styles.css`, `publish_github_pages.sh`

Welcome to the hood of the web map, René! Since you already know QGIS (layers, XYZ tile connections, attribute tables, categorized symbology, and GeoJSON), you actually know 90% of how this web dashboard works. Web GIS simply translates those exact same GIS building blocks into HTML, CSS, and JavaScript so anyone can explore your work in a browser with zero software to install.

This guide walks through four pieces of the architecture:
1. How Leaflet loads Esri basemaps for free (with zero API keys).
2. How the sidebar panels, KPI counters, and map markers stay synchronized.
3. How the CSV / GeoJSON drag-and-drop zone runs 100% privately inside your browser.
4. How GitHub Pages hosts the map for `$0/month` forever and lets you embed it into any website with one line of HTML.

---

## 1. How Leaflet Hosts Esri Basemaps for Free (Zero API Key Needed)

In QGIS, when you want satellite imagery or a clean gray reference canvas behind your points, you open the **Browser Panel**, right-click **XYZ Tiles**, and paste a tile server URL containing `{z}/{y}/{x}`.

**Leaflet does the exact same thing in 6 lines of JavaScript.**

In `app.js` (inside `initMap()`), the Esri World Imagery satellite layer is loaded like this:

```javascript
L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
  attribution: "Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics",
  maxZoom: 19,
  maxNativeZoom: 19
})
```

### Why this works without an API key or billing account
- **Slippy Map Tiles (`{z}/{y}/{x}`):** Esri pre-renders the entire planet as a giant pyramid of 256x256 pixel PNG/JPEG squares.
  - `{z}` is the **zoom level** (`z4` shows the whole United States; `z12` shows a city; `z18` and `z19` show individual downtown rooftops, parking lots, and old theater footprints).
  - `{x}` and `{y}` are the **column and row** of the tile grid at that zoom level.
- **On-demand loading:** As you pan or zoom, Leaflet calculates which `{x}` and `{y}` squares fit inside your screen and fetches only those small images directly from `server.arcgisonline.com`.
- **`maxNativeZoom` vs. `maxZoom`:** Notice that Esri's `World_Imagery` serves crisp native imagery all the way down to `z19` (`maxNativeZoom: 19`). For the archival gray basemaps (`World_Dark_Gray_Base` and `World_Light_Gray_Base`), Esri stops rendering native tiles at `z16`, so setting `maxNativeZoom: 16` with `maxZoom: 19` tells Leaflet to smoothly scale the `z16` tiles if a user zooms in closer without showing "Map data not available" blank squares.

### How the Basemap Switcher Swaps Layers
In `app.js`, `tileLayers` defines three named basemap options (just like toggling layer visibility in the QGIS Layers Panel):

1. **`dark` ("Archival Dark"):** Uses `L.layerGroup([...])` to stack two Esri layers together: `Canvas/World_Dark_Gray_Base` on the bottom and `Canvas/World_Dark_Gray_Reference` (street names and borders) on top.
2. **`paper` ("Historical Paper"):** Stacks `Canvas/World_Light_Gray_Base` + `Canvas/World_Light_Gray_Reference` (and CSS applies a subtle warm archival paper tint).
3. **`satellite` ("2026 Satellite"):** Loads `World_Imagery` for rooftop and parking-lot survival verification at `z18`.

When you click a basemap button (or click **"Zoom to 2026 Rooftop Satellite (z18)"** on a theater card), `applyBasemap(key)` loops through `tileLayers`, removes the currently active tile layer from the map, adds the chosen layer, and updates the URL query string (`?basemap=satellite`). You can add a USGS Historic Topo or Carto basemap using the exact same `L.tileLayer(...)` pattern.

---

## 2. How the Dashboard Panels Talk to the Map (The Single-State Filter Pattern)

In desktop QGIS, when you apply a **Provider Feature Filter (Definition Query)** to a layer, the map canvas, the Attribute Table window, and the feature count all update together from one source of truth.

This dashboard uses the exact same pattern in JavaScript, called a **Single-State Architecture**.

```mermaid
flowchart LR
    A["Google Sheet / MexicanTheaters.csv<br/>(or Seed GeoJSON)"] --> B["JSON Feature Array in Memory<br/>(seedFeatures + importedFeatures)"]
    B --> C["Central Filter State Object<br/>(Region, Status, Circuit, Era, Search)"]
    C --> D["refreshView() Engine<br/>(Runs on Every Filter Change)"]
    D --> E1["1. Map Markers Layer<br/>(SVG Pins & Tooltips)"]
    D --> E2["2. Sidebar Directory Cards<br/>(& Active Theater Dossier)"]
    D --> E3["3. Summary KPI Counters<br/>(Header Tally, Legend & 840 Bar)"]
```

### How the pieces stay in sync (`app.js`)
1. **One `state` object holds every active choice:** `state.region`, `state.status`, `state.distributor`, `state.era`, `state.search`, `state.sort`, `state.selectedId`, and `state.basemap`.
2. **One `refreshView()` function drives everything:** Whenever you type in the search box, click a region pill (like *Rio Grande Valley*), or pick a decade (*1940s*), the app updates `state` and calls `refreshView()`.
3. **`refreshView()` recalculates `state.filteredFeatures`** from the combined list (`seedFeatures.concat(importedFeatures)`) and immediately triggers three synchronized updates:
   - **`renderMarkers(filtered)`:** Clears the `markersLayer` group and plots custom SVG markers colored and shaped by `building_status_2026` (plus cyan rings for locally imported rows).
   - **`renderList(filtered)` and `renderDossier()`:** Rebuilds the clickable right-hand theater cards and updates the detailed archival dossier (address, coordinates, distributor, seating, notes, and Street View link).
   - **`renderCounts(combined, filtered)`:** Updates the header tally (`42 / 840 Seeded`), the live counts next to each legend symbol, and the segmented 840-theater progress bar.
4. **URL-Synced Bookmarks:** `writeUrlParams()` writes your active filters and selected theater into the browser address bar (for example, `?region=rgv&basemap=satellite&theater=AG-001`). When you click **"Copy Shareable Link"** and send that URL to a collaborator, `readUrlParams()` reads it on load and opens the exact same filtered view.

---

## 3. How the Browser Drag-and-Drop Zone Works Privately (100% Client-Side)

When you look at the **QGIS Export & Dropzone** tab (`tab-qgis` in `index.html`), it is natural to wonder: *"If I drop my work-in-progress spreadsheet here, is it being uploaded to someone's server?"*

**No. Zero bytes ever leave your computer.**

Here is what happens inside `app.js` when you drag and drop a `.csv` or `.geojson` file onto the dropzone:

1. **Browser `FileReader` API (`handleFileUpload`):** Instead of sending a network `POST` request to a remote server, JavaScript asks your own web browser to read the local file directly into your computer's RAM via `reader.readAsText(file, "UTF-8")`.
2. **Smart Format & Column Auto-Detection:**
   - If the file is `.geojson` / `.json`, `ingestGeoJSONText()` reads the RFC-7946 `FeatureCollection` and normalizes each point (or polygon centroid).
   - If the file is `.csv`, `parseRFC4180CSV()` parses quoted fields and commas (preserving Spanish accents like `á, é, í, ó, ú, ñ`), and `detectColumns()` automatically recognizes common GIS column names (`lat` / `latitude` / `y`, `lon` / `lng` / `longitude` / `x`, `theater_name` / `teatro`, `address`, `city`, `state`, `year_opened`, `owner`, `number_of_seats`, `reference`, etc.).
3. **Instant Merge & Export:** The parsed rows are pushed into `state.importedFeatures` in memory and plotted on the map as cyan-rimmed pins alongside the seeded dataset. From there, you can click **"Download EPSG:4326 GeoJSON"** or **"Download QGIS Attribute Table (.csv)"** to save the merged file straight back to your hard drive for QGIS 3.x.

When you close or refresh the browser tab, those temporary dropped rows disappear from memory, keeping your working drafts completely under your control.

---

## 4. How GitHub Pages + Website Embedding (`<iframe>`) Works (`$0/month` Forever)

Because this entire application is **static** (just HTML, CSS, JavaScript, and CSV/GeoJSON data files, with no database server or backend software required), **GitHub Pages** can host it for free over HTTPS indefinitely.

### Recommended Repository Layout
To support both your research workbench and clean public website embeds from one GitHub repository:

```text
cine-mexicano-theaters/
├── index.html                  # Full research workbench (map + sidebar + QGIS dropzone)
├── embed.html                  # Clean chromeless map view designed for <iframe> embeds
├── app.js                      # Leaflet map, filters, and data loader
├── styles.css                  # Archival styling
├── publish_github_pages.sh     # Validation + 1-command deploy script
└── data/
    ├── MexicanTheaters.csv     # Master attribute table (synced from your spreadsheet)
    ├── theaters_seed.geojson   # Validated EPSG:4326 GeoJSON for QGIS & web
    └── agrasanchez_qgis_style.qml  # Categorized QGIS 3.x symbology file
```

### Why `index.html` vs. `embed.html`?
- **`index.html` (Full Workbench):** Ideal when you open the link directly for research, filtering, rooftop aerial checks, and QGIS exports.
- **`embed.html` (Clean Embed View):** A lightweight companion page pointing to the exact same `data/` files, but with the top masthead and QGIS dropzone hidden so visitors on a museum, blog, or cultural site see a clean, focused interactive map with just the basemap toggle, legend, and theater popups.

### How `git push` Publishes Your Updates
When changes are committed and pushed to the repository's GitHub Pages branch (`gh-pages` or `main` depending on repository Settings > Pages), GitHub automatically serves the folder over a secure `https://` URL within 30 to 60 seconds. In our current setup (`publish_github_pages.sh`), running one command validates the JSON and JavaScript syntax, checks that no local machine paths leaked, copies the web assets, and runs `git push`.

### Embedding in Any Website with a 1-Line `<iframe>`
Once hosted on GitHub Pages, you (or any cultural organization, museum, or article author) can embed the live map in **WordPress, Squarespace, Webflow, Substack, Wix, or plain HTML** by pasting a single `<iframe>` tag:

```html
<iframe
  src="https://YOUR-GITHUB-USERNAME.github.io/cine-mexicano-theaters/embed.html?state=Texas"
  width="100%"
  height="640"
  style="border: 0; border-radius: 8px;"
  loading="lazy"
  title="Cartografía del Cine Mexicano en EE. UU. (1920-1960)"
></iframe>
```

Notice the `?state=Texas` parameter at the end of the URL! Because the map reads URL query parameters, you can embed the **exact same GitHub Pages site** into different pages with different default views:
- `?state=Texas` for a Texas exhibition page
- `?region=rgv&basemap=paper` for a Rio Grande Valley feature story
- `?state=CA` for a Los Angeles & California cinema essay

### Collaborating Together via Shared GitHub Repo + Google Sheet
You mentioned wanting to keep working on the spreadsheet separately before next steps, and that fits cleanly into a shared workflow:

1. **You stay in your comfort zone:** Keep editing your master Google Sheet (`1ZUWnV5_WXDz7H2AvTzItRv--IEBofRTNaRHl0QRZmP0`) or `MexicanTheaters.csv` as you verify theaters.
2. **Two easy ways to update the live map:**
   - **Option A (Direct CSV commit on GitHub):** Export `MexicanTheaters.csv`, replace `data/MexicanTheaters.csv` in our shared GitHub repository (using GitHub Desktop or uploading right in the GitHub browser UI), and every live embed updates within 60 seconds.
   - **Option B (Automated Google Sheet Sync):** Publish or share a read-only CSV export link from your Google Sheet (`.../export?format=csv`). A tiny scheduled GitHub Action can automatically pull fresh rows from your sheet into `data/MexicanTheaters.csv` and rebuild the GeoJSON, meaning **you only ever edit the spreadsheet and the live GitHub Pages map stays current automatically.**

Whenever you are ready, we can stand up the dedicated shared repository, wire up `embed.html`, and connect your spreadsheet workflow so every verified theater you add goes live automatically.
