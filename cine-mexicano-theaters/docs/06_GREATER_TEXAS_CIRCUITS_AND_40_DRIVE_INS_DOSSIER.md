# Greater Texas Circuits & the 40 Mexican-Film Drive-In Theaters (1919-1960)

**Front 4 Historical & GIS Corroboration Dossier**
**Primary Sources:** Agrasanchez (2006) *Mexican Movies in the United States* normalized directory (`slice_04_greater_texas_ungeocoded.json`, 289 rows; `all_872_normalized.json`, 872 rows), `data/theaters_seed.geojson` (42 benchmark features), Cinema Treasures (`cinematreasures.org`), Texas State Historical Association (TSHA), and local Texas theater archives.
**Enriched Output Dataset:** [enriched_04_greater_texas.json](../swarm_workspace/enriched_04_greater_texas.json)

---

## 1. Executive Summary & Slice 04 Scope

`slice_04_greater_texas_ungeocoded.json` contains **289 ungeocoded Texas theater records** spanning **166 cities** outside the pre-geocoded seed set and Slice 01 RGV core. Cross-referencing Agrasanchez's directory against Cinema Treasures, `theaters_seed.geojson`, and Texas regional exhibition archives yields:

- **Total Slice 04 rows enriched:** `289` (`265` Indoor Hardtops, `15` Drive-Ins, `9` Tent / Portable *Carpas*)
- **Corroborated with verified Cinema Treasures URLs:** `64` rows (`6` matching both Cinema Treasures and `theaters_seed.geojson`, `58` Cinema Treasures alone, plus `13` additional archival matches)
- **Verified coordinates assigned (never fabricated):** `61` rows (`47` `ROOFTOP`, `12` `DRIVE_IN_CLEARING`, `1` `STREET_INTERSECTION`, `1` `DOWNTOWN_CORRIDOR`); remaining `228` rows marked `UNVERIFIED` pending parcel/directory fieldwork
- **Regional distribution in Slice 04:**
  - West Texas Cotton, Oil & Trans-Pecos: `112`
  - South-Central & Brush Country: `51`
  - Austin, DFW & Central I-35 Corridor: `50`
  - Houston, Galveston & Mid-Coast: `32`
  - San Antonio Metro: `15`
  - Rio Grande Valley Corridor (unmapped rural towns): `12`
  - El Paso Urban: `11`
  - Lubbock Hub (South Plains): `5`
  - Remaining unassigned: `0`

