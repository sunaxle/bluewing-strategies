# Rio Grande Valley and South Texas Borderlands Teatros: Field Corroboration Dossier (1920 to 1960)

**Corpus Scope:** 163 theater records across 51 municipalities in the Rio Grande Valley (RGV), Upper Border, Winter Garden, Brush Country, and Coastal Bend of South Texas, extracted from René Ballesteros's digitization of Rogelio Agrasánchez Jr.'s 1920 to 1960 directory (`slice_01_rgv_and_south_texas.json`) and cross-matched against our 42-theater benchmark file (`theaters_seed.geojson`), Cinema Treasures, Historical Marker Database (HMDB), Texas Historical Commission (THC) markers, and municipal/county address records.

---

## 1. Executive Audit and Spatial Corroboration Summary

Across the 163 RGV and South Texas records in `enriched_01_rgv_south_texas.json`:

| Metric | Count | Share of Corpus | Notes |
| --- | ---: | ---: | --- |
| **Total RGV & South Texas Rows** | **163** | 100.0% | 51 cities/towns from Brownsville to Del Rio, Corpus Christi, and Victoria |
| **Preserved René Coordinates (`has_rene_coords: true`)** | **10** | 6.1% | Alamo (1), Alice (5), McAllen (4); coordinates untouched per protocol |
| **Newly Corroborated with Verified Coordinates** | **124** | 76.1% | 81.0% of the 153 rows lacking René coordinates |
| **Total Geocoded Coverage (René + Corroborated)** | **134** | 82.2% | Verified rooftop, drive-in clearing, or downtown intersection points |
| **Precision: `STOREFRONT_ROOFTOP`** | **43** | 26.4% | Verified street-number rooftop or parcel coordinates |
| **Precision: `DRIVE_IN_CLEARING`** | **14** | 8.6% | Verified drive-in highway parcel or ramp footprint coordinates |
| **Precision: `MAIN_ST_INTERSECTION`** | **67** | 41.1% | Verified historic downtown intersection or Main Street corridor |
| **Precision: `UNVERIFIED`** | **29** | 17.8% | Ephemeral *carpas*/tents or unaddressed rural/urban venues (not fabricated) |
| **Exact Matches to `theaters_seed.geojson`** | **17** | 10.4% | Matching 16 distinct seed features (Brownsville AG-004 covers 2 name eras) |
| **Verified Cinema Treasures URLs** | **4** | 2.5% | Alamo #66668, Alice Rancho #58685, McAllen Cine El Rey #1257, Fiesta #58654 |
| **2026 Status: Standing Structures (Rows / Distinct Sites)** | **27 / 25** | 16.6% | Brownsville 1100 E. Washington and Mission 507 N. Conway each span 2 rows |
| **2026 Status: Demolished, Inundated, or Ephemeral Tent** | **110** | 67.5% | Includes 1 town inundated by Falcon Dam (Zapata, 1953) and 8 tent/carpa rows |
| **2026 Status: Needs Aerial / Field Verification** | **26** | 16.0% | Includes 8 René-verified rows and unconfirmed small-town buildings |

### Temporal Wave of Mexican Film Exhibition (163 Rows)
- **1930s (26 venues):** Early sound-era pioneers in downtown border cores (Weslaco Nacional 1935, Mercedes Rio 1935, Brownsville Queen 1935 & El Tiro 1937, Mission Lomita 1937 & Carpa Concordia 1938, Alamo 1938, Donna Chapultepec 1938, San Juan Carpa Jalisco 1938, plus 1939 expansions across Asherton, Cotulla, Edinburg, Harlingen/San Benito Juarez, Laredo, McAllen, Eagle Pass, Edcouch, and Kingsville/Taft tent shows).
- **1940s (94 venues):** Peak Golden Age expansion (57.7% of all listings), fueled by wartime and postwar agricultural labor growth, Clasa-Mohme and Azteca Films distribution, and the rapid build-out of purpose-built Spanish-language houses across every Valley rail town and Winter Garden community.
- **1950s (40 venues):** Drive-in explosion and neighborhood suburbanization (21 explicitly named drive-ins across the full dataset, plus San Pedro Drive-In in Robstown, for 22 outdoor operations total), led by entries between 1950 and 1959.
- **1960s (3 venues):** Late-wave conversions to Spanish-language programming (Corpus Christi Buccaneer Drive-In 1960, Eagle Pass Iris 1960, Laredo Plaza 1960).

