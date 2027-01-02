# Dossier 04: California, NYC Spanish Harlem, Chicago, and Migrant Corridor Theaters (Slices 02 & 05)

**Scope:** Corroboration, disambiguation, and precision geocoding of **174 historic Spanish-language and Mexican-cinema exhibition venues** spanning **80 previously ungeocoded California theaters** (starting at Row 72, El Centro, immediately after the Row 71 Dinuba cutoff) and **94 national corridor theaters across 17 Midwest, East Coast, Gulf, and Plains states** (`slice_05_ny_chicago_midwest_east.json`).

**Outputs Produced:**
- Enriched dataset (174 records keyed by `row_id`): [enriched_02_ca_and_05_national.json](../swarm_workspace/enriched_02_ca_and_05_national.json)
- Reference seed audited for discrepancies: [theaters_seed.geojson](../data/theaters_seed.geojson)

---

## 1. Executive Summary & Corroboration Metrics

| Metric | Slice 02 (California) | Slice 05 (National) | Combined Total |
|---|---:|---:|---:|
| **Total Theater Rows Processed** | 80 | 94 | **174** |
| **Successfully Geocoded** | 80 (100.0%) | 93 (98.9%) | **173 (99.4%)** |
| **Legitimately Unlocatable (Mobile Tent)** | 0 | 1 (`Carpa`, FL, Row 223) | **1 (0.6%)** |
| **Verified Cinema Treasures URLs** | 60 (75.0%) | 67 (71.3%) | **127 (73.0%)** |
| **Rooftop / Parcel Precision (`ROOFTOP_*`)** | 64 | 78 | **142 (81.6%)** |
| **Street Corridor / Intersection / Downtown** | 4 | 4 | **8 (4.6%)** |
| **City Center / Institutional Site** | 12 | 11 | **23 (13.2%)** |

### Precision & State Coverage Breakdown
- **Geocode Precision Distribution (`174` rows):** `ROOFTOP_CT` (125), `CITY_CENTER` (24), `ROOFTOP_EXACT` (10), `ROOFTOP_HISTORIC` (7), `STREET_CORRIDOR` (3), `INSTITUTIONAL_SITE` (2), `CITY_DOWNTOWN` (1), `BOROUGH_CORRIDOR` (1), `STATE_UNLOCATABLE` (1).
- **State Counts in Slice 05 (`94` rows):** New York (31), Nebraska (12), Illinois (11), Florida (9), Kansas (6), Michigan (5), Indiana (3), Louisiana (3), Missouri (3), Ohio (3), Wisconsin (2), Iowa (1), Minnesota (1), North Carolina (1), Oklahoma (1), South Dakota (1), Tennessee (1).

---

## 2. Structural Geography: Coastal Urban Palaces vs. Agricultural & Industrial Migrant Circuits

Comparing capacity, ownership concentration, and start-year clustering across Slices 02 and 05 reveals a sharp structural divide between **coastal metropolitan circuits** and **inland agricultural / industrial migrant circuits**:

