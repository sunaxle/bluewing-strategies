/*
 * Comprehensive State (TX 90R / 89R) & Federal (120th / 119th Congress) Keyword Discovery Index
 * Powers 1-Click Keyword Search (including "colonia definition") + Synonym Expansion + "+ Track Bill"
 */

window.LUPE_KEYWORD_SYNONYMS = {
  definition: [
    "definition", "define", "defined", "defining", "classification", "eligibility",
    "criteria", "cutoff", "1990", "2005", "msa cap", "economically distressed",
    "5306", "17.921", "2306.581", "1926c"
  ],
  colonia: [
    "colonia", "colonias", "economically distressed area", "unincorporated",
    "subdivision", "edap", "cdbg", "306c"
  ],
  streetlights: [
    "streetlight", "streetlights", "lighting", "luz para todos", "solar light", "280.003"
  ],
  drainage: [
    "drainage", "flood", "stormwater", "fif", "bric", "water fund", "septic", "sewer"
  ],
  wage: [
    "wage", "minimum wage", "$18", "overtime", "aewr", "living wage", "62.051"
  ],
  heat: [
    "heat", "osha", "water break", "shade", "rest break", "valdivia", "hb 2127", "preemption"
  ],
  "287g": [
    "287(g)", "287g", "sheriff", "ice", "sb 8", "sb 4", "detention", "sensitive locations"
  ],
  tuition: [
    "tuition", "dream act", "tasfa", "plyler", "student", "54.052", "sb 498", "daca"
  ],
  voting: [
    "voting", "voter", "election", "ballot", "sb 1", "poll", "john lewis", "vra", "census"
  ],
  health: [
    "medicaid", "hospital", "ga-46", "postpartum", "chip", "heal act", "fqhc", "clinic"
  ]
};