---

## 2. The Miguel Benítez Family Circuit Across the Mid-Valley

The **Benítez Theatre Circuit**, founded in Weslaco by **Miguel Benítez Sr.** alongside his wife Lupita and operated with sons Miguel Jr., Héctor, René ("Coco"), and Reynaldo, formed the backbone of Spanish-language exhibition across Hidalgo and western Cameron counties.

In Agrasánchez's raw ledger, **11 records** carry an explicit Benítez family owner attribution, while archival corroboration links **3 additional venues** (14 rows total, representing 13 distinct physical sites):

1. **Weslaco (Circuit Headquarters):**
   - **Iris (`row_id` 854):** Opened ca. 1924 by Miguel Benítez Sr. as an early silent movie house directly across Texas Blvd. from Teatro Nacional; listed for 1946 Spanish-language programming (400 seats). Demolished.
   - **Nacional (`row_id` 855 / `AG-013`):** Opened 1926 at **108 N. Texas Blvd.** (historically 108 N. Texas St., 800 seats); the flagship headquarters of the Benítez Circuit. Now demolished and occupied by a restaurant (*Taqueria De Jalisco #2*).
   - **Benitez Drive-In / Sky-Vue (`row_id` 853 & `row_id` 553):** Opened February 1949 south of Elsa along FM 88 (**16601 FM 88**) by Archer Theater Corp.; acquired by Miguel Benítez Jr. in 1956 to 1957 and cross-listed in Agrasánchez under both Elsa ("Sky Vue Drive In") and Weslaco ("Benitez Drive In") due to postal boundary overlap. Visible in 1970 aerials, demolished by the 1980s.
2. **Edinburg:**
   - **Juarez (`row_id` 534 / `AG-009`):** Opened ca. 1930 as Valley Theatre at **222 E. Harriman Blvd.** (now **222 E. University Dr. / SH 107**), renamed Juarez ca. 1939 to 1940 and operated across periods by Mrs. B.M. Sohn, L.J. Montague, and the Benítez Circuit. **Standing today**, renovated into commercial/law offices.
   - **Roxy (`row_id` 535):** 600-seat theater operated by Miguel Benítez starting 1946. Demolished.
   - **Alameda (`row_id` 531):** 866-seat flagship opened 1952 by Miguel Benítez Jr., hosting first-run Mexican cinema and live *variedades*. Demolished.
3. **Donna:**
   - **Palacio (`row_id` 519):** Operated by Miguel Benítez starting 1950 in East Donna, immediately adjacent to Manuel M. Womble's Del Rey / Rey Theatre (`row_id` 520, damaged/destroyed by fire in October 1955).
   - **Rio (`row_id` 521):** 490-seat theater (listed under Albert Womble in 1939 and also recorded in Benítez Circuit histories).
4. **Elsa:**
   - **Alameda / Balli / Roxy (`row_id` 551):** 350-seat house opened by M. Benítez (May 1947 as Roxy; sequential names Balli, Roxy, Alameda). Demolished.
   - **Tropic (`row_id` 554):** 740-seat theater opened July 1950 by Grover C. & H. Edwin Harris on downtown Broadway St.; acquired by the Benítez Circuit in 1955 and famous nationally for 14-cent anti-inflation ticket stunts and drought rain-refund promotions. Demolished.
5. **Edcouch:**
   - **Texas (`row_id` 529):** 300-seat venue operated by Miguel Benítez from 1939 into the early 1960s along SH 107. Demolished.
6. **Santa Rosa:**
   - **Rex / Rio (`row_id` 801):** 300-seat theater operated by Miguel Benítez from 1944 (also linked to the circuit's Lux Theatre in Santa Rosa). Demolished.
7. **Pharr:**
   - **El Capitan (`row_id` 716):** 250-seat theater at **406 N. Cage Blvd.**, opened 1954 by Miguel Benítez Jr. and managed for decades by René "Coco" Benítez Sr. and his wife Elva. **Standing today** with its recognizable facade and marquee repurposed for commercial retail.

---

## 3. Harlingen's Teatro Grande and the Agrasánchez Hometown Legacy

Harlingen (Cameron County) occupies a foundational place in Mexican-American film historiography because it is both home to **Teatro Grande** (`row_id` 592 / `AG-001`) and the civic home of the **Agrasánchez Film Archive**, established by **Rogelio Agrasánchez Jr.** (son of Mexican producer-distributor Rogelio Agrasánchez Sr.).

- **Teatro Grande (`507 W. Harrison Ave.`, `row_id` 592 / `AG-001`):** Opened February 21, 1942 near Harlingen's *La Placita* district as the city's largest dedicated Spanish-language movie house (listed at 700 seats in Agrasánchez, 617 in Cinema Treasures, 900 in seed metadata). During World War II, it anchored community war-bond drives and patriotic screenings, and later hosted early *Noche de Aficionados* talent nights where San Benito native Baldemar Huerta (**Freddy Fender**) performed. Agrasánchez's raw ledger printed `"507 N. Harrison"`, which is a cardinal-direction typo for **507 W. Harrison Ave.** (`26.190581, -97.700191`). The historic structure **remains standing** (vacant, with civic restoration proposals).
- **Strand Theatre (`111 W. Jackson Ave.`, `row_id` 594):** Opened November 25, 1937 (380 to 400 seats; Lew Bray / Interstate). Agrasánchez listed `"111 S. Jackson"`, whereas Cinema Treasures confirms **111 W. Jackson Ave.** (`26.1908, -97.6973`). The building **remains standing** in commercial retail use.
- **Azteca (`472 S. F St.`, `row_id` 591 / `AG-002`):** Also known historically as the **Olmo Theatre** (cited at 424 to 472 S. F St.). Note that `theaters_seed.geojson` (`AG-002`) placed Teatro Azteca along W. Jackson Ave. (`26.19125, -97.6962`), whereas Agrasánchez and CinemaTour locate it on S. F St. Demolished.
- **Royal (`row_id` 593):** Listed for 1940 in Agrasánchez without street address or seat count; unindexed on Cinema Treasures and lost.

---

## 4. Regional Corridors: Brownsville, McAllen, Laredo, Corpus Christi, and Beyond

### Brownsville (8 Rows: High Downtown Survival Rate)
Brownsville's East Washington Street and 14th Street corridor forms one of the densest surviving clusters of historic borderland theater architecture in Texas:
- **1100 E. Washington St. (`El Tiro` `row_id` 458 and `Mexico` `row_id` 461 / `AG-004`):** A single historic parcel (`25.902259, -97.498073`) whose name evolved from **Dreamland Theatre** to **El Tiro** (late 1930s under David J. Young Sr.) and, following a devastating fire, reopened April 24, 1945 as the 900-seat **Teatro Mexico**. Structure stands in downtown commercial use.
- **1037 E. Washington St. (`Iris`, `row_id` 457 / `AG-005`):** Opened August 18, 1946 by D.J. Young (`25.90283, -97.49854`), standing today as commercial retail. (Seed `AG-005` placed Iris on nearby E. Elizabeth St.; corroboration confirms 1037 E. Washington St.)
- **1114 E. Washington St. (`Grande`, `row_id` 460):** Opened June 11, 1948 in Streamline Moderne style by architect Jack M. Corgan for Leon Circuit of Dallas (`25.902195, -97.498068`); closed 1969; standing in commercial retail use.
- **1118 E. Washington St. (`Dittman`, `row_id` 456):** Built 1910 by Adolf Frederick Dittmann (spelled "Dittman" in Agrasánchez) as Brownsville's first purpose-built movie/vaudeville building, later known as the Rio Theatre next door to the Grande.
- **1244 E. 14th St. at E. Harrison St. (`Victoria`, `row_id` 462 / `AG-003`):** Opened November 25, 1946 by **Brady & Ruenes** (Don Ramón and Esther Treviño Ruenes, 1,000 seats), hosting *noche de los aficionados* broadcasts and live visits from stars such as Pedro Infante until closing in 1993. Standing today as retail space. (Note: `theaters_seed.geojson` `AG-003` listed `1143 E. Adams St.`, whereas Agrasánchez `"Harrison & 14th"` and Cinema Treasures confirm `1244 E. 14th St.` at E. Harrison St., `25.9079, -97.4950`.)
- **1125 E. Elizabeth St. (`Queen`, `row_id` 463):** Operated by L.D. Brown and Valley exhibitor Paco Betancourt (`25.9015, -97.4923`), an early Valley venue for sound pictures; demolished.
- **2950 Southmost Rd. (`Fiesta Drive In`, `row_id` 459):** Opened 1954 by Ezell / D. Young (`25.8753, -97.4338`); demolished and redeveloped into a commercial/grocery pad.

### McAllen and Upper-Mid Valley (McAllen, Mission, San Juan, Pharr, San Benito, Mercedes)
- **McAllen (`row_id` 667 to 670, all `has_rene_coords: true`):** Anchored by the standing Art Deco **Cine El Rey** (`311 S. 17th St.`, `row_id` 668 / `AG-006`, CT #1257), alongside **México / Azteca** (`200 S. Guerra St.`, `row_id` 667 / `AG-007`), **Mexico** (`row_id` 670, E.R. Ruenes), and **Fiesta Drive In** (`2400 S. 23rd St.`, `row_id` 669, CT #58654). Note that seed `AG-008` (**Teatro Anáhuac**, S. 15th & Beaumont) does not appear in Agrasánchez's 163-row export.
- **Mission (`row_id` 678 to 682):** **Rex** (`507 N. Conway Ave.`, `row_id` 681) and **Rio** (`516 S. Doherty Ave.`, `row_id` 682) occupy the same through-lot historic complex built ca. 1912 by Juan Bautista Barberá as **Teatro La Paz** (later Concordia -> Rex -> Río), commemorated today as a Recorded Texas Historic Landmark (`26.21095, -98.32527`). Note that seed `AG-011` (**Teatro Lomelí / Border Theatre**, `905 N. Conway Ave.`, opened April 1942 with mosaic murals and early Valley air conditioning) is absent from Agrasánchez's Mission roster.
- **San Benito (`row_id` 783 to 785):** **Juarez** (`row_id` 783, NE corner of Hidalgo & Landrum, misspelled "Ladrum" in Agrasánchez) was a 200-seat wooden house built in the 1920s by Ramón and Esther Ruenes; after Ramón's death in 1940, Esther Ruenes built **Ruenes Theatre** (`567 W. Robertson St.`, `row_id` 785 / `AG-012`) using bricks salvaged from an earlier theater in Rio Grande City. The Ruenes building remains standing in dilapidated condition.
- **Mercedes (`row_id` 673):** **Rio** at `157 N. Texas Ave.` (`26.1518, -97.9122`), built 1912 by bricklayer René Barberá as Mercedes's own *Teatro La Paz* and reopened 1935 by Interstate; still standing with preservation concerns.

### Laredo (9 Rows: Gateway Border Exhibition Hub)
- **Azteca (`313 Lincoln St.`, `row_id` 634 / `AG-021`):** Opened ca. 1922 as Lincoln Theater / Teatro Nacional and renamed El Azteca in the 1930s; commemorated by Texas Historical Commission Marker No. 12288 (*El Barrio Azteca*). Demolished.
- **Plaza (`1018 Hidalgo St.`, `row_id` 637):** 1,600-seat Streamline Moderne flagship (`27.5057, -99.5076`), standing and under municipal preservation/restoration.
- **Tivoli (`510 Flores Ave.`, `row_id` 641 / `AG-022`):** Reconstructed 1933 by W. Scott Dunne from the 1915 Strand Theatre (`27.5134, -99.5078`); historic structure remains standing. (Seed `AG-022` placed Tivoli on Iturbide St.; corroboration confirms 510 Flores Ave.)
- **Rialto (`1216 Hidalgo St.`, `row_id` 639):** Standing commercial suite (`27.5050585, -99.5081829`).
- **Royal (`1211 Hidalgo St.`, `row_id` 640):** 1,000-seat house closed 1976 and demolished.
- **México (`1313 Santa María Ave.`, `row_id` 636):** Demolished.
- **Drive-Ins:** **El Rancho Drive-In** (`4413 TX-359`, `row_id` 638) and **Tower Drive-In** (`4515 San Bernardo Ave.`, `row_id` 642, built by Arnulfo González in 1950 and cleared for IH-35 construction).

### Corpus Christi and the Coastal Bend (25 Rows Across 6 Cities)
- **Corpus Christi (9 rows):** Anchored by **Melba** (`1016 Leopard St.`, `row_id` 483 / `AG-024`, 1927 Spanish Colonial palace demolished summer 2014; seed had placed Melba on Ayers St.), **Agnes** (`1522 Agnes St.`, `row_id` 478), **Avalon** (`127 N. Brownlee Blvd.`, `row_id` 480, converted from Gonzales Gymnasium in 1942), **Panamerican** (`2937 Ruth St.`, `row_id` 484, former open-air airdome), and **Buccaneer Drive-In** (`3033 S. Port Ave.`, `row_id` 481, closed 1983 and now an H-E-B store).
- **Victoria (`row_id` 844 to 847):** **Victoria Theatre** (`206 E. Constitution St.`, `row_id` 847) survives as active community theater *Theatre Victoria*, while Frels Theatres' **Uptown** (`113 W. Constitution St.`) and **Venus** (`204 N. Main St.`) were demolished.

### Winter Garden, Starr County, and Upper Rio Grande (Del Rio, Eagle Pass, Crystal City, RGC, Roma, Zapata)
- **Del Rio (`row_id` 504 to 507):** **Rita** (`746 S. Main St.`, `row_id` 506) survives restored as the *Paul Poag Theatre for the Performing Arts*, while **Texas** (`827 S. Main St.`, `row_id` 507 / `AG-023`, and earlier **Rio** `row_id` 505) displayed a Cantinflas statuette at its box office until 1972. **Princess** (`636 S. Main St.`) was demolished in 1960.
- **Eagle Pass (`row_id` 522 to 526):** **Aztec** (`398 W. Main St.`, `row_id` 522, opened 1915 by Sam Schwartz) remains standing as a dance studio/commercial space.
- **Crystal City (`row_id` 491 to 495):** **Alameda** (`860 W. Zavala St.`, `row_id` 491, boarded up) and **Guild** (`309 W. Zavala St.`, `row_id` 492, closed 2013) both stand, while **Luna / Nacional** (`1005 N. Ave. A at W. Sabine St.`, `row_id` 494 & 495) stood as roofless ruins until demolished ca. 2023.
- **Rio Grande City, Roma, Zapata (`row_id` 741 to 746, 756, 866):** RGC's Art Deco **Garmon** (`212 E. Main St.`, `row_id` 743) still stands as a home furnishings store; **Roma** (`row_id` 756) sits in Roma's historic border plaza; and Zapata's **Rex** (`row_id` 866) was lost when Falcon Dam inundated Old Zapata in 1953, forcing town relocation.

---

## 5. South Texas Drive-In Culture (22 Venues)

Between 1946 and 1960, at least **22 drive-ins** (21 explicitly titled "Drive In" plus Robstown's **San Pedro**, `row_id` 751) brought bilingual outdoor exhibition to agricultural and border families along Highway 83, US 281, US 77, and TX-359:
- **Pioneering Murals & Landmarks:** Pharr's **Cactus Drive-In** (`row_id` 715, 1946, US-83 Bus & S. Kumquat St.) featured a famous cowboy-and-cactus screen mural; Raymondville's **Corral Drive-In** (`row_id` 735, 1930 S. 7th St.) sported a 56-foot neon cowboy-on-a-horse tower; Mission's **Buckhorn Drive-In** (`row_id` 678, 2014 E. Business 83) served upper Hidalgo County under Ruenes & Izaguirre.
- **Survival Rate:** **0%** of the 22 South Texas drive-in theaters remain operating as cinemas in 2026. Virtually every verified drive-in clearing has been absorbed by suburban subdivisions (Buckhorn Mission, Cactus Pharr), grocery stores (Buccaneer Corpus Christi), big-box retail (El Patio Edinburg), highway expansion (Tower Laredo under IH-35), or cleared frontage pads (Corral Raymondville, Rancho Alice).

---

## 6. Street-Renaming and Directory Normalization Patterns

Archival geocoding across RGV and South Texas requires normalizing several systematic street-name and transcription patterns found in Agrasánchez (2006):

1. **Edinburg Railroad Names to University Corridor:** Downtown streets originally named after Southern Pacific Railroad executives were renamed; specifically, **222 E. Harriman Blvd.** (Teatro Juárez, `row_id` 534) became **222 E. University Dr. (SH 107)**.
2. **Old State Highway 4 / US-83 to Business 83:** Across Mission, McAllen, Pharr, San Juan, Alamo, Donna, Weslaco, Mercedes, and La Feria, the pre-expressway spine (**Old State Highway 4 / Old Highway 83**) became **Business US-83** once the parallel US-83 expressway (now I-2) opened. Many drive-ins and theaters (Buckhorn, Cactus, Donna's Palacio/Del Rey) sat directly on this corridor.
3. **Texas Street to Texas Boulevard (Weslaco):** **108 N. Texas St.** (`row_id` 855) and **325 Texas St.** (`row_id` 856) are modern **N. Texas Blvd.** addresses.
4. **Hidalgo Ave. as "Main St." (Raymondville) & Rice St. (Falfurrias):** Agrasánchez recorded `"Main St."` for Raymondville's **Ramon** (`row_id` 737) and **Rio** (`row_id` 739), and `"6th & Main St."` for **Mexico** (`row_id` 736); in Raymondville, **W. Hidalgo Ave.** functions as Main Street (`364` and `339 W. Hidalgo Ave.`). Similarly, Falfurrias's `"Main St."` (`Cactus`, `row_id` 562) maps to **Rice St. (SH 285)**.
5. **Cardinal-Direction & Spelling Typos in Harlingen and San Benito:** Harlingen's **Grande** (`row_id` 592) was printed as `"507 N. Harrison"` instead of **507 W. Harrison Ave.**; **Strand** (`row_id` 594) was printed as `"111 S. Jackson"` instead of **111 W. Jackson Ave.**; and San Benito's **Juarez** (`row_id` 783) printed `"Hidalgo & Ladrum"` for **Hidalgo St. & Landrum St.**
6. **Same-Building Sequential Renamings:** Several distinct rows in Agrasánchez represent sequential incarnations of the exact same building:
   - Brownsville `1100 E. Washington St.`: **El Tiro** (`row_id` 458) -> **Mexico** (`row_id` 461)
   - Mission `507 N. Conway / 516 S. Doherty`: **Rex** (`row_id` 681) -> **Rio** (`row_id` 682)
   - Crystal City `1005 N. Avenue A & W. Sabine St.`: **Nacional** (`row_id` 495) -> **Luna** (`row_id` 494)
   - Del Rio `827 S. Main St.`: **Rio** (`row_id` 505) -> **Texas** (`row_id` 507)
   - Hebbronville `Galbraith St.`: **Texas** (`row_id` 600, burned May 1953) -> **El Rancho** (`row_id` 598, rebuilt 1954)
   - Elsa / Weslaco `16601 FM 88`: **Sky Vue Drive In** (`row_id` 553) <-> **Benitez Drive In** (`row_id` 853)

---

## 7. Top 12 RGV Teatros Primed for 1939 USDA Aerial vs. 2026 Satellite Comparison Plates

These 12 Rio Grande Valley sites combine verified rooftop/parcel coordinates with dramatic 87-year landscape transformation between the **1939 USDA AAA aerial survey** and **2026 high-resolution satellite imagery**:

| Rank | Row ID | City | Theater | Verified Address | Coordinates (Lat, Lon) | Precision | Why It Makes a High-Impact 1939 vs. 2026 Plate |
| ---: | ---: | --- | --- | --- | --- | --- | --- |
| **1** | 592 | Harlingen | **Teatro Grande** (`AG-001`) | 507 W. Harrison Ave. | `26.190581, -97.700191` | `STOREFRONT_ROOFTOP` | 1939 pre-construction corner near *La Placita* vs. 1942 masonry hall still standing in 2026 |
| **2** | 458 / 461 | Brownsville | **El Tiro / Teatro México** (`AG-004`) | 1100 E. Washington St. | `25.902259, -97.498073` | `STOREFRONT_ROOFTOP` | Active 1939 border storefront (El Tiro) vs. 1945 post-fire rebuild standing in 2026 downtown grid |
| **3** | 462 | Brownsville | **Teatro Victoria** (`AG-003`) | 1244 E. 14th St. (E. Harrison) | `25.9079, -97.4950` | `MAIN_ST_INTERSECTION` | 1939 downtown parcel vs. 1946 Brady & Ruenes flagship standing as 2026 retail |
| **4** | 668 | McAllen | **Cine El Rey** (`AG-006`) | 311 S. 17th St. | `26.201484, -98.238232` | `RENE_VERIFIED` | 1939 pre-war S. 17th block vs. 1947 Art Deco marquee intact as active 2026 venue |
| **5** | 534 | Edinburg | **Teatro Juárez** (`AG-009`) | 222 E. University Dr. (old Harriman) | `26.301091, -98.160951` | `STOREFRONT_ROOFTOP` | Standing in 1939 along Harriman Blvd. vs. 2026 renovated offices along SH 107 |
| **6** | 681 / 682 | Mission | **Teatro La Paz / Rex / Río** | 507 N. Conway / 516 S. Doherty | `26.21095, -98.32527` | `STOREFRONT_ROOFTOP` | Built ca. 1912; visible in 1939 Mission aerial and surviving 2026 as Texas Historic Landmark |
| **7** | 785 | San Benito | **Teatro Ruenes** (`AG-012`) | 567 W. Robertson St. | `26.1385, -97.6364` | `STOREFRONT_ROOFTOP` | 1939 lot prior to 1942-1944 salvaged-brick build vs. 2026 standing shell |
| **8** | 673 | Mercedes | **Teatro Río (La Paz)** | 157 N. Texas Ave. | `26.1518, -97.9122` | `STOREFRONT_ROOFTOP` | 1912 masonry theater visible in 1939 USDA frame vs. standing 2026 downtown structure |
| **9** | 855 | Weslaco | **Teatro Nacional** (`AG-013`) | 108 N. Texas Blvd. | `26.1624, -97.9908` | `STOREFRONT_ROOFTOP` | 1926 Benítez flagship clearly visible in 1939 downtown Weslaco vs. demolished 2026 infill |
| **10** | 743 | Rio Grande City | **Garmon Theater** | 212 E. Main St. | `26.3792, -98.8198` | `STOREFRONT_ROOFTOP` | Built ca. 1937; crisp Art Deco roofline visible in 1939 aerial and standing in 2026 |
| **11** | 716 | Pharr | **El Capitan Theatre** | 406 N. Cage Blvd. | `26.1986351, -98.1830202` | `STOREFRONT_ROOFTOP` | 1939 semi-rural Cage Blvd. corridor vs. 1954 Benítez facade & marquee standing in 2026 |
| **12** | 669 | McAllen | **Fiesta Drive-In** | 2400 S. 23rd St. | `26.184276, -98.249941` | `RENE_VERIFIED` | 1939 irrigated agricultural grid vs. 1956 drive-in footprint vs. 2026 urban commercial sprawl |

*(Drive-In Alternates for Plate 12: **Buckhorn Drive-In** at 2014 E. Business 83, Mission `26.22321, -98.29196` and **Sky-Vue / Benitez Drive-In** at 16601 FM 88, Elsa/Weslaco `26.2955, -97.9752`, both contrasting 1939 citrus/row-crop parcels against postwar ramp geometries and 2026 suburban conversion.)*