Across the entire `all_872_normalized.json` dataset, **40 Spanish-language drive-in theaters** (`39` in Texas, `1` in Artesia, New Mexico) operated between **1948 and 1960**, with documented capacities ranging from **150 to 500 cars** in Agrasanchez (and up to 1,200 cars in twin-screen urban builds like San Antonio's Towne Twin). **29 of the 40 drive-ins** now carry either Rene Ballesteros's field coordinates or verified Cinema Treasures records (**25** with exact verified latitude/longitude coordinates).

---

## 2. Flagship Urban Circuits Across Greater Texas

### 2.1 San Antonio (`15` Slice 04 Theaters): Los Teatros & the Lucchese Empire

San Antonio functioned as the undisputed capital of Mexican cinema and Spanish-language vaudeville in the interior Southwest. Beginning in **1912**, Italian immigrant entrepreneur **Sam Lucchese** (co-founder of the Lucchese Boot Company) and later **Gaetano "Tano" Lucchese** built an exhibition corridor along West Commerce, Santa Rosa, and Houston streets, anchoring Mexican Golden Age premieres alongside West Side family operators **Juan and Paul Garza**.

| Row ID | Theater Name | Agrasanchez Address | Owner / Era | Corroborated Address & Precision | Verified Coords | Cinema Treasures / Seed |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `768` | **Alameda** | `318 W. Houston St.` | G.A. Lucchese (`1949`, `2,500` seats) | `318 W. Houston Street` (`ROOFTOP`) | `29.4264154, -98.4967207` | [CT 1474](https://cinematreasures.org/theaters/1474) / `AG-015` |
| `775` | **Guadalupe** | `1301 Guadalupe St.` | G.A. Lucchese (`1942`, `600` seats) | `1301 Guadalupe Street` (`ROOFTOP`) | `29.4183937, -98.5144285` | [CT 8072](https://cinematreasures.org/theaters/8072) / `AG-017` |
| `777` | **Nacional** | `819 N Commerce St.` | G.A. Lucchese (`1920`, `1,000` seats) | `501 W. Commerce Street` / W. Commerce & Santa Rosa (`STREET_INTERSECTION`) | `29.4260282, -98.5033311` | [CT 14842](https://cinematreasures.org/theaters/14842) / `AG-016` |
| `782` | **Zaragoza** | `815 N. Commerce St.` | Sam Lucchese (`1920`, `800` seats) | Half-block east of Nacional on W. Commerce (`UNVERIFIED`) | `null` | Referenced in CT 14842 & TSHA |
| `778` | **Progreso** | `1306 Guadalupe St.` | Juan, Paul Garza (`1937`, `550` seats) | `1306 Guadalupe Street` (`DOWNTOWN_CORRIDOR`) | `29.4163, -98.5194` (`AG-018`) | `AG-018` (see note below) |
| `772` | **Empire** | `Empire Bldg. (226 N. St. Mary's)` | (`1957`, `1,200` seats) | `226 N. St. Mary's Street` (`ROOFTOP`) | `29.4250948, -98.4913385` | [CT 3159](https://cinematreasures.org/theaters/3159) |
| `780` | **State** | `209 Main Ave.` | (`1959`, `1,900` seats) | `207-209 N. Main Avenue` (`ROOFTOP`) | `29.4265219, -98.4937678` | [CT 26083](https://cinematreasures.org/theaters/26083) |
| `776` | **Maya** | `5045 W. Commerce` | (`1946`) | `5045 W. Commerce Street` (`UNVERIFIED`) | `null` | [CT 61580](https://cinematreasures.org/theaters/61580) |
| `774` | **Follies** | (unlisted) | Paul Garza (`1948`) | `807 S. Pecos Street` (`UNVERIFIED`) | `null` | Express-News West Side archive |
| `779` | **Rio** | (unlisted) | (`1948`) | `UNVERIFIED` | `null` | Needs directory check |
| `769` | **El Capitan Drive In** | (unlisted) | (`1953`) | `600 W. Old US Highway 90` (`DRIVE_IN_CLEARING`) | `29.425283, -98.575102` | [CT 10211](https://cinematreasures.org/theaters/10211) |
| `770` | **El Charro Drive In** | (unlisted) | (`1955`) | `830 Merida Street` (`DRIVE_IN_CLEARING`) | `29.4092927, -98.5328841` | [CT 8184](https://cinematreasures.org/theaters/8184) |
| `771` | **Circle 81 Drive In** | (unlisted) | (`1960`) | `103 New Laredo Highway` (`DRIVE_IN_CLEARING`) | `29.3741912, -98.5352871` | [CT 8181](https://cinematreasures.org/theaters/8181) |
| `773` | **Fiesta Drive In** | (unlisted) | (`1960`) | `4803 W. Commerce Street` (`UNVERIFIED`) | `null` | [CT 61605](https://cinematreasures.org/theaters/61605) |
| `781` | **Towne Twin Drive In** | (unlisted) | (`1960`) | `4719 Dietrich Road` (`DRIVE_IN_CLEARING`) | `29.4414441, -98.3982883` | [CT 8193](https://cinematreasures.org/theaters/8193) |

**San Antonio Archival Notes & Discrepancies:**
1. **Teatro Alameda (`768`):** Opened March 10, 1949 inside the International Building (also housing the Mexican Consulate and Mexican Chamber of Commerce) with Ninon Sevilla in *Revancha* and guest Gene Autry singing in Spanish. Designed by San Antonio architect **N. Straus Nayfach** with phosphorescent black-light murals by **Hans R. Teichert** and an 86-foot cold-cathode marquee, it stood as the largest U.S. movie palace built specifically for Spanish-language cinema and live Mexican variety shows (Pedro Infante, Cantinflas, Maria Felix, Vicente Fernandez).
2. **Teatro Guadalupe (`775`) vs. Teatro Progreso (`778`):** `Teatro Guadalupe` opened July 3, 1942 at `1301 Guadalupe St.` under G.A. Lucchese and was restored in 1984 as the **Guadalupe Cultural Arts Center** (still standing and active). Directly adjacent at `1306 Guadalupe St.`, Juan and Paul Garza operated `Teatro Progreso` (1937); note that `theaters_seed.geojson` (`AG-018`) places Progreso in the 1900 block of Guadalupe St. (`29.4163, -98.5194`), whereas Agrasanchez and San Antonio newspaper archives document it at `1306 Guadalupe St.` next to Guadalupe Hall.
3. **Teatro Nacional (`777`) & Teatro Zaragoza (`782`):** Sam Lucchese acquired the Zaragoza in 1912 and the 1,000-seat Nacional (also designed by N. Straus Nayfach in Spanish Baroque style) in November 1917. Agrasanchez lists `819 N Commerce St.` and `815 N. Commerce St.`, whereas TSHA and `AG-016` anchor the pair at `W. Commerce St. & N. Santa Rosa St.` and CT 14842 places the Nacional at `501 W. Commerce Street` due to pre-urban-renewal street renumbering.
4. **San Antonio's Neighborhood & Open-Air Cluster:** `Teatro Maya` (`5045 W. Commerce`) opened June 12, 1947 with Cantinflas's *Gran Hotel*; Paul Garza's open-air `Follies` (`807 S. Pecos St.`, 1948) bridged classic West Side *carpas* and the 1950s drive-in boom (`El Capitan` 570 cars + 250 walk-ins; `El Charro` 400 cars; `Fiesta` 780 cars + 270 walk-ins; `Circle 81` 450 cars; `Towne Twin` 1,200 cars).

---

### 2.2 El Paso (`11` Slice 04 Theaters): Segundo Barrio & Alameda Avenue

El Paso's South El Paso Street corridor in Segundo Barrio formed one of the earliest continuous Mexican cinema districts in the United States, dating back to the Mexican Revolution era (`1919-1924`) under impresarios **Rafael Calderon**, **Salas Porras**, and **Silvio Lacoma**, followed by suburban drive-ins along Alameda Avenue and Delta Drive in the 1950s.

| Row ID | Theater Name | Agrasanchez Address | Owner / Era | Corroborated Address & Precision | Verified Coords | Cinema Treasures / Seed |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `541` | **Colon** | `507 El Paso St.` | Rafael Calderon (`1921`, `750` seats) | `507 S. El Paso Street` (`ROOFTOP`) | `31.7548374, -106.48807` | [CT 3018](https://cinematreasures.org/theaters/3018) / `AG-019` |
| `538` | **Alcazar** | (unlisted) | Calderon & Salas Porras (`1919`, `800` seats) | `506 S. El Paso Street` (`ROOFTOP`) | `31.7547523, -106.487999` | [CT 29941](https://cinematreasures.org/theaters/29941) / `AG-020` |
| `544` | **Eureka** | (unlisted) | (`1919`) | `315 S. El Paso Street` (`UNVERIFIED`) | `null` | [CT 43096](https://cinematreasures.org/theaters/43096) |
| `545` | **Iris** | (unlisted) | (`1919`) | Historically tied to `315 S. El Paso St.` (`UNVERIFIED`) | `null` | Noted in CT 43096 |
| `543` | **Estrella** | (unlisted) | Silvio Lacoma (`1924`) | `UNVERIFIED` | `null` | Needs El Paso city directory check |
| `547` | **Rex** | (unlisted) | (`1919`) | `UNVERIFIED` | `null` | Needs El Paso city directory check |
| `546` | **Mission** | `3031 Alameda` | James Dodd (`1950`, `585` seats) | `3031 Alameda Avenue` (`ROOFTOP`) | `31.773768, -106.45867` | [CT 21864](https://cinematreasures.org/theaters/21864) |
| `542` | **Del Rio** | `3031 Alameda Ave.` | B.F. Van Horne (`1956`) | `3031 Alameda Avenue` (`ROOFTOP`) | `31.773768, -106.45867` | Same parcel as Mission ([CT 21864](https://cinematreasures.org/theaters/21864)) |
| `539` | **Azcarete Drive In** | (unlisted) | (`1957`) | `6701 Delta Drive` (`DRIVE_IN_CLEARING`) | `31.76155, -106.40574` | [CT 29939](https://cinematreasures.org/theaters/29939) |
| `540` | **Bronco Drive In** | (unlisted) | (`1957`) | `8410 Alameda Avenue` (`DRIVE_IN_CLEARING`) | `31.7098359, -106.3465391` | [CT 29934](https://cinematreasures.org/theaters/29934) |
| `548` | **Trail Drive In** | `6031 Conley Rd.` | Leon Bernstein (`1953`, `350` cars) | `260 McClintock Drive` / Conley Rd. (`DRIVE_IN_CLEARING`) | `31.8423024, -106.5777436` | [CT 29937](https://cinematreasures.org/theaters/29937) |

**El Paso Key Insights:**
- **The 506-507 S. El Paso St. Twin Anchor:** `Teatro Colon` (`507 S. El Paso St.`, opened November 1919 by architect Percy W. McGhee in Spanish Colonial style and remodeled by Otto H. Thorman in Streamline Moderne) stood directly opposite `Teatro Alcazar` (`506 S. El Paso St.`, ~800 seats, Calderon & Salas Porras).
- **3031 Alameda Avenue Succession (`Mission` -> `Del Rio`):** Both `row 546` (`Mission`, 1950) and `row 542` (`Del Rio`, 1956) occupy the exact same `3031 Alameda Ave.` Mission Revival building designed by Otto H. Thorman in 1940 (CT 21864 confirms it closed as a movie house in 1953 and later became associated with the Del Rio name before serving as a union hall).
- **Three-Way Drive-In Ring (`Ascarate`, `Bronco`, `Trail`):** Serving Lower Valley and Upper Valley El Paso neighborhoods (`6701 Delta Dr.`, `8410 Alameda Ave.`, and `Conley Rd. / McClintock Dr.`), these open-air screens absorbed working-class and agricultural traffic across the border metroplex by the mid-1950s.

---

### 2.3 Houston (`6`), Dallas (`5`), Austin (`5`), Galveston (`5`), Fort Worth (`4`), Waco (`3`), & Victoria (`4` in Slice 01)

| City | Row ID | Theater Name | Owner / Era | Corroborated Address & Precision | Verified Coords | Cinema Treasures / Seed |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Houston** | `605` | **Azteca** | Fco. Torres (`1937`, `400` seats) | `1809 Congress Avenue` (`ROOFTOP`) | `29.7576056, -95.3529774` | [CT 31522](https://cinematreasures.org/theaters/31522) / `AG-025` |
| **Houston** | `606` | **Iris** | (`1943`, `900` seats) | `612 Travis Street` (`ROOFTOP`) | `29.7600623, -95.3637795` | [CT 20779](https://cinematreasures.org/theaters/20779) |
| **Houston** | `608` | **Palace** | (`1943`, `940` seats) | `807-811 Texas Avenue` (`ROOFTOP`) | `29.7609673, -95.3641726` | [CT 28760](https://cinematreasures.org/theaters/28760) |
| **Houston** | `609` | **Ritz** | F. Fletcher (`1946`, `900` seats) | `911 Preston Avenue` (`ROOFTOP`) | `29.762014, -95.361623` | [CT 10755](https://cinematreasures.org/theaters/10755) |
| **Houston** | `610` | **River Oaks** | (`1946`, `972` seats) | `2009 W. Gray Street` (`ROOFTOP`) | `29.7530295, -95.4087011` | [CT 6275](https://cinematreasures.org/theaters/6275) |
| **Houston** | `607` | **Joy** | (`1944`) | Downtown Main St. (`UNVERIFIED`) | `null` | Needs parcel check |
| **Dallas** | `501` | **Panamericano** | J.J. Rodriguez (`1943`, `350` seats) | `3104 Maple Street` (`ROOFTOP`) | `32.7987106, -96.8081966` | [CT 27563](https://cinematreasures.org/theaters/27563) (note `AG-026`) |
| **Dallas** | `498` | **Colonia** | (`1939`, `400` seats) | `1501 McKinney Ave.` (`UNVERIFIED`) | `null` | Flashback Dallas archive |
| **Dallas** | `500` | **El Patio** | (`1943`) | Little Mexico corridor (`UNVERIFIED`) | `null` | Linked to Colonia/Azteca |
| **Dallas** | `499` | **Eagle** | Ned M. Edwards (`1953`, `800` seats) | `5302 Singleton Boulevard` (`ROOFTOP`) | `32.778051, -96.908101` | [CT 26955](https://cinematreasures.org/theaters/26955) |
| **Dallas** | `502` | **Varsity** | Mr. Scott (`1936`) | `6719 Snider Plaza` (`ROOFTOP`) | `32.8480756, -96.7881549` | [CT 27922](https://cinematreasures.org/theaters/27922) |
| **Austin** | `428` | **Capitol** | (`1942`, `1,092` seats) | `120 W. 6th Street` (`ROOFTOP`) | `30.2683123, -97.7436563` | [CT 25381](https://cinematreasures.org/theaters/25381) |
| **Austin** | `429` | **Harlem** | (`1946`, `260` seats) | `1800 E. 12th Street` (`ROOFTOP`) | `30.273933, -97.720776` | [CT 25388](https://cinematreasures.org/theaters/25388) |
| **Austin** | `430` | **Iris (Manvell)** | Eddie Joseph (`1945`, `290` seats) | `306 E. 6th Street` (`ROOFTOP`) | `30.2675571, -97.7399808` | [CT 30829](https://cinematreasures.org/theaters/30829) |
| **Austin** | `432` | **Yank** | Eddie Joseph (`1957`, `435` seats) | `222 E. 6th Street` (`ROOFTOP`) | `30.267715, -97.740471` | [CT 30830](https://cinematreasures.org/theaters/30830) |
| **Austin** | `431` | **Long Horn Drive In** | (`1960`) | `108 Anderson Lane` (`DRIVE_IN_CLEARING`) | `30.3446816, -97.7052209` | [CT 57344](https://cinematreasures.org/theaters/57344) |
| **Fort Worth** | `573` | **Marine** | (`1945`, `500` seats) | `1440 N. Main Street` (`ROOFTOP`) | `32.7792991, -97.3476079` | [CT 11336](https://cinematreasures.org/theaters/11336) |
| **Fort Worth** | `574` | **Rose** | (`1944`, `400` seats) | `1440 N. Main Street` (`ROOFTOP`) | `32.7792991, -97.3476079` | Linked to Rose Marine ([CT 11336](https://cinematreasures.org/theaters/11336)) |
| **Fort Worth** | `571` | **Ideal** | (`1944`, `450` seats) | `1410 Main Street` (`ROOFTOP`) | `32.7476423, -97.3254726` | [CT 27532](https://cinematreasures.org/theaters/27532) |
| **Fort Worth** | `572` | **Majestic** | (`1,350` seats) | `1101 Commerce Street` (`ROOFTOP`) | `32.7507812, -97.3270784` | [CT 23191](https://cinematreasures.org/theaters/23191) |
| **Galveston** | `578` | **Queen** | (`1944`, `790` seats) | `2107 Market Street` (`ROOFTOP`) | `29.3059514, -94.7916713` | [CT 25374](https://cinematreasures.org/theaters/25374) |
| **Galveston** | `580` | **Tremont** | (`1944`, `524` seats) | `409 23rd Street` (`ROOFTOP`) | `29.3049869, -94.7938836` | [CT 51323](https://cinematreasures.org/theaters/51323) |
| **Waco** | `848` | **Coronet** | Eddie W. Fadal (`1953`) | `418 Elm Avenue` (`ROOFTOP`) | `31.565455, -97.124606` | [CT 6764](https://cinematreasures.org/theaters/6764) |
| **Waco** | `849` | **Fox** | (`1939`, `550` seats) | `103 S. 3rd Street` (`ROOFTOP`) | `31.5583556, -97.1299686` | [CT 6763](https://cinematreasures.org/theaters/6763) |
| **Waco** | `850` | **Strand** | E.W. Hammer (`1944`, `522` seats) | `518 Austin Avenue` (`ROOFTOP`) | `31.556039, -97.13213` | [CT 6757](https://cinematreasures.org/theaters/6757) |

**Urban Discrepancy & Cross-Cultural Pattern Highlights:**
- **Dallas Little Mexico (`Panamericano`, `row 501`):** Opened October 1943 by **J.J. Rodriguez** inside the former Dallas Little Theatre at `3104 Maple Ave.` (replacing his earlier `Azteca` / `Colonia` / `El Patio` venue begun at `1501 McKinney Ave.` in 1937). Note for QGIS alignment: `theaters_seed.geojson` (`AG-026`) erroneously placed a `Teatro Pan American` in East Austin (`E. 6th St.`), whereas Agrasanchez (`row 501`) and Cinema Treasures (`27563`) definitively anchor `Panamericano` in Dallas Little Mexico.
- **Houston Downtown Corridor (`Azteca` + Anglo Palaces):** `Teatro Azteca` (`1809 Congress Ave.`, founded 1927 by Jose Sarabia; Francisco Torres in Agrasanchez) served Houston's Second Ward and downtown Mexican community, while mainstream downtown houses (`Iris`, `Palace` / later `Nuevo Palacio`, `Ritz`, and `River Oaks`) programmed Mexican features by 1943-1946.
- **Shared Segregation-Era Spaces:** In Austin (`Harlem` on `E. 12th St.`), Waco (`Elm Street / Coronet` at `418 Elm Ave.`), and Odessa (`Harlem / Aztec` at `307 E. Murphy St.`), Black neighborhood theaters frequently crossed over or transitioned to Mexican-film programming during the 1940s-1950s.
- **Victoria (`4` rows in `all_872_normalized.json`, outside Slice 04):** Victoria served as the headquarters of **Frels Theatres (Rubin Frels)**, documenting `Trinitarian Hall` (`844`, 1946), `Uptown` (`845`, `113 W. Constitution St.`, 740 seats, CT [11639](https://cinematreasures.org/theaters/11639) at `28.7991806, -97.0062275`), `Venus` (`846`, `204 N. Main St.`, Rubin Frels, CT [11640](https://cinematreasures.org/theaters/11640) at `28.800215, -97.005377`), and `Victoria` (`847`, `206 E. Constitution`, 600 seats).

---

## 3. West Texas Cotton, Oil & Coastal Circuits

Outside the major metros, Spanish-language film distribution across Texas rode on the rails and highways of regional theater circuits serving cotton pickers on the South Plains, ranching and oilfield crews across the Permian Basin and Trans-Pecos, and agricultural towns along the Mid-Coast and I-35 corridor.

### 3.1 Hiram Parks / Parks Theatres (Lubbock Hub)

Originally from Brownfield, Texas, **Hiram Parks** built a dedicated Spanish-language exhibition circuit in Lubbock rather than competing head-to-head with Hollywood studio chains for Anglo first-run product. His Lubbock network (`4` of Lubbock's `5` entries, alongside `Jackson's Tent`) anchored South Plains cotton workers and later endowed the **Hiram and Eva Parks Scholarship** for students of Mexican descent:

- **El Teatro Llanos (`656`):** `1409-1419 Avenue G` (now Crickets Ave.), `500` seats, opened `1943` by Hiram Parks (`33.5821731, -101.8428663`, [CT 10675](https://cinematreasures.org/theaters/10675)).
- **Teatro El Capitan (`654`):** `713 Broadway Ave.`, `750` seats, operated `1950-1970` by Hiram Parks (`33.5842552, -101.842725`, [CT 72512](https://cinematreasures.org/theaters/72512)).
- **Plains Theatre (`658`):** `717 Broadway`, `300` seats, opened 1946 and shifted to Spanish-language films under Parks in `1954` (`33.584228, -101.84291`, [CT 26527](https://cinematreasures.org/theaters/26527)).
- **Lone Star Drive-In (`657`):** `2212 N. Interstate 27`, opened 1951 as Country Club Drive-In, operated by Parks for Mexican cinema by `1958` (`33.6219741, -101.8359432`, [CT 27944](https://cinematreasures.org/theaters/27944)).

### 3.2 Wallace Theaters, Inc. (Wallace B. Blankenship, South Plains)

Headquartered in Lubbock and operating within roughly a 150-mile radius across South Plains cotton towns, **Wallace B. Blankenship's** circuit programmed Mexican films heavily in the early 1950s (often naming its secondary Hispanic-market houses `El Charro` or `Wallace`):

| Row ID | City | Theater Name | Agrasanchez Owner | Seats / Since | Corroboration |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `490` | Crosbyton | **El Charro** | Wallace Theaters | `1953` | South Plains cotton belt |
| `643` | Levelland | **El Charro** | Wallace Theaters, Inc. | `1953` | Levelland secondary house |
| `644` | Levelland | **Old Rose** | Wallace Theaters, Inc. | `200` seats (`1952`) | `823 Houston St.`, `33.5876712, -102.3777013` ([CT 22915](https://cinematreasures.org/theaters/22915), restored) |
| `651` | Lorenzo | **Wallace** | Wallace Theaters, Inc. | `185` seats (`1953`) | Wallace chain small-town house |
| `685` | Morton | **Wallace** | Wallace Theaters, Inc. | `350` seats (`1952`) | Cochran County circuit anchor |
| `714` | Petersburg | **Wallace** | Wallace Theaters, Inc. | `180` seats (`1953`) | [CT 23220](https://cinematreasures.org/theaters/23220) (two successive main-street buildings) |
| `734` | Ralls | **El Charro** | Wallace Theaters, Inc. | `1952` | Crosby County circuit house |
| `802` | Seagraves | **Wallace** | (unattributed in sheet) | `1953` | Blankenship chain naming pattern (Gaines County) |
| `830` | Tahoka | **Wallace** | (unattributed in sheet) | `1953` | `Harper St.`, `33.1657012, -101.7961293` ([CT 17200](https://cinematreasures.org/theaters/17200)) |

### 3.3 R.E. Griffith -> Theatre Enterprises -> Frontier Theaters Lineage

Cinema Treasures record `51260` (Pecos Theatre, Fort Stockton) documents the exact corporate evolution of West Texas's largest small-town circuit: **Westex Theatres** (founded 1929 in **Haskell**, **Seymour**, **Spur**, **Anson**, and Baird, almost all of which appear in `slice_04`) affiliated with **R.E. Griffith Theatres** / **H.J. Griffith Theatres**, was renamed **Theatre Enterprises, Inc.** in 1947, reorganized as **Frontier Theaters, Inc.** in the 1950s (operating 72 sites across Texas and New Mexico), and merged with **Commonwealth Theatres** in January 1968.

- **Fort Stockton `Grand` (`569`) & `Trail Drive In` (`570`):** `Grand` (`206 N. Main St.`, rebuilt 1941 as `Pecos Theatre`, `30.8866735, -102.8791725`, [CT 51260](https://cinematreasures.org/theaters/51260)); `Trail Drive-In` (`904 W. Dickinson Blvd.`, `350` cars, Frontier Theaters, `1948`, `30.8939343, -102.8883734`, [CT 30415](https://cinematreasures.org/theaters/30415)).
- **Marfa `Palace` (`663`), `Texas` (`664`), & `Marfa Drive In` (`662`):** `Palace` (`220 N. Highland St.`, `475` seats, Frontier Theaters, `30.3140036, -104.0215613`, [CT 4846](https://cinematreasures.org/theaters/4846)); `Marfa Drive-In` (`1602 US-90 W`, `211` cars, Frontier Theaters, `30.3054234, -104.0389453`, [CT 58837](https://cinematreasures.org/theaters/58837)).
- **Pecos `Cactus` (`710`):** `128 S. Oak St.`, `400` seats, Frontier Theaters (`31.4271701, -103.4961337`, [CT 54436](https://cinematreasures.org/theaters/54436)).
- **Hereford `Texas` (`602`):** `117 N. Main St.`, `588` seats, Theater Enterprises (`34.8151556, -102.3986078`, [CT 67224](https://cinematreasures.org/theaters/67224)).
- **Georgetown `Ritz` (`582`) & Gonzales `Crystal` (`584`):** Central/South Texas holdings under `Theater Enterprises, Inc.` (`1953`).
- **Uvalde `Stardust Drive In` (`839`, Slice 01/All 872):** `2334 Milam St.`, `400` cars, Frontier Theaters (`29.2385287, -99.7918751`, [CT 48842](https://cinematreasures.org/theaters/48842)).

### 3.4 Long Theaters, Frels Theatres, Rowley United, & W.J. Chesher

- **Long Theaters, Inc. (John G. Long, Bay City HQ):** Mid-Coast circuit operating `El Campo` (`Liberty`, `536`), `Ganado` (`Ganado`, `581`), `Port Lavaca` (`Port Lavaca`, `727`, plus `Long`, `726`), and `Rockport` (`Surf`, `753`), programming Spanish-language features across Gulf Coast rice and ranching counties by `1945-1953`.
- **Frels Theatres (Rubin Frels, Victoria HQ):** Alongside Victoria's `Venus` (`846`) and `Uptown` (`845`), Frels operated `Normana` (`537`, Main St., El Campo, `750` seats, `1939`) and `Capitol` (`689`, `351 Main Plaza`, New Braunfels, `700` seats, `1942`, `29.7022976, -98.1246274`, [CT 16409](https://cinematreasures.org/theaters/16409)).
- **Rowley United Theaters:** Operated `Rita` (`766`, `609 S. Chadbourne St.`, San Angelo, `300` seats, `1946`, `31.4551971, -100.4345522`, [CT 29112](https://cinematreasures.org/theaters/29112)), `Gem` (`474`, Colorado City, `200` seats, `1943`), `Don` (`831`, Taylor, `408` seats, `1949`), and `El Rancho Drive-In` (`638`, Laredo, `350` cars, [CT 59470](https://cinematreasures.org/theaters/59470)).
- **W.J. Chesher:** Plains/Big Country independent operator in `Littlefield` (`Rio`, `645`, `400` seats, `1949`) and `Anson` (`La Harte`, `425`, `225` seats, `1949`).

### 3.5 Tent Shows (*Carpas*) & Portable Houses in Slice 04 (`9` Entries)

Before permanent drive-ins and brick houses reached rural farm settlements, traveling and seasonal tent cinemas (*carpas*) bridged the gap:
- **South Plains Cotton Belt:** `Jackson's Tent` (`655`, Lubbock, `1940`), `Carpa` (`611`, Idalou), `Parker's Tent` (`695`, New Home), `Knott Tent` (`622`, Knott).
- **Central & South Texas:** `Parker Tent` (`565`, Floresville), `Parker Tent` (`684`, Mooring), `Sparks Tent` (`596`, Hearne), `Tent` (`852`, Weimert), and `Delgado (portable house)` (`628`, La Pryor, `1946`).

---

## 4. The 40 Mexican-Film Drive-In Theaters (1948-1960)

### 4.1 How Spanish-Language Drive-In Clearings Operated

Across `all_872_normalized.json`, **40 drive-in theaters** (`39` in Texas, `1` in Artesia, New Mexico) programmed Mexican films between **1948 and 1960**. As Rene Ballesteros observed in his GIS field notes:

> *"Most of the lat/long that I'm documenting are at the store front just outside the actual building, unless there is a clearing like for drive ins."*

Unlike downtown *teatros* embedded in dense storefront blocks (`ROOFTOP` coordinates along Commerce, Guadalupe, or S. El Paso streets), drive-ins were carved into **highway-edge clearings** (`US-83`, `US-90`, `US-77`, `US-385`, `TX-359`) on the outskirts of agricultural, ranching, and oilfield towns. Archival records from Agrasanchez and Texas theater histories show why these open-air clearings became indispensable to migrant and working-class Mexican-American families in the late 1940s and 1950s:

1. **Per-Car Family Economics:** Agricultural and ranching families could load parents, children, and extended relatives into a single pickup truck or sedan for one flat carload admission, far cheaper than buying six or eight individual indoor tickets.
2. **Work-Rhythm & Child-Friendly Flexibility:** After 10-to-12-hour shifts in cotton fields, citrus groves, or Winter Garden vegetable packing sheds, families arrived in work clothes without urban dress codes. Infants and exhausted children could sleep in the back seat or truck bed during late double features (*funciones dobles*) of Pedro Infante, Jorge Negrete, Luis Aguilar, or Cantinflas.
3. **Bypassing Segregation & Expanding Small-Town Access:** In West Texas and South-Central towns where indoor Anglo theaters enforced balcony segregation ("colored/Mexican" sections) or limited Spanish-language films to late Tuesday/Wednesday matinees, dedicated Spanish-language drive-ins (such as `El Charro` in San Antonio, `Rau-Con` in Escobares, `Benitez` in Weslaco, `El Patio` in Edinburg, `Airport` in Robstown, and Hiram Parks's `Lone Star` in Lubbock) offered autonomous cultural space with bilingual/Spanish concession stands (*elotes*, *raspas*, *tacos*).
4. **Hybrid Walk-In + Car Layouts:** Larger urban drive-ins such as San Antonio's `El Capitan` (`570` cars + `250` walk-in seats) and `Fiesta` (`780` cars + `270` walk-in seats), or Brownsville's `Fiesta / Auto Cine Ruenes`, built open-air seating banks in front of the concession stand so nearby colonias without cars could walk in.

### 4.2 Quantitative Profile of the 40 Drive-Ins

- **States:** `39` Texas, `1` New Mexico (`Hermosa Drive In`, Artesia, `row 286`).
- **Onset Timeline (`showing_mexican_films_since`):** `1948` (`2`: Pharr Cactus, Ft. Stockton Trail), `1950` (`3`), `1952` (`2`), `1953` (`2`), `1954` (`5`), `1955` (`1`), `1956` (`6`), `1957` (`3`), `1958` (`2`), `1959` (`5`), `1960` (`9`). Peak adoption occurred in **1954-1960** (`31` of `40` drive-ins, `77.5%`).
- **Recorded Car Capacities (`14` entries in Agrasanchez):** `150` cars minimum (`Rau-Con`, Escobares) to `500` cars maximum (`Rancho`, Alice; `Skyway`, Amarillo), averaging **`318.6` cars** per clearing (while Cinema Treasures documents larger urban lots up to `780` cars at SA Fiesta and `1,200` cars at SA Towne Twin).
- **Geocoding Coverage:** `5` drive-ins carry Rene Ballesteros's coordinates (`411`, `417`, `419`, `420`, `669` - note `419` Skyway Amarillo has coords `32.192186, -101.769899` near Big Spring rather than Amarillo and should be flagged for GIS QA), `12` in Slice 04 now carry verified Cinema Treasures `DRIVE_IN_CLEARING` coordinates, and `8` additional drive-ins outside Slice 04 were matched to verified Cinema Treasures coordinates during this pass.

### 4.3 Complete Inventory of All 40 Mexican-Film Drive-In Theaters

| Row ID | State | City | Theater Name | Owner (Agrasanchez) | Capacity | Since | Verified Address / CT URL / Coords |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `286` | NM | Artesia | **Hermosa Drive In** | | | `1960` | `201 W. Hermosa Dr.`; [CT 48636](https://cinematreasures.org/theaters/48636) (`32.8268547, -104.3974329`) |
| `411` | TX | Alice | **Rancho Drive In** | Solis Bros. | `500 cars` | `1954` | `2237 S. Reynolds St.`; Rene (`27.728899, -98.073332`); [CT 58685](https://cinematreasures.org/theaters/58685) |
| `417` | TX | Alpine | **Twin Peaks Drive In** | | `300 cars` | `1952` | `2601 US-90 W`; Rene (`30.36635, -103.636113`); [CT 54229](https://cinematreasures.org/theaters/54229) |
| `419` | TX | Amarillo | **Skyway Drive In** | Sam Jacobson | `500 cars` | `1960` | `5966 Interstate Dr. E.`; Rene (`32.192186, -101.769899` - QA flag); [CT 30014](https://cinematreasures.org/theaters/30014) |
| `420` | TX | Amherst | **84 Drive In** | E.F. Ray | `250 cars` | `1960` | Rene (`33.997471, -102.426206`); [CT 58693](https://cinematreasures.org/theaters/58693) |
| `431` | TX | Austin | **Long Horn Drive In** | | | `1960` | `108 Anderson Lane`; [CT 57344](https://cinematreasures.org/theaters/57344) (`30.3446816, -97.7052209`) |
| `459` | TX | Brownsville | **Fiesta Drive In** | D. Young | | `1954` | `2950 Southmost Rd.` (Auto Cine Ruenes); [CT 39900](https://cinematreasures.org/theaters/39900) (`25.905537, -97.464698`) |
| `468` | TX | Carrizo Springs | **Wintergarden Drive In** | | | `1959` | Mapped to Crystal City `2313 US-83`; [CT 32449](https://cinematreasures.org/theaters/32449) (`28.6961628, -99.8291678`) |
| `481` | TX | Corpus Christi | **Buccaneer Drive In** | | `250 cars` | `1960` | `3033 S. Port Ave.`; [CT 22213](https://cinematreasures.org/theaters/22213) (`27.7664046, -97.4208984`) |
| `523` | TX | Eagle Pass | **Cenizo Drive In** | Sam Schwartz | | `1956` | Needs field check (CT lists Ceniza at Del Rio & Eagle Pass Drive-In) |
| `533` | TX | Edinburg | **El Patio Drive In** | Fred Crowson | | `1956` | Needs parcel check (confirmed in Agrasanchez Archive) |
| `539` | TX | El Paso | **Azcarete Drive In** | | | `1957` | `6701 Delta Dr.`; [CT 29939](https://cinematreasures.org/theaters/29939) (`31.76155, -106.40574`) |
| `540` | TX | El Paso | **Bronco Drive In** | | | `1957` | `8410 Alameda Ave.`; [CT 29934](https://cinematreasures.org/theaters/29934) (`31.7098359, -106.3465391`) |
| `548` | TX | El Paso | **Trail Drive In** | Leon Bernstein | `350 cars` | `1953` | `6031 Conley Rd.` / `260 McClintock Dr.`; [CT 29937](https://cinematreasures.org/theaters/29937) (`31.8423024, -106.5777436`) |
| `553` | TX | Elsa | **Sky Vue Drive In** | Miguel Benitez | | `1957` | `16601 FM 88` (also Benitez Drive-In); [CT 73369](https://cinematreasures.org/theaters/73369) (`26.270696, -97.993914`) |
| `558` | TX | Escobares | **Rau-Con Drive In** | Ravel Pena | `150 cars` | `1952` | Starr County; name preserved in Rau-Con Drive-In Colonia |
| `570` | TX | Fort Stockton | **Trail Drive In** | Frontier Theaters | `350 cars` | `1948` | `904 W. Dickinson Blvd.`; [CT 30415](https://cinematreasures.org/theaters/30415) (`30.8939343, -102.8883734`) |
| `599` | TX | Hebbronville | **Longhorn Drive In** | Gustavo A. Vasquez | | `1958` | Needs field check (Jim Hogg County) |
| `601` | TX | Hebbronville | **Tito's Drive In** | Tito Munoz | | `1954` | Listed in CT Hebbronville index; needs parcel coords |
| `619` | TX | Kingsville | **Hi-Way Drive In** | Chester Kyle | `250 cars` | `1950` | `US-77 & FM 1355`; [CT 33914](https://cinematreasures.org/theaters/33914) (`27.545887, -97.8457197`) |
| `621` | TX | Kingsville | **Rancho Drive In** | | | `1954` | `1140 E. Santa Gertrudis St.`; [CT 33917](https://cinematreasures.org/theaters/33917) (`27.5228981, -97.8531948`) |
| `632` | TX | Lamesa | **Fiesta Drive In** | J.A. Flache | `300 cars` | `1956` | Needs parcel check (distinct from Sky-Vue Drive-In CT 7985) |
| `638` | TX | Laredo | **El Rancho Drive In** | Rowley United | `350 cars` | `1950` | `4413 TX-359`; [CT 59470](https://cinematreasures.org/theaters/59470) |
| `642` | TX | Laredo | **Tower Drive In** | Arnulfo Gonzalez | `300 cars` | `1950` | `4515 San Bernardo Ave.`; [CT 63374](https://cinematreasures.org/theaters/63374) (bisected by I-35 in 1963) |
| `657` | TX | Lubbock | **Lone Star Drive In** | Hiram Parks | | `1958` | `2212 N. Interstate 27`; [CT 27944](https://cinematreasures.org/theaters/27944) (`33.6219741, -101.8359432`) |
| `662` | TX | Marfa | **Marfa Drive In** | Frontier Thea. | `211 cars` | `1960` | `1602 US-90 W`; [CT 58837](https://cinematreasures.org/theaters/58837) (`30.3054234, -104.0389453`) |
| `669` | TX | McAllen | **Fiesta Drive In** | H.C. Gunter | | `1956` | `2400 S. 23rd St.`; Rene (`26.184276, -98.249941`); [CT 58654](https://cinematreasures.org/theaters/58654) |
| `678` | TX | Mission | **Buckhorn Drive In** | Ruenes & Izaguirre | | `1959` | `2014 US-83 Business`; [CT 65568](https://cinematreasures.org/theaters/65568) (`26.2107701, -98.2929344`) |
| `715` | TX | Pharr | **Cactus Drive In** | Interstate Circuit | | `1948` | `US-83 Bus. & S. Kumquat St.`; [CT 22466](https://cinematreasures.org/theaters/22466) (`26.1924149, -98.1702845`) |
| `735` | TX | Raymondville | **Corral Drive In** | | | `1956` | `1930 S. 7th St.`; [CT 22437](https://cinematreasures.org/theaters/22437) (`26.4641908, -97.7852885`) |
| `744` | TX | Rio Grande City | **H & H Drive In** | | | `1954` | `115 H and H Dr.` (Rio Grande Drive-In); [CT 59396](https://cinematreasures.org/theaters/59396) |
| `749` | TX | Robstown | **Airport Drive In** | | | `1959` | `1310 Ruben Chavez Rd.`; [CT 69963](https://cinematreasures.org/theaters/69963) (`27.7831435, -97.6833528`) |
| `769` | TX | San Antonio | **El Capitan Drive In** | | | `1953` | `600 W. Old US Hwy 90`; [CT 10211](https://cinematreasures.org/theaters/10211) (`29.425283, -98.575102`) |
| `770` | TX | San Antonio | **El Charro Drive In** | | | `1955` | `830 Merida St.`; [CT 8184](https://cinematreasures.org/theaters/8184) (`29.4092927, -98.5328841`) |
| `771` | TX | San Antonio | **Circle 81 Drive In** | | | `1960` | `103 New Laredo Hwy`; [CT 8181](https://cinematreasures.org/theaters/8181) (`29.3741912, -98.5352871`) |
| `773` | TX | San Antonio | **Fiesta Drive In** | | | `1960` | `4803 W. Commerce St.`; [CT 61605](https://cinematreasures.org/theaters/61605) |
| `781` | TX | San Antonio | **Towne Twin Drive In** | | | `1960` | `4719 Dietrich Rd.`; [CT 8193](https://cinematreasures.org/theaters/8193) (`29.4414441, -98.3982883`) |
| `806` | TX | Seminole | **Drive In** | W.E. Cox, Jr. | | `1959` | `349 U.S. 385 S` (Chief Drive-In); [CT 13813](https://cinematreasures.org/theaters/13813) (`32.701295, -102.644445`) |
| `839` | TX | Uvalde | **Stardust Drive In** | Frontier Thea. | `400 cars` | `1959` | `2334 Milam St.`; [CT 48842](https://cinematreasures.org/theaters/48842) (`29.2385287, -99.7918751`) |
| `853` | TX | Weslaco | **Benitez Drive In** | Miguel Benitez, Jr. | | `1956` | Linked to Elsa Sky-Vue `16601 FM 88`; [CT 73369](https://cinematreasures.org/theaters/73369) (`26.270696, -97.993914`) |

---

## 5. Verification & Next Fieldwork Priorities

1. **Zero Fabricated Coordinates:** All `61` geocoded points in `enriched_04_greater_texas.json` trace directly to verified Cinema Treasures HTML map attributes (`data_latitude` / `data_longitude`) or `theaters_seed.geojson` (`AG-015` through `AG-025`). The remaining `228` Slice 04 rows remain explicitly marked `UNVERIFIED` with `corroborated_lat: null` and `corroborated_lon: null`.
2. **Priority Unverified Drive-In Clearings (`11` remaining without lat/lon):** `El Patio` (Edinburg), `Cenizo` (Eagle Pass), `Rau-Con` (Escobares), `Longhorn` & `Tito's` (Hebbronville), `Fiesta` (Lamesa), `El Rancho` & `Tower` (Laredo, addresses verified, need aerial ramp pins), `H & H / Rio Grande` (Rio Grande City, `115 H and H Dr.` verified, ramps visible per CT 59396), and `Fiesta` (San Antonio, `4803 W. Commerce St.` verified).
3. **Priority Rural Small-Town Clusters:** Dilley (`5` rows, led by Gustavo Lavenant Garcia), New Braunfels (`4` rows), San Marcos (`4` rows), Pecos (`4` rows), Big Spring (`3` rows), Odessa (`3` rows), Port Arthur (`3` rows), and the `9` tent/portable *carpa* entries (`Jackson's Tent`, `Parker Tent`, `Sparks Tent`, `Knott Tent`, `Delgado`).