window.LUPE_DISCOVERY_CATALOG = [
  // =========================================================================
  // 1-4: FEDERAL ("colonia definition") STATUTORY & LEGISLATIVE VEHICLES
  // =========================================================================
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 4498",
    title: "Ensuring Continued Access to Funding for Colonias Act (Federal CDBG Colonia Definition — 2M MSA Cap Update)",
    statutory_citation: "42 U.S.C. § 5306 note (Cranston-Gonzalez Sec. 916)",
    keywords: [
      "colonia definition", "colonia", "definition", "cdbg", "msa cap", "2 million",
      "hud", "10% set-aside", "5306", "el paso", "rgv", "border", "unincorporated", "eligibility"
    ],
    author: "Rep. Veronica Escobar [D-TX-16] & Rep. Vicente Gonzalez [D-TX-34]",
    committee: "House Committee on Financial Services",
    stance: "Support",
    primary_pillar: "luz_para_todos_streetlights_subdivision",
    status: "120th Congress Reintroduction Priority (119th H.R. 4498)",
    summary: "Updates the federal HUD CDBG colonia definition by raising the MSA population cap from 1,000,000 to 2,000,000 so growing border metros like El Paso and the Rio Grande Valley do not lose statutory colonia eligibility for the 10% CDBG Colonia Set-Aside.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/4498"
  },
  {
    jurisdiction: "DC",
    session: "120th",
    bill_number: "42 U.S.C. § 5306 note (Sec. 916 Reform)",
    title: "Cranston-Gonzalez CDBG Colonia Definition Modernization Act (Repeal of Pre-Nov. 28, 1990 Cutoff Date & 15% Set-Aside)",
    statutory_citation: "42 U.S.C. § 5306 note (Pub. L. 101-625, Sec. 916(e))",
    keywords: [
      "colonia definition", "colonia", "definition", "cutoff", "1990", "november 28 1990",
      "cranston-gonzalez", "cdbg", "set-aside", "5306", "hud", "unincorporated", "streetlights", "water"
    ],
    author: "TX-15 / TX-28 / TX-34 & Border Caucus HOLC Draft",
    committee: "House Financial Services / Senate Banking, Housing, and Urban Affairs",
    stance: "Support",
    primary_pillar: "luz_para_todos_streetlights_subdivision",
    status: "HOLC Draft Ready for 120th Congress Filing",
    summary: "Strikes the outdated November 28, 1990 statutory existence cutoff from 42 U.S.C. § 5306 note so post-1990 unincorporated border subdivisions lacking potable water, sewer, or streetlighting qualify under the federal CDBG colonia definition, and expands the set-aside toward 15%.",
    source_url: "https://www.law.cornell.edu/uscode/text/42/5306"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "7 U.S.C. § 1926c (Sec. 306C)",
    title: "USDA Rural Development Colonia Definition Parity & Zero-Match Water/Wastewater Grants",
    statutory_citation: "7 U.S.C. § 1926c (Consolidated Farm and Rural Development Act § 306C); 7 CFR § 1777.4",
    keywords: [
      "colonia definition", "colonia", "definition", "usda", "306c", "1926c",
      "rural development", "water", "wastewater", "septic", "zero match", "eligibility", "1990"
    ],
    author: "House & Senate Agriculture Appropriations / Farm Bill Border Coalition",
    committee: "House & Senate Committees on Agriculture / Appropriations",
    stance: "Support",
    primary_pillar: "colonia_drainage_flood_mitigation",
    status: "Active 120th Congress Farm Bill & FY2028 Ag Appropriations Target",
    summary: "Harmonizes USDA Section 306C statutory and regulatory colonia definitions (7 CFR § 1777.4) by eliminating the October 1, 1989 existence cutoff, removing population-ceiling exclusions, and guaranteeing 100% zero-match grants for septic-to-sewer and potable water hookups.",
    source_url: "https://www.law.cornell.edu/uscode/text/7/1926c"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "42 U.S.C. § 300j-16 & H.R. 4357 / S. 2260",
    title: "EPA Safe Drinking Water Act & NADBank Border Colonia Definition & Eligibility Update",
    statutory_citation: "42 U.S.C. § 300j-16 (SDWA § 1456); 33 U.S.C. § 1381; H.R. 4357 / S. 2260",
    keywords: [
      "colonia definition", "colonia", "definition", "epa", "nadbank", "bwip",
      "safe drinking water", "300j-16", "border", "wastewater", "stormwater", "eligibility"
    ],
    author: "Rep. Juan Vargas [D-CA-52] & Sen. Alex Padilla [D-CA]",
    committee: "House Energy & Commerce / T&I; Senate EPW",
    stance: "Support",
    primary_pillar: "colonia_drainage_flood_mitigation",
    status: "120th Congress Border Water Infrastructure Vehicle",
    summary: "Expands EPA Safe Drinking Water Act (§ 1456) and NADBank Border Water Infrastructure Program colonia definitions beyond narrow pre-1989/1990 incorporation limits and locks in non-reimbursable grants for unincorporated border colonias.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/4357"
  },

  // =========================================================================
  // 5-8: TEXAS STATE ("colonia definition") STATUTORY & 90R VEHICLES
  // =========================================================================
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "TX Water Code § 17.921 & § 15.001 (90R Bill)",
    title: "TWDB Economically Distressed Area & Colonia Definition Modernization (Removing Pre-2005/Pre-1989 Platting Cutoffs for $1B Texas Water Fund & FIF)",
    statutory_citation: "Tex. Water Code §§ 17.921, 17.922, 15.001, 15.531 (EDAP / FIF)",
    keywords: [
      "colonia definition", "colonia", "definition", "twdb", "edap", "17.921",
      "economically distressed", "cutoff", "2005", "1989", "texas water fund", "fif", "drainage", "water"
    ],
    author: "RGV Delegation / Pueblo 90R TLC Draft",
    committee: "House Natural Resources / Senate Water, Agriculture & Rural Affairs",
    stance: "Support",
    primary_pillar: "colonia_drainage_flood_mitigation",
    status: "TLC 90R Statutory Draft Ready for Sponsor Filing",
    summary: "Amends Tex. Water Code § 17.921 to modernize the state 'economically distressed area' and colonia definition by repealing pre-June 1, 2005 and pre-1989 subdivision platting cutoffs that bar newer unincorporated RGV colonias from $1B Texas Water Fund, EDAP, and Flood Infrastructure Fund (FIF) grants.",
    source_url: "https://statutes.capitol.texas.gov/Docs/WA/htm/WA.17.htm#17.921"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "TX Gov't Code § 2306.581 & § 405.021 (90R Bill)",
    title: "TDHCA & Secretary of State Statutory Colonia Definition & Statewide GIS Classification Update (Removing Pre-1990 Cutoff)",
    statutory_citation: "Tex. Gov't Code §§ 2306.581, 405.021, 775.001",
    keywords: [
      "colonia definition", "colonia", "definition", "tdhca", "secretary of state", "2306.581",
      "405.021", "cutoff", "1990", "gis", "classification", "self-help center", "unincorporated"
    ],
    author: "RGV Delegation / Pueblo 90R TLC Draft",
    committee: "House Urban Affairs / Senate Local Government",
    stance: "Support",
    primary_pillar: "housing_contract_for_deed_voting_language_access",
    status: "TLC 90R Statutory Draft Ready for Sponsor Filing",
    summary: "Updates Tex. Gov't Code § 2306.581 (TDHCA Colonia Self-Help Centers) and § 405.021 (Secretary of State Colonia Initiatives) to create a unified, cutoff-free statutory colonia definition and require annual statewide GIS mapping of infrastructure-deficient unincorporated subdivisions.",
    source_url: "https://statutes.capitol.texas.gov/Docs/GV/htm/GV.2306.htm#2306.581"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "SB 61 & Local Gov't Code § 232.021 (90R)",
    title: "Border Colonia Model Subdivision Rules, Spanish Contract-for-Deed & Platting Definition Act",
    statutory_citation: "Tex. Local Gov't Code §§ 232.021, 232.022; Tex. Prop. Code Ch. 5",
    keywords: [
      "colonia definition", "colonia", "definition", "sb 61", "model subdivision rules", "232.021",
      "contract for deed", "platting", "unincorporated", "zaffirini", "border", "subdivision"
    ],
    author: "Sen. Judith Zaffirini [D-SD-21]",
    committee: "Senate State Affairs / Senate Local Government",
    stance: "Support",
    primary_pillar: "housing_contract_for_deed_voting_language_access",
    status: "Pre-filed for 90th Texas Legislature (90R)",
    summary: "Expands Model Subdivision Rules and residential executory-contract (contract-for-deed) definitions under Local Gov't Code § 232.021 and Prop. Code Ch. 5 to cover peri-urban colonias beyond the 50-mile border strip and mandate Spanish-language disclosures and title conversion protections.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=SB61"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "TX Transp. Code § 280.003 & Local Gov't Code § 232.071 (90R)",
    title: "Luz Para Todos County Colonia Streetlight & Fire-Hydrant Eligibility Definition Expansion (75% MHI Unincorporated Standard)",
    statutory_citation: "Tex. Transp. Code § 280.003; Tex. Local Gov't Code §§ 232.071, 552.001; Tex. Tax Code § 31.01",
    keywords: [
      "colonia definition", "colonia", "definition", "luz para todos", "streetlights", "lighting",
      "280.003", "232.071", "fire hydrant", "75% mhi", "unincorporated", "county authority"
    ],
    author: "RGV Delegation / Pueblo 90R TLC Draft",
    committee: "House County Affairs / Senate Local Government",
    stance: "Support",
    primary_pillar: "luz_para_todos_streetlights_subdivision",
    status: "TLC 90R Priority Vehicle (Cumbre 2024 Res. 8)",
    summary: "Broadens the statutory colonia lighting and utility-district definition under Transp. Code § 280.003 so any unincorporated subdivision with median household income at or below 75% of area median income—regardless of platting date—is eligible for county streetlights, fire hydrants, and streamlined 75%-petition assessments.",
    source_url: "https://statutes.capitol.texas.gov/Docs/TN/htm/TN.280.htm#280.003"
  },

  // =========================================================================
  // 9-20: COLONIA INFRASTRUCTURE, STREETLIGHTS, DRAINAGE & BROADBAND (TX & DC)
  // =========================================================================
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 1921 (TLC 90R Streetlight Fund)",
    title: "Permanent Colonia Streetlighting, Drainage & Housing Infrastructure Fund (GAA Rider + Dedicated Account)",
    statutory_citation: "Tex. Gov't Code Ch. 2306; Tex. Transp. Code § 280.003",
    keywords: [
      "streetlights", "lighting", "luz para todos", "solar light", "colonia", "drainage",
      "permanent fund", "gaa rider", "assessment", "280.003"
    ],
    author: "RGV House Delegation (90R Pueblo Priority)",
    committee: "House Appropriations / County Affairs",
    stance: "Support",
    primary_pillar: "luz_para_todos_streetlights_subdivision",
    status: "90R Pueblo Agenda Priority Vehicle",
    summary: "Establishes a recurring state matching fund for county-installed LED and solar streetlighting, caliche-to-paved road upgrades, and lot-level drainage in unincorporated colonias without overburdening low-income property tax bills.",
    source_url: "https://capitol.texas.gov/tlodocs/90R/billtext/html/"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "SB 432",
    title: "TWDB Flood Infrastructure Fund (FIF) & EDAP 0% Local-Match Waiver for Economically Distressed Colonias",
    statutory_citation: "Tex. Water Code §§ 15.531, 15.534, 17.921",
    keywords: [
      "drainage", "flood", "fif", "edap", "twdb", "0% match", "waiver",
      "colonia", "stormwater", "water fund", "economically distressed"
    ],
    author: "Sen. Juan \"Chuy\" Hinojosa [D-SD-20] / RGV Senate",
    committee: "Senate Water, Agriculture & Rural Affairs",
    stance: "Support",
    primary_pillar: "colonia_drainage_flood_mitigation",
    status: "Pre-filed for 90R",
    summary: "Authorizes 100% grant / 0% local-match financing under TWDB FIF and EDAP for drainage districts and counties serving unincorporated colonias unable to issue local general-obligation debt.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=SB432"
  },
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "SB 1967",
    title: "Flood Infrastructure Fund Eligibility Expansion for Colonia Outfalls & Urbanizing Drainage Ditches",
    statutory_citation: "Tex. Water Code § 15.534",
    keywords: [
      "drainage", "flood", "fif", "stormwater", "zanjas", "outfall", "colonia", "water fund"
    ],
    author: "Sen. Juan \"Chuy\" Hinojosa [D-SD-20]",
    committee: "Senate Water, Agriculture & Rural Affairs",
    stance: "Support",
    primary_pillar: "colonia_drainage_flood_mitigation",
    status: "89R Benchmark / 90R Implementation Watch",
    summary: "Expands Flood Infrastructure Fund project eligibility to cover regional drainage channels, detention basins, and colonia flood-relief outfalls across Hidalgo, Cameron, Starr, and Willacy Counties.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB1967"
  },
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "SB 7",
    title: "Texas Water Fund Constitutional Implementation & TWDB Colonia Allocation Safeguards",
    statutory_citation: "Tex. Water Code Ch. 15 (Subch. H-1); Tex. Const. Art. III, § 49-d-16",
    keywords: [
      "water fund", "twdb", "edap", "drainage", "water", "sewer", "colonia", "sb 7"
    ],
    author: "Sen. Charles Perry [R-SD-28] (RGV Equity Amendments)",
    committee: "Senate Water, Agriculture & Rural Affairs",
    stance: "Amend",
    primary_pillar: "colonia_drainage_flood_mitigation",
    status: "89R Enacted Framework / 90R GAA Rider Target",
    summary: "Oversees multi-billion-dollar Texas Water Fund allocations; LUPE advocates statutory carve-outs and GAA riders ensuring direct 0%-match EDAP and colonia first-time water/sewer hookup allocations.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB7"
  },
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "SB 2204",
    title: "Uniform Grant & Contract Management Streamlining for Small Colonia Water & Drainage Districts",
    statutory_citation: "Tex. Gov't Code Ch. 783",
    keywords: [
      "drainage", "grant", "twdb", "colonia", "water", "rural", "match", "administration"
    ],
    author: "Sen. César Blanco [D-SD-29]",
    committee: "Senate Business & Commerce",
    stance: "Support",
    primary_pillar: "colonia_drainage_flood_mitigation",
    status: "89R Benchmark / 90R Follow-Up",
    summary: "Reduces redundant state grant compliance hurdles so small rural water supply corporations and county drainage precincts serving colonias can draw down state infrastructure funds rapidly.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB2204"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 4669",
    title: "Fixing Emergency Management for Americans (FEMA) Act & FEMA BRIC Colonia Flood Match Protections",
    statutory_citation: "42 U.S.C. § 5133 (Stafford Act § 203); H.R. 4669",
    keywords: [
      "drainage", "flood", "fema", "bric", "hmgp", "stormwater", "colonia", "disaster", "match waiver"
    ],
    author: "Rep. Sam Graves [R-MO-06] & Rep. Rick Larsen [D-WA-02]",
    committee: "House Transportation & Infrastructure",
    stance: "Amend",
    primary_pillar: "colonia_drainage_flood_mitigation",
    status: "120th Congress Carryover + BRIC Reinstatement Litigation",
    summary: "Reforms FEMA disaster and pre-disaster mitigation grants; LUPE pushes explicit economically-distressed colonia cost-share waivers (90/10 or 100% federal share) and restoration of cancelled FEMA BRIC drainage funding.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/4669"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 869",
    title: "Rural & Unincorporated Colonia Broadband Last-Mile Pole-Attachment & Deployment Act",
    statutory_citation: "Tex. Gov't Code Ch. 490I; Tex. Util. Code Ch. 252",
    keywords: [
      "broadband", "internet", "digital equity", "colonia", "rural", "pole attachment", "homework gap"
    ],
    author: "Rep. Terry Canales [D-HD-40] / Rural Broadband Sponsors",
    committee: "House State Affairs",
    stance: "Support",
    primary_pillar: "broadband_digital_inclusion",
    status: "Pre-filed for 90R",
    summary: "Facilitates affordable fiber and fixed-wireless broadband expansion into underserved rural counties and unincorporated colonias by streamlining utility pole attachments and county right-of-way access.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB869"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 1298",
    title: "Rural First-Responder & Colonia Emergency Corridor Broadband Network Parity Act",
    statutory_citation: "Tex. Gov't Code Ch. 490I",
    keywords: [
      "broadband", "first responder", "ems", "colonia", "internet", "rural", "public safety"
    ],
    author: "90R Rural Infrastructure Sponsors",
    committee: "House Homeland Security & Public Safety",
    stance: "Support",
    primary_pillar: "broadband_digital_inclusion",
    status: "Pre-filed for 90R",
    summary: "Extends high-reliability broadband connectivity to volunteer fire departments, EMS stations, and emergency corridors serving unincorporated colonias.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB1298"
  },
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "SB 1405",
    title: "Broadband Infrastructure Acceleration & Consumer Internet Tax Relief",
    statutory_citation: "Tex. Gov't Code Ch. 490I; Tex. Tax Code Ch. 151",
    keywords: [
      "broadband", "internet", "tax", "digital inclusion", "colonia", "affordability"
    ],
    author: "Sen. Robert Nichols [R-SD-03]",
    committee: "Senate Business & Commerce",
    stance: "Support",
    primary_pillar: "broadband_digital_inclusion",
    status: "89R Benchmark / 90R Oversight",
    summary: "Reduces taxes and permitting bottlenecks on residential broadband deployment in unserved Texas census blocks.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB1405"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "47 U.S.C. § 1702 & § 1721 (BEAD / Digital Equity)",
    title: "Federal BEAD Fiber Deployment & Digital Equity Act Grant Reinstatement for Border Colonias",
    statutory_citation: "47 U.S.C. §§ 1702, 1721 et seq.",
    keywords: [
      "broadband", "bead", "digital equity", "ntia", "internet", "colonia", "spanish", "digital literacy"
    ],
    author: "U.S. House & Senate Commerce Oversight / NDIA Coalition",
    committee: "House Energy & Commerce; Senate Commerce",
    stance: "Support",
    primary_pillar: "broadband_digital_inclusion",
    status: "120th Congress Implementation & Appropriations Defense",
    summary: "Protects Texas BEAD last-mile fiber subgrants for colonias and defends Digital Equity Act funding supporting bilingual adult digital-literacy classes at community centers.",
    source_url: "https://www.law.cornell.edu/uscode/text/47/1702"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "TX Local Gov't Code Ch. 42 & 43 (ETJ Carve-Out)",
    title: "Colonia ETJ Disannexation Protection & Municipal Utility Service Safeguard Act",
    statutory_citation: "Tex. Local Gov't Code §§ 42.101, 43.001, 232.021",
    keywords: [
      "colonia", "etj", "disannexation", "subdivision", "water", "sewer", "preemption", "unincorporated"
    ],
    author: "RGV Delegation Defensive Watch",
    committee: "House Land & Resource Management / Senate Local Government",
    stance: "Amend",
    primary_pillar: "luz_para_todos_streetlights_subdivision",
    status: "90R Defensive & Amendment Watch",
    summary: "Prevents speculative developer ETJ release petitions from stripping colonias of municipal water/wastewater extension agreements and Model Subdivision Rule protections.",
    source_url: "https://statutes.capitol.texas.gov/Docs/LG/htm/LG.42.htm"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "TX Health & Safety Code § 382.05195 (Concrete Batch Plants)",
    title: "Colonia Air Quality & Concrete Batch Plant / Stone Crusher Buffer Zone & Bilingual Notice Act",
    statutory_citation: "Tex. Health & Safety Code §§ 382.05195, 382.056",
    keywords: [
      "concrete batch plant", "tceq", "air permit", "pollution", "asthma", "colonia",
      "spanish notice", "environmental justice", "buffer"
    ],
    author: "RGV & Harris County Environmental Justice Caucus",
    committee: "House Environmental Regulation / Senate Natural Resources",
    stance: "Support",
    primary_pillar: "healthcare_medicaid_community_health",
    status: "90R Clean Air & Colonia Public Health Priority",
    summary: "Requires TCEQ to enforce mandatory minimum setback distances from colonia homes and schools for concrete batch plants, conduct cumulative air-particulate modeling, and publish permit notices in Spanish.",
    source_url: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.382.htm#382.05195"
  },

  // =========================================================================
  // 21-30: WORKER RIGHTS, $18 MINIMUM WAGE, HEAT SAFETY & PREEMPTION (TX & DC)
  // =========================================================================
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 246",
    title: "Texas Living Minimum Wage Act ($18/hr Phased Standard & Tipped/Agricultural Wage Parity)",
    statutory_citation: "Tex. Labor Code § 62.051",
    keywords: [
      "wage", "minimum wage", "$18", "living wage", "62.051", "farmworker",
      "overtime", "hb 246", "economy", "workers"
    ],
    author: "Rep. Trey Martinez Fischer [D-HD-116] / House Labor Allies",
    committee: "House Business & Industry",
    stance: "Support",
    primary_pillar: "worker_rights_heat_protections",
    status: "Pre-filed for 90R (Cumbre 2026 Comité #2)",
    summary: "Raises the stagnant $7.25 Texas minimum wage in Tex. Labor Code § 62.051 toward a $18/hour living wage indexed to inflation and eliminates sub-minimum exclusions hurting RGV service and agricultural workers.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB246"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 4889 / S. 2488 (Raise the Wage)",
    title: "Federal Raise the Wage Act ($17–$18/hr Phased Federal Minimum Wage & Elimination of Tipped/Subminimum Gaps)",
    statutory_citation: "29 U.S.C. § 206 (Fair Labor Standards Act § 6)",
    keywords: [
      "wage", "minimum wage", "$18", "living wage", "flsa", "tipped wage", "overtime", "workers"
    ],
    author: "Rep. Bobby Scott [D-VA-03] & Sen. Bernie Sanders [I-VT]",
    committee: "House Education & the Workforce; Senate HELP",
    stance: "Support",
    primary_pillar: "worker_rights_heat_protections",
    status: "120th Congress Reintroduction Priority",
    summary: "Raises the federal minimum wage from $7.25/hr across phased steps toward $17–$18/hr and phases out tipped and youth subminimum wages across Texas and the nation.",
    source_url: "https://www.congress.gov/search?q=%7B%22source%22%3A%22legislation%22%2C%22search%22%3A%22Raise+the+Wage+Act%22%7D"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 151",
    title: "Texas Outdoor & Construction Worker Heat-Illness Rest, Water & Shade Protection Act",
    statutory_citation: "Tex. Labor Code Ch. 53 (new); Tex. Labor Code § 1.005",
    keywords: [
      "heat", "water break", "shade", "rest break", "outdoor worker", "construction",
      "farmworker", "hb 151", "osha", "preemption"
    ],
    author: "Rep. Gene Wu [D-HD-137] / RGV Co-Authors",
    committee: "House Business & Industry",
    stance: "Support",
    primary_pillar: "worker_rights_heat_protections",
    status: "Pre-filed for 90R (Cumbre 2026 Comité #2)",
    summary: "Establishes enforceable statewide paid rest breaks, cold drinking water, shaded cooling areas, and anti-retaliation protections for outdoor agricultural and construction workers.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB151"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 1394",
    title: "Full Repeal of HB 2127 ('Death Star' Texas Regulatory Consistency Act Preemption)",
    statutory_citation: "Tex. Local Gov't Code § 1.005; Tex. Labor Code § 1.005 (Repeal)",
    keywords: [
      "hb 2127", "preemption", "heat", "water break", "wage", "local control",
      "death star", "hb 1394", "rest break"
    ],
    author: "House Democratic Caucus / RGV Allies",
    committee: "House State Affairs",
    stance: "Support",
    primary_pillar: "worker_rights_heat_protections",
    status: "Pre-filed for 90R (Companion SB 120)",
    summary: "Repeals the 88R HB 2127 preemption statute, restoring city and county authority to enact local worker rest-break ordinances, wage-theft protections, and tenant safeguards.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB1394"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "SB 120",
    title: "Senate Companion — Repeal of HB 2127 Municipal Preemption ('Death Star' Repeal)",
    statutory_citation: "Tex. Local Gov't Code § 1.005; Tex. Labor Code § 1.005 (Repeal)",
    keywords: [
      "hb 2127", "preemption", "sb 120", "heat", "water break", "wage", "local control", "tenant"
    ],
    author: "Sen. José Menéndez [D-SD-26]",
    committee: "Senate State Affairs",
    stance: "Support",
    primary_pillar: "worker_rights_heat_protections",
    status: "Pre-filed for 90R (Companion to HB 1394)",
    summary: "Restores local city and county authority to enact outdoor worker water/shade rest breaks, anti-wage-theft ordinances, and residential tenant protections.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=SB120"
  },
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "HB 3982",
    title: "Texas Workplace Heat Illness Prevention Advisory & Employer Standard Benchmark",
    statutory_citation: "Tex. Labor Code Ch. 53",
    keywords: [
      "heat", "water break", "shade", "rest break", "hb 3982", "construction", "farmworker"
    ],
    author: "89R House Heat-Safety Sponsors",
    committee: "House Business & Industry",
    stance: "Support",
    primary_pillar: "worker_rights_heat_protections",
    status: "89R Benchmark Refiled in 90R",
    summary: "Requires written heat-illness prevention plans, acclimatization schedules, and shade/hydration access for high-temperature outdoor labor.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=HB3982"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 4443",
    title: "Asunción Valdivia Heat Illness, Injury, and Fatality Prevention Act",
    statutory_citation: "29 U.S.C. § 655 (OSH Act Standard Directive)",
    keywords: [
      "heat", "valdivia", "osha", "water break", "shade", "rest break", "farmworker", "h.r. 4443"
    ],
    author: "Rep. Judy Chu [D-CA-28] & Rep. Raúl Grijalva [D-AZ-07]",
    committee: "House Education & the Workforce",
    stance: "Support",
    primary_pillar: "worker_rights_heat_protections",
    status: "120th Congress Reintroduction Priority (Cumbre 2026 Comité #2)",
    summary: "Directs OSHA to promulgate an enforceable federal heat stress standard guaranteeing paid cool-down breaks, cold water, shade, and whistleblower protection for agricultural and construction workers.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/4443"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "S. 2298",
    title: "Senate Companion — Asunción Valdivia Heat Illness, Injury, and Fatality Prevention Act",
    statutory_citation: "29 U.S.C. § 655",
    keywords: [
      "heat", "valdivia", "osha", "water break", "shade", "rest break", "s. 2298", "padilla"
    ],
    author: "Sen. Alex Padilla [D-CA]",
    committee: "Senate HELP Committee",
    stance: "Support",
    primary_pillar: "worker_rights_heat_protections",
    status: "Companion to H.R. 4443",
    summary: "Senate companion mandating a permanent federal OSHA heat standard with paid rest breaks, acclimatization, Spanish-language training, and anti-retaliation enforcement.",
    source_url: "https://www.congress.gov/bill/119th-congress/senate-bill/2298"
  },
  {
    jurisdiction: "DC",
    session: "Rulemaking",
    bill_number: "29 CFR § 1910.148 (RIN 1218-AD39)",
    title: "OSHA Heat Injury and Illness Prevention in Outdoor and Indoor Work Settings (Federal Rulemaking)",
    statutory_citation: "29 CFR § 1910.148 (Docket No. OSHA-2021-0009)",
    keywords: [
      "heat", "osha", "water break", "shade", "rest break", "1910.148", "rulemaking", "80f", "90f"
    ],
    author: "U.S. Department of Labor — OSHA",
    committee: "Executive Rulemaking (APA 5 U.S.C. § 553)",
    stance: "Support",
    primary_pillar: "worker_rights_heat_protections",
    status: "Active Federal Rulemaking Defense (Defend 80°F/90°F Triggers)",
    summary: "Federal OSHA standard establishing 80°F initial and 90°F high-heat triggers with mandatory paid 15-minute rest breaks, shade, drinking water, and Spanish-language heat plans.",
    source_url: "https://www.federalregister.gov/dockets/OSHA-2021-0009"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 3227",
    title: "Farm Workforce Modernization Act (Certified Agricultural Worker Status & AEWR Protections)",
    statutory_citation: "8 U.S.C. § 1188 (INA § 218 Reform)",
    keywords: [
      "wage", "aewr", "farmworker", "h-2a", "legalization", "green card", "agriculture", "h.r. 3227"
    ],
    author: "Rep. Zoe Lofgren [D-CA-18] & Rep. Dan Newhouse [R-WA-04]",
    committee: "House Committee on the Judiciary",
    stance: "Amend",
    primary_pillar: "worker_rights_heat_protections",
    status: "120th Congress Bipartisan Agricultural Labor Vehicle",
    summary: "Provides Certified Agricultural Worker (CAW) legal status and an earned path to permanent residency for undocumented farmworkers while reforming H-2A; LUPE opposes any AEWR wage freeze or excessive employer caps.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/3227"
  },

  // =========================================================================
  // 31-47: IMMIGRATION, BORDER ACCOUNTABILITY, 287(g), OLS, BRACERO & REGISTRY
  // =========================================================================
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "SB 8 (89R) — 287(g) Repeal Target",
    title: "Mandatory County Sheriff ICE 287(g) Contract Requirement (SB 8 Repeal Priority)",
    statutory_citation: "Tex. Gov't Code Ch. 752 (Subch. D)",
    keywords: [
      "287g", "287(g)", "sheriff", "ice", "sb 8", "detention", "county jail", "deportation", "repeal"
    ],
    author: "89R Senate Mandate (LUPE 90R Repeal Target)",
    committee: "Senate State Affairs / House State Affairs",
    stance: "Oppose",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "Enacted 89R Threat — 90R Repeal & County Oversight Priority",
    summary: "Forces Texas county sheriffs operating county jails to enter 287(g) immigration enforcement agreements with ICE, chilling colonia residents from reporting domestic violence or violent crimes.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB8"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "SB 4 (88th 4th C.S.) / SB 4 (85R) / SB 602 / SB 3 Repeal",
    title: "Omnibus Repeal of State Immigration-Enforcement Crimes (SB 4) & Anti-Sanctuary Mandates",
    statutory_citation: "Tex. Penal Code Ch. 51; Tex. Gov't Code Ch. 752; Tex. Code Crim. Proc. Art. 2.251",
    keywords: [
      "sb 4", "287g", "287(g)", "ice", "detention", "anti-sanctuary", "penal code 51",
      "racial profiling", "border patrol", "repeal"
    ],
    author: "RGV & Mexican American Legislative Caucus (90R Pueblo Priority)",
    committee: "House State Affairs / Senate Border Security",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "90R Pueblo Agenda Priority Vehicle (Repeal)",
    summary: "Repeals unconstitutional state-level deportation crimes (SB 4, 88th 4th C.S.), SB 4 (85R) local police inquiry mandates, and state border-wall funding (SB 3) that drive racial profiling across South Texas.",
    source_url: "https://statutes.capitol.texas.gov/Docs/PE/htm/PE.51.htm"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 257",
    title: "Operation Lone Star & Border Security Spending Efficiency Audit Act",
    statutory_citation: "Tex. Gov't Code Ch. 321 (State Auditor Oversight)",
    keywords: [
      "operation lone star", "ols", "audit", "border security", "hb 257", "dps", "militarization", "budget"
    ],
    author: "Rep. Terry Canales [D-HD-40] / RGV House Co-Authors",
    committee: "House State Affairs / Appropriations",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "Pre-filed for 90R",
    summary: "Mandates independent State Auditor efficiency, civil-rights, and cost-benefit audits of multibillion-dollar Operation Lone Star deployments before additional border appropriations are approved.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB257"
  },
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "SB 1 (89R Border Militarization Divestment)",
    title: "General Appropriations Act Article V/IX — Divest Operation Lone Star Into Colonia Infrastructure & Schools",
    statutory_citation: "General Appropriations Act (GAA) Art. V & Art. IX",
    keywords: [
      "operation lone star", "sb 1", "budget", "gaa", "border wall", "militarization", "divestment"
    ],
    author: "Legislative Budget Board / 90R GAA Rider Package",
    committee: "House Appropriations / Senate Finance",
    stance: "Amend",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "90R GAA Biennial Budget Battleground",
    summary: "Challenges $6.5B+ in biennial state border militarization and border wall spending in SB 1, proposing GAA riders redirecting funds into RGV colonia drainage, streetlights, healthcare, and public schools.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB1"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 111",
    title: "Prohibition on Border Wall & Military Infrastructure in Texas State Parks (Bentsen-RGV Protection)",
    statutory_citation: "Tex. Parks & Wild. Code Ch. 13 / Ch. 22",
    keywords: [
      "border wall", "bentsen", "state parks", "hb 111", "sb 273", "militarization", "rio grande"
    ],
    author: "Rep. Erin Zwiener [D-HD-45] & RGV Co-Authors",
    committee: "House Culture, Recreation & Tourism",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "Pre-filed for 90R (Companion SB 273)",
    summary: "Bars construction of border walls, concertina wire, or militarized barriers inside Bentsen-Rio Grande Valley State Park and riverfront state wildlife corridors.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB111"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "SB 273",
    title: "Senate Companion — Ban on Border Wall & Security Infrastructure in Texas State Parks",
    statutory_citation: "Tex. Parks & Wild. Code Ch. 13 / Ch. 22",
    keywords: [
      "border wall", "state parks", "sb 273", "blanco", "bentsen", "militarization"
    ],
    author: "Sen. César Blanco [D-SD-29]",
    committee: "Senate Water, Agriculture & Rural Affairs",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "Pre-filed for 90R (Companion to HB 111)",
    summary: "Protects Bentsen-Rio Grande Valley State Park and riverfront public lands from border wall seizures and military closures.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=SB273"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "TX Transp. Code Ch. 521 (SB 1 82R Repeal)",
    title: "Texas Driver's Licenses & Driving Permits for All Residents Act (Repeal of SB 1, 82R)",
    statutory_citation: "Tex. Transp. Code §§ 521.142, 521.1425 (Repeal of SB 1, 82R, 2011)",
    keywords: [
      "driver license", "driving permit", "permiso de conducir", "sb 1 82r", "transp code 521",
      "cdl", "traffic stop", "immigrant", "safety"
    ],
    author: "RGV Delegation / Pueblo 90R TLC Draft",
    committee: "House Homeland Security & Public Safety",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "90R Pueblo Agenda Priority Vehicle (Cumbre 2022 Res. 7)",
    summary: "Repeals the 2011 SB 1 (82R) lawful-presence bar in Tex. Transp. Code Ch. 521 and creates standardized non-REAL-ID Texas driving permits for all residents regardless of immigration status, reducing family separations from routine traffic stops.",
    source_url: "https://statutes.capitol.texas.gov/Docs/TN/htm/TN.521.htm"
  },
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "SB 17 (89R) — Alien Land Law Repeal Target",
    title: "Repeal of SB 17 (89R) Discriminatory Real Property Ownership & Homestead Restrictions",
    statutory_citation: "Tex. Prop. Code Ch. 5 (Subch. H)",
    keywords: [
      "sb 17", "property", "housing", "land ownership", "title", "repeal", "discrimination"
    ],
    author: "89R Enacted Threat (90R Repeal Priority)",
    committee: "Senate State Affairs / House Judiciary & Civil Jurisprudence",
    stance: "Oppose",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "Enacted 89R Threat — 90R Repeal & Legal Watch",
    summary: "Opposes and seeks full repeal of SB 17 (89R) restrictions on real property acquisition by certain foreign nationals and entities, which chill mixed-status family homeownership and invite anti-immigrant housing discrimination.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB17"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 4367",
    title: "Bracero Program 2.0 Act (Captive H-2A Wage-Cut & Single-Employer Expansion)",
    statutory_citation: "8 U.S.C. § 1188 (INA § 218)",
    keywords: [
      "bracero", "h-2a", "wage", "aewr", "de la cruz", "guestworker", "farmworker", "h.r. 4367"
    ],
    author: "Rep. Monica De La Cruz [R-TX-15]",
    committee: "House Judiciary / House Agriculture",
    stance: "Oppose",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "Defensive Watch for 120th Congress Reintroduction",
    summary: "Replaces the USDA/DOL Adverse Effect Wage Rate (AEWR) with state minimum wage + $2/hr (~$9.25/hr in Texas) and expands year-round single-employer captive H-2A labor without green-card pathways.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/4367"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 9535",
    title: "Securing Agriculture's Workforce Act (SAWA — House Ag H-2A Overhaul)",
    statutory_citation: "8 U.S.C. § 1188",
    keywords: [
      "sawa", "h-2a", "wage", "aewr", "bracero", "farmworker", "agriculture", "h.r. 9535"
    ],
    author: "Rep. GT Thompson [R-PA-15] & Rep. Rick Crawford [R-AR-01]",
    committee: "House Committee on Agriculture",
    stance: "Oppose",
    primary_pillar: "worker_rights_heat_protections",
    status: "120th Congress Farm Bill / Floor Wedge Watch",
    summary: "Expands year-round employer-tied H-2A guestworker tiers and restructures AEWR wage formulas without worker portability or green-card pathways.",
    source_url: "https://www.congress.gov/search?q=%7B%22source%22%3A%22legislation%22%2C%22search%22%3A%22Securing+Agriculture+Workforce+Act%22%7D"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 4696",
    title: "Renewing Immigration Provisions of the Immigration Act of 1929 (INA § 249 Registry Update)",
    statutory_citation: "8 U.S.C. § 1259 (INA § 249)",
    keywords: [
      "registry", "ina 249", "249", "1259", "green card", "citizenship", "path to citizenship",
      "immigration reform", "h.r. 4696"
    ],
    author: "Rep. Zoe Lofgren [D-CA-18] & Sen. Alex Padilla [D-CA]",
    committee: "House & Senate Committees on the Judiciary",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "Priority 120th Congress Reintroduction (Cumbre Res. 1)",
    summary: "Updates the INA § 249 Registry cutoff date from January 1, 1972 to a rolling 7-year U.S. residence threshold, creating an immediate lawful permanent residence pathway for ~6.8M long-settled immigrant residents.",
    source_url: "https://www.congress.gov/search?q=%7B%22source%22%3A%22legislation%22%2C%22search%22%3A%22Immigration+Act+of+1929%22%7D"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "S. 3348",
    title: "Dream Act (Bipartisan Senate Pathway to Citizenship for Immigrant Youth)",
    statutory_citation: "8 U.S.C. § 1101 note",
    keywords: [
      "dream act", "daca", "tuition", "dreamers", "citizenship", "s. 3348", "youth", "student"
    ],
    author: "Sen. Dick Durbin [D-IL] & Sen. Lisa Murkowski [R-AK]",
    committee: "Senate Committee on the Judiciary",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "Bipartisan Senate Carryover Priority",
    summary: "Establishes conditional permanent residence and an earned pathway to U.S. citizenship for DACA recipients and Dreamers who grew up in the United States.",
    source_url: "https://www.congress.gov/bill/119th-congress/senate-bill/3348"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 1589",
    title: "American Dream and Promise Act (Dreamers, TPS & DED Permanent Protection)",
    statutory_citation: "8 U.S.C. § 1255 note",
    keywords: [
      "dream act", "daca", "tps", "ded", "dreamers", "citizenship", "h.r. 1589", "tuition"
    ],
    author: "Rep. Sylvia Garcia [D-TX-29] & Rep. Lucille Roybal-Allard",
    committee: "House Committee on the Judiciary",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "120th Congress Reintroduction Priority",
    summary: "Grants permanent residence and a pathway to citizenship for Dreamers, TPS holders, and DED beneficiaries across Texas and the nation.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/1589"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 4393",
    title: "Dignity Act (Bipartisan Immigration Compromise — Conditional Status vs. Border Enforcement Tradeoffs)",
    statutory_citation: "8 U.S.C. § 1101 et seq.",
    keywords: [
      "dignity act", "immigration reform", "dreamers", "asylum", "border", "e-verify", "h.r. 4393"
    ],
    author: "Rep. María Elvira Salazar [R-FL-27] & Rep. Veronica Escobar [D-TX-16]",
    committee: "House Committee on the Judiciary",
    stance: "Amend",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "120th Congress Bipartisan Debate Framework",
    summary: "Creates a Dreamer pathway and 7-year Dignity program while imposing mandatory E-Verify, steep restitution fees, and asylum restrictions; LUPE demands stripping border-militarization and E-Verify mandates.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/4393"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 1061 / S. 455",
    title: "Protecting Sensitive Locations Act (Codifying ICE/CBP Raids Ban at Schools, Clinics & Churches)",
    statutory_citation: "8 U.S.C. § 1357 (INA § 287 Amendment)",
    keywords: [
      "sensitive locations", "287g", "287(g)", "ice", "cbp", "schools", "hospitals",
      "churches", "raids", "h.r. 1061", "s. 455"
    ],
    author: "Rep. Adriano Espaillat [D-NY-13] & Sen. Richard Blumenthal [D-CT]",
    committee: "House & Senate Committees on the Judiciary",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "Urgent 120th Congress Priority (Post-2025 Sensitive Locations Rescission)",
    summary: "Statutorily prohibits ICE and CBP enforcement actions within 1,000 feet of public schools, hospitals, community clinics, places of worship, and disaster relief sites without exigent judicial warrants.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/1061"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 11080 / S. 3683",
    title: "DHS Body-Worn Camera, Use-of-Force & Border Oversight Accountability Acts",
    statutory_citation: "6 U.S.C. § 211 et seq.",
    keywords: [
      "cbp", "ice", "body camera", "accountability", "oversight", "use of force",
      "border patrol", "h.r. 11080", "s. 3683"
    ],
    author: "Rep. Bennie Thompson [D-MS-02] & Sen. Alex Padilla [D-CA]",
    committee: "House & Senate Homeland Security Committees",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "Active Oversight Vehicle (Cumbre 2024 Res. 6)",
    summary: "Mandates continuous body-worn and vehicle dashboard cameras, footage preservation, and independent disciplinary accountability for CBP and ICE personnel.",
    source_url: "https://www.congress.gov/search?q=%7B%22source%22%3A%22legislation%22%2C%22search%22%3A%22Body-Worn+Camera+Homeland+Security%22%7D"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 1054 / S. 398 (ITIN Child Tax Credit Parity)",
    title: "American Family Act & ITIN Child Tax Credit / EITC Restoration (Repeal of P.L. 115-97 SSN Mandate)",
    statutory_citation: "26 U.S.C. § 24(h)(7) & § 32 (Internal Revenue Code)",
    keywords: [
      "itin", "child tax credit", "ctc", "eitc", "mixed status", "tax", "ssn", "working families"
    ],
    author: "Rep. Rosa DeLauro [D-CT-03] & Sen. Michael Bennet [D-CO]",
    committee: "House Ways and Means; Senate Finance",
    stance: "Support",
    primary_pillar: "worker_rights_heat_protections",
    status: "120th Congress Tax & Child Poverty Priority",
    summary: "Expands the refundable Child Tax Credit and repeals the SSN requirement under 26 U.S.C. § 24(h)(7) so U.S.-citizen and ITIN-household children in working colonia families are not excluded.",
    source_url: "https://www.law.cornell.edu/uscode/text/26/24"
  },

  // =========================================================================
  // 48-55: HEALTHCARE, MEDICAID, GA-46 PRIVACY & HEAL ACT (TX & DC)
  // =========================================================================
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 101",
    title: "Live-Healthy Texas Medicaid Expansion Act (138% FPL Coverage)",
    statutory_citation: "Tex. Hum. Res. Code Ch. 32; Tex. Gov't Code Ch. 531",
    keywords: [
      "medicaid", "health", "hb 101", "138% fpl", "uninsured", "hospital", "clinic", "fqhc"
    ],
    author: "Rep. Julie Johnson / Rep. John Bucy III [D-HD-136]",
    committee: "House Human Services",
    stance: "Support",
    primary_pillar: "healthcare_medicaid_community_health",
    status: "Pre-filed for 90R (Companion SB 31)",
    summary: "Expands Texas Medicaid up to 138% FPL, extending coverage to ~1.4M uninsured working Texans and stabilizing Rio Grande Valley rural hospitals and FQHCs.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB101"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "SB 31",
    title: "Senate Live-Healthy Texas Medicaid Expansion Act",
    statutory_citation: "Tex. Hum. Res. Code Ch. 32",
    keywords: [
      "medicaid", "health", "sb 31", "zaffirini", "138% fpl", "hospital", "clinic"
    ],
    author: "Sen. Judith Zaffirini [D-SD-21]",
    committee: "Senate Health & Human Services",
    stance: "Support",
    primary_pillar: "healthcare_medicaid_community_health",
    status: "Pre-filed for 90R (Companion to HB 101)",
    summary: "Senate companion expanding Medicaid eligibility to working-poor Texas adults up to 138% FPL and unlocking 90% federal matching healthcare dollars.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=SB31"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HJR 21",
    title: "Constitutional Amendment Directing Texas Medicaid Expansion (Statewide Ballot)",
    statutory_citation: "Tex. Const. Art. XVI (Proposed Medicaid Ballot Measure)",
    keywords: [
      "medicaid", "health", "hjr 21", "ballot", "constitutional amendment", "clinic", "hospital"
    ],
    author: "Rep. John Bucy III [D-HD-136]",
    committee: "House Health Care Reform / State Affairs",
    stance: "Support",
    primary_pillar: "healthcare_medicaid_community_health",
    status: "Pre-filed for 90R Constitutional Ballot Measure",
    summary: "Places Texas Medicaid expansion directly before voters on the statewide constitutional ballot.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HJR21"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "TX Health & Safety Code Ch. 311 (GA-46 Hospital Privacy)",
    title: "Repeal of Executive Order GA-46 Hospital Immigration-Status Collection & Patient Privacy Act",
    statutory_citation: "Tex. Health & Safety Code §§ 311.002, 241.152; Gov. Exec. Order GA-46",
    keywords: [
      "ga-46", "hospital", "health", "medicaid", "immigration status", "privacy",
      "emergency room", "clinic", "chilling effect"
    ],
    author: "RGV & Public Health Coalition (90R Statutory Fix)",
    committee: "House Public Health / Senate Health & Human Services",
    stance: "Support",
    primary_pillar: "healthcare_medicaid_community_health",
    status: "90R Emergency Health Access Priority",
    summary: "Overrides Governor Abbott's Executive Order GA-46 by prohibiting Texas hospitals and emergency rooms from questioning patients about immigration status or reporting patient status data to HHSC, preventing life-threatening ER avoidance in colonias.",
    source_url: "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.311.htm"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 581",
    title: "Maternal Health Care Workforce Campaign, Postpartum Medicaid & Doula/Midwifery Access",
    statutory_citation: "Tex. Health & Safety Code Ch. 34; Tex. Hum. Res. Code § 32.024",
    keywords: [
      "health", "postpartum", "medicaid", "maternal", "clinic", "hospital", "hb 581", "chip"
    ],
    author: "Rep. Toni Rose [D-HD-110] / Maternal Health Sponsors",
    committee: "House Public Health",
    stance: "Support",
    primary_pillar: "healthcare_medicaid_community_health",
    status: "Pre-filed for 90R",
    summary: "Expands multilingual maternal health workforce recruitment, protects 12-month postpartum Medicaid coverage, and funds rural Valley OB-GYN and community health worker clinics.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB581"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 101-RGV (RGV Community Specialty Hospital & HHSC Restoration)",
    title: "RGV Public Community Specialty Hospital & Diverted HHSC Safety-Net Restoration Act",
    statutory_citation: "Tex. Health & Safety Code Ch. 281; GAA Art. II (HHSC)",
    keywords: [
      "hospital", "health", "medicaid", "hhsc", "fqhc", "clinic", "diabetes", "rgv"
    ],
    author: "RGV Delegation / Pueblo 90R Priority Vehicle",
    committee: "House Public Health / Appropriations",
    stance: "Support",
    primary_pillar: "healthcare_medicaid_community_health",
    status: "90R Pueblo Agenda Priority Vehicle",
    summary: "Restores diverted HHSC safety-net funding and invests in public specialty and primary diabetes/renal care clinics across Hidalgo, Cameron, Starr, and Willacy Counties.",
    source_url: "https://capitol.texas.gov/tlodocs/90R/billtext/html/"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 5008 / S. 2646 (HEAL Act)",
    title: "HEAL for Immigrant Families Act (Repeal of 5-Year Medicaid/CHIP Bar & ACA Exclusion)",
    statutory_citation: "8 U.S.C. §§ 1611, 1612, 1613 (PRWORA Reform); 42 U.S.C. § 18032",
    keywords: [
      "heal act", "medicaid", "chip", "health", "aca", "5 year bar", "clinic", "fqhc", "immigrant"
    ],
    author: "Rep. Pramila Jayapal [D-WA-07] & Sen. Cory Booker [D-NJ]",
    committee: "House Energy & Commerce / Ways and Means; Senate Finance",
    stance: "Support",
    primary_pillar: "healthcare_medicaid_community_health",
    status: "120th Congress Healthcare Equity Priority",
    summary: "Eliminates the arbitrary 5-year federal waiting period for lawfully present immigrants to access Medicaid and CHIP and removes ACA Marketplace exclusions for DACA recipients and all residents.",
    source_url: "https://www.congress.gov/search?q=%7B%22source%22%3A%22legislation%22%2C%22search%22%3A%22HEAL+for+Immigrant+Families%22%7D"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "P.L. 119-21 / H.R. 11194 / S. 2556 / H.R. 11321",
    title: "KEEP Medicaid Coverage Act, FQHC Mandatory Extenders & Reconciliation Cut Repeal",
    statutory_citation: "42 U.S.C. § 1396 et seq.; 42 U.S.C. § 254b (FQHC)",
    keywords: [
      "medicaid", "health", "fqhc", "clinic", "chip", "hospital", "h.r. 11194", "s. 2556", "p.l. 119-21"
    ],
    author: "Rep. Frank Pallone [D-NJ-06] & Sen. Ron Wyden [D-OR]",
    committee: "House Energy & Commerce; Senate Finance",
    stance: "Support",
    primary_pillar: "healthcare_medicaid_community_health",
    status: "120th Congress Medicaid & FQHC Defense Priority",
    summary: "Repeals P.L. 119-21 federal Medicaid work-reporting and provider-tax cuts while locking in multi-year Community Health Center (FQHC) funding for RGV clinics.",
    source_url: "https://www.congress.gov/search?q=%7B%22source%22%3A%22legislation%22%2C%22search%22%3A%22KEEP+Medicaid+Coverage%22%7D"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 6088 / S. 3281",
    title: "Restoring Food Security for American Families and Farmers Act (SNAP Benefit Protection)",
    statutory_citation: "7 U.S.C. § 2011 et seq. (Food and Nutrition Act)",
    keywords: [
      "snap", "food security", "nutrition", "health", "farm bill", "h.r. 6088", "s. 3281"
    ],
    author: "Rep. Jahana Hayes [D-CT-05] & Sen. Amy Klobuchar [D-MN]",
    committee: "House & Senate Committees on Agriculture",
    stance: "Support",
    primary_pillar: "healthcare_medicaid_community_health",
    status: "120th Congress Farm Bill Priority",
    summary: "Reverses federal SNAP time-limit expansions and Thrifty Food Plan cuts that threaten food security for low-income RGV families and seniors.",
    source_url: "https://www.congress.gov/search?q=%7B%22source%22%3A%22legislation%22%2C%22search%22%3A%22Restoring+Food+Security+for+American+Families%22%7D"
  },

  // =========================================================================
  // 56-62: EDUCATION, TEXAS DREAM ACT, BILINGUAL WEIGHTS & VOUCHER DEFENSE
  // =========================================================================
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "TX Educ. Code § 54.052 (Modernized TX Dream Act)",
    title: "Modernized Texas Dream Act, TASFA Financial Aid Parity & Plyler v. Doe Defense",
    statutory_citation: "Tex. Educ. Code §§ 54.052, 54.053, 56.001 (TASFA); 20 U.S.C. § 1703",
    keywords: [
      "tuition", "dream act", "tasfa", "plyler", "54.052", "student", "daca", "in-state tuition", "college"
    ],
    author: "RGV Delegation / Pueblo 90R TLC Draft",
    committee: "House Higher Education / Senate Subcommittee on Higher Education",
    stance: "Support",
    primary_pillar: "broadband_digital_inclusion",
    status: "90R Pueblo Agenda Priority Vehicle (Cumbre 2024 Res. 5)",
    summary: "Protects and modernizes Texas resident in-state college tuition (Tex. Educ. Code § 54.052), expands TASFA financial aid access, and codifies Plyler v. Doe K-12 public education rights regardless of immigration status.",
    source_url: "https://statutes.capitol.texas.gov/Docs/ED/htm/ED.54.htm#54.052"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "SB 498",
    title: "Restriction on Higher Education Tuition, Financial Aid & Public Benefits for Non-Citizen Students",
    statutory_citation: "Tex. Educ. Code § 54.052 (Proposed Repeal); Tex. Gov't Code Ch. 2252",
    keywords: [
      "tuition", "sb 498", "54.052", "dream act", "tasfa", "student", "daca", "plyler", "oppose"
    ],
    author: "Sen. Bob Hall [R-SD-02] / 90R Defensive Target",
    committee: "Senate State Affairs / Higher Education",
    stance: "Oppose",
    primary_pillar: "broadband_digital_inclusion",
    status: "Pre-filed 90R Threat — Active LUPE Opposition",
    summary: "Strips Texas high school graduates without lawful immigration status of in-state college tuition and state financial aid, pricing thousands of RGV colonia youth out of South Texas College and Texas public universities.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=SB498"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 267",
    title: "Public School Bilingual Education & Dual-Language Immersion Allotment Expansion",
    statutory_citation: "Tex. Educ. Code §§ 29.051, 48.105",
    keywords: [
      "bilingual", "dual language", "education", "allotment", "hb 267", "emergent bilingual", "schools", "spanish"
    ],
    author: "Rep. Mary González [D-HD-75] / RGV Education Caucus",
    committee: "House Public Education",
    stance: "Support",
    primary_pillar: "broadband_digital_inclusion",
    status: "Pre-filed for 90R (Cumbre 2026 Comité #7)",
    summary: "Increases the Texas school-finance bilingual education weight under Educ. Code § 48.105 and funds certified dual-language teacher pipelines across South Texas ISDs.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB267"
  },
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "SB 2185",
    title: "Bilingual Education Allotment & Emergent Bilingual Student Funding Weights",
    statutory_citation: "Tex. Educ. Code § 48.105",
    keywords: [
      "bilingual", "education", "allotment", "sb 2185", "public schools", "weights", "emergent bilingual"
    ],
    author: "Sen. César Blanco [D-SD-29]",
    committee: "Senate Education K-16",
    stance: "Support",
    primary_pillar: "broadband_digital_inclusion",
    status: "89R Benchmark / 90R School Finance Priority",
    summary: "Strengthens per-pupil bilingual education weights in the Foundation School Program for districts serving high concentrations of emergent bilingual students.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB2185"
  },
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "SB 2 (89R) — Voucher / ESA Defund Public Schools Defense",
    title: "Public School Funding Defense & Moratorium on Private School Voucher / ESA Expansions",
    statutory_citation: "Tex. Educ. Code Ch. 29 / Ch. 48 (Basic Allotment & ESA Repeal)",
    keywords: [
      "voucher", "esa", "public schools", "basic allotment", "education", "sb 2", "rural schools"
    ],
    author: "90R Public Education Coalition",
    committee: "House Public Education / Senate Education K-16",
    stance: "Oppose",
    primary_pillar: "broadband_digital_inclusion",
    status: "90R GAA Budget & Voucher Repeal / Cap Battleground",
    summary: "Opposes expansion of private school voucher / Education Savings Accounts (ESAs) that siphon taxpayer dollars away from underfunded rural and RGV public schools, special education, and bilingual classrooms.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB2"
  },

  // =========================================================================
  // 63-68: VOTING RIGHTS, HOUSING/RENTERS, CRIMINAL JUSTICE/BAIL & LGBTQ+
  // =========================================================================
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "SB 1 (87th 2nd C.S.) Repeal & 2030 Census Fund",
    title: "Texas Voter Protection Act (Repeal of SB 1 Restrictions & Complete-Count 2030 Census Fund)",
    statutory_citation: "Tex. Elec. Code Ch. 13, 64, 82, 276; Tex. Gov't Code Ch. 401",
    keywords: [
      "voting", "voter", "election", "ballot", "sb 1", "poll", "census", "2030 census",
      "bilingual ballot", "mail ballot", "repeal"
    ],
    author: "RGV & Voting Rights Caucus (90R Pueblo Priority)",
    committee: "House Elections / Senate State Affairs",
    stance: "Support",
    primary_pillar: "housing_contract_for_deed_voting_language_access",
    status: "90R Pueblo Agenda Priority Vehicle (Cumbre 2024 Res. 9)",
    summary: "Repeals voter-suppression provisions of SB 1 (87th 2nd C.S.)—including mail-ballot rejection traps and criminalized voter assistance—and establishes a Texas 2030 Census Complete-Count Fund targeting hard-to-count colonias.",
    source_url: "https://statutes.capitol.texas.gov/Docs/EL/htm/EL.64.htm"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 472",
    title: "Countywide Polling Place & Colonia Early-Voting Access Expansion Act",
    statutory_citation: "Tex. Elec. Code § 43.007",
    keywords: [
      "voting", "voter", "poll", "polling place", "election", "hb 472", "colonia", "early voting"
    ],
    author: "Rep. John Bucy III [D-HD-136] / RGV Election Allies",
    committee: "House Elections",
    stance: "Support",
    primary_pillar: "housing_contract_for_deed_voting_language_access",
    status: "Pre-filed for 90R (Cumbre 2026 Comité #4)",
    summary: "Protects and expands countywide vote centers so colonia residents working across county corridors are not disenfranchised by precinct-only turnout barriers.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB472"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "SB 230",
    title: "Online & Electronic Texas Voter Registration Modernization Act",
    statutory_citation: "Tex. Elec. Code Ch. 13",
    keywords: [
      "voting", "voter", "election", "online registration", "sb 230", "ballot", "registration"
    ],
    author: "Sen. Nathan Johnson [D-SD-16] / Voting Rights Co-Authors",
    committee: "Senate State Affairs",
    stance: "Support",
    primary_pillar: "housing_contract_for_deed_voting_language_access",
    status: "Pre-filed for 90R",
    summary: "Authorizes secure online voter registration in Texas, closing registration gaps in rural colonias lacking frequent mail or deputy registrar access.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=SB230"
  },
  {
    jurisdiction: "TX",
    session: "89R/90R",
    bill_number: "SB 16",
    title: "Proof-of-Citizenship Voter Registration Mandate & Criminal Penalty Expansion",
    statutory_citation: "Tex. Elec. Code §§ 13.002, 15.051",
    keywords: [
      "voting", "voter", "election", "sb 16", "proof of citizenship", "ballot", "oppose", "naturalized"
    ],
    author: "Sen. Bryan Hughes [R-SD-01] (90R Defensive Target)",
    committee: "Senate State Affairs",
    stance: "Oppose",
    primary_pillar: "housing_contract_for_deed_voting_language_access",
    status: "High-Alert Defensive Watch (89R Carryover Threat)",
    summary: "Mandates documentary proof of citizenship (passport or birth certificate) to register or retain full voting status, threatening disenfranchisement of naturalized colonia citizens and working-class voters.",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB16"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 14",
    title: "John R. Lewis Voting Rights Advancement Act (VRA Preclearance & Section 203 Language Access)",
    statutory_citation: "52 U.S.C. §§ 10301, 10303, 10503 (VRA §§ 2, 4, 5, 203)",
    keywords: [
      "voting", "voter", "john lewis", "vra", "election", "ballot", "section 203", "bilingual", "h.r. 14"
    ],
    author: "Rep. Terri Sewell [D-AL-07] & Sen. Dick Durbin [D-IL]",
    committee: "House & Senate Committees on the Judiciary",
    stance: "Support",
    primary_pillar: "housing_contract_for_deed_voting_language_access",
    status: "120th Congress Reintroduction Priority (Cumbre 2026 Comité #4)",
    summary: "Restores federal Voting Rights Act preclearance over discriminatory polling closures and redistricting in Texas while strengthening Section 203 Spanish-language ballot enforcement.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/14"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 22 / S. 128",
    title: "SAVE Act (Federal Documentary Proof-of-Citizenship Voter Registration Mandate)",
    statutory_citation: "52 U.S.C. § 20505 (NVRA Amendment)",
    keywords: [
      "voting", "voter", "election", "save act", "proof of citizenship", "h.r. 22", "s. 128", "oppose"
    ],
    author: "Rep. Chip Roy [R-TX-21] & Sen. Mike Lee [R-UT]",
    committee: "House Administration / Senate Rules",
    stance: "Oppose",
    primary_pillar: "housing_contract_for_deed_voting_language_access",
    status: "High-Alert 120th Congress Defensive Watch (Cumbre Res. 9)",
    summary: "Eliminates standard mail and online voter registration unless citizens present an in-person passport or birth certificate, creating severe barriers for naturalized and low-income colonia voters.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/22"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "TX Prop. Code Ch. 24 / Ch. 92 (Renter & Colonia Tax Relief)",
    title: "Texas Renter Eviction-Record Sealing, Cooling Habitability & Colonia Homestead Appraisal Equity",
    statutory_citation: "Tex. Prop. Code §§ 24.005, 92.052; Tex. Tax Code § 11.13",
    keywords: [
      "renter", "tenant", "eviction", "property tax", "homestead", "housing", "contract for deed", "cooling"
    ],
    author: "House Urban Affairs / Housing Equity Sponsors",
    committee: "House Business & Industry / Ways & Means",
    stance: "Support",
    primary_pillar: "housing_contract_for_deed_voting_language_access",
    status: "90R Housing Justice Package",
    summary: "Seals dismissed/no-fault eviction records, enforces safe indoor cooling standards in rental units during extreme heatwaves, and extends homestead tax exemptions to families buying colonia lots on contract-for-deed.",
    source_url: "https://statutes.capitol.texas.gov/Docs/PR/htm/PR.92.htm"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "TX Code Crim. Proc. Art. 17.15 & Gov't Code Ch. 79 (Bail & Public Defenders)",
    title: "Ability-to-Pay Pretrial Bail Reform & Rural Border Public Defender Office Funding",
    statutory_citation: "Tex. Code Crim. Proc. Art. 17.15; Tex. Gov't Code Ch. 79 (TIDC)",
    keywords: [
      "bail", "public defender", "pretrial", "detention", "indigent defense", "county jail", "criminal justice"
    ],
    author: "House Criminal Jurisprudence / Texas Indigent Defense Allies",
    committee: "House Criminal Jurisprudence / Senate Criminal Justice",
    stance: "Support",
    primary_pillar: "immigrant_rights_border_accountability",
    status: "90R Constitutional Bail & TIDC Appropriations Priority",
    summary: "Reforms wealth-based cash bail detention that jails low-income workers prior to trial and expands state Texas Indigent Defense Commission (TIDC) grants for full-time public defender offices across the RGV.",
    source_url: "https://statutes.capitol.texas.gov/Docs/CR/htm/CR.17.htm#17.15"
  },
  {
    jurisdiction: "TX",
    session: "90R",
    bill_number: "HB 174",
    title: "Texas Comprehensive Civil Rights & LGBTQ+ Nondiscrimination Act (Plus Repeal of SB 8 / SB 13 / HB 229)",
    statutory_citation: "Tex. Labor Code Ch. 21; Tex. Prop. Code Ch. 301; Tex. Gov't Code Ch. 2277",
    keywords: [
      "lgbtq", "nondiscrimination", "hb 174", "equality", "housing", "employment", "sb 8", "sb 13", "hb 229"
    ],
    author: "Rep. Jessica González [D-HD-104] & Texas LGBTQ Caucus",
    committee: "House State Affairs",
    stance: "Support",
    primary_pillar: "lgbtq_equality_dignity",
    status: "Pre-filed for 90R (Cumbre 2026 Comité #6)",
    summary: "Prohibits discrimination in employment, housing, and public accommodations based on sexual orientation or gender identity while pairing with 90R repeals of discriminatory 89R statutes (SB 8, SB 13, HB 229).",
    source_url: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=90R&Bill=HB174"
  },
  {
    jurisdiction: "DC",
    session: "119th/120th",
    bill_number: "H.R. 15 (Equality Act)",
    title: "Federal Equality Act (Explicit LGBTQ+ Nondiscrimination Under the Civil Rights Act)",
    statutory_citation: "42 U.S.C. § 2000a et seq. (Civil Rights Act Amendments)",
    keywords: [
      "lgbtq", "equality act", "nondiscrimination", "civil rights", "housing", "employment", "h.r. 15"
    ],
    author: "Rep. Mark Takano [D-CA-39] & Sen. Jeff Merkley [D-OR]",
    committee: "House & Senate Committees on the Judiciary",
    stance: "Support",
    primary_pillar: "lgbtq_equality_dignity",
    status: "120th Congress Civil Rights Priority (Cumbre 2026 Comité #6)",
    summary: "Amends the Civil Rights Act of 1964 and Fair Housing Act to explicitly prohibit sex, sexual orientation, and gender identity discrimination nationwide.",
    source_url: "https://www.congress.gov/bill/119th-congress/house-bill/15"
  }
];