1. **Metropolitan Grand Palaces (`1,100+` average seats):**
   - In **New York City** (`31` venues; `25` with reported capacities totaling `27,685` seats), average capacity reaches **`1,107.4` seats**. Four circuit operators control `24` of the `31` listings: **Harry Harris** (`8` theaters; 7 seated average `1,510.1` seats, anchored by Brooklyn's `Strand` at `2,894`, `San Juan/Audubon` at `2,600`, and `Boricua/Star` at `2,296`), **Jeanne Ansell** (`8` theaters; 7 seated average `795.6` seats, anchored by the South Bronx `Puerto Rico/Forum` at `2,200`), **Max Cohen** (`6` theaters; 4 seated average `1,537.5` seats, led by `Del Mar/Gotham` at `2,500` and `Prospect` at `2,380`), and **Gilbert Josephson** (`2` Midtown art/foreign houses).
   - In **Los Angeles**, **Frank Fouce** built a comparable vertical empire across `6` downtown listings (`California`, `Mason`, `Million Dollar`, `Mayan`, `Roosevelt`, `Liberty`), averaging **`1,098.8` seats** across the four with numeric counts (`Mayan` `1,700`, `California` `1,500`, `Mason` `850`, `Roosevelt` `345`, plus the `2,000+`-seat `Million Dollar`).
2. **Inland Agricultural & Sugar-Beet Circuits (`150` to `400` seats):**
   - Across **Nebraska's North Platte / Scottsbluff Sugar-Beet and High Plains Circuit** (`12` venues totaling `4,594` seats), average capacity drops to **`382.8` seats**, and excluding McCook (`1,014`) and North Platte (`700`), the 10 rural towns average just **`288.0` seats** (`Madrid American` `150`, `Minatare Aladdin` `200`, `Sutherland Star` `225`, `Morrill Delmar` `250`, `Lyman` `275`, `Imperial Star` `280`, `Scottsbluff Oto` `300`, `Wauneta Chateau` `300`).
   - Across **California's Central Valley and Salinas agricultural towns**, small neighborhood houses (`Mendota` `150` seats, `Gonzales Sylvia` `187`, `Tehachapi Beekay` `150`, `Oakley` `250`, `Placentia` `275`, `Hanford Royal` `350`, `Sanger Royal` `350`) partnered with regional chains (`Redwood Midland Theatres` `5` venues, `Affiliated Theatres` `3`, `Golden State Theatres` `2`, `Petersen Theatres` `2`) to run mid-week or weekend Spanish-language programs for Bracero and resident Mexican-American farmworker families.
3. **The `1943` Wartime & `1950` Postwar Inflection Points:**
   - California rural and valley theaters cluster heavily at **`1943`** (nearly half of Slice 02), coinciding with the wartime Bracero Program labor surge and Golden Age Mexican cinema supply via Clasa-Mohme and Azteca Films.
   - New York City's surge peaks slightly later in **`1948-1952`** (`19` of `26` dated NYC listings), tracking the post-WWII Great Migration from Puerto Rico into El Barrio, the South Bronx, Washington Heights, and Brooklyn, where former Fox and Loew's vaudeville palaces converted rapidly into Spanish-language and Caribbean-Latin cultural anchors.

---

## 3. Los Angeles: Frank Fouce's Main St. & Broadway Empire vs. East LA & Harbor Circuits

### 3.1 Downtown Los Angeles North-to-South Shift
1. **1920s Plaza & North Main Street Origins:**
   - **Principal (`Row 80`, `N. Main St.`, 1926):** Verified at **`423 N. Main St.`** ([Cinema Treasures 14832](https://cinematreasures.org/theaters/14832)), relocated there after its earlier `223 N. Main St.` building was cleared for Los Angeles City Hall.
   - **Hidalgo (`Row 83`, `373 N. Main St.`, 1926, `700` seats):** Built 1912 ([Cinema Treasures 20930](https://cinematreasures.org/theaters/20930)); visible in Buster Keaton's *Cops* (1922) and later cleared by the U.S. 101 freeway trench (`34.055483, -118.240379`).
   - **Estella (`Row 82`, blank address, `126` [typo for `1926`]):** Corroborated via historic LA directories as **Teatro Estella** (formerly Metropolitan) at **`515 N. Main St.`** near the Plaza (`34.056404, -118.239600`).
   - **Electric (`Row 81`, `262 N. Main St.`, 1920, `345` seats) & Roosevelt (`Row 91`, `212 Main`, 1937, `345` seats, Frank Fouce):** Historical disambiguation resolves a classic archive trap. Thomas Tally's famous 1902 *Electric Theatre* was at `262 S. Main St.` ([Cinema Treasures 8855](https://cinematreasures.org/theaters/8855)), whereas the `345`-seat North Main St. *Electric Theatre* stood at **`212 N. Main St.`** ([Cinema Treasures 5045](https://cinematreasures.org/theaters/5045)). Meanwhile, the *Roosevelt* name originated in 1937 at `842 S. Main St.` ([Cinema Treasures 20171](https://cinematreasures.org/theaters/20171)) before transferring in 1950 to `212 N. Main St.`, explaining why Rows 81 and 91 share the exact `345`-seat footprint.
   - **México / Grand (`Row 84`, `110 S. Main St.`, 1927, `700` seats):** Verified as the 1884 **Grand Opera House** ([Cinema Treasures 9619](https://cinematreasures.org/theaters/9619), demolished 1936), Los Angeles's first Orpheum home and later *Teatro México* (distinct from the 1926 Orpheum still standing at `842 S. Broadway`).
2. **1930s-1950s Frank Fouce Broadway & South Main/Hill Expansion:**
   - **California (`Row 87`, `810 S. Main St.`, 1932, `1,500` seats):** Fouce's foundational Spanish-language house ([Cinema Treasures 2150](https://cinematreasures.org/theaters/2150), demolished 1990).
   - **Mason (`Row 88`, `127 S. Broadway`, 1937, `850` seats):** 1903 Mason Opera House ([Cinema Treasures 2039](https://cinematreasures.org/theaters/2039), demolished 1956).
   - **Liberty (`Row 95`, `S. Main St.`, 1943):** Verified as the 1940s storefront Liberty at **`136 S. Main St.`** ([Cinema Treasures 3878](https://cinematreasures.org/theaters/3878)), distinct from the 1910-1930 Liberty at `266 S. Main St.` ([Cinema Treasures 19874](https://cinematreasures.org/theaters/19874)).
   - **Mayan (`Row 96`, `1044 S. Hill St.`, 1949, `1,700` seats):** Morgan, Walls & Clements's 1927 Mayan Revival palace ([Cinema Treasures 16](https://cinematreasures.org/theaters/16)), leased by Fouce in 1949 and still standing today.
   - **Million Dollar (`Row 97`, `307 S. Broadway`, 1952):** Sid Grauman's 1918 Churrigueresque landmark ([Cinema Treasures 15](https://cinematreasures.org/theaters/15)), acquired as Fouce's flagship in 1952 and preserved opposite the Bradbury Building.
   - **Victor (`Row 94`, `S. Main St.`, 1949, `750` seats):** **`1718 S. Main St.`** ([Cinema Treasures 5052](https://cinematreasures.org/theaters/5052)), later cleared for the I-10 freeway interchange.
   - **Other LA Neighborhood Houses:** **Hub** (`Row 86`, `1007 S. Central Ave.`, [Cinema Treasures 2389](https://cinematreasures.org/theaters/2389)), **Barbara** (`Row 90`, `147 E. Santa Barbara Ave.` [now E. Martin Luther King Jr. Blvd.]), **Variety** (`Row 93`, `5253 W. Adams Blvd.`, later New Esquire / Café-Club Fais Do-Do), **Nuart** (`Row 98`, `11272 Santa Monica Blvd.`, [Cinema Treasures 1128](https://cinematreasures.org/theaters/1128)), **Watts Linda** (`Row 150`, `1625 E. 103rd St.`), and **San Pedro Barton** & **Globe** (`Rows 134-135`, [CT 25155](https://cinematreasures.org/theaters/25155) & [CT 20451](https://cinematreasures.org/theaters/20451)).
3. **East Los Angeles / Boyle Heights Corridor:**
   - **Unique (`Row 92`, `3645 E. 1st St.`, 1943, `1,100` seats):** Confirmed on E. 1st St. in Boyle Heights ([Cinema Treasures 2383](https://cinematreasures.org/theaters/2383)).
   - **Monterrey (`Row 89`, `2312 Whiter` -> `2312 Whittier Blvd.`, 1943, `800` seats):** Later *Teatro Blanquita* ([Cinema Treasures 5034](https://cinematreasures.org/theaters/5034)).
   - **Bonito (`Row 85`, `410 N. Ford Blvd.`, Belvedere / East LA, 1943, `700` seats):** [Cinema Treasures 3481](https://cinematreasures.org/theaters/3481).

### 3.2 Critical Corrections to `theaters_seed.geojson`
Corroboration uncovered three significant errors in the existing 42-theater seed file ([theaters_seed.geojson](../data/theaters_seed.geojson)):
- **`AG-027` (Million Dollar, 307 S. Broadway) & `AG-029` (Mason, 127 S. Broadway):** Seed coordinates (`33.838022, -118.386782` and `33.841423, -118.387078`) placed both Downtown LA theaters **17 miles southwest in Redondo Beach / South Bay** (likely a South Bay `S. Broadway` geocoder mismatch). Corrected coordinates are `34.050847, -118.248348` and `34.053291, -118.245814`.
- **`AG-030` (Unique / Roosevelt Theater):** Seed conflated East LA's **Unique** (`3645 E. 1st St.`, `34.036185, -118.187653`) with Downtown LA's **Roosevelt** (`212 N. Main St.`, `34.053261, -118.242372`). They are separate venues roughly 3.3 miles apart.

---

## 4. California Agricultural, Central Coast & Bay/Port Circuits

1. **Guadalupe & Hanford (Japanese-American to Mexican-American Wartime Handoff):**
   - **Guadalupe Royal (`Row 77`):** The spreadsheet listed `437 Guadalupe St.`, but Cinema Treasures ([CT 14214](https://cinematreasures.org/theaters/14214)) and National Register of Historic Places documentation confirm **`848-854 Guadalupe St.`** (`34.964357, -120.573832`). Built in August 1940 by Japanese-American exhibitor **Arthur Shogo Fukuda** in Art Moderne style, the Royal survived wartime internment relocation to become a cherished Central Coast Spanish-language venue with a preserved 1940 facade.
   - **Hanford Royal (`Row 78`):** Similarly operated by Arthur Fukuda at `325 E. Seventh St.` ([Cinema Treasures 12414](https://cinematreasures.org/theaters/12414)) until Robert Lippert took over operations in 1942; later renamed *Teatro Victory*.
2. **Fresno & San Joaquin Valley Dual-Screen & Segregated Houses:**
   - **Fresno Azteca (`Row 75`, `838 F St.`, 1948, `800` seats):** Built by **Gustavo A. Acosta** in Fresno's Chinatown as the first purpose-built Spanish-language palace in the San Joaquin Valley ([Cinema Treasures 2898](https://cinematreasures.org/theaters/2898), NRHP 2017), later hosting a 1966 César Chávez UFW march rally. Acosta also operated Fresno's **`Rex`** (`Row 74`, `909 F St.`, `350` seats, [CT 28752](https://cinematreasures.org/theaters/28752)).
   - **Mendota (`Row 102`, `7 Que St.` -> `719 Quince St.`, 1943, `150` seats):** Operated by Anthony Bou ([Cinema Treasures 71981](https://cinematreasures.org/theaters/71981)); notable in Valley oral history for screening English-language films on the ground floor and Spanish-language films on the second floor.
   - **Central Valley & Delta Network:** **Madera Rex** (`Row 99`, `223 E. Yosemite Ave.`, [CT 68565](https://cinematreasures.org/theaters/68565)), **Sanger Royal** (`Row 136`, `738 L St.`, [CT 15236](https://cinematreasures.org/theaters/15236)), **Selma** (`Row 142`, `1963 High St.`, [CT 14063](https://cinematreasures.org/theaters/14063)), **Tulare State** (`Row 146`, `225 E. Kern Ave.`, [CT 31002](https://cinematreasures.org/theaters/31002)), **Visalia Bijou** (`Row 149`, [CT 11021](https://cinematreasures.org/theaters/11021)), **Merced Strand & Rio** (`Rows 103-104`, [CT 3389](https://cinematreasures.org/theaters/3389)), **Modesto Strand** (`Row 105`, [CT 25991](https://cinematreasures.org/theaters/25991)), **Stockton Imperial** (`Row 144`, `19 S. El Dorado St.`, [CT 35851](https://cinematreasures.org/theaters/35851)), **Sacramento Lyric & México** (`Rows 123, 125`, `212 K St.`), and **Marysville State & Tower** (`Rows 100-101`, [CT 8924](https://cinematreasures.org/theaters/8924) & [CT 4829](https://cinematreasures.org/theaters/4829)).
3. **Central Coast, Ventura & Border Corridors:**
   - **Oxnard Boulevard (`Row 112`, `624 S. Oxnard Blvd.`, [CT 9](https://cinematreasures.org/theaters/9))**, **Santa Paula Tower (`Row 141`, `976 E. Main St.`, [CT 10336](https://cinematreasures.org/theaters/10336))**, **Santa Barbara Mission (`Row 139`, `618 State St.`, [CT 3468](https://cinematreasures.org/theaters/3468))**, **Salinas Crystal (`Row 126`, `137 Main St.`, [CT 2074](https://cinematreasures.org/theaters/2074))**, **El Centro Broadway (`Row 72`, `410/431 Broadway`, [CT 9674](https://cinematreasures.org/theaters/9674))**, **San Bernardino Azteca (`Row 127`, `708/798 N. Mt. Vernon Ave.`, [CT 15065](https://cinematreasures.org/theaters/15065))**, and **San Diego Logan Heights (`Metro`, `Row 128`, `2175 Logan Ave.`) & Gaslamp (`Mission`, `Row 129`, [CT 20407](https://cinematreasures.org/theaters/20407); `U.S. Theatre`, `Row 130`, `755 Fifth Ave.`, [CT 10748](https://cinematreasures.org/theaters/10748))**.
4. **Bay Area & Silicon Valley:**
   - **Oakland** (`Rex` `1011 Broadway`, [CT 5100](https://cinematreasures.org/theaters/5100); `Star` / *La Estrella* `717 Market St.`, [CT 5103](https://cinematreasures.org/theaters/5103); `Sutter`), **San Francisco** (`Verdi` `644 Broadway`, [CT 3145](https://cinematreasures.org/theaters/3145); `Sutter` `2030 Sutter St.`, [CT 43687](https://cinematreasures.org/theaters/43687)), **Mountain View Cinema** (`892 W. Dana St.`, [CT 2820](https://cinematreasures.org/theaters/2820)), **Santa Clara** (`956 Franklin St.`, [CT 2879](https://cinematreasures.org/theaters/2879)), **Richmond Grand** (`1144 23rd St.`, [CT 5812](https://cinematreasures.org/theaters/5812), first theater in Robert Lippert's chain), and **Pittsburg Enean** (`325 E. 10th St.`, [CT 13979](https://cinematreasures.org/theaters/13979)).

---

## 5. New York City (`31` Theaters): Spanish Harlem, South Bronx, Washington Heights & Brooklyn

Unlike the Southwest's predominantly Mexican-American exhibition ecosystem, New York City's 31 Spanish-language theaters fused **Mexican Golden Age cinema** (Cantinflas, María Félix, Pedro Infante) with **Puerto Rican and Cuban audiences** and live tropical vaudeville across four competing circuits:

1. **Spanish Harlem (El Barrio) Flagships (`7` theaters):**
   - **Teatro Hispano (`Row 383`, 5th Ave. & 116th St., `1,500` seats, 1934):** Formerly *Mt. Morris* and *Campoamor* (inaugurated by Carlos Gardel in 1934), later *Teatro Santurce* ([CT 10639](https://cinematreasures.org/theaters/10639)); extant as a church.
   - **Latino / Teatro San José (`Row 385`, 5th Ave. & 110th St., 1933):** Opened 1908 as *Pastime*, became *Teatro San José* in 1924 under Cuban impresario Fernando Luis and *Teatro Latino* by 1938 ([CT 18057](https://cinematreasures.org/theaters/18057)).
   - **Boricua / Star (`Row 374`, `1714-1716 Lexington Ave.`, `2,296` seats, Harry Harris, 1952):** William Fox's 1908 East Harlem palace converted into *Teatro Boricua* ([CT 7871](https://cinematreasures.org/theaters/7871)).
   - **Azteca (`Row 372`, `1490-1492 Madison Ave.`, `530` seats, Jeanne Ansell, 1948):** [CT 9929](https://cinematreasures.org/theaters/9929).
   - **Municipal (`Row 389`, `1714 Madison Ave.`, `512` seats, 1948):** Later *Ansell* and *Paraiso Theater* ([CT 13292](https://cinematreasures.org/theaters/13292)).
   - **Triboro (`Row 396`, `165 E. 125th St.`, `571` seats, 1950):** Originally *Gotham Music Hall*, later *Triboro* and *Teatro Latino* ([CT 6523](https://cinematreasures.org/theaters/6523)).
   - **Manhattan (`Row 386`, `213 Manhattan Ave.`, `500` seats, Jeanne Ansell, 1944):** [CT 8031](https://cinematreasures.org/theaters/8031).
2. **South Bronx Puerto Rican & Latino Corridor (`7` theaters):**
   - **Puerto Rico / Forum (`Row 392`, `490 E. 138th St. & Brook Ave.`, `2,200` seats, Jeanne Ansell):** [CT 7786](https://cinematreasures.org/theaters/7786); sheet year `19478` indicates `1947` or `1948`.
   - **Prospect (`Row 391`, `851 Prospect Ave.`, `2,380` seats, Max Cohen, 1950):** [CT 2578](https://cinematreasures.org/theaters/2578).
   - **President (`Row 390`, `827 Westchester Ave.`, `800` seats, 1950):** [CT 6094](https://cinematreasures.org/theaters/6094).
   - **Borinquen / Jackson (`Row 375`, `745 Westchester Ave.`, `600` seats, Jeanne Ansell, 1949):** [CT 8347](https://cinematreasures.org/theaters/8347).
   - **Boro Hall (`Row 376`, `752 Melrose Ave.`, `559` seats, Jeanne Ansell, 1950):** Verified as the *Melrose / Miracle Theatre* at `752 Melrose Ave. / 421 E. 161st St.` ([CT 7933](https://cinematreasures.org/theaters/7933)), while Ansell's Brooklyn *Boro Hall* was *Teatro Amor* at `102 Court St.` (`Row 367`).
   - **Art (`Row 369`, `1077 Southern Blvd.`, `580` seats, Jeanne Ansell, 1944):** [CT 6095](https://cinematreasures.org/theaters/6095).
   - **Isla / Tiffany (`Row 384`, `1007 Tiffany St.`, `582` seats, 1944):** [CT 7891](https://cinematreasures.org/theaters/7891).
3. **Upper West Side & Washington Heights (`7` theaters):**
   - **San Juan / Audubon (`Row 393`, `3934-3950 Broadway`, `2,600` seats, Harry Harris, 1950):** Thomas Lamb's 1912 palace ([CT 3069](https://cinematreasures.org/theaters/3069)), later site of the 1965 Malcolm X assassination and today's Shabazz Center.
   - **Del Mar / Gotham (`Row 380`, Max Cohen):** Sheet lists `1576 Broadway` (Midtown's 1944 *Gotham Theatre*), whereas the `2,250`-seat Spanish-language *Delmar (Del Mar)* operated at **`3410 Broadway`** at W. 138th St. ([CT 7825](https://cinematreasures.org/theaters/7825)).
   - **Heights (`Row 382`, `159 Washington St.` -> `150 Wadsworth Ave.`, `880` seats, 1944):** Sheet mistook *Washington* (Heights) for `Wadsworth Ave.` ([CT 11135](https://cinematreasures.org/theaters/11135)).
   - **Costello (`Row 379`, `23 Ft. Washington Ave.`, Harry Harris, 1948):** [CT 6937](https://cinematreasures.org/theaters/6937).
   - **Caribe / Arden (`Row 377`, `878 Columbus Ave.`, Harry Harris, 1950):** [CT 7093](https://cinematreasures.org/theaters/7093); **Colon (`Row 378`, `504 Columbus Ave.`, Harry Harris, 1950):** [CT 7680](https://cinematreasures.org/theaters/7680); **Edison (`Row 381`, `2700 Broadway`, Jeanne Ansell, 1950):** [CT 6193](https://cinematreasures.org/theaters/6193); **Studio (`Row 395`, `1931 Broadway`, Max Cohen):** [CT 6498](https://cinematreasures.org/theaters/6498).
4. **Brooklyn, Lower East Side & Midtown (`10` theaters):**
   - **Amor (`Row 367`, `Brooklyn`, Jeanne Ansell):** Resolved to **`102 Court St.`**, Downtown Brooklyn (*Boro Hall Theatre* -> *Teatro Amore* -> *Cinart*, [CT 12594](https://cinematreasures.org/theaters/12594)).
   - **Strand (`Row 394`, `647 Fulton St.`, Brooklyn, `2,894` seats, Harry Harris, 1950):** Today's BRIC Arts Media House ([CT 1407](https://cinematreasures.org/theaters/1407)).
   - **Atlantic (`Row 371`, `205 Flatbush Ave.`, Brooklyn, `997` seats, Harry Harris, 1950):** [CT 6177](https://cinematreasures.org/theaters/6177).
   - **Marcy (`Row 387`, `302 Broadway`, Williamsburg, Brooklyn, `710` seats, Max Cohen):** [CT 1366](https://cinematreasures.org/theaters/1366).
   - **Antillas (`Row 368`, Harry Harris):** Resolved to **Anderson / Public Theatre**, **`66 Second Ave.`**, East Village / Lower East Side ([CT 31581](https://cinematreasures.org/theaters/31581)), which shifted from Yiddish stage to Harry Harris's *Antillas* in 1953.
   - **Metropolitan (`Row 388`, `235-241 E. 14th St.`, Max Cohen, 1950):** [CT 7628](https://cinematreasures.org/theaters/7628).
   - **Belmont (`Row 373`, `121-123 W. 48th St.`, Gilbert Josephson, 1943):** [CT 2986](https://cinematreasures.org/theaters/2986).
   - **World (`Row 397`, Gilbert Josephson, 1943):** Sheet contains a 100-block typo (`153 W. 149th St.`); verified as **`153 W. 49th St.`** (Punch & Judy / Embassy 49th St., [CT 2664](https://cinematreasures.org/theaters/2664)).

---

## 6. Chicago (`11` Theaters) & Great Lakes Steel / Auto Industrial Circuits

1. **Chicago: Near West Side, Pilsen, Little Village & South Chicago (`10` city theaters + Rock Falls `Strand`):**
   - **Tampico (`Row 240`, `Roosevelt & Paulina St.`, Abraham Gómez, 1952):** Corroborated as **Cine Tampico** (formerly Orpheus / Joy Theatre) at **`1611 W. Roosevelt Rd.`** (`41.866771, -87.666733`, [CT 5337](https://cinematreasures.org/theaters/5337)), between Ashland Ave. and Paulina St., acquired by the Gómez family in 1952 and named after their hometown in Tamaulipas. *Seed Correction:* `theaters_seed.geojson` `AG-040` misplaced *Teatro Tampico* at `1613 W. 18th St.` in Pilsen (the Eighteenth Street / Gem block, [CT 18561](https://cinematreasures.org/theaters/18561)).
   - **Villa (`Row 241`, `1821 S. Loomis St.`, Henry Erenberg, 1946, `500` seats):** Originally the 1925 Spanish-Colonial *Milo Theater* in Pilsen ([CT 4247](https://cinematreasures.org/theaters/4247)).
   - **Globe (`Row 235`, `1145 Blue Island Ave.`, 1943, `850` seats):** Early Near West Side / Pilsen corridor house (`41.866785, -87.653560`).
   - **Senate (`Row 239`, `3128 W. Madison St.`, Garfield Park):** Balaban & Katz's 3,097-seat palace ([CT 994](https://cinematreasures.org/theaters/994)).
   - **Las Américas (`Row 237`, `Ashland & Madison`):** American Theatre / *Teatro las Américas* at **`8 N. Ashland Ave.`** ([CT 4055](https://cinematreasures.org/theaters/4055)).
   - **Marshall (`Row 238`, `22nd & California St.`):** Marshall Square Theatre (now Apollo's 2000) at **`2875 W. Cermak Rd.`** ([CT 3500](https://cinematreasures.org/theaters/3500)).
   - **Atlantic (`Row 232`, `26th & Pulaski`):** Little Village / South Lawndale hub at **`3948 W. 26th St.`** ([CT 946](https://cinematreasures.org/theaters/946)).
   - **Congress (`Row 233`, `Milwakee Ave.` -> `2135 N. Milwaukee Ave.`):** Logan Square landmark ([CT 304](https://cinematreasures.org/theaters/304)) that screened Mexican films as *Azteca / México*.
   - **South Chicago Steel-Mill Anchor (`9205-9223 S. Commercial Ave.`):** **Gayety** (`Row 234`, `9205 S. Commercial Ave.`, `823` seats, 1952, [CT 2594](https://cinematreasures.org/theaters/2594)) and **Joy** (`Row 236`, `9223 Commerce Ave.` -> `S. Commercial Ave.`, `299` seats, 1943, adjacent to the Commercial Theatre at `9150 S. Commercial Ave.`, [CT 3053](https://cinematreasures.org/theaters/3053)) served Mexican steelworkers at U.S. Steel South Works and Wisconsin Steel.
2. **Great Lakes Auto, Steel & Sugar-Beet Industrial Belt (`13` theaters across MI, IN, OH, WI):**
   - **Detroit Corktown & Southwest (`3` theaters):** **Azteca** (`Row 256`, `1302 Michigan Ave.`, formerly *Brooklyn Theatre*, switched to Mexican films in 1947, [CT 9324](https://cinematreasures.org/theaters/9324)), **Model** (`Row 258`, `3301 Michigan Ave.`, `504` seats, 1951), and **Dale** (`Row 257`, `Michigan Ave.`, `504` seats, 1946).
   - **Saginaw (`Row 260`, `Gem`, `1221 N. 6th Ave.`, [CT 69517](https://cinematreasures.org/theaters/69517)) & Flint (`Row 259`, `Tilden`):** Served Saginaw Valley auto-foundry and Michigan sugar-beet workers.
   - **Calumet Steel Region (`Indiana` fixed from `Indiania`):** **Gary** (`Row 243`, `475 Broadway`, `980` seats, 1951, [CT 4600](https://cinematreasures.org/theaters/4600)) and **East Chicago / Indiana Harbor Broadway** (`Row 244`, `2205 Broadway`, `440` seats, 1943), plus **Medaryville Harper** (`Row 245`).
   - **Wisconsin & Northwest Ohio:** **Milwaukee World** (`Row 869`, `830 S. 6th St.`, `850` seats, 1946, [CT 31377](https://cinematreasures.org/theaters/31377)), **Racine Douglas** (`Row 870`, `1639 Douglas Ave.`, `750` seats, 1952, [CT 27114](https://cinematreasures.org/theaters/27114)), and Northwest Ohio agricultural-processing towns (**Leipsic** `139 Defiance St.`, **Ottawa** `Court St.`, **Toledo**).

---

## 7. Florida Cuban-Spanish Circuits, Nebraska Sugar-Beet Plains & Institutional Venues

1. **Florida (`9` theaters): Mutual-Aid Societies, Exile Cinemas & Tent Shows:**
   - **Tampa Cigar-Worker Mutual Aid (`Rows 230-231`):** Both **Casino** (Ybor City, `1941`, `700` seats) and **Royal** (West Tampa, `1943`, `800` seats) were operated by **Joe Chamoun** inside the 1912 **Centro Español** mutual-aid buildings at `1536 E. 7th Ave.` ([CT 34070](https://cinematreasures.org/theaters/34070)) and `2306 N. Howard Ave.` ([CT 34071](https://cinematreasures.org/theaters/34071)).
   - **Miami Flagler Corridor (`Rows 226-229`):** **Capitol** (`310 N. Miami Ave.`, `1,230` seats, 1950, [CT 16391](https://cinematreasures.org/theaters/16391)), **Flagler** (`313 W. Flagler St.`, `725` seats, Oscar D. Ramírez, 1952, [CT 23894](https://cinematreasures.org/theaters/23894)), **Tivoli** (`744 W. Flagler St.`, `975` seats, Charles Wadler, 1958, [CT 11629](https://cinematreasures.org/theaters/11629)), and **Town** (`265 E. Flagler St.`, `472` seats, 1948, [CT 7900](https://cinematreasures.org/theaters/7900)) formed the early Spanish-language backbone along Flagler Street ahead of the post-1959 Cuban exile wave.
   - **Key West (`Rows 224-225`):** **Monroe** (`612 Duval St.`, `450` seats, 1947) and **San Carlos** (`516 Duval St.`, 1952), housed in the historic **Instituto San Carlos** founded by Cuban cigar workers in 1871.
   - **Carpa (`Row 223`, Porfirio G. Olson, 1952):** Itinerant tent theater serving Florida agricultural camps; intentionally preserved with `STATE_UNLOCATABLE` coordinates.
2. **Nebraska North Platte / Scottsbluff Sugar-Beet Circuit (`12` theaters, all `1943`):**
   - Clustered along the North Platte River sugar-beet belt (`Scottsbluff Oto`, `Mitchell Nile`, `Morrill Delmar`, `Minatare Aladdin`, `Lyman`) and Union Pacific / Republican Valley rail towns (`North Platte State`, `McCook Fox Capitol`, `Sutherland Star`, `Imperial Star`, `Madrid American/Zala`, `Wauneta Chateau`, `Rushville Plains`). Several small-town houses (`Imperial`, `Mitchell Nile`, `Wauneta Chateau`, `McCook Fox`) remain preserved today as community cinemas or arts centers.
3. **Midwest Rail, Meatpacking & Bootheel Cotton (`13` theaters across KS, MO, IA, MN, OK, SD):**
   - **Kansas City Cross-State Pairing (`Rows 248 & 262`):** Row 262 (**Roanoke**, `Summit St.`, Kansas City, **MO**) is verified as the 1913 **Roanoke Theatre** (`813 W. 39th St.`, [CT 13645](https://cinematreasures.org/theaters/13645)), which began screening Mexican films in July 1946 under the name **Teatro Tampico**. Row 248 (`Kansas City, KS | Tampico | 1947`) either cross-listed that same metro flagship across the state line or marks an affiliated Kansas-side screening hall.
   - **Missouri Bootheel Cotton Corridor (`Rows 263-264`):** **Portageville Maxon** (`216 Main St.`, [CT 46870](https://cinematreasures.org/theaters/46870)) and **Risco Algerian** (`1951`) document Mexican seasonal cotton-picker migration into Southeast Missouri's Mississippi Delta.
   - **Meatpacking & Rail Hubs:** **St. Paul New Ray** (`183 E. Fairfield Ave.`, West Side Flats, MN, 1944), **W. Des Moines Lyric** (`145 5th St.`, Valley Junction, IA, 1947, [CT 28579](https://cinematreasures.org/theaters/28579)), **Oklahoma City Victoria** (`1901 N. Classen Blvd.`, 1950, [CT 12494](https://cinematreasures.org/theaters/12494)), **Topeka Kaw** (`825-834 N. Kansas Ave.`, [CT 28097](https://cinematreasures.org/theaters/28097)), **Newton Rex** (`214 N. Main St.`, Santa Fe rail hub), **Wichita Roxy** (`121 W. Douglas Ave.`), and **Newell Arcade** (`305 Girard St.`, SD sugar-beet belt, Raeburn Portable, [CT 46148](https://cinematreasures.org/theaters/46148)).
4. **Extraordinary Institutional Finding: Carville, Louisiana (`Rows 253-254`):**
   - Both **`Club México`** (1939) and **`Marine`** (1947) in **Carville, Louisiana** operated inside **U.S. Marine Hospital No. 66 (the National Leprosarium)**, where Mexican-origin Hansen's disease patients organized the *Mexican Social Club* (*Club México*) and screened Spanish-language films for the isolated resident community.

---

## 8. Forensic Data Quality & Remediation Ledger

| Row ID(s) | Original Sheet Error | Verified Correction Applied |
|---|---|---|
| **140-143** | **4-Row Cascade Address Shift:** `Santa Clara` had `1217 State St.` (Santa Barbara); `Santa Paula` had `956 Franklin St.` (Santa Clara); `Selma` had `976 Main St.` (Santa Paula); `Sierra Madre Wisterial` had `1963 High St.` (Selma). | Realigned all 4 addresses to verified sites: `956 Franklin St.` (Santa Clara), `976-982 E. Main St.` (Santa Paula), `1963 High St.` (Selma), `87 W. Sierra Madre Blvd.` (Sierra Madre `Wistaria`). |
| **243-245** | `state_raw: "Indiania"` and `city: "Indiania Harbor"` | Normalized state to **`Indiana`** and city to **`East Chicago (Indiana Harbor)`** (`2205 Broadway`). |
| **76, 252, 263, 269, 869** | City spelling errors: `Gonzalez`, `Whichita`, `Protageville`, `Minitare`, `Milwakee`. | Normalized to **`Gonzales`**, **`Wichita`**, **`Portageville`**, **`Minatare`**, **`Milwaukee`**. |
| **82, 392** | Year typos in `showing_mexican_films_since`: `126` (LA Estella) and `19478` (NYC Puerto Rico). | Documented as **`1926`** and **`1947/1948`** respectively. |
| **77** | Guadalupe Royal listed at `437 Guadalupe St.` | Verified via CT (`14214`) and NRHP as **`848-854 Guadalupe St.`**, Guadalupe, CA. |
| **89, 101, 102, 127, 146** | Street typos: `2312 Whiter`, `103 O St.`, `7 Que St.`, `798 Mt. Vernon`, `225 E. Kearn St.` | Verified as **`2312 Whittier Blvd.`**, **`103 D St.`**, **`719 Quince St.`**, **`708 N. Mount Vernon Ave.`**, **`225 E. Kern Ave.`**. |
| **380, 382, 387, 397** | NYC anomalies: `Del Mar (Gotham)` at `1576 Broadway`; `Heights` at `159 Washington St.`; lowercase `marcy`; `World` at `153 W. 149th St.` | Disambiguated `Del Mar` (`3410 Broadway`) vs. `Gotham` (`1576 Broadway`); corrected `Heights` to **`150 Wadsworth Ave.`**; normalized `Marcy` (`302 Broadway`, Brooklyn); fixed `World` 100-block typo to **`153 W. 49th St.`** |
| **Seed GeoJSON** | `AG-027` & `AG-029` coords in Redondo Beach; `AG-030` conflated `Unique` + `Roosevelt`; `AG-040` placed Chicago `Tampico` at `1613 W. 18th St.` | Corrected DTLA Broadway coords (`34.0508, -118.2483` & `34.0533, -118.2458`), separated `Unique` (`3645 E. 1st`) from `Roosevelt` (`212 N. Main`), and verified `Cine Tampico` at **`1611 W. Roosevelt Rd.`** |
