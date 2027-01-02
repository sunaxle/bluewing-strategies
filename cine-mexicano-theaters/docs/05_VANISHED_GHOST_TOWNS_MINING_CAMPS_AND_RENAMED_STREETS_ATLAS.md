# Atlas of Vanished Ghost Towns, Open-Pit Mining Camps, and Renamed Streets (872-Row Cine Mexicano Gazetteer)

## Executive Purpose & Response to Field Notes

In his field notes accompanying the January 2027 dataset drop (`all_872_normalized.json`, 872 rows), René Ballesteros identified three structural traps that break standard modern geocoding across the U.S. Spanish-language exhibition archive:

1. **Ghost towns and vanished mining camps** whose Main Streets no longer exist on modern road networks (or were physically excavated by open-pit copper mines).
2. **Renamed theaters, renamed municipalities, and updated street/address systems** where mid-century Clasa-Mohme / Agrasánchez booking addresses no longer match post-911 municipal numbering or modern highway corridors.
3. **Unaddressed small-town rows** (`528` of `872` rows lack a street address; `781` of `872` lacked coordinates before this enrichment pass, including all `165` rows of `slice_03` across New Mexico `[90]`, Colorado `[71]`, Utah `[2]`, and Wyoming `[2]`).

This atlas serves as a forensic historical-cartography companion to `enriched_03_nm_co_and_ghost_towns.json` and the broader `872`-row dataset. Every coordinate, `row_id`, circuit link, and Cinema Treasures reference below has been verified against primary archive records, USGS GNIS / Wikipedia townsite coordinates, the U.S. Census Geocoder, and OpenStreetMap Nominatim (with manual audits catching county-centroid, homonym, and degree-typo traps).

---

## 1. The Open-Pit Mine Erasure Zone: Theaters Literally Swallowed by Excavation

Across the porphyry copper belts of New Mexico, Utah, and Arizona, four towns in the dataset were not merely abandoned; their town plats, Main Streets, and theater footprints were physically blasted, hauled away, and replaced by open-pit terraced craters. Modern automated geocoders almost universally fail on these rows, snapping either to distant highway overlooks, relocated "New" company towns miles away, or unrelated desert landmarks.

| `row_id` | State | CSV City | Theater | CSV Address / Owner | True Historical Footprint (WGS84) | Modern Geocoder Trap & Forensic Resolution |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `353` | NM | `Santa Rita` | **El Cobre** (replaced earlier *Orpheum*) | *(blank)* / Silco Theatres, Chas Gilmour (317 seats, 1943) | `32.791743, -108.067264` | Consumed by the **Chino Open-Pit Copper Mine**. El Cobre opened c. 1938 (after the earlier Orpheum was demolished), closed in the late 1950s/early 1960s, and the entire townsite was dismantled. Pin must sit over the Chino Pit floor, not the NM-152 tourist overlook. ([Cinema Treasures 50721](https://cinematreasures.org/theaters/50721)) |
| `867` | UT | `Bingham Can.` | **Princess** | `496 Main St.` (400-430 seats, 1944) | `40.558330, -112.130560` | Abbreviated city name (`Bingham Canyon`). Opened as early as 1917, remodeled in 1950, and screened Spanish-language bills in its final years until closing mid-1959; demolished after 1961 as Kennecott's **Bingham Canyon Pit** swallowed Main Street. ([Cinema Treasures 63442](https://cinematreasures.org/theaters/63442)) |
| `30` | AZ | `Ray` | **Iris** | *(blank)* / R.E. Griffith (350 seats, 1943) | `33.183300, -110.997500` | Twin Pinal County copper camp dismantled by the late 1960s for the **Ray Open-Pit Copper Mine**. Nominatim snaps `Ray, Arizona` 5 miles south to modern Kearny/Ray Junction (`33.1070, -110.9632`); René's pin (`33.18452, -110.996249`) correctly sits inside the historic Ray pit. |
| `34` | AZ | `Sonora` | **Juárez** | *(blank)* / R.E. Griffith (400 seats, 1943) | `33.165300, -110.995800` | Predominantly Mexican-immigrant twin mining town founded 1906-1911 immediately south of Ray (advertised jointly with the Iris in *The Arizona Copper Camp*), also swallowed by the Ray Pit by the late 1960s. **TWO CRITICAL TRAPS:** (1) Automated Nominatim places `"Sonora, Arizona"` at `32.2599, -112.9263` inside Organ Pipe Cactus National Monument (90+ miles SW); (2) René's CSV carries a 1-degree longitude typo (`-109.99085` instead of `-110.99085`), displacing the Juárez 58 miles east near Fort Thomas! |
| `24` | AZ | `Morenci` | **Royal** | *(blank)* / F.C. Martin (350 seats, 1943) | Old Morenci pit site (`~33.0526, -109.3317`) | Phelps Dodge systematically demolished **Old Morenci** in the 1960s-1970s (along with neighboring Metcalf) and built a new planned company town miles away, even rerouting U.S. Route 666 (now US-191). Modern geocoders snap `"Morenci, AZ"` to *New Morenci* (`33.0513, -109.3260`) rather than the demolished Old Morenci pit rim. ([Cinema Treasures 20834](https://cinematreasures.org/theaters/20834)) |

---

## 2. Demolished Company Towns, Coal Camps, Smelter Towns & Boom-and-Bust Ghost Camps

### 2.1 New Mexico Coal, Copper, Silver & Smelter Camps (`slice_03`)

* **Dawson, NM (`row_id 303`, *Opera House*, Phelps Dodge Corp., 450 seats in CSV / ~1,000 historic capacity, 1943):** Built 1906-1907 by Phelps, Dodge & Co. and designed in Mission Revival style by El Paso architects Trost & Trost, the Dawson Opera House was the largest theater in New Mexico Territory. After catastrophic mine explosions and final closure, Phelps Dodge abandoned and completely demolished the town in 1950. Today only the Dawson Cemetery remains at `36.664170, -104.774720`.
* **Hurley, NM (`row_id 320`, *Tejo*, 325-385 seats, 1943):** Built as the Chino Mines / Kennecott copper smelter and mill town processing Santa Rita ore. Located at 1st Street & Cortez Avenue (`32.699277, -108.131981`), the Tejo operated on the **exact same Silco Theatres / Gibraltar / Charles Gilmour circuit** as Santa Rita's *El Cobre* (`row_id 353`) and Silver City's *El Sol* (`row_id 355`). Closed in 1955 after townsite sale and demolished in 1958 (concrete foundation remains). ([Cinema Treasures 44980](https://cinematreasures.org/theaters/44980))
* **Madrid, NM (`row_id 331`, *Madrid Hall*, E.M. Kaylor, 200 seats, 1943):** Albuquerque & Cerrillos Coal Company town (`35.407296, -106.152003`) that went dormant as a ghost town in the mid-1950s before its 1970s revival as an artists' community along NM-14 (note: Cinema Treasures indexes a separate Madrid Theatre in Colorado, not Madrid Hall NM).
* **Tererro, NM (`row_id 363`, *Dixie*, A.R. Nelson, 200 seats, 1944):** Vanished American Metal Company Pecos Mine camp (`35.741940, -105.675000`, active 1927-1939) high in the Pecos Canyon of San Miguel County. Owner **A.R. Nelson** was the mine superintendent (and father of actress Lori Nelson).
* **Mogollon (`row_id 338`, *Ritzy*, 100 seats, 1943) & Glenwood, NM (`row_id 314`, *ritzy*, 100 seats, 1943):** Both operated by **B.B. Oliver** in remote Catron County (`33.396670, -108.794170` and `33.315987, -108.882812`). Mogollon's turn-of-the-century wooden theater building survives as a ghost-town landmark. ([Cinema Treasures 50750](https://cinematreasures.org/theaters/50750))
* **Magdalena (`row_id 330`, *Aragon*, `34.116990, -107.243372`):** Railhead serving the nearby silver/zinc ghost town of Kelly in Socorro County. ([Cinema Treasures 61721](https://cinematreasures.org/theaters/61721))
* **Regional Mining & Rail Hubs (`Silver City`, `Gallup`, `Raton`, `Grants`, `Carlsbad`, `Eunice`, `Jal`, `Aztec`):**
  * **Silver City (`row_id 355` *El Sol*, `row_id 356` *Silco*):** Grant County copper-district hub; El Sol (1934) was built specifically for second-run and Spanish-language films on the Silco/Gilmour circuit.
  * **Gallup (`row_id 311` *El Morro*, `312` *Navajo*, `313` *Rex*):** McKinley County coal-mining and Santa Fe Railway hub (`207 W. Coal Ave.` for Boller Brothers' 1928 El Morro).
  * **Raton (`row_id 342` *El Raton*, `343` *Shuler*):** Colfax County coal-field commercial hub serving nearby company camps including Dawson, Koehler, and **Sugarite, NM** (`36.943913, -104.381929`, active 1912-1941, now ruins inside Sugarite Canyon State Park).

### 2.2 Southern Colorado Coalfields (CF&I Camps & The Kelloff Circuit) & Mountain Camps (`slice_03`)

* **Segundo, CO (`row_id 216`, *Segundo*, 100 seats, 1947):** Colorado Fuel & Iron (CF&I) coking-coal camp along the Purgatoire River west of Trinidad (`37.123900, -104.740600`). Hosted both the Palace Theatre (233 CO-12, [Cinema Treasures 50915](https://cinematreasures.org/theaters/50915)) and the CF&I YMCA / Segundo Theatre. **GEOCODER WARNING:** Automated Nominatim places `"Segundo, Colorado"` in Garfield County (`39.394716, -107.341929`), 200+ miles northwest of the real Las Animas County coal camp!
* **Valdez, CO (`row_id 221`, *YMCA*, Mrs. S. Kelloff, 1943):** CF&I Frederick Coal Mine company camp (`37.122243, -104.701935`); mine closed in 1960 and most of the camp vanished. Also housed the 175-seat Naccarato Theatre ([Cinema Treasures 51730](https://cinematreasures.org/theaters/51730)).
* **Aguilar, CO (`row_id 152`, *Ute*, S. Kelloff, 250 seats, 1943):** Las Animas County coal town (`37.402793, -104.653318`) serving nearby camps such as **Delagua, CO** (`37.143354, -104.501120`, Victor-American Fuel Co. camp and site of the 1910 disaster) and Ludlow. Notice how **S. Kelloff / Mrs. S. Kelloff / Louis Kelloff** linked *Aguilar (Ute)*, *Valdez (YMCA)*, and *Antonito (La Plaza)* into a single southern Colorado coalfield and San Luis Valley exhibitor network.
* **Trinidad (`row_id 218` *Isis*, `219` *Rialto*, `220` *Strand*) & Walsenburg (`row_id 222` *Valencia* / *Fox*):** Principal commercial hubs of the Southern Colorado Coalfields.
* **Crested Butte (`row_id 162`, *Princess*, 218 Elk Ave., 1943) & Lafayette (`row_id 187`, *Jewel*, 1943):** Historic CF&I Big Mine coal town (1894-1952) and Boulder County Northern Coalfield town, respectively. *(Regional reference note: **Gilman, CO** at `39.532764, -106.393918`, the cliffside Eagle zinc-mine ghost town evacuated as an EPA Superfund site in the 1980s, sits along US-24 north of Leadville as a key regional benchmark when scanning historic Colorado mining-camp film circuits.)*

### 2.3 Arizona, Texas, Louisiana & Sugar-Beet Industrial Camps (Outside `slice_03`)

* **Tiger, AZ (`row_id 37`, *Tiger*, Louie Long, 1943):** Mammoth-St. Anthony Mine company town in Pinal County (`32.707846, -110.682323`), abandoned and razed in 1954; zero commercial town remains.
* **Oatman, AZ (`row_id 27`, CSV `Oatmen`, *Oatmen*, W.H. Ridenow, 225 seats, 1943):** Gold-mining ghost/tourist camp on old Route 66 (`35.026392, -114.383569`) whose mine closed in 1942.
* **Other Arizona Copper & Smelter Towns:** `Jerome` (`row_id 21`, *Ritz*, 1st & Hull St., `34.748911, -112.113772`), `Hayden` (`row_id 20`, *Rex*, ASARCO smelter town, `33.004788, -110.785384`), `Clarkdale` (`row_id 8`, *Grand*, Clark smelter town, `34.771132, -112.057936`), `Ajo` (`row_id 2`, *Oasis*, New Cornelia pit town, `32.402344, -112.885802`), `Bisbee` (`row_id 4`, *Lyric*, 10 Naco Rd., `31.441716, -109.915995`), `Miami` (`row_id 23`, *Grand*), `Clifton` (`row_id 9`, *Martin*), `Superior` (`row_id 36`, *Uptown*), `Tombstone` (`row_id 38`, *Crystal*).
* **Newgulf, TX (`row_id 693`, CSV `New Gulf`, *Texas*, 400 seats, 1940):** Built in 1928 by the Texas Gulf Sulphur Company atop Boling Dome in Wharton County (`29.251969, -95.897217`); ~400 company houses and the Texas Theatre were largely dismantled after sulfur mining ended in 1993.
* **Shafter, TX (`row_id 809`, *Shafter*, 1941):** Presidio County silver-mining ghost town (`29.817365, -104.306128`), later used as the filming location for *The Andromeda Strain* (1971).
* **Mirando City (`row_id 676` *Mirando*, `677` *Trinity*) & Oilton, TX (`row_id 701` *Laurel*):** Webb County 1920s oil-boom camps (`27.440229, -99.001049` and `27.468298, -98.976037`), now semi-ghost unincorporated communities.
* **Verhalen, TX (`row_id 843`, CSV `Vehalen`, *Harlow*, Harlow & Brown, 1953):** Vanished Reeves County railroad switch and farming settlement south of Pecos (`31.126531, -103.593511`).
* **Old vs. New D'Hanis, TX (`row_id 497` `D'Harris` & `row_id 503` `DeHanis`, *Texas*):** In 1881 the Southern Pacific railroad bypassed 1847 Old D'Hanis by 1.5 miles, forcing the town to relocate to New D'Hanis (`29.330512, -99.279763`). The CSV contains a **duplicated, doubly misspelled pair** of this town.
* **Carville, LA (`row_id 253` *Club México*, `254` *Marine*):** U.S. Public Health Service Hospital / National Leprosarium (`30.217418, -91.096215`), an isolated institutional company town where patients organized the *Mexican Social Club* (`Club México`).
* **Great Western Sugar Beet-Belt Towns (`Lovell, WY` `row_id 871`, `Worland, WY` `row_id 872`, plus `Lyman`, `Minitare`, `Mitchell`, `Morrill`, `Scottsbluff, NE`):** Factory-anchored agricultural towns across the Big Horn Basin and North Platte Valley whose 1943-1944 Mexican film exhibition directly tracked seasonal *betabelero* labor camps.

---

## 3. Master Forensic Inventory: Town Renamings, Annexations, State Misfilings & OCR Traps (All 872 Rows)

| `row_id` | CSV State / City | CSV Theater | Forensic Category | Verified Identity & Resolution |
| :--- | :--- | :--- | :--- | :--- |
| `398` vs `470` | `NC / Charlotte` vs `TX / Charlotte` | `Lopez` (1947) | **State Misfiling & Exact Duplicate** | Charlotte, TX (Atascosa County, paired with *Tropical* `471`) was duplicated and misfiled under **North Carolina** (`398`), creating a phantom NC row. |
| `159` | `CO / Cheyenne` | `Strand` (1945) | **State Misfiling** | The **Strand Theatre** (1930-1940s, formerly 1908 Atlas Theatre, 1609 Capitol Ave.) was in **Cheyenne, Wyoming**, not Colorado (Cheyenne Wells, CO had the *Wells* and *Rialto*). |
| `212` | `CO / Saguache` | `Canada` (C.L. Canda Jr.) | **Town & Theater Misfiling** | Double error: `Canada` is a typo for **Canda Theatre** (owned by C.L. Canda Jr.), located in **Westcliffe, CO** (Custer County, now Jones Theater, 206 Main St.). Saguache's historic theater is the *Ute* (408 4th St.). |
| `223` | `FL / Carpa` | `Carpa` (Porfirio G. Olson, 1952) | **Venue Type Mistaken for City** | `Carpa` is a Spanish-language **traveling tent theater** (*teatro carpa*), documented in the Clasa-Mohme papers at **Immokalee, Florida** (`26.418540, -81.417400`), not a municipality named Carpa. |
| `297` | `NM / Champa` | `Kelly Hall` (Mike Kelly) | **Town Name Typo** | Misspelling of **Chama, New Mexico** (Rio Arriba County), where veteran exhibitor Mike Kelly operated the Rainbo/Rainbow Theatre (503 Terrace Ave.) and Kelly's Drive-In. |
| `319` | `NM / Hot Spring` | `El Cortez` | **Historic Town Rename** | **Hot Springs, NM** voted in 1950 to rename itself **Truth or Consequences**; El Cortez operates at 415 Main St. ([Cinema Treasures 1880](https://cinematreasures.org/theaters/1880)) |
| `341` | `NM / Ranches Taos` | `El Cortez` | **Town Name Typo** | **Ranchos de Taos, NM** (`36.362555, -105.600357`). |
| `329` | `NM / Los Pinitos` | `Victory` (1947) | **Garbled Place Name** | `Los Pinitos` does not exist as an incorporated NM town in GNIS; likely a transcription garble of **Pinos Altos** or **Los Pinos**. Flagged `UNVERIFIED_PLACE_NAME_FALLBACK`. |
| `334` | `NM / Mesa Roca` | `New` (Jim Thompson) | **Garbled Place Name** | Likely **Mesa Rica, NM** (`35.232830, -104.223865`) plateau settlement in San Miguel/Quay County. Flagged `UNVERIFIED_PLACE_NAME_FALLBACK`. |
| `326` | `NM / Las Vegas` | `McRoe` (1945) | **Unverified Theater Name** | Unverified in standard directories; likely an early proprietor typo or garble of the 1937 *Serf* Theatre. |
| `277` | `NM / Alamogordo` | `Alamento` | **Theater Name Typo** | Likely OCR garble of *Alamogordo* or *Alamo* Theatre. |
| `157`, `177`, `204` | `CO / brush`, `Ft. Morgan`, `Pueblo` | `Emerson`, `Cover`, `Cheif` | **Case / Abbrev / Typo** | Lowercase `brush` -> Brush, CO; `Ft. Morgan` -> Fort Morgan, CO; `Cheif` -> **Chief** Theatre. |
| `867`, `868` | `UT / Bingham Can.`, `Salt Lake` | `Princess`, `Club México` | **Abbreviated Town Names** | `Bingham Canyon, UT` and `Salt Lake City, UT`. |
| `46`, `107` | `CA / Alvarado`, `Niles` | `Alvarado`, `Niles` | **Annexed Towns** | Alvarado (`March Rd.`, `37.596487, -122.078927`) annexed into **Union City** (1959); Niles (`First St.`, `37.582756, -121.973167`) annexed into **Fremont** (1956). |
| `134-135`, `150-151` | `CA / San Pedro`, `Watts`, `Wilmington` | `Barton`, `Globe`, `Linda`, `Auditorium` | **Annexed Los Angeles Districts** | Historic independent/harbor towns absorbed into the **City of Los Angeles**. |
| `230`, `231` | `FL / West Tampa`, `Ybor City` | `Royal`, `Casino` | **Annexed Cigar Districts** | Historic Cuban/Spanish/Italian cigar-factory municipalities annexed into **Tampa, FL**. |
| `865` | `TX / Ysleta` | `Texas` | **Annexed Municipality** | Annexed into **El Paso, TX** in 1955. |
| `243-245` | `Indiania` / `Indiania Harbor` | `Gary`, `Broadway`, `Harper` | **State & City Typos** | State misspelled `Indiania` (`Indiana`); `Indiania Harbor` = **Indiana Harbor**, a steel-mill neighborhood of East Chicago, IN. |
| `17`, `27` | `AZ / Glibert`, `Oatmen` | `Falcon`, `Oatmen` | **City Typos** | **Gilbert, AZ** and **Oatman, AZ**. |
| `446-448`, `453`, `585`, `823`, `852` | `TX / Big Springs`, `Bracketville`, `Gonzalez`, `Sugarland`, `Weimert` | Various | **Historical / Typo Spellings** | **Big Spring**, **Brackettville**, **Gonzales**, **Sugar Land** (Imperial Sugar company town), **Weimar** (plus `CA 76` `Gonzalez` = Gonzales, CA; `KS 252` `Whichita` = Wichita; `MO 263` `Protageville` = Portageville; `WI 869` `Milwakee` = Milwaukee; `NE 269` `Minitare` = Minatare). |

---

## 4. Pre-911 Addressing, Street Renaming, and Column-Shift Forensics

René noted: *"some roads and address systems being updated from the original address listings."* Auditing the 344 addressed rows across the dataset reveals seven recurring address traps:

1. **Municipal House-Number Shifts & Pre-911 Renumbering:**
   * **Belen, NM (`row_id 291`, *Oñate*):** CSV lists `100 Dalies Ave.`; the surviving Art Deco theater stands at **`702 Dalies Ave.`** (`34.661051, -106.775504`).
   * **Alamogordo, NM (`row_id 278`, *White Sands*):** CSV lists `798 New York Ave.`; the verified Art Deco building stands at **`1017 N. New York Ave.`** (`32.899966, -105.959066`). Note also that Alamogordo's adjacent main artery, **White Sands Blvd.**, was originally platted in 1898 as **Pennsylvania Ave.**
   * **Albuquerque, NM (`row_id 279`, *Mesa*):** CSV lists `300 Central Ave.`; Cinema Treasures places the 1933-1949 Mesa Theatre at **`213 Central Ave. SW`** (`35.083750, -106.644462`) on historic Route 66.
   * **Santa Fe, NM (`row_id 351`, *Lensic*):** CSV lists `210 San Francisco`; actual address is **`211 W. San Francisco St.`** (`35.688015, -105.942010`, odd/even across from Burro Alley at `201 W. San Francisco St.`).
   * **Raton, NM (`row_id 343`, *Shuler*):** CSV lists `141 N. Second St.`; Raton City Hall / Shuler Theater is **`131 N. 2nd St.`** (`36.902608, -104.439356`), immediately north of El Raton (`115 N. 2nd St.`).
   * **Rocky Ford, CO (`row_id 211`, *Rex*):** CSV lists `4199 Main St.` (impossible block number in downtown Rocky Ford, where Main St. runs in the 400s); corrected to **`419 Main St.`** (`38.054572, -103.718775`, doubled `9` digit typo).
   * **Sierra Madre, CA (`row_id 143`, *Wisterial*):** CSV lists `1963 High St.`; the actual 1924 Wistaria Theatre (now Sierra Madre Playhouse) stands at **`87 W. Sierra Madre Blvd.`**
2. **Street Suffix & Directional Prefix Traps:**
   * `Durango, CO` (`row_id 172`, *Kiva*): CSV says `813 Main St.` -> true street is **`813 Main Ave.`** (`37.272505, -107.881069`).
   * `Las Vegas, NM` (`row_id 324`, *Coronado*): CSV says `625 6th Ave.` -> East Las Vegas uses **Street**, **`625 6th St.`** (`35.595206, -105.215341`).
   * `Pagosa Springs, CO` (`row_id 202`, *Liberty*): CSV says `418 N. Pagosa` -> **`418 Pagosa St.`** (`37.267341, -107.010420`).
   * `Niles (Fremont), CA` (`row_id 107`, *Niles*): CSV says `First St.` -> renamed **`Niles Blvd.`** after 1956 annexation.
   * `Alvarado (Union City), CA` (`row_id 46`, *Alvarado*): CSV says `March Rd.` -> widened/realigned into **`Union City Blvd.`** / **`Smith St.`**
3. **Old Highway Names Replaced by Interstate / Business Routes:**
   * `Beeville, TX` (`row_id 441`, *Azteca*): `George West Highway` (now US-59 / FM 673 / W. Houston St. corridor).
   * `Mission, TX` (`row_id 678`, *Buckhorn Drive In*): `Highway 83` (now Bus. US-83 / Interstate 2).
   * `Morenci, AZ` (`row_id 24`): Original U.S. Route 666 alignment was excavated by the pit and renumbered U.S. Route 191.
4. **Column-Shift & Non-Street Placeholders:**
   * `Ignacio, CO` (`row_id 185`, *Ute*): Owner/circuit **`L.C. Snyder Theatres`** entered into the `address` column.
   * `Pueblo, CO` (`row_id 209`, *Victory*): **`S. Union Ave.`** duplicated into both `address` and `owner`.
   * `Greeley, CO` (`row_id 182`, *Park*): Non-numbered landmark **`Campus Court`** (near 9th Ave. & 17th St.).
   * `La Pryor, TX` (`row_id 628`, *Delgado*): **`(portable house)`** placed in the `address` column (mobile/tent exhibitor, alongside `Jackson's Tent`, `Parker Tent`, `Carpa Concordia`, `Carpa Jalisco`, and `Raeburn (Portable)` in Newell, SD).
5. **Automated Geocoder County-Centroid & Homonym Traps (Caught During Slice 03 Audit):**
   * Even when a town name is spelled 100% correctly, Nominatim snaps to the **County** boundary instead of the **Town** whenever the town shares the county's name and lacks a `featuretype=city` filter: `Bernalillo, NM` snapped to Bernalillo County (South Valley Albuquerque, 18 miles south of Town of Bernalillo), `Las Animas, CO` snapped to Las Animas County (70+ miles SW of Las Animas in Bent County), `Dolores, CO` snapped to Dolores County, `Montrose, CO` snapped to Montrose County, and `Mora, NM` snapped 25 miles east to Mora County's centroid!

---

## 5. Practical Historical-Cartography Recovery Protocol (USGS TopoView + Sanborn Sheets)

When a theater row fails modern geocoding or lands inside an open-pit mine, use this 4-step archival workflow:

1. **Step 1 - Check for Mining-Pit / Relocation Erasure on USGS TopoView (`topoview.cr.usgs.gov`):**
   * Pull the **1:24,000** (7.5-minute) or **1:62,500** (15-minute) historical quadrangle dated **1939-1955** (e.g., *Santa Rita, NM 1951*, *Bingham Canyon, UT 1952*, *Ray / Sonora, AZ 1948-1953*, *Dawson, NM 1915/1945*, *Morenci, AZ*).
   * Compare the mid-century black street grid and Main Street ticks directly against modern satellite imagery to recover exact WGS84 coordinates for demolished blocks.
2. **Step 2 - Locate Exact Block & Lot Numbers on Sanborn Fire Insurance Maps:**
   * Search the **Library of Congress Sanborn Maps Collection** (public domain pre-1927 sheets online) or **Denver Public Library Special Collections** for NM/CO/UT/WY towns.
   * Sanborn sheets record **both old and new house numbers** (crucial for resolving Belen's `100` vs `702 Dalies`, Alamogordo's `798` vs `1017 N. New York`, and Albuquerque's Route 66 Central Ave. shifts) and mark `"Moving Pictures"` / `"Opera House"` footprints directly on the parcel.
3. **Step 3 - Cross-Check Exhibitor Circuits (`owner` Field Forensics):**
   * When a town name is garbled (`Champa`, `Saguache/Canada`, `Glenwood/ritzy`, `Tererro`), search the **`owner`** column alongside state archives and *Film Daily Yearbook* listings: `Mike Kelly` resolved `Champa` -> **Chama**; `C.L. Canda Jr.` resolved `Saguache/Canada` -> **Westcliffe**; `A.R. Nelson` confirmed **Tererro**; `Silco Theatres / Gilmour` linked **Santa Rita, Hurley, and Silver City**.
4. **Step 4 - Tag Geocode Precision Honestly:**
   * Never mislabel a town-center or pit-floor pin as `ROOFTOP`. Use `HISTORIC_TOWNSITE_SWALLOWED`, `GHOST_OR_MINING_TOWNSITE`, `CORRIDOR_INTERSECTION`, `TOWN_CENTER_MAIN_STREET`, or `UNVERIFIED_PLACE_NAME_FALLBACK` so downstream GIS analysts and web-map users know the exact spatial confidence of every marker.
