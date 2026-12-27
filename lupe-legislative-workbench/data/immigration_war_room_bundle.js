/* Auto-synced by scripts/auto_sync_legislative_and_legal.py at 2026-12-27T17:00:15Z */
window.LUPE_IMMIGRATION_BUNDLE = {
  "meta": {
    "schema_version": "1.0.0",
    "generated_utc": "2026-12-27T17:00:15Z",
    "brief_date": "2026-12-27",
    "mode": "live_fetch",
    "researchers": {
      "researcher_01": {
        "id": "researcher_01",
        "name": "Floor, H-2A & Federal Register Docket Monitor",
        "focus": "Federal Register immigration/H-2A dockets, GovTrack/Congress.gov floor bills, and action-tier triage",
        "status": "completed",
        "fetch_live": true,
        "sources_checked": [
          {
            "source": "federal_register_api",
            "url": "https://www.federalregister.gov/api/v1/documents.json?per_page=12&order=newest&conditions[term]=immigration+OR+H-2A+OR+asylum+OR+border",
            "status": "ok",
            "items": 12,
            "detail": "Fetched live Federal Register immigration/H-2A/asylum/border documents."
          },
          {
            "source": "govtrack_api",
            "url": "https://www.govtrack.us/api/v2/bill?congress=119&q=immigration&limit=10",
            "status": "offline_or_unreachable",
            "items": 0,
            "detail": "HTTP 403: Forbidden"
          },
          {
            "source": "congress_gov_v3",
            "url": "https://api.congress.gov/v3/bill/119?limit=20&sort=updateDate+desc&format=json",
            "status": "skipped_no_key",
            "items": 0,
            "detail": "CONGRESS_API_KEY not set; Federal Register and GovTrack public endpoints used."
          }
        ],
        "items_produced": 19,
        "action_tier_breakdown": {
          "RAPID_REBUTTAL": 1,
          "HEAT_SINK_WHIP": 7,
          "COMMENT_DEADLINE": 9,
          "ALLY_AMPLIFY": 2
        }
      },
      "researcher_02": {
        "id": "researcher_02",
        "name": "Member Persuasion & Daily Briefing Desk Writer",
        "focus": "Heat-Sink Swing & Guestworker Wedge targeting, active floor-vehicle synthesis, and daily briefing compilation",
        "status": "completed",
        "top_heat_sink_targets_count": 10,
        "top_priorities_count": 3,
        "items_produced": 4
      }
    },
    "input_sources": [
      {
        "file": "data/immigration_national_reps.json",
        "label": "national_reps",
        "status": "loaded",
        "detail": "Loaded and merged from disk."
      },
      {
        "file": "data/immigration_strategy_and_rapid_response.json",
        "label": "strategy_and_rapid_response",
        "status": "loaded",
        "detail": "Loaded and merged from disk."
      }
    ],
    "counts": {
      "representatives": 32,
      "states_indexed": 50,
      "states_with_reps": 12,
      "national_floor_vehicles": 12,
      "persuasion_zones": 5,
      "live_dispatches": 23,
      "idea_board_solutions": 10,
      "rapid_response_kits": 6,
      "calendar_2027": 15,
      "action_tiers": {
        "RAPID_REBUTTAL": 2,
        "HEAT_SINK_WHIP": 9,
        "COMMENT_DEADLINE": 10,
        "ALLY_AMPLIFY": 2
      }
    }
  },
  "live_dispatches": [
    {
      "id": "r02_pri_ec12dadac5",
      "researcher": "researcher_02",
      "researcher_name": "Member Persuasion & Daily Briefing Desk Writer",
      "source": "researcher_02_briefing_desk",
      "doc_type": "Daily Rapid-Response Priority #1",
      "date": "2026-12-27",
      "title": "[Priority #1] Counter Bracero 2.0 / H-2A Wage-Freeze & Enforcement Riders",
      "summary": "Monitor Department of Labor H-2A rulemaking and congressional riders seeking to freeze farmworker AEWR wages or expand year-round employer-tied guestworker visas.",
      "url": "",
      "tags": [
        "Priority #1",
        "Rick Crawford (AR-01)",
        "Bracero 2.0 & H-2A Wage-Cut Rebuttal Kit"
      ],
      "action_tier": "RAPID_REBUTTAL",
      "tier_rationale": "Synthesized by Member Persuasion & Daily Briefing Desk Writer.",
      "urgency_score": 96,
      "recommended_action": "Deploy Bracero 2.0 & H-2A Wage-Cut Rebuttal Kit toward Rick Crawford (AR-01)"
    },
    {
      "id": "r01_seed_h2a_aewr",
      "title": "DOL H-2A Adverse Effect Wage Rate (AEWR) & Bracero 2.0 Rider Watch",
      "summary": "Monitor Department of Labor H-2A rulemaking and congressional riders seeking to freeze farmworker AEWR wages or expand year-round employer-tied guestworker visas.",
      "source": "researcher_01_seeded_docket",
      "doc_type": "Regulatory & Floor Watch",
      "date": "2026-12-27",
      "url": "https://www.federalregister.gov/",
      "tags": [
        "H-2A",
        "Bracero 2.0",
        "AEWR",
        "Farmworkers"
      ],
      "recommended_action": "Pre-stage APA wage impact comments and brief Guestworker Wedge offices on portability red lines.",
      "action_tier": "RAPID_REBUTTAL",
      "urgency_score": 95,
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "tier_rationale": "Matched explicit vehicle tier."
    },
    {
      "id": "r02_pri_ee29e9afd0",
      "researcher": "researcher_02",
      "researcher_name": "Member Persuasion & Daily Briefing Desk Writer",
      "source": "researcher_02_briefing_desk",
      "doc_type": "Daily Rapid-Response Priority #2",
      "date": "2026-12-27",
      "title": "[Priority #2] Whip Heat-Sink Swing & Appropriations Gatekeepers on Dignity / DHS Guardrails",
      "summary": "Anchor district pressure around Bracero Program 2.0 Act & Securing Agriculture's Workforce Act (H-2A Reform), Dignity for Immigrants while Guarding our Nation to Ignite and Deliver the American Dream Act (Dignity Act of 2025), Farm Workforce Modernization Act of 2025; block mandatory nationwide E-Verify, expedited asylum cuts, and detention bed surges.",
      "url": "",
      "tags": [
        "Priority #2",
        "Maria Elvira Salazar (FL-27)",
        "Heat-Sink District Whip Memo"
      ],
      "action_tier": "HEAT_SINK_WHIP",
      "tier_rationale": "Synthesized by Member Persuasion & Daily Briefing Desk Writer.",
      "urgency_score": 94,
      "recommended_action": "Deploy Heat-Sink District Whip Memo toward Maria Elvira Salazar (FL-27)"
    },
    {
      "id": "r02_pri_02c577f8ea",
      "researcher": "researcher_02",
      "researcher_name": "Member Persuasion & Daily Briefing Desk Writer",
      "source": "researcher_02_briefing_desk",
      "doc_type": "Daily Rapid-Response Priority #3",
      "date": "2026-12-27",
      "title": "[Priority #3] Mobilize APA Comment Docket & Sensitive Locations Coalition Amplification",
      "summary": "DHS / USCIS Asylum, TPS & Fee Rulemaking Comment Docket Scan — Queue 48-hour coalition APA comment template if a new NPRM drops.",
      "url": "",
      "tags": [
        "Priority #3",
        "Coalition Legal & Community Partners",
        "APA Comment & Sensitive Locations Kit"
      ],
      "action_tier": "COMMENT_DEADLINE",
      "tier_rationale": "Synthesized by Member Persuasion & Daily Briefing Desk Writer.",
      "urgency_score": 92,
      "recommended_action": "Deploy APA Comment & Sensitive Locations Kit toward Coalition Legal & Community Partners"
    },
    {
      "id": "r02_whip_c6666b9106",
      "researcher": "researcher_02",
      "researcher_name": "Member Persuasion & Daily Briefing Desk Writer",
      "source": "researcher_02_persuasion_desk",
      "doc_type": "Heat-Sink Whip Slate",
      "date": "2026-12-27",
      "title": "Daily Heat-Sink & Guestworker Wedge Whip Slate (10 Targets)",
      "summary": "Lead persuasion targets: Maria Elvira Salazar (FL-27), Lisa Murkowski (AK (Statewide)), Tony Gonzales (TX-23), David Valadao (CA-22).",
      "url": "",
      "tags": [
        "Heat-Sink Swing",
        "Guestworker Wedge",
        "Whip Slate"
      ],
      "action_tier": "HEAT_SINK_WHIP",
      "tier_rationale": "Daily ranking of top heat_sink_swing and guestworker_wedge offices.",
      "urgency_score": 91,
      "recommended_action": "Assign rapid district whip calls and economic fact sheets."
    },
    {
      "id": "r01_seed_apa_asylum_tps",
      "title": "DHS / USCIS Asylum, TPS & Fee Rulemaking Comment Docket Scan",
      "summary": "Daily scan of Federal Register immigration notices, interim final rules, and TPS designation/comment windows affecting mixed-status border households.",
      "source": "researcher_01_seeded_docket",
      "doc_type": "Proposed Rule / Comment Watch",
      "date": "2026-12-27",
      "comments_close_on": "Check active 30/60-day docket window",
      "url": "https://www.federalregister.gov/",
      "tags": [
        "Federal Register",
        "TPS",
        "Asylum",
        "APA"
      ],
      "recommended_action": "Queue 48-hour coalition APA comment template if a new NPRM drops.",
      "action_tier": "COMMENT_DEADLINE",
      "urgency_score": 88,
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "tier_rationale": "Matched explicit vehicle tier."
    },
    {
      "id": "r01_veh_0fa07d432c",
      "title": "VEHICLE-1: Bracero Program 2.0 Act & Securing Agriculture's Workforce Act (H-2A Reform)",
      "summary": "Expands H-2A to year-round and greenhouse work, extends contracts to 12 months, and slashes farmworker wages by replacing AEWR with state minimum wage + $2.00/hr (or reduced BLS tiers) with zero pathway to permanent residency.",
      "source": "researcher_01_floor_monitor",
      "doc_type": "Guestworker & Agricultural Labor",
      "date": "2026-12-27",
      "url": "https://www.congress.gov/",
      "tags": [
        "VEHICLE-1",
        "Guestworker & Agricultural Labor"
      ],
      "recommended_action": "Active legislative/appropriations vehicle requiring member whip pressure.",
      "action_tier": "HEAT_SINK_WHIP",
      "tier_rationale": "Active legislative/appropriations vehicle requiring member whip pressure.",
      "urgency_score": 84,
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor"
    },
    {
      "id": "r01_veh_b45d94d42f",
      "title": "VEHICLE-3: Farm Workforce Modernization Act of 2025",
      "summary": "Establishes 5.5-year renewable Certified Agricultural Worker (CAW) status and an earned green-card path for current undocumented farmworkers while creating year-round H-2A pilots, AEWR stabilization, USDA housing funds, and phased agricultural E-Verify.",
      "source": "researcher_01_floor_monitor",
      "doc_type": "Agricultural Labor & Earned Legalization",
      "date": "2026-12-27",
      "url": "https://www.congress.gov/",
      "tags": [
        "VEHICLE-3",
        "Agricultural Labor & Earned Legalization"
      ],
      "recommended_action": "Active legislative/appropriations vehicle requiring member whip pressure.",
      "action_tier": "HEAT_SINK_WHIP",
      "tier_rationale": "Active legislative/appropriations vehicle requiring member whip pressure.",
      "urgency_score": 84,
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor"
    },
    {
      "id": "r01_veh_9c25bc5d3f",
      "title": "VEHICLE-5: Renewing Immigration Provisions of the Immigration Act of 1929 (Registry Bill)",
      "summary": "Updates the 1929 Registry cutoff (frozen at January 1, 1972 since 1986) to a rolling 7-year continuous physical presence requirement, allowing an estimated 8 million+ long-term undocumented residents, Dreamers, and TPS holders to apply for green cards.",
      "source": "researcher_01_floor_monitor",
      "doc_type": "Long-Term Resident Legalization (Registry)",
      "date": "2026-12-27",
      "url": "https://www.congress.gov/",
      "tags": [
        "VEHICLE-5",
        "Long-Term Resident Legalization (Registry)"
      ],
      "recommended_action": "Active legislative/appropriations vehicle requiring member whip pressure.",
      "action_tier": "HEAT_SINK_WHIP",
      "tier_rationale": "Active legislative/appropriations vehicle requiring member whip pressure.",
      "urgency_score": 84,
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor"
    },
    {
      "id": "r01_fr_98bb4eed08",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Rule",
      "date": "2024-12-18",
      "comments_close_on": null,
      "title": "[FR 2024-29353] Modernizing H-2 Program Requirements, Oversight, and Worker Protections",
      "summary": "The Department of Homeland Security (DHS) is amending its regulations affecting temporary agricultural (H-2A) and temporary nonagricultural (H-2B) nonimmigrant workers (H-2 programs) and their employers. This rulemaking is intended to better ensure the integrity of the H-2 programs and enhance protections for workers.",
      "url": "https://www.federalregister.gov/documents/2024/12/18/2024-29353/modernizing-h-2-program-requirements-oversight-and-worker-protections",
      "tags": [
        "Federal Register",
        "Rule",
        "Homeland Security Department"
      ],
      "action_tier": "HEAT_SINK_WHIP",
      "tier_rationale": "Active legislative/appropriations vehicle requiring member whip pressure.",
      "urgency_score": 84,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_fr_422fc673b6",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Rule",
      "date": "2024-12-18",
      "comments_close_on": null,
      "title": "[FR 2024-29354] Modernizing H-1B Requirements, Providing Flexibility in the F-1 Program, and Program Improvements Affecting Other Nonimmigrant Workers",
      "summary": "The U.S. Department of Homeland Security (DHS) is issuing this final rule to modernize and improve the efficiency of the H-1B program, add benefits and flexibilities, and improve integrity measures. These provisions mainly amend the regulations governing H-1B specialty occupation workers, although some of the provisions narrowly impact other nonimmigrant classifications, including: H-2, H-3, F-1, L-1, O, P, Q-1, R-1, E-3, and TN.",
      "url": "https://www.federalregister.gov/documents/2024/12/18/2024-29354/modernizing-h-1b-requirements-providing-flexibility-in-the-f-1-program-and-program-improvements",
      "tags": [
        "Federal Register",
        "Rule",
        "Homeland Security Department"
      ],
      "action_tier": "HEAT_SINK_WHIP",
      "tier_rationale": "Active legislative/appropriations vehicle requiring member whip pressure.",
      "urgency_score": 84,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_fr_3013bec1a4",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Rule",
      "date": "2026-12-11",
      "comments_close_on": null,
      "title": "[FR 2026-25257] Exercise of Time-Limited Authority To Increase the Fiscal Year 2027 Numerical Limitation for the H-2B Temporary Nonagricultural Worker Program",
      "summary": "The Secretary of Homeland Security, after consultation with the Secretary of Labor, is exercising time-limited Fiscal Year 2027 authority to issue up to, but not more than, 64,716 additional visas for the fiscal year. All of these supplemental visas will be available only to American businesses that are suffering or will suffer impending irreparable harm (i.e., permanent and severe financial loss), as attested by the employer. Additionally, they will be limited to nationals of designated countries. These supplemental visas will be distributed in three allocations based on the petitioner's start date of need through the end of the fiscal year.",
      "url": "https://www.federalregister.gov/documents/2026/12/11/2026-25257/exercise-of-time-limited-authority-to-increase-the-fiscal-year-2027-numerical-limitation-for-the",
      "tags": [
        "Federal Register",
        "Rule",
        "Homeland Security Department",
        "Labor Department"
      ],
      "action_tier": "HEAT_SINK_WHIP",
      "tier_rationale": "Active legislative/appropriations vehicle requiring member whip pressure.",
      "urgency_score": 84,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_veh_6f7b6dca77",
      "title": "VEHICLE-2: Dignity for Immigrants while Guarding our Nation to Ignite and Deliver the American Dream Act (Dignity Act of 2025)",
      "summary": "Pairs border enforcement, 60-day expedited border asylum adjudication, and mandatory nationwide E-Verify (Division A) with a 7-year 'Dignity Program' work/travel permit lacking a direct citizenship track plus Dream Act LPR eligibility (Division B) and legal visa backlog relief (Division C).",
      "source": "researcher_01_floor_monitor",
      "doc_type": "Comprehensive / Bipartisan Compromise",
      "date": "2026-12-27",
      "url": "https://www.congress.gov/",
      "tags": [
        "VEHICLE-2",
        "Comprehensive / Bipartisan Compromise"
      ],
      "recommended_action": "Pro-worker or pro-immigrant affirmative protection vehicle for coalition amplification.",
      "action_tier": "ALLY_AMPLIFY",
      "tier_rationale": "Pro-worker or pro-immigrant affirmative protection vehicle for coalition amplification.",
      "urgency_score": 80,
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor"
    },
    {
      "id": "r01_veh_2c1af50f03",
      "title": "VEHICLE-4: American Dream and Promise Act of 2025 & Dream Act of 2025",
      "summary": "H.R. 1589 creates a permanent pathway to Lawful Permanent Residence and citizenship for Dreamers (including DACA recipients and Documented Dreamers), TPS holders, and DED recipients; S. 3348 provides an 8-year conditional LPR pathway for Dreamers.",
      "source": "researcher_01_floor_monitor",
      "doc_type": "Dreamers, TPS & DED Permanent Protection",
      "date": "2026-12-27",
      "url": "https://www.congress.gov/",
      "tags": [
        "VEHICLE-4",
        "Dreamers, TPS & DED Permanent Protection"
      ],
      "recommended_action": "Pro-worker or pro-immigrant affirmative protection vehicle for coalition amplification.",
      "action_tier": "ALLY_AMPLIFY",
      "tier_rationale": "Pro-worker or pro-immigrant affirmative protection vehicle for coalition amplification.",
      "urgency_score": 80,
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor"
    },
    {
      "id": "r01_fr_5868d8ba1f",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Proposed Rule",
      "date": "2025-08-28",
      "comments_close_on": null,
      "title": "[FR 2025-16554] Establishing a Fixed Time Period of Admission and an Extension of Stay Procedure for Nonimmigrant Academic Students, Exchange Visitors, and Representatives of Foreign Information Media",
      "summary": "Unlike most nonimmigrant classifications, which are admitted for a fixed time period, aliens in the F (academic student), J (exchange visitor), and most I (representatives of foreign information media) classifications, with limited exceptions, are currently admitted into the United States for the period of time that they are complying with the terms and conditions of their nonimmigrant classification (\"duration of status\"). The U.S. Department of Homeland Security (DHS) proposes to amend its regulations by changing the admission period in the F, J, and I classifications from duration of status to an admission for a fixed time period.",
      "url": "https://www.federalregister.gov/documents/2025/08/28/2025-16554/establishing-a-fixed-time-period-of-admission-and-an-extension-of-stay-procedure-for-nonimmigrant",
      "tags": [
        "Federal Register",
        "Proposed Rule",
        "Homeland Security Department"
      ],
      "action_tier": "COMMENT_DEADLINE",
      "tier_rationale": "Federal Register / APA regulatory or comment-window action detected.",
      "urgency_score": 78,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_fr_ccafe30327",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Rule",
      "date": "2025-09-29",
      "comments_close_on": null,
      "title": "[FR 2025-18869] Restoring Integrity to the Issuance of Non-Domiciled Commercial Drivers Licenses (CDL)",
      "summary": "FMCSA amends the Federal regulations for State Driver's Licensing Agencies (SDLAs) issuing commercial driving credentials to foreign-domiciled individuals. Through this interim final rule (IFR), FMCSA restores the integrity of the commercial driver's license (CDL) issuance processes by significantly limiting the authority for SDLAs to issue and renew non-domiciled commercial learner's permits (CLPs) and CDLs to individuals domiciled in a foreign jurisdiction. This change strengthens the security of the CDL issuance process and enhances the safety of commercial motor vehicle (CMV) operations.",
      "url": "https://www.federalregister.gov/documents/2025/09/29/2025-18869/restoring-integrity-to-the-issuance-of-non-domiciled-commercial-drivers-licenses-cdl",
      "tags": [
        "Federal Register",
        "Rule",
        "Transportation Department",
        "Federal Motor Carrier Safety Administration"
      ],
      "action_tier": "COMMENT_DEADLINE",
      "tier_rationale": "Federal Register / APA regulatory or comment-window action detected.",
      "urgency_score": 78,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_fr_ccddfd0f8f",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Proposed Rule",
      "date": "2025-11-03",
      "comments_close_on": null,
      "title": "[FR 2025-19747] Collection and Use of Biometrics by U.S. Citizenship and Immigration Services",
      "summary": "The U.S. Department of Homeland Security (DHS) proposes to amend its regulations governing biometrics use and collection. DHS proposes to require submission of biometrics by any individual, regardless of age, filing or associated with an immigration benefit request, other request, or collection of information, unless exempted; expand biometrics collection authority upon alien arrest; define \"biometrics;\" codify reuse requirements; codify and expand DNA testing, use and storage; establish an \"extraordinary circumstances\" standard to excuse a failure to appear at a biometric services appointment; modify how VAWA self-petitioners and T nonimmigrant status applicants demonstrate good moral character; and clarify biometrics collection purposes.",
      "url": "https://www.federalregister.gov/documents/2025/11/03/2025-19747/collection-and-use-of-biometrics-by-us-citizenship-and-immigration-services",
      "tags": [
        "Federal Register",
        "Proposed Rule",
        "Homeland Security Department"
      ],
      "action_tier": "COMMENT_DEADLINE",
      "tier_rationale": "Federal Register / APA regulatory or comment-window action detected.",
      "urgency_score": 78,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_fr_d704499d1b",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Rule",
      "date": "2026-02-13",
      "comments_close_on": null,
      "title": "[FR 2026-02965] Restoring Integrity to the Issuance of Non-Domiciled Commercial Drivers Licenses (CDL)",
      "summary": "FMCSA amends the Federal regulations for State Driver's Licensing Agencies (SDLAs) issuing commercial driving credentials to non-domiciled individuals. This final rule reaffirms, with minor changes, the provisions of the interim final rule (IFR) published on September 29, 2025. Specifically, this final rule limits eligibility for non-domiciled Commercial Learner's Permits (CLPs) and Commercial Driver's Licenses (CDLs) for foreign-domiciled individuals to those who hold specific, verifiable employment-based nonimmigrant status. This rule reaffirms the IFR requirements, aligning the issuance of non- domiciled CDLs with FMCSA's statutory mandate to ensure the fitness of all drivers who operate a CMV. By limiting eligibility to statuses subject to enhanced consular vetting of driver history and interagency screening, FMCSA restores the integrity of the CDL system, closes a significant safety gap, and enhances the safety of the traveling public.",
      "url": "https://www.federalregister.gov/documents/2026/02/13/2026-02965/restoring-integrity-to-the-issuance-of-non-domiciled-commercial-drivers-licenses-cdl",
      "tags": [
        "Federal Register",
        "Rule",
        "Transportation Department",
        "Federal Motor Carrier Safety Administration"
      ],
      "action_tier": "COMMENT_DEADLINE",
      "tier_rationale": "Federal Register / APA regulatory or comment-window action detected.",
      "urgency_score": 78,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_fr_841d03ed1f",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Rule",
      "date": "2026-07-17",
      "comments_close_on": null,
      "title": "[FR 2026-14439] Establishing a Fixed Time Period of Admission and an Extension of Stay Procedure for Nonimmigrant Academic Students, Exchange Visitors, and Representatives of Foreign Information Media",
      "summary": "The Department of Homeland Security (DHS) is amending its regulations to change the admission period in the F, J, and I classifications from duration of status to an admission for a fixed time period, and additional changes to admission and extension requirements. This final rule will provide additional protections and oversight of these nonimmigrant categories and will allow DHS to better evaluate whether these nonimmigrants are maintaining status while temporarily in the United States. This final rule provides amendments to the proposed rule covering this topic that was published in the Federal Register on August 28, 2025.",
      "url": "https://www.federalregister.gov/documents/2026/07/17/2026-14439/establishing-a-fixed-time-period-of-admission-and-an-extension-of-stay-procedure-for-nonimmigrant",
      "tags": [
        "Federal Register",
        "Rule",
        "Homeland Security Department"
      ],
      "action_tier": "COMMENT_DEADLINE",
      "tier_rationale": "Federal Register / APA regulatory or comment-window action detected.",
      "urgency_score": 78,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_fr_0f886bab86",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Rule",
      "date": "2026-08-11",
      "comments_close_on": null,
      "title": "[FR 2026-16313] Mandatory Electronic Filing (e-Filing)",
      "summary": "This interim final rule (IFR) amends U.S. Department of Homeland Security (DHS) regulations to provide: USCIS may require mandatory electronic filing (e-filing) of certain benefit requests; the process USCIS will follow to require a benefit request to be e-filed; and how a waiver of the e-filing requirement for those individuals unable to file electronically may be requested. This rule is intended to increase digital intake and processing to move USCIS and requestors from a mostly paper process to an electronic process and further enhance the integrity of the immigration system and the security of the United States.",
      "url": "https://www.federalregister.gov/documents/2026/08/11/2026-16313/mandatory-electronic-filing-e-filing",
      "tags": [
        "Federal Register",
        "Rule",
        "Homeland Security Department"
      ],
      "action_tier": "COMMENT_DEADLINE",
      "tier_rationale": "Federal Register / APA regulatory or comment-window action detected.",
      "urgency_score": 78,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_fr_9020e917b3",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Proposed Rule",
      "date": "2026-08-25",
      "comments_close_on": null,
      "title": "[FR 2026-17324] Fee for Certain H-1B Petitions",
      "summary": "The Department of Homeland Security (DHS) proposes to establish a $103,265 fee, payable at the time of filing, for all H-1B cap-subject petitions, including those eligible for the advanced degree exemption, which would be imposed in addition to all other applicable fees or payments. This fee would serve as a dedicated revenue mechanism to help recover a portion of the federal government's costs of administering the lawful immigration system, including activities carried out by DHS, the U.S. Department of Justice (DOJ), the U.S. Department of State (DOS), and the U.S. Department of Labor (DOL).",
      "url": "https://www.federalregister.gov/documents/2026/08/25/2026-17324/fee-for-certain-h-1b-petitions",
      "tags": [
        "Federal Register",
        "Proposed Rule",
        "Homeland Security Department"
      ],
      "action_tier": "COMMENT_DEADLINE",
      "tier_rationale": "Federal Register / APA regulatory or comment-window action detected.",
      "urgency_score": 78,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_fr_1d511170e4",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Proposed Rule",
      "date": "2026-11-17",
      "comments_close_on": null,
      "title": "[FR 2026-23370] Modernizing the Labor Market Test and Improving Protections for U.S. Workers in the PERM Immigrant Visa Program",
      "summary": "The Department of Labor (Department or DOL) proposes to amend its regulations regarding the certification of job opportunities offered by employers seeking to employ aliens on a permanent basis in the United States. This Notice of Proposed Rulemaking (NPRM or proposed rule) strengthens the standards by which the Department receives and reviews employers' applications for permanent labor certification and improves the integrity of the overall employment-based immigrant visa program to more effectively protect the wages and job opportunities of U.S. workers similarly employed in the United States. Among the issues addressed in this proposed rule are eliminating further administration of Schedule A, which exempts certain job opportunities from the statutorily required labor market test; strengthening the minimum standards of recruitment to ensure all employers seeking labor certification access the broadest pool of high-quality U.S. workers using the latest technologies and methods; enhancing safeguards for U.S. workers impacted by layoffs, including those laid off by employers using third-party staffing companies and establishing standards for employers to report layoffs; expanding requirements for employers to provide U.S. workers with notice of filing (NOF) applications for permanent labor certification; improving employer compliance with program requirements and consideration of qualified U.S. workers that is comparable to job opportunities for which permanent labor certification is not required; and codifying the Department's practice of electronically receiving, processing, and issuing final determinations on employer requests for prevailing wages and permanent labor certifications. The changes in this proposed rule are consistent with the Secretary of Labor's (Secretary) statutory responsibilities to certify that there are not sufficient workers in the United States who are able, willing, qualified, and available to fill the petitioning employer's job opportunity at the time of application for a visa and admission to the United States, and that the employment of such alien will not adversely affect the wages and working conditions of similarly employed workers in the United States.",
      "url": "https://www.federalregister.gov/documents/2026/11/17/2026-23370/modernizing-the-labor-market-test-and-improving-protections-for-us-workers-in-the-perm-immigrant",
      "tags": [
        "Federal Register",
        "Proposed Rule",
        "Labor Department",
        "Employment and Training Administration"
      ],
      "action_tier": "COMMENT_DEADLINE",
      "tier_rationale": "Federal Register / APA regulatory or comment-window action detected.",
      "urgency_score": 78,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    },
    {
      "id": "r01_fr_b16fcbe769",
      "researcher": "researcher_01",
      "researcher_name": "Floor, H-2A & Federal Register Docket Monitor",
      "source": "federal_register_api",
      "doc_type": "Notice",
      "date": "2026-08-14",
      "comments_close_on": null,
      "title": "[FR 2026-16603] Introduction to the Unified Agenda of Federal Regulatory and Deregulatory Actions-2026",
      "summary": "Publication of the 2026 Unified Agenda of Federal Regulatory and Deregulatory Actions represents a key component of the regulatory planning mechanism prescribed in Executive Order (\"E.O.\") 12866, \"Regulatory Planning and Review,\" (58 FR 51735, as amended) and reaffirmed in E.O. 13563, \"Improving Regulation and Regulatory Review,\" (76 FR 3821) and E.O. 14192, \"Unleashing Prosperity Through Deregulation.\" The Regulatory Flexibility Act requires that agencies publish semiannual regulatory agendas in the Federal Register describing regulatory actions they are developing that may have a significant economic impact on a substantial number of small entities (5 U.S.C. 602). The Unified Agenda of Federal Regulatory and Deregulatory Actions (Unified Agenda) helps agencies fulfill all of these requirements. All Federal regulatory agencies have chosen to publish their regulatory agendas as part of this publication. The complete publication of the 2026 Unified Agenda contains 78 Federal agency regulatory agendas available to the public at www.reginfo.gov. The 2026 Unified Agenda publication appearing in the Federal Register includes the agency Regulatory Flexibility Agendas, in accordance with the publication requirements of the Regulatory Flexibility Act. Agency Regulatory Flexibility Agendas contain only those Agenda entries for rules that are likely to have a significant economic impact on a substantial number of small entities and entries that have been selected for periodic review under section 610 of the Regulatory Flexibility Act.",
      "url": "https://www.federalregister.gov/documents/2026/08/14/2026-16603/introduction-to-the-unified-agenda-of-federal-regulatory-and-deregulatory-actions-2026",
      "tags": [
        "Federal Register",
        "Notice",
        "Regulatory Information Service Center"
      ],
      "action_tier": "HEAT_SINK_WHIP",
      "tier_rationale": "General immigration legislative/docket item queued for whip tracking.",
      "urgency_score": 70,
      "recommended_action": "Review docket notice for H-2A, asylum, or border enforcement impacts."
    }
  ],
  "daily_brief_markdown": "# LUPE Immigration War Room — Daily Research & Rapid-Response Briefing\n\n- **Brief Date:** `2026-12-27`\n- **Desk Mode:** `live_fetch`\n- **Active Researchers:** Researcher 01 (`Floor, H-2A & Federal Register Docket Monitor`) & Researcher 02 (`Member Persuasion & Daily Briefing Desk Writer`)\n- **Researcher 01 Triage Counts:** RAPID_REBUTTAL=1 | HEAT_SINK_WHIP=7 | COMMENT_DEADLINE=9 | ALLY_AMPLIFY=2\n\n## 1. Today's Top 3 Rapid-Response Priorities\n\n### Priority 1 [RAPID_REBUTTAL] — Counter Bracero 2.0 / H-2A Wage-Freeze & Enforcement Riders\n- **Primary Target:** Rick Crawford (AR-01)\n- **Rapid-Response Kit:** Bracero 2.0 & H-2A Wage-Cut Rebuttal Kit\n- **Briefing Directive:** Monitor Department of Labor H-2A rulemaking and congressional riders seeking to freeze farmworker AEWR wages or expand year-round employer-tied guestworker visas.\n\n### Priority 2 [HEAT_SINK_WHIP] — Whip Heat-Sink Swing & Appropriations Gatekeepers on Dignity / DHS Guardrails\n- **Primary Target:** Maria Elvira Salazar (FL-27)\n- **Rapid-Response Kit:** Heat-Sink District Whip Memo\n- **Briefing Directive:** Anchor district pressure around Bracero Program 2.0 Act & Securing Agriculture's Workforce Act (H-2A Reform), Dignity for Immigrants while Guarding our Nation to Ignite and Deliver the American Dream Act (Dignity Act of 2025), Farm Workforce Modernization Act of 2025; block mandatory nationwide E-Verify, expedited asylum cuts, and detention bed surges.\n\n### Priority 3 [COMMENT_DEADLINE] — Mobilize APA Comment Docket & Sensitive Locations Coalition Amplification\n- **Primary Target:** Coalition Legal & Community Partners\n- **Rapid-Response Kit:** APA Comment & Sensitive Locations Kit\n- **Briefing Directive:** DHS / USCIS Asylum, TPS & Fee Rulemaking Comment Docket Scan — Queue 48-hour coalition APA comment template if a new NPRM drops.\n\n## 2. Top Heat-Sink Swing & Guestworker Wedge Targets\n\n| Member | District / State | Zone | Ally Score | Heat-Sink Urgency | Whip Angle |\n|---|---|---|---:|---:|---|\n| Maria Elvira Salazar (R) | FL-27 | `heat_sink_swing` | 54.0 | 96 | District economic & family-unity accountability |\n| Lisa Murkowski (R) | AK (Statewide) | `heat_sink_swing` | 58.0 | 93 | District economic & family-unity accountability |\n| Tony Gonzales (R) | TX-23 | `heat_sink_swing` | 38.0 | 88 | District economic & family-unity accountability |\n| David Valadao (R) | CA-22 | `heat_sink_swing` | 46.0 | 85 | District economic & family-unity accountability |\n| Dan Newhouse (R) | WA-04 | `heat_sink_swing` | 44.0 | 84 | District economic & family-unity accountability |\n| Juan Ciscomani (R) | AZ-06 | `heat_sink_swing` | 41.0 | 84 | District economic & family-unity accountability |\n| Mike Lawler (R) | NY-17 | `heat_sink_swing` | 42.0 | 82 | District economic & family-unity accountability |\n| Young Kim (R) | CA-40 | `heat_sink_swing` | 40.0 | 78 | District economic & family-unity accountability |\n| Rick Crawford (R) | AR-01 | `guestworker_wedge` | 24.0 | 79 | District economic & family-unity accountability |\n| Monica De La Cruz (R) | TX-15 | `guestworker_wedge` | 28.0 | 74 | District economic & family-unity accountability |\n\n## 3. Active Floor Vehicles & Bracero 2.0 / H-2A Watch\n\n### Spotlight: Bracero 2.0 / H-2A (Risk: HIGH)\n\n\n### Tracked National Floor Vehicles\n\n- **Vehicle — Bracero Program 2.0 Act & Securing Agriculture's Workforce Act (H-2A Reform)** (`HEAT_SINK_WHIP`):  *Posture:* Expands H-2A to year-round and greenhouse work, extends contracts to 12 months, and slashes farmworker wages by replacing AEWR with state minimum wage + $2.00/hr (or reduced BLS tiers) with zero pathway to permanent residency.\n- **Vehicle — Dignity for Immigrants while Guarding our Nation to Ignite and Deliver the American Dream Act (Dignity Act of 2025)** (`HEAT_SINK_WHIP`):  *Posture:* Pairs border enforcement, 60-day expedited border asylum adjudication, and mandatory nationwide E-Verify (Division A) with a 7-year 'Dignity Program' work/travel permit lacking a direct citizenship track plus Dream Act LPR eligibility (Division B) and legal visa backlog relief (Division C).\n- **Vehicle — Farm Workforce Modernization Act of 2025** (`HEAT_SINK_WHIP`):  *Posture:* Establishes 5.5-year renewable Certified Agricultural Worker (CAW) status and an earned green-card path for current undocumented farmworkers while creating year-round H-2A pilots, AEWR stabilization, USDA housing funds, and phased agricultural E-Verify.\n- **Vehicle — American Dream and Promise Act of 2025 & Dream Act of 2025** (`HEAT_SINK_WHIP`):  *Posture:* H.R. 1589 creates a permanent pathway to Lawful Permanent Residence and citizenship for Dreamers (including DACA recipients and Documented Dreamers), TPS holders, and DED recipients; S. 3348 provides an 8-year conditional LPR pathway for Dreamers.\n- **Vehicle — Renewing Immigration Provisions of the Immigration Act of 1929 (Registry Bill)** (`HEAT_SINK_WHIP`):  *Posture:* Updates the 1929 Registry cutoff (frozen at January 1, 1972 since 1986) to a rolling 7-year continuous physical presence requirement, allowing an estimated 8 million+ long-term undocumented residents, Dreamers, and TPS holders to apply for green cards.\n- **Vehicle — Protecting Sensitive Locations Act** (`HEAT_SINK_WHIP`):  *Posture:* Codifies into federal statute strict prohibitions against ICE and CBP immigration arrests, searches, and surveillance within 1,000 feet of schools, hospitals, churches, food banks, shelters, courthouses, and disaster relief sites.\n- **Vehicle — Laken Riley Act (Enacted — Mandatory Detention & State AG Standing Defense)** (`HEAT_SINK_WHIP`):  *Posture:* Requires mandatory federal detention without bond for undocumented immigrants merely arrested or charged (without conviction) for theft, shoplifting, burglary, or larceny, and grants state attorneys general standing to sue DHS over parole and visa decisions.\n- **Vehicle — Secure the Border Act Framework (Asylum Ban, Mandatory Detention & Parole Cutoffs)** (`HEAT_SINK_WHIP`):  *Posture:* Terminates humanitarian parole programs, imposes near-total bars on asylum claims between ports of entry, mandates family detention expansion, resumes border wall construction, and forces nationwide E-Verify.\n- **Vehicle — DHS Enforcement, ICE Bed Quotas & Detention Oversight Riders** (`HEAT_SINK_WHIP`):  *Posture:* Appropriations riders and reconciliation implementation channels seeking historic ICE detention bed minimums, GPS/electronic ankle-shackle mandates, sanctuary-city funding cuts, and rollbacks of DHS civil-rights and detention inspection offices.\n- **Vehicle — SAVE Act (Safeguard American Voter Eligibility Act)** (`HEAT_SINK_WHIP`):  *Posture:* Amends the National Voter Registration Act to require in-person documentary proof of U.S. citizenship (such as a passport or certified birth certificate) for every federal voter registration or update, effectively dismantling mail, online, and community voter registration drives.\n- **Vehicle — Work Permit Reform Act & TPS / Parole Protection Bills** (`HEAT_SINK_WHIP`):  *Posture:* Establishes automatic work permit (EAD) extensions during USCIS renewal backlogs, requires timely TPS designation reviews, and reverses punitive 2025-2026 cuts to TPS and parole work-authorization validity periods.\n- **Vehicle — DHS Body-Worn Camera & CBP/ICE Use-of-Force Accountability Acts** (`HEAT_SINK_WHIP`):  *Posture:* Mandates continuous body-worn camera activation, unedited footage preservation, public reporting of border deaths and vehicle pursuits, and independent use-of-force standards for CBP and ICE agents operating in border communities.\n\n## 4. Researcher 01 & 02 Dispatch Feed (By Action Tier)\n\n### `RAPID_REBUTTAL` (2)\n- **DOL H-2A Adverse Effect Wage Rate (AEWR) & Bracero 2.0 Rider Watch** *(Source: `researcher_01_seeded_docket` | Urgency: 95 | Date: 2026-12-27)* — Pre-stage APA wage impact comments and brief Guestworker Wedge offices on portability red lines.\n- **[Priority #1] Counter Bracero 2.0 / H-2A Wage-Freeze & Enforcement Riders** *(Source: `researcher_02_briefing_desk` | Urgency: 96 | Date: 2026-12-27)* — Deploy Bracero 2.0 & H-2A Wage-Cut Rebuttal Kit toward Rick Crawford (AR-01)\n\n### `HEAT_SINK_WHIP` (9)\n- **[FR 2026-25257] Exercise of Time-Limited Authority To Increase the Fiscal Year 2027 Numerical Limitation for the H-2B Temporary Nonagricultural Worker Program** *(Source: `federal_register_api` | Urgency: 84 | Date: 2026-12-11)* — Review docket notice for H-2A, asylum, or border enforcement impacts.\n- **[FR 2024-29354] Modernizing H-1B Requirements, Providing Flexibility in the F-1 Program, and Program Improvements Affecting Other Nonimmigrant Workers** *(Source: `federal_register_api` | Urgency: 84 | Date: 2024-12-18)* — Review docket notice for H-2A, asylum, or border enforcement impacts.\n- **[FR 2024-29353] Modernizing H-2 Program Requirements, Oversight, and Worker Protections** *(Source: `federal_register_api` | Urgency: 84 | Date: 2024-12-18)* — Review docket notice for H-2A, asylum, or border enforcement impacts.\n- **VEHICLE-1: Bracero Program 2.0 Act & Securing Agriculture's Workforce Act (H-2A Reform)** *(Source: `researcher_01_floor_monitor` | Urgency: 84 | Date: 2026-12-27)* — Active legislative/appropriations vehicle requiring member whip pressure.\n- **VEHICLE-3: Farm Workforce Modernization Act of 2025** *(Source: `researcher_01_floor_monitor` | Urgency: 84 | Date: 2026-12-27)* — Active legislative/appropriations vehicle requiring member whip pressure.\n- **VEHICLE-5: Renewing Immigration Provisions of the Immigration Act of 1929 (Registry Bill)** *(Source: `researcher_01_floor_monitor` | Urgency: 84 | Date: 2026-12-27)* — Active legislative/appropriations vehicle requiring member whip pressure.\n\n### `COMMENT_DEADLINE` (10)\n- **DHS / USCIS Asylum, TPS & Fee Rulemaking Comment Docket Scan** *(Source: `researcher_01_seeded_docket` | Urgency: 88 | Date: 2026-12-27)* — Queue 48-hour coalition APA comment template if a new NPRM drops.\n- **[FR 2026-23370] Modernizing the Labor Market Test and Improving Protections for U.S. Workers in the PERM Immigrant Visa Program** *(Source: `federal_register_api` | Urgency: 78 | Date: 2026-11-17)* — Review docket notice for H-2A, asylum, or border enforcement impacts.\n- **[FR 2026-17324] Fee for Certain H-1B Petitions** *(Source: `federal_register_api` | Urgency: 78 | Date: 2026-08-25)* — Review docket notice for H-2A, asylum, or border enforcement impacts.\n- **[FR 2026-16313] Mandatory Electronic Filing (e-Filing)** *(Source: `federal_register_api` | Urgency: 78 | Date: 2026-08-11)* — Review docket notice for H-2A, asylum, or border enforcement impacts.\n- **[FR 2026-14439] Establishing a Fixed Time Period of Admission and an Extension of Stay Procedure for Nonimmigrant Academic Students, Exchange Visitors, and Representatives of Foreign Information Media** *(Source: `federal_register_api` | Urgency: 78 | Date: 2026-07-17)* — Review docket notice for H-2A, asylum, or border enforcement impacts.\n- **[FR 2026-02965] Restoring Integrity to the Issuance of Non-Domiciled Commercial Drivers Licenses (CDL)** *(Source: `federal_register_api` | Urgency: 78 | Date: 2026-02-13)* — Review docket notice for H-2A, asylum, or border enforcement impacts.\n\n### `ALLY_AMPLIFY` (2)\n- **VEHICLE-2: Dignity for Immigrants while Guarding our Nation to Ignite and Deliver the American Dream Act (Dignity Act of 2025)** *(Source: `researcher_01_floor_monitor` | Urgency: 80 | Date: 2026-12-27)* — Pro-worker or pro-immigrant affirmative protection vehicle for coalition amplification.\n- **VEHICLE-4: American Dream and Promise Act of 2025 & Dream Act of 2025** *(Source: `researcher_01_floor_monitor` | Urgency: 80 | Date: 2026-12-27)* — Pro-worker or pro-immigrant affirmative protection vehicle for coalition amplification.\n\n## 5. 50-State Heat-Sink Map Snapshot\n\nStates with active tracked members: **12** / 50 (all 50 states indexed in `states_summary`).\n\n- **Texas (TX)**: 12 member(s), dominant zone `champion_co_leads`, avg ally `62.7`, max urgency `96`\n- **Florida (FL)**: 1 member(s), dominant zone `heat_sink_swing`, avg ally `54.0`, max urgency `96`\n- **Alaska (AK)**: 1 member(s), dominant zone `heat_sink_swing`, avg ally `58.0`, max urgency `93`\n- **New Mexico (NM)**: 2 member(s), dominant zone `border_frontline_allies`, avg ally `83.5`, max urgency `89`\n- **Nevada (NV)**: 1 member(s), dominant zone `border_frontline_allies`, avg ally `79.0`, max urgency `86`\n- **California (CA)**: 5 member(s), dominant zone `heat_sink_swing`, avg ally `57.0`, max urgency `85`\n- **Arizona (AZ)**: 2 member(s), dominant zone `heat_sink_swing`, avg ally `63.0`, max urgency `84`\n- **Washington (WA)**: 2 member(s), dominant zone `heat_sink_swing`, avg ally `71.0`, max urgency `84`\n- **New York (NY)**: 2 member(s), dominant zone `heat_sink_swing`, avg ally `68.5`, max urgency `82`\n- **Arkansas (AR)**: 1 member(s), dominant zone `guestworker_wedge`, avg ally `24.0`, max urgency `79`\n\n## 6. 2027 Strategic Calendar Checkpoints\n\n- **2027 — Checkpoint**: \n- **2027 — Checkpoint**: \n- **2027 — Checkpoint**: \n- **2027 — Checkpoint**: \n- **2027 — Checkpoint**: \n- **2027 — Checkpoint**:\n",
  "bracero_2_spotlight": {
    "headline": "Bracero Program 2.0 (H.R. 4367) & H-2A Wage-Cut Proposals: Why Guestworker-Only 'Reforms' Threaten South Texas Farmworkers",
    "proponents": [
      "Outgoing Rep. Monica De La Cruz (R-TX-15, 119th Congress proposal — H.R. 4367 & Fair Wages for Farm Workers Act)",
      "House Agriculture H-2A Working Group (Rep. Rick Crawford, Rep. GT Thompson — H.R. 9535 Securing Agriculture's Workforce Act)",
      "Rep. Maria Elvira Salazar (R-FL-27, Fair Wages for Farm Workers Act co-sponsor on AEWR/USCIS concurrent processing)"
    ],
    "what_it_proposes": "Introduced in July 2025 as H.R. 4367 ('Bracero Program 2.0 Act'), the proposal restructures the H-2A agricultural guestworker system by creating a centralized electronic employer portal, expanding H-2A eligibility to year-round indoor farms and greenhouses, extending maximum H-2A contracts from 10 months to 12 months, piloting state-level regional permits allowing workers to transfer only between registered agricultural employers, replacing the USDA/DOL Adverse Effect Wage Rate (AEWR) with a statutory floor of the state minimum wage plus $2.00 per hour, and mandating GAO program integrity studies. In December 2025 and June 2026, companion/successor efforts (the Fair Wages for Farm Workers Act and House Agriculture Chairman GT Thompson's H.R. 9535, the Securing Agriculture's Workforce Act) pushed to codify lower BLS-based AEWR tiers and concurrent DOL/USCIS filing without granting a path to permanent residency.",
    "historical_context_1942_1964": "Between 1942 and 1964, the original Mexican Farm Labor Program (the Bracero Program, authorized under Public Law 78 during its postwar era) issued roughly 4.6 million labor contracts. While marketed as a bilateral win-win, archival records and farmworker testimonies document systemic wage theft, the unlawful withholding of mandatory 10% savings deductions, overcrowded labor camps, hazardous pesticide exposure, blacklisting of workers who protested conditions, and zero pathways to family unity or citizenship. In the Rio Grande Valley and across Texas, employer preference for captive Bracero labor depressed wages for resident Mexican American and immigrant farmworkers alike, while parallel enforcement drives such as the 1954 'Operation Wetback' sweep weaponized deportations against settled families.",
    "five_structural_dangers_for_workers": [
      "1. Severe Wage Suppression ($9.25/hr Ceiling Risk in Texas): Tying H-2A wages to 'state minimum wage + $2.00/hr' in states like Texas ($7.25/hr state minimum) locks farmworker pay near $9.25/hr — cutting roughly $5 to $7 per hour below existing AEWR levels and dragging down wages for resident RGV harvest and packinghouse workers.",
      "2. Permanent Guestworker Caste with Zero Residency Path: Unlike earned legalization frameworks, H.R. 4367 and H.R. 9535 create a rotating temporary workforce excluded from Lawful Permanent Resident (LPR) status, leaving workers permanently vulnerable to deportation if contracts end.",
      "3. Employer-Tied Vulnerability & Whistleblower Retaliation: Even with limited intrastate agricultural permit transfers, H-2A workers rely on employer petitions, housing, and re-hire invitations; reporting wage theft, heat illness, or unsafe transport risks blacklisting in future recruitment cycles.",
      "4. Exclusion of Settled Colonia Farmworkers & Family Separation: Guestworker-only bills ignore undocumented farmworkers already rooted in South Texas colonias and prohibit or omit derivative residency/work rights for spouses and children.",
      "5. Unchecked Contract Expansion Without Binding OSHA Heat or Enforcement Guardrails: Stretching H-2A contracts to 12 months and indoor greenhouses without enforceable federal OSHA heat standards, strong DOL Wage and Hour staffing, or worker private rights of action replaces accountability with after-the-fact GAO reports."
    ],
    "lupe_and_farmworker_counter_demand": "LUPE and South Texas farmworker coalitions reject any 'Bracero 2.0' wage-cutting guestworker expansion. Incoming TX-15 Rep. Bobby Pulido, the RGV delegation, and Senate allies must refuse to co-sponsor H.R. 4367 or H.R. 9535 carryovers and instead anchor agricultural reform on: (1) immediate earned legal status and a clear LPR path for current undocumented farmworkers and their families; (2) full protection and upward indexing of the AEWR with zero minimum-wage loopholes; (3) unrestricted worker-held visa portability across employers and sectors; (4) binding federal OSHA heat-safety standards, safe housing inspections, and anti-retaliation protections; and (5) exclusion of punitive mandatory E-Verify mandates absent universal legalization.",
    "side_by_side_comparison": [
      {
        "dimension": "Legal Status & Residency Path",
        "bracero_2_h2a": "Strictly temporary non-immigrant guestworker visa (12-month contracts); zero pathway to green card or citizenship for H-2A workers or settled undocumented farmworkers.",
        "farm_workforce_hr3227": "Creates 5.5-year renewable Certified Agricultural Worker (CAW) status for current undocumented farmworkers with an earned LPR (green card) path after 4-8 additional years of ag service and fees.",
        "lupe_dignidad_standard": "Immediate, accessible pathway to Lawful Permanent Residence and citizenship for all long-term farmworkers, essential workers, and mixed-status colonia families without prohibitive fines."
      },
      {
        "dimension": "Employer Mobility (Visa Portability)",
        "bracero_2_h2a": "Creates a pilot regional permit allowing transfers only between pre-registered agricultural employers within one state; workers remain sector-locked and dependent on employer registration.",
        "farm_workforce_hr3227": "Grants CAW holders broad work and travel authorization; expands portable/at-will pilot slots inside H-2A while preserving employer-sponsored petitions for most guestworkers.",
        "lupe_dignidad_standard": "Full, worker-held open-market portability so any farmworker can leave an abusive or wage-stealing employer immediately without losing legal status or housing security."
      },
      {
        "dimension": "Wages (AEWR) & Housing Rules",
        "bracero_2_h2a": "Replaces AEWR with state minimum wage + $2.00/hr ($9.25/hr in TX) or lower BLS tiers; relies on GAO studies rather than binding housing/heat enforcement.",
        "farm_workforce_hr3227": "Stabilizes/caps annual AEWR fluctuations with statutory guardrails and authorizes USDA rural farmworker housing grants/loans, though advocates seek stronger wage floors.",
        "lupe_dignidad_standard": "Protects and strengthens full AEWR prevailing wages, prohibits piece-rate wage theft, enforces binding federal OSHA 80F/90F heat protections, and funds safe family housing."
      },
      {
        "dimension": "Family Unity & Labor Whistleblower Rights",
        "bracero_2_h2a": "No derivative work authorization or permanent family unity protections; high risk of recruitment blacklisting for workers filing DOL complaints.",
        "farm_workforce_hr3227": "Includes spouses and minor children in CAW status; retains federal labor protections though advocates press for stronger U-visa/deferred action whistleblower shields.",
        "lupe_dignidad_standard": "Automatic derivative status for spouses and children, enforceable whistleblower anti-retaliation visas, multilingual Spanish know-your-rights access, and union/collective bargaining freedom."
      },
      {
        "dimension": "Mandatory E-Verify Impact",
        "bracero_2_h2a": "Pairs tightened border enforcement with employer-portal verification pressures without legalizing the existing domestic workforce.",
        "farm_workforce_hr3227": "Phases in mandatory nationwide agricultural E-Verify once CAW application windows open, creating risk of erroneous lockouts for mixed-status households.",
        "lupe_dignidad_standard": "Opposes mandatory E-Verify mandates that trigger mass layoffs, wage suppression, and racial profiling unless paired with universal, barrier-free legalization and strict error due process."
      }
    ]
  },
  "national_floor_vehicles": [
    {
      "id": "FLR-01",
      "bill_code": "H.R. 4367 / H.R. 9535",
      "title": "Bracero Program 2.0 Act & Securing Agriculture's Workforce Act (H-2A Reform)",
      "lead_sponsors": [
        "Rep. Monica De La Cruz (R-TX-15, outgoing Jan 3, 2027 — H.R. 4367)",
        "Rep. GT Thompson (R-PA-15 — H.R. 9535)",
        "Rep. Rick Crawford (R-AR-01 — Ag Labor Working Group)"
      ],
      "category": "Guestworker & Agricultural Labor",
      "lupe_stance": "Oppose",
      "floor_risk_or_momentum": "High 120th Congress Reintroduction Risk — House Agriculture GOP leadership plans to carry H-2A wage-cut riders into 2027 Farm Bill and appropriations debates.",
      "summary": "Expands H-2A to year-round and greenhouse work, extends contracts to 12 months, and slashes farmworker wages by replacing AEWR with state minimum wage + $2.00/hr (or reduced BLS tiers) with zero pathway to permanent residency.",
      "lupe_rapid_angle": "Frame as 'Bracero 2.0 Wage Theft by Statute': $7.25 + $2.00 = $9.25/hr in Texas destroys RGV farmworker family incomes while locking workers into employer-controlled visas. Demand Bobby Pulido and the RGV caucus lead the No whip."
    },
    {
      "id": "FLR-02",
      "bill_code": "H.R. 4393",
      "title": "Dignity for Immigrants while Guarding our Nation to Ignite and Deliver the American Dream Act (Dignity Act of 2025)",
      "lead_sponsors": [
        "Rep. Maria Elvira Salazar (R-FL-27)",
        "Rep. Veronica Escobar (D-TX-16)"
      ],
      "category": "Comprehensive / Bipartisan Compromise",
      "lupe_stance": "Amend",
      "floor_risk_or_momentum": "Active 120th Congress Bipartisan Benchmark — Salazar survived a tight 2026 recount and is pitching the framework to a divided or narrower 2027 House.",
      "summary": "Pairs border enforcement, 60-day expedited border asylum adjudication, and mandatory nationwide E-Verify (Division A) with a 7-year 'Dignity Program' work/travel permit lacking a direct citizenship track plus Dream Act LPR eligibility (Division B) and legal visa backlog relief (Division C).",
      "lupe_rapid_angle": "Split-and-Improve Strategy: Welcome Dreamer and family-backlog provisions, but draw hard red lines against mandatory nationwide E-Verify, steep restitution taxes on working-poor families, expedited border detention, and second-class status with no citizenship path."
    },
    {
      "id": "FLR-03",
      "bill_code": "H.R. 3227",
      "title": "Farm Workforce Modernization Act of 2025",
      "lead_sponsors": [
        "Rep. Zoe Lofgren (D-CA-18)",
        "Rep. Dan Newhouse (R-WA-04, retiring Jan 3, 2027)",
        "Rep. David Valadao (R-CA-22, outgoing Jan 3, 2027)"
      ],
      "category": "Agricultural Labor & Earned Legalization",
      "lupe_stance": "Amend",
      "floor_risk_or_momentum": "Key 2027 Ag-Coalition Counterweight — Needs new GOP co-leads in 120th Congress after Newhouse's retirement and Valadao's defeat.",
      "summary": "Establishes 5.5-year renewable Certified Agricultural Worker (CAW) status and an earned green-card path for current undocumented farmworkers while creating year-round H-2A pilots, AEWR stabilization, USDA housing funds, and phased agricultural E-Verify.",
      "lupe_rapid_angle": "Use H.R. 3227 as the tactical foil to crush Bracero 2.0 wage cuts while pressing Lofgren and incoming Central Valley/RGV Democrats to strip mandatory ag E-Verify and protect full AEWR wage floors."
    },
    {
      "id": "FLR-04",
      "bill_code": "H.R. 1589 / S. 3348",
      "title": "American Dream and Promise Act of 2025 & Dream Act of 2025",
      "lead_sponsors": [
        "Rep. Sylvia Garcia (D-TX-29)",
        "Rep. Maria Elvira Salazar (R-FL-27)",
        "Sen. Dick Durbin (D-IL, retiring Jan 3, 2027) & Sen. Lisa Murkowski (R-AK)"
      ],
      "category": "Dreamers, TPS & DED Permanent Protection",
      "lupe_stance": "Support",
      "floor_risk_or_momentum": "Top Offensive Priority for Jan 2027 Reintroduction — Bipartisan Garcia-Salazar and Murkowski anchors give it immediate 120th Congress viability.",
      "summary": "H.R. 1589 creates a permanent pathway to Lawful Permanent Residence and citizenship for Dreamers (including DACA recipients and Documented Dreamers), TPS holders, and DED recipients; S. 3348 provides an 8-year conditional LPR pathway for Dreamers.",
      "lupe_rapid_angle": "Demand clean reintroduction in Week 1 of the 120th Congress with incoming Sen. James Talarico and Rep. Bobby Pulido signed on as Day-1 cosponsors — no border-militarization poison pills attached."
    },
    {
      "id": "FLR-05",
      "bill_code": "H.R. 4696 (8 U.S.C. § 1259)",
      "title": "Renewing Immigration Provisions of the Immigration Act of 1929 (Registry Bill)",
      "lead_sponsors": [
        "Rep. Zoe Lofgren (D-CA-18)",
        "Sen. Alex Padilla (D-CA)"
      ],
      "category": "Long-Term Resident Legalization (Registry)",
      "lupe_stance": "Support",
      "floor_risk_or_momentum": "High Coalition Priority — 119th Congress bill H.R. 4696 sets the 120th Congress baseline for updating INA Section 249.",
      "summary": "Updates the 1929 Registry cutoff (frozen at January 1, 1972 since 1986) to a rolling 7-year continuous physical presence requirement, allowing an estimated 8 million+ long-term undocumented residents, Dreamers, and TPS holders to apply for green cards.",
      "lupe_rapid_angle": "Best clean legalization mechanism for long-settled RGV colonia parents and mixed-status breadwinners who lack employer or family sponsors. Push front-line border Democrats to embrace Registry as a practical, Reagan-era precedent."
    },
    {
      "id": "FLR-06",
      "bill_code": "H.R. 1061 / S. 455",
      "title": "Protecting Sensitive Locations Act",
      "lead_sponsors": [
        "Rep. Adriano Espaillat (D-NY-13, outgoing Jan 3, 2027)",
        "Sen. Richard Blumenthal (D-CT)"
      ],
      "category": "Enforcement Guardrails & Community Safety",
      "lupe_stance": "Support",
      "floor_risk_or_momentum": "Urgent 120th Congress Reintroduction — Needs a new House lead champion (such as Rep. Delia Ramirez or Rep. Joaquin Castro) after Espaillat's primary loss.",
      "summary": "Codifies into federal statute strict prohibitions against ICE and CBP immigration arrests, searches, and surveillance within 1,000 feet of schools, hospitals, churches, food banks, shelters, courthouses, and disaster relief sites.",
      "lupe_rapid_angle": "Directly protects RGV colonia mothers, school pickups, community clinics, and churches following the 2025 rescission of DHS sensitive-locations memos. Pair with local know-your-rights rapid response."
    },
    {
      "id": "FLR-07",
      "bill_code": "P.L. 119-1 (S. 5 / H.R. 29)",
      "title": "Laken Riley Act (Enacted — Mandatory Detention & State AG Standing Defense)",
      "lead_sponsors": [
        "Sen. Katie Britt (R-AL)",
        "Rep. Mike Collins (R-GA-10)"
      ],
      "category": "Mandatory Detention & State Litigation",
      "lupe_stance": "Oppose",
      "floor_risk_or_momentum": "Enacted Law Driving 2027 Detention Crisis — Ongoing oversight, repeal/amendment efforts, and constitutional due-process challenges continue in 120th Congress.",
      "summary": "Requires mandatory federal detention without bond for undocumented immigrants merely arrested or charged (without conviction) for theft, shoplifting, burglary, or larceny, and grants state attorneys general standing to sue DHS over parole and visa decisions.",
      "lupe_rapid_angle": "Expose how arrest-without-conviction detention and state AG veto lawsuits fuel racial profiling, overcrowd South Texas private detention centers, and block humanitarian parole for mixed-status families."
    },
    {
      "id": "FLR-08",
      "bill_code": "H.R. 2 (Blueprint Carryover)",
      "title": "Secure the Border Act Framework (Asylum Ban, Mandatory Detention & Parole Cutoffs)",
      "lead_sponsors": [
        "House Judiciary & Homeland Security GOP Leadership"
      ],
      "category": "Border Militarization & Asylum Restriction",
      "lupe_stance": "Oppose",
      "floor_risk_or_momentum": "Persistent Legislative Rider Threat — Core provisions repeatedly resurface inside reconciliation, border supplementals, and bipartisan negotiations.",
      "summary": "Terminates humanitarian parole programs, imposes near-total bars on asylum claims between ports of entry, mandates family detention expansion, resumes border wall construction, and forces nationwide E-Verify.",
      "lupe_rapid_angle": "Hold the line with border Democrats (Pulido, Gonzalez, Cuellar, Vasquez, Talarico) so H.R. 2 provisions are never traded for Dreamer or farmworker relief in 120th Congress dealmaking."
    },
    {
      "id": "FLR-09",
      "bill_code": "FY27-FY28 DHS Appropriations & OBBBA",
      "title": "DHS Enforcement, ICE Bed Quotas & Detention Oversight Riders",
      "lead_sponsors": [
        "House & Senate Homeland Security Appropriations Subcommittees"
      ],
      "category": "Appropriations & Detention Funding",
      "lupe_stance": "Oppose",
      "floor_risk_or_momentum": "Immediate Q1-Q3 2027 Floor Battle — FY27-FY28 spending bills govern ICE detention bed quotas, family detention, and CBP oversight.",
      "summary": "Appropriations riders and reconciliation implementation channels seeking historic ICE detention bed minimums, GPS/electronic ankle-shackle mandates, sanctuary-city funding cuts, and rollbacks of DHS civil-rights and detention inspection offices.",
      "lupe_rapid_angle": "Mobilize appropriations whips (Cuellar, Escobar, Garcia, Padilla) to strip detention bed quotas, block family detention funding, and restore DHS Office for Civil Rights and Civil Liberties (CRCL) oversight."
    },
    {
      "id": "FLR-10",
      "bill_code": "H.R. 22 / S. 128",
      "title": "SAVE Act (Safeguard American Voter Eligibility Act)",
      "lead_sponsors": [
        "Rep. Chip Roy (R-TX-21, outgoing Jan 3, 2027)",
        "Sen. Mike Lee (R-UT)"
      ],
      "category": "Voting Access & Documentary Citizenship Barriers",
      "lupe_stance": "Oppose",
      "floor_risk_or_momentum": "High Carryover Threat — Will be picked up by hardline House GOP successors in the 120th Congress after Chip Roy's departure.",
      "summary": "Amends the National Voter Registration Act to require in-person documentary proof of U.S. citizenship (such as a passport or certified birth certificate) for every federal voter registration or update, effectively dismantling mail, online, and community voter registration drives.",
      "lupe_rapid_angle": "Direct threat to naturalized citizens, rural colonia voters lacking passports, and married women with name changes; cuts directly against LUPE Votos nonpartisan civic engagement across Hidalgo, Cameron, Starr, and Willacy counties."
    },
    {
      "id": "FLR-11",
      "bill_code": "H.R. 11343 / H.R. 1689",
      "title": "Work Permit Reform Act & TPS / Parole Protection Bills",
      "lead_sponsors": [
        "Rep. Maxwell Frost (D-FL-10 — H.R. 11343)",
        "House Democratic Immigration Task Force"
      ],
      "category": "Work Authorization (EAD) & TPS Protection",
      "lupe_stance": "Support",
      "floor_risk_or_momentum": "Rising 2027 Economic Defense Priority — Introduced Dec. 10, 2026 to counter 1-year EAD validity caps and fee hikes imposed in 2025-2026.",
      "summary": "Establishes automatic work permit (EAD) extensions during USCIS renewal backlogs, requires timely TPS designation reviews, and reverses punitive 2025-2026 cuts to TPS and parole work-authorization validity periods.",
      "lupe_rapid_angle": "Frames work permits as family survival and local small-business stability: preventing sudden EAD expirations keeps nurses, construction workers, and farmworkers legally employed across South Texas."
    },
    {
      "id": "FLR-12",
      "bill_code": "H.R. 11080 / S. 3683",
      "title": "DHS Body-Worn Camera & CBP/ICE Use-of-Force Accountability Acts",
      "lead_sponsors": [
        "Rep. Bennie G. Thompson (D-MS-02)",
        "Senate Homeland Security Allies"
      ],
      "category": "CBP/ICE Accountability & Civil Rights",
      "lupe_stance": "Support",
      "floor_risk_or_momentum": "Key Oversight Vehicle in 120th Congress — Ready for attachment to FY27-FY28 DHS authorization and appropriations oversight amendments.",
      "summary": "Mandates continuous body-worn camera activation, unedited footage preservation, public reporting of border deaths and vehicle pursuits, and independent use-of-force standards for CBP and ICE agents operating in border communities.",
      "lupe_rapid_angle": "Non-negotiable border-community safety baseline: residents in Starr, Hidalgo, and Cameron counties deserve transparent accountability whenever armed federal agents operate on neighborhood streets and highways."
    }
  ],
  "persuasion_zones": [
    {
      "id": "heat_sink_swing",
      "label": "Primary Heat-Sink Swing Targets",
      "score_range": "36-64",
      "priority_tier": "Tier 1 — Maximum Persuasion & Briefing Heat-Sink",
      "description": "Swing-district, agricultural-economy, or Latino-plurality Republicans and ultra-moderate cross-pressured members who determine whether bipartisan Dreamer/farmworker bills advance or whether anti-immigrant floor riders pass. Includes 2027 transition handoff targets where outgoing swing lawmakers are handing districts to incoming 120th Congress members.",
      "strategic_playbook": "Absorb political heat with district-specific economic data (farm output, construction labor, healthcare staffing, taxpayer contributions), faith/business coalition sign-ons, and surgical pressure on Dignity Act / Farm Workforce / Dream Act co-sponsorships while blocking E-Verify and Bracero 2.0 wage cuts."
    },
    {
      "id": "border_frontline_allies",
      "label": "Frontline RGV & Border Allies",
      "score_range": "65-84",
      "priority_tier": "Tier 1 — Air-Cover, Local Constituent Backing & Hold-the-Line Whips",
      "description": "South Texas, Rio Grande Valley, and Southwest border Democrats representing competitive or redrawn districts. They support core immigrant protections but face intense conservative media pressure on border enforcement and employer guestworker lobbying.",
      "strategic_playbook": "Deliver visible constituent air-cover from colonia families, mayors, growers who support fair wages, and local churches; keep them firmly against Bracero 2.0 (H.R. 4367), SAVE Act (H.R. 22), and H.R. 2 riders while locking them onto clean Dreamer, Registry, and Sensitive Locations co-sponsorships."
    },
    {
      "id": "champion_co_leads",
      "label": "Core Congressional Champions",
      "score_range": "85-100",
      "priority_tier": "Tier 2 — Offensive Bill Authors, Dear-Colleague Whips & Oversight",
      "description": "Dependable progressive and Congressional Hispanic Caucus / Judiciary leaders who author offensive pro-immigrant legislation, lead appropriations defense, and convene oversight hearings against DHS/ICE abuses.",
      "strategic_playbook": "Equip with RGV testimonio, HOLC/statutory amendment language (such as stripping E-Verify from Farm Workforce or protecting AEWR), Dear-Colleague letter timing, and committee markup coordination."
    },
    {
      "id": "guestworker_wedge",
      "label": "Ag / Business Guestworker-Only Wedge",
      "score_range": "18-35",
      "priority_tier": "Tier 2 — Counter Bracero 2.0 & Split from Mass-Deportation Hardliners",
      "description": "Conservative agricultural and business-oriented Republicans who push H-2A wage freezes and Bracero 2.0 captive guestworker frameworks while feeling real economic pain from workplace raids and farm labor shortages.",
      "strategic_playbook": "Exploit their internal contradiction: document how mass-deportation enforcement wrecks local agriculture while demonstrating that Bracero 2.0 wage cuts ($9.25/hr in TX) drive away experienced labor; peel ag-dependent votes away from mandatory E-Verify and detention riders."
    },
    {
      "id": "immovable_opposition",
      "label": "Hardline Restrictionist Architects",
      "score_range": "0-17",
      "priority_tier": "Tier 3 — Zero Persuasion ROI; Rapid Rebuttal & Litigation Record",
      "description": "Ideological restrictionists who author mass-detention, asylum-ban, and proof-of-citizenship voter suppression bills. Persuasion briefings yield zero vote shifts.",
      "strategic_playbook": "Invest zero persuasion capital; instead track committee amendments early, build rapid-response bilingual fact checks for local press, and document statutory animus/harm for federal civil-rights litigation."
    }
  ],
  "representatives": [
    {
      "id": "rep-tx15-pulido",
      "name": "Bobby Pulido",
      "chamber": "U.S. House",
      "state": "TX",
      "district": "TX-15",
      "party": "D",
      "status_2027": "Incoming Member-Elect (120th Congress, taking office Jan 3, 2027; flipped seat 62.3% to 37.7% over Monica De La Cruz)",
      "persuasion_zone": "border_frontline_allies",
      "ally_score": 78.0,
      "heat_sink_urgency": 96,
      "latino_voter_pct": 82.4,
      "foreign_born_pct": 26.8,
      "district_economy_drivers": "Citrus and row-crop agriculture, produce packing and cold storage, cross-border logistics, healthcare, public education, retail",
      "signature_bills": [
        "Priority Target: Clean Dream & Promise Act (H.R. 1589) Day-1 Cosponsor",
        "Priority Target: Protecting Sensitive Locations Act (H.R. 1061) & Colonia CDBG/Drainage Bills",
        "Priority Target: Formal Opposition to Bracero 2.0 (H.R. 4367) Wage-Cut Carryovers"
      ],
      "rhetoric_profile": "Culturally rooted Tejano populist framing focused on working families, border dignity, small-business vitality, and rejecting both chaotic enforcement raids and exploitative corporate guestworker schemes.",
      "briefing_summary": "As the incoming representative for LUPE's home Rio Grande Valley district (Hidalgo County and Brooks-to-Guadalupe corridor), Pulido replaces Bracero 2.0 author Monica De La Cruz with a decisive 24.6-point mandate. Agricultural trade associations will lobby him early on H-2A; LUPE must reach his transition team before January 3, 2027 to lock in farmworker-first red lines.",
      "wedge_opportunity": "Can repudiate his defeated predecessor's $9.25/hr Bracero 2.0 wage floor by championing earned legalization for settled RGV farmworkers alongside USDA support for local family growers.",
      "recommended_action": "Schedule immediate December/January transition briefing with LUPE members, citrus/melon harvest workers, and colonia leaders; secure Day-1 co-sponsorship on H.R. 1589 and H.R. 1061."
    },
    {
      "id": "rep-tx15-delacruz",
      "name": "Monica De La Cruz",
      "chamber": "U.S. House",
      "state": "TX",
      "district": "TX-15",
      "party": "R",
      "status_2027": "Outgoing Lame-Duck (Defeated Nov 2026 by Bobby Pulido; leaves office Jan 3, 2027 — Benchmark Bracero 2.0 Dossier)",
      "persuasion_zone": "guestworker_wedge",
      "ally_score": 28.0,
      "heat_sink_urgency": 74,
      "latino_voter_pct": 82.4,
      "foreign_born_pct": 26.8,
      "district_economy_drivers": "Agriculture, produce packing, cross-border trade, healthcare, oilfield services",
      "signature_bills": [
        "H.R. 4367 (Bracero Program 2.0 Act)",
        "Fair Wages for Farm Workers Act (Dec 2025 H-2A AEWR/USCIS bill)",
        "H.R. 4498 (Ensuring Continued Access to Funding for Colonias Act, bipartisan cosponsor)"
      ],
      "rhetoric_profile": "Paired border-security enforcement talking points with grower-focused 'revive the Bracero spirit' H-2A deregulation, pitching temporary non-immigrant visas as an alternative to unauthorized migration.",
      "briefing_summary": "Although defeated in November 2026, De La Cruz's H.R. 4367 ('Bracero Program 2.0 Act') and December 2025 AEWR bill remain the exact legislative templates that House Agriculture Republicans intend to re-introduce in the 120th Congress. Her 37.7% loss in a majority-Latino border district demonstrates the political rejection of pairing mass enforcement with wage-cutting guestworker bills.",
      "wedge_opportunity": "Use her defeat as empirical proof for swing/ag Republicans that backing ICE sweeps and $9.25/hr guestworker floors alienates South Texas working families.",
      "recommended_action": "Archive her H.R. 4367 text and December 2025 AEWR bill as the primary opposition benchmark in LUPE's 2027 Hill packet; brief incoming GOP Ag members on why TX-15 voters rejected Bracero 2.0."
    },
    {
      "id": "rep-tx34-gonzalez",
      "name": "Vicente Gonzalez",
      "chamber": "U.S. House",
      "state": "TX",
      "district": "TX-34",
      "party": "D",
      "status_2027": "Re-elected (120th Congress Incumbent; defeated Eric Flores in redrawn South Texas district)",
      "persuasion_zone": "border_frontline_allies",
      "ally_score": 72.0,
      "heat_sink_urgency": 92,
      "latino_voter_pct": 85.2,
      "foreign_born_pct": 21.5,
      "district_economy_drivers": "Port of Brownsville maritime trade, space/aerospace, citrus and row-crop agriculture, winter tourism, healthcare",
      "signature_bills": [
        "H.R. 4498 (Colonia CDBG MSA Cap Fix, bipartisan cosponsor)",
        "H.R. 1589 (American Dream and Promise Act supporter)",
        "Border Trade & Port-of-Entry Modernization Initiatives"
      ],
      "rhetoric_profile": "Pragmatic, pro-trade South Texas moderate emphasizing legal port commerce, veteran/family protections, and humane border management while distancing himself from harsh anti-immigrant rhetoric.",
      "briefing_summary": "Surviving a tougher redrawn map covering Cameron and Willacy counties through the Coastal Bend, Gonzalez is a pivotal RGV bellwether. He generally supports Dreamers and colonia infrastructure, but intense GOP pressure on border security makes him susceptible to bipartisan enforcement compromises unless grounded by local constituent mobilization.",
      "wedge_opportunity": "Port of Brownsville, shrimping, hospitality, and Willacy/Cameron produce sectors depend heavily on immigrant and mixed-status workers; frame work permits and Dreamer protections as non-negotiable economic infrastructure.",
      "recommended_action": "Deliver Cameron/Willacy colonia member letters opposing SAVE Act voter barriers and Bracero 2.0 AEWR cuts; lock in his vote against H.R. 2/detention riders."
    },
    {
      "id": "rep-tx28-cuellar",
      "name": "Henry Cuellar",
      "chamber": "U.S. House",
      "state": "TX",
      "district": "TX-28",
      "party": "D",
      "status_2027": "Re-elected to 11th Term (120th Congress Incumbent; defeated Tano Tijerina despite redrawn map)",
      "persuasion_zone": "border_frontline_allies",
      "ally_score": 66.0,
      "heat_sink_urgency": 95,
      "latino_voter_pct": 78.6,
      "foreign_born_pct": 22.1,
      "district_economy_drivers": "Laredo land-port logistics & customs brokerage, oil/gas, Starr/Hidalgo agriculture, cross-border retail, federal detention/border operations",
      "signature_bills": [
        "FY27-FY28 House Homeland Security Appropriations (Senior Subcommittee Democrat)",
        "H.R. 4498 (Colonia CDBG Fix, bipartisan cosponsor)",
        "H.R. 3227 / H.R. 4393 (Moderate Bipartisan Negotiating Target)"
      ],
      "rhetoric_profile": "Law-and-order border Democrat who emphasizes CBP port staffing, border-city mayors' fiscal relief, and legal trade lanes, while periodically breaking left on asylum restrictions or DHS funding.",
      "briefing_summary": "As a senior Democrat on the House Homeland Security Appropriations Subcommittee representing Laredo and Starr/western Hidalgo counties, Cuellar holds outsized leverage over ICE detention bed quotas, CBP oversight riders, and Shelter and Services Program funding. He is the single highest-stakes Democratic appropriations persuasion target on the border.",
      "wedge_opportunity": "Laredo's cross-border trucking and Starr County's colonia families suffer immediately from workplace raids, highway checkpoints, and CBP abuse; push funding for port staffing and legal trade over family detention beds.",
      "recommended_action": "Target Cuellar's Appropriations staff directly on FY27-FY28 DHS bill text: demand elimination of mandatory ICE detention bed minimums, preservation of CRCL oversight, and Starr County colonia infrastructure."
    },
    {
      "id": "rep-tx23-gonzales",
      "name": "Tony Gonzales",
      "chamber": "U.S. House",
      "state": "TX",
      "district": "TX-23",
      "party": "R",
      "status_2027": "Resigned April 2026 (Former 119th Incumbent; Democrat Katy Padilla Stout flipped TX-23 in Nov 2026 over Brandon Herrera — taking office Jan 3, 2027)",
      "persuasion_zone": "heat_sink_swing",
      "ally_score": 38.0,
      "heat_sink_urgency": 88,
      "latino_voter_pct": 63.1,
      "foreign_born_pct": 14.8,
      "district_economy_drivers": "Cross-border ranching and agriculture, military bases, border security, tourism, El Paso/San Antonio corridor colonias",
      "signature_bills": [
        "H.R. 4498 (Ensuring Continued Access to Funding for Colonias Act, Lead Sponsor)",
        "Dignity Act / Bipartisan Border Workforce Discussions (119th Congress)",
        "H-2A / Border Mayors Infrastructure Initiatives"
      ],
      "rhetoric_profile": "Positioned himself during 2025-early 2026 as a pragmatic border Republican balancing tough border-wall/CBP funding with colonia infrastructure and limited guestworker/Dreamer pragmatism.",
      "briefing_summary": "Gonzales resigned in April 2026, and Democrat Katy Padilla Stout scored a major upset over Brandon Herrera in November 2026 to take TX-23 in the 120th Congress. Retaining Gonzales's 119th Congress profile alongside the incoming seat transition is critical because TX-23 spans 800+ border miles and holds dozens of colonias covered by H.R. 4498.",
      "wedge_opportunity": "Immediate handoff opportunity: urge incoming Rep. Katy Padilla Stout to reintroduce Gonzales's bipartisan H.R. 4498 colonia funding bill on Day 1 while rejecting H.R. 2 detention mandates.",
      "recommended_action": "Archive Gonzales's 119th H.R. 4498 record and launch an immediate January 2027 onboarding brief for incoming TX-23 Rep. Katy Padilla Stout on colonia infrastructure and Dreamer protections."
    },
    {
      "id": "rep-tx29-garcia",
      "name": "Sylvia Garcia",
      "chamber": "U.S. House",
      "state": "TX",
      "district": "TX-29",
      "party": "D",
      "status_2027": "Re-elected (120th Congress Incumbent; House Judiciary & Financial Services)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 94.0,
      "heat_sink_urgency": 42,
      "latino_voter_pct": 75.5,
      "foreign_born_pct": 31.2,
      "district_economy_drivers": "Houston Ship Channel petrochemicals, port logistics, construction, hospitality, healthcare",
      "signature_bills": [
        "H.R. 1589 (American Dream and Promise Act of 2025 — Lead Sponsor)",
        "H.R. 4696 (Registry Bill — Co-Sponsor)",
        "H.R. 1061 (Protecting Sensitive Locations Act — Co-Sponsor)"
      ],
      "rhetoric_profile": "Unwavering champion of Dreamers, TPS families, and mixed-status working households; frames legalization as moral urgency and vital for Texas Gulf Coast labor stability.",
      "briefing_summary": "As lead House sponsor of H.R. 1589 (American Dream and Promise Act) and a senior House Judiciary Democrat, Garcia anchors the Texas delegation's offensive immigration legislative agenda entering the 120th Congress.",
      "wedge_opportunity": "Coordinate her H.R. 1589 reintroduction rollout with Bobby Pulido (TX-15) and James Talarico (TX-Sen) to showcase unified Texas momentum for Dreamers and TPS holders.",
      "recommended_action": "Provide RGV DACA and TPS member testimonials for her January 2027 H.R. 1589 press launch and House Judiciary markup prep."
    },
    {
      "id": "rep-tx16-escobar",
      "name": "Veronica Escobar",
      "chamber": "U.S. House",
      "state": "TX",
      "district": "TX-16",
      "party": "D",
      "status_2027": "Re-elected (120th Congress Incumbent; House Appropriations & Ethics)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 89.0,
      "heat_sink_urgency": 68,
      "latino_voter_pct": 83.4,
      "foreign_born_pct": 25.4,
      "district_economy_drivers": "El Paso cross-border manufacturing, Fort Bliss defense, healthcare, logistics, binational retail",
      "signature_bills": [
        "H.R. 4393 (Dignity Act of 2025 — Democratic Co-Lead)",
        "H.R. 4498 (Colonia CDBG Fix — Original Cosponsor)",
        "H.R. 1061 (Protecting Sensitive Locations Act — Supporter)"
      ],
      "rhetoric_profile": "Articulate border-community voice emphasizing humane asylum processing at ports of entry, legal pathways, and bipartisan compromise, while drawing intense progressive scrutiny over Dignity Act enforcement trade-offs.",
      "briefing_summary": "Escobar's co-authorship of H.R. 4393 (Dignity Act) alongside Maria Elvira Salazar makes her the central Democratic bridge on comprehensive House immigration negotiations, while her House Appropriations seat gives her direct say over DHS and HUD colonia accounts.",
      "wedge_opportunity": "Press Escobar to strip mandatory nationwide E-Verify, steep restitution fees, and 60-day expedited border asylum hurdles out of any 120th Congress Dignity Act redraft.",
      "recommended_action": "Convene a border-coalition markup review with Escobar's staff before H.R. 4393 is reintroduced in the 120th Congress; lock in strong colonia and DHS CRCL appropriations amendments."
    },
    {
      "id": "rep-tx20-castro",
      "name": "Joaquin Castro",
      "chamber": "U.S. House",
      "state": "TX",
      "district": "TX-20",
      "party": "D",
      "status_2027": "Re-elected (120th Congress Incumbent; House Foreign Affairs & Intelligence)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 93.0,
      "heat_sink_urgency": 40,
      "latino_voter_pct": 66.8,
      "foreign_born_pct": 16.5,
      "district_economy_drivers": "San Antonio healthcare, military/cybersecurity, hospitality, construction, higher-ed services",
      "signature_bills": [
        "H.R. 1589 (American Dream and Promise Act — Co-Sponsor)",
        "H.R. 1061 (Protecting Sensitive Locations Act — Co-Sponsor)",
        "Hemispheric Migration & Operation Lone Star Civil Rights Oversight"
      ],
      "rhetoric_profile": "Connects U.S. foreign policy in Latin America with domestic immigrant dignity, aggressively calling out state-level border militarization and family separation.",
      "briefing_summary": "A veteran Texas Hispanic Caucus leader with deep national media reach, Castro reliably amplifies South Texas border-humanitarian alerts and defends TPS/parole protections against legislative rollbacks.",
      "wedge_opportunity": "Strong candidate to partner on House oversight against Bracero 2.0 wage exploitation and DHS/state enforcement abuses affecting San Antonio and RGV families.",
      "recommended_action": "Engage Castro's office for rapid earned-media amplification and bipartisan/CHC Dear-Colleague letters against ICE detention riders and SAVE Act restrictions."
    },
    {
      "id": "rep-tx35-casar",
      "name": "Greg Casar",
      "chamber": "U.S. House",
      "state": "TX",
      "district": "TX-35 (TX-37 in 120th)",
      "party": "D",
      "status_2027": "Re-elected in Redrawn TX-37 (120th Congress Incumbent; Congressional Progressive Caucus Chair)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 97.0,
      "heat_sink_urgency": 35,
      "latino_voter_pct": 64.2,
      "foreign_born_pct": 19.3,
      "district_economy_drivers": "Construction, tech/manufacturing, hospitality, service trades, public sector",
      "signature_bills": [
        "Asuncion Valdivia Heat Illness, Injury, and Fatality Prevention Act (OSHA Heat Standard Companion)",
        "H.R. 4696 (Registry Bill — Co-Sponsor)",
        "H.R. 1061 (Protecting Sensitive Locations Act — Co-Sponsor)"
      ],
      "rhetoric_profile": "Labor-rooted Texas organizer who links immigrant legalization directly with workplace heat safety, anti-wage-theft enforcement, and union rights.",
      "briefing_summary": "Re-elected to Congress in Texas's newly drawn 37th district after serving TX-35, Congressional Progressive Caucus Chair Greg Casar is LUPE's fiercest floor whip on heat protections, worker-held visa portability, and blocking mandatory E-Verify or Bracero 2.0 wage cuts.",
      "wedge_opportunity": "Natural House floor leader to unite labor unions and immigrant rights groups against any Bracero 2.0 or H.R. 3227 E-Verify/wage concessions.",
      "recommended_action": "Partner with Casar's CPC whip team to pair OSHA heat-safety standards with farmworker legalization demands and organize joint Texas worker hearings."
    },
    {
      "id": "sen-tx-talarico",
      "name": "James Talarico",
      "chamber": "U.S. Senate",
      "state": "TX",
      "district": "TX (Statewide)",
      "party": "D",
      "status_2027": "Incoming U.S. Senator-Elect (Taking office Jan 3, 2027; defeated Ken Paxton 55.1% to 42.9%)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 87.0,
      "heat_sink_urgency": 88,
      "latino_voter_pct": 39.7,
      "foreign_born_pct": 17.8,
      "district_economy_drivers": "Statewide Texas economy: logistics, agriculture, construction, energy, healthcare, tech, border trade",
      "signature_bills": [
        "Priority Target: S. 3348 (Dream Act of 2025) 120th Congress Co-Sponsor",
        "Priority Target: S. 455 (Protecting Sensitive Locations Act) Co-Sponsor",
        "Priority Target: Colonia Infrastructure & Farm Labor Dignity Advocacy"
      ],
      "rhetoric_profile": "Moral, faith-informed Texas populist who emphasizes loving neighbors, dignity for working families, public-school stability, and pragmatic border order without cruelty.",
      "briefing_summary": "Winning the first Democratic Texas U.S. Senate seat in over 30 years with a 12-point margin, Talarico transforms Texas's federal immigration posture overnight. He gives RGV communities a direct Senate voice to counter Ted Cruz, oppose P.L. 119-1 expansions, and champion Dreamers and colonia infrastructure.",
      "wedge_opportunity": "Talarico's broad statewide coalition (urban suburbs + South Texas) gives him unique credibility to pitch earned legalization and Dreamer relief as pro-Texas family and economic policy rather than partisan dogma.",
      "recommended_action": "Deliver a unified RGV transition brief to Talarico's Senate transition team before Jan 3, 2027 requesting a South Texas Regional Director and Day-1 Dream Act / Sensitive Locations co-sponsorship."
    },
    {
      "id": "rep-tx21-roy",
      "name": "Chip Roy",
      "chamber": "U.S. House",
      "state": "TX",
      "district": "TX-21",
      "party": "R",
      "status_2027": "Outgoing Member (Vacating House seat Jan 3, 2027; lost 2026 TX Attorney General GOP primary runoff to Mayes Middleton)",
      "persuasion_zone": "immovable_opposition",
      "ally_score": 4.0,
      "heat_sink_urgency": 20,
      "latino_voter_pct": 32.8,
      "foreign_born_pct": 11.4,
      "district_economy_drivers": "San Antonio-Austin suburban services, defense, healthcare, Hill Country ranching and tourism",
      "signature_bills": [
        "H.R. 22 (SAVE Act — Lead House Sponsor)",
        "H.R. 2 (Secure the Border Act Architect)",
        "Border Safety and Security Act (Asylum Shutdown Proposals)"
      ],
      "rhetoric_profile": "House Freedom Caucus restrictionist architect who frames migration as an 'invasion,' weaponizes DHS shutdown threats, and pushes documentary citizenship voting barriers.",
      "briefing_summary": "Although Roy exits Congress in January 2027 after losing the 2026 Texas AG primary runoff, his legislative playbook (H.R. 22 SAVE Act and H.R. 2 detention/asylum bans) remains the core blueprint for House Freedom Caucus holdovers in the 120th Congress.",
      "wedge_opportunity": "Zero persuasion ROI; use his exit to remind swing Republicans that hardline restrictionism and voter-suppression postures face growing backlash across Texas.",
      "recommended_action": "Monitor whichever House Freedom Caucus successor picks up H.R. 22 (SAVE Act) sponsorship in Jan 2027 and deploy pre-built LUPE Votos voter-impact fact sheets."
    },
    {
      "id": "sen-tx-cruz",
      "name": "Ted Cruz",
      "chamber": "U.S. Senate",
      "state": "TX",
      "district": "TX (Statewide)",
      "party": "R",
      "status_2027": "Senior U.S. Senator (Continuing in 120th Congress; Term through Jan 2031)",
      "persuasion_zone": "immovable_opposition",
      "ally_score": 6.0,
      "heat_sink_urgency": 35,
      "latino_voter_pct": 39.7,
      "foreign_born_pct": 17.8,
      "district_economy_drivers": "Statewide Texas economy: energy, logistics, border trade, agriculture, construction, technology",
      "signature_bills": [
        "P.L. 119-1 (Laken Riley Act — Vocal Supporter)",
        "H.R. 22 / S. 128 (SAVE Act Supporter)",
        "Asylum & Parole Restriction Riders"
      ],
      "rhetoric_profile": "Hardline national media restrictionist focused on border-wall completion, mass detention, asylum termination, and opposing any legalization pathway.",
      "briefing_summary": "Entering 2027 as Texas's senior senator alongside incoming Democrat James Talarico, Cruz sits on Senate Judiciary and consistently opposes Dreamer, Registry, and farmworker legalization bills while championing aggressive detention expansion.",
      "wedge_opportunity": "No vote-flip potential on comprehensive reform, though Cruz occasionally backs port-of-entry trade facilitation when Texas Chambers of Commerce press him on border wait times.",
      "recommended_action": "Skip persuasion investment; use Cruz's Judiciary floor statements as contrast material in earned media with Sen. Talarico and mobilize Texas business voices strictly on port-of-entry trade delays."
    },
    {
      "id": "rep-fl27-salazar",
      "name": "Maria Elvira Salazar",
      "chamber": "U.S. House",
      "state": "FL",
      "district": "FL-27",
      "party": "R",
      "status_2027": "Re-elected (120th Congress Incumbent; survived tight Nov 2026 recount over Eliott Rodriguez)",
      "persuasion_zone": "heat_sink_swing",
      "ally_score": 54.0,
      "heat_sink_urgency": 96,
      "latino_voter_pct": 72.1,
      "foreign_born_pct": 52.4,
      "district_economy_drivers": "Miami hospitality, healthcare, international trade/banking, small business, construction",
      "signature_bills": [
        "H.R. 4393 (Dignity Act of 2025 — Lead Republican Sponsor)",
        "H.R. 1589 (American Dream and Promise Act — Bipartisan Co-Lead)",
        "Fair Wages for Farm Workers Act (Dec 2025 H-2A bill co-sponsor)"
      ],
      "rhetoric_profile": "Bilingual Republican populist who warns her party against alienating Hispanic voters, advocates work permits and dignity for long-term taxpayers, yet co-sponsors H-2A wage changes and E-Verify compromises.",
      "briefing_summary": "Fresh off a razor-thin November 2026 recount survival, Salazar is the single highest-value Republican persuasion heat-sink in the U.S. House. She co-leads both H.R. 1589 (Dream & Promise) and H.R. 4393 (Dignity Act), yet also backed De La Cruz's Dec 2025 H-2A wage-rule bill.",
      "wedge_opportunity": "Her narrow recount victory proved Miami-Dade Latino and foreign-born voters punish GOP alignment with mass-deportation raids and TPS rollbacks; press her to prioritize clean H.R. 1589 and TPS/EAD protections while dropping Bracero/AEWR wage cuts and E-Verify.",
      "recommended_action": "Deploy Florida/national coalition allies to congratulate her recount survival and lock her into advancing H.R. 1589 + Work Permit Reform (H.R. 11343) without E-Verify or H-2A wage rollbacks."
    },
    {
      "id": "rep-ca18-lofgren",
      "name": "Zoe Lofgren",
      "chamber": "U.S. House",
      "state": "CA",
      "district": "CA-18",
      "party": "D",
      "status_2027": "Re-elected (120th Congress Incumbent; won 73.1%; Senior House Judiciary Immigration Democrat)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 94.0,
      "heat_sink_urgency": 48,
      "latino_voter_pct": 51.4,
      "foreign_born_pct": 33.8,
      "district_economy_drivers": "Salinas Valley specialty crop agriculture, Silicon Valley tech, food processing, logistics",
      "signature_bills": [
        "H.R. 3227 (Farm Workforce Modernization Act — Lead Sponsor)",
        "H.R. 4696 (Renewing Immigration Provisions of the Immigration Act of 1929 / Registry Bill — Lead Sponsor)"
      ],
      "rhetoric_profile": "Deep statutory technocrat who pairs Silicon Valley and Salinas Valley grower alliances with robust legalization vehicles like the 1929 Registry update.",
      "briefing_summary": "Representing both San Jose and the agricultural Salinas Valley, Lofgren authors Congress's two central legalization templates: H.R. 4696 (Registry) and H.R. 3227 (Farm Workforce Modernization Act).",
      "wedge_opportunity": "Because Lofgren must recruit a new GOP co-lead for H.R. 3227 after Dan Newhouse's retirement and David Valadao's defeat, farmworker groups have strong leverage to demand tighter wage and E-Verify protections in the 2027 text.",
      "recommended_action": "Submit LUPE's side-by-side Bracero 2.0 vs. H.R. 3227 amendment memo to Lofgren's Judiciary counsel before 120th Congress reintroduction; co-anchor H.R. 4696 Registry briefings."
    },
    {
      "id": "sen-ca-padilla",
      "name": "Alex Padilla",
      "chamber": "U.S. Senate",
      "state": "CA",
      "district": "CA (Statewide)",
      "party": "D",
      "status_2027": "Incumbent U.S. Senator (120th Congress; Chair/Ranking Member on Senate Judiciary Immigration Subcommittee)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 96.0,
      "heat_sink_urgency": 44,
      "latino_voter_pct": 40.2,
      "foreign_born_pct": 27.2,
      "district_economy_drivers": "Central Valley agriculture, tech, ports/logistics, entertainment, construction, healthcare",
      "signature_bills": [
        "Renewing Immigration Provisions of the Immigration Act of 1929 (Senate Registry Lead)",
        "S. 3348 (Dream Act Cosponsor)",
        "Asylum & Parole Oversight Leadership"
      ],
      "rhetoric_profile": "Clear, resolute Senate champion connecting essential immigrant workers, California agriculture, and long-term mixed-status families to federal legislative reform.",
      "briefing_summary": "As the leading Senate voice on the Registry Bill (8 U.S.C. § 1259) and a key gatekeeper on Senate Judiciary, Padilla provides the institutional counterweight to P.L. 119-1 and H-2A wage-cut riders.",
      "wedge_opportunity": "Partner Padilla's Senate Registry coalition with incoming Texas Sen. James Talarico to build a bi-state CA-TX frontline alliance.",
      "recommended_action": "Coordinate RGV farmworker and colonia family testimony for Padilla's 2027 Senate Judiciary hearings and Registry reintroduction."
    },
    {
      "id": "rep-ca22-valadao",
      "name": "David Valadao",
      "chamber": "U.S. House",
      "state": "CA",
      "district": "CA-22",
      "party": "R",
      "status_2027": "Outgoing Lame-Duck (Defeated Nov 2026 by Democrat Randy Villegas 68.2% to 31.8%; leaves office Jan 3, 2027)",
      "persuasion_zone": "heat_sink_swing",
      "ally_score": 46.0,
      "heat_sink_urgency": 85,
      "latino_voter_pct": 76.4,
      "foreign_born_pct": 24.5,
      "district_economy_drivers": "Central Valley dairy, tree fruit, nut farming, food processing, oil/logistics",
      "signature_bills": [
        "H.R. 3227 (Farm Workforce Modernization Act — Original GOP Co-Sponsor)",
        "H.R. 1589 (American Dream and Promise Act — Historical Bipartisan Ally)",
        "H.R. 4393 (Dignity Act — Target)"
      ],
      "rhetoric_profile": "Dairy-farmer Republican who broke with his party to support Dreamers and earned farmworker legalization, yet lost after CA redistricting and national GOP backlash.",
      "briefing_summary": "Valadao's defeat by progressive Democrat Randy Villegas flips a critical Central Valley farmworker seat from a moderate GOP co-sponsor to a solid pro-worker ally, though it shrinks the thin bench of House Republicans willing to co-lead H.R. 3227.",
      "wedge_opportunity": "Immediately transition CA-22 advocacy to incoming Rep.-elect Randy Villegas so Central Valley and RGV farmworker delegations form a unified House caucus against Bracero 2.0.",
      "recommended_action": "Archive Valadao's H.R. 3227 coalition role and schedule a January 2027 farmworker solidarity call between incoming CA-22 (Villegas) and TX-15 (Pulido)."
    },
    {
      "id": "rep-ca40-kim",
      "name": "Young Kim",
      "chamber": "U.S. House",
      "state": "CA",
      "district": "CA-40",
      "party": "R",
      "status_2027": "Outgoing Lame-Duck (Defeated by Ken Calvert in redrawn CA-40 incumbent matchup Nov 2026; leaves office Jan 3, 2027)",
      "persuasion_zone": "heat_sink_swing",
      "ally_score": 40.0,
      "heat_sink_urgency": 78,
      "latino_voter_pct": 33.4,
      "foreign_born_pct": 23.1,
      "district_economy_drivers": "Suburban Orange/Inland Empire logistics, healthcare, aerospace, small business",
      "signature_bills": [
        "Dignity Act / Dreamer Discussions (119th Swing Target)",
        "High-Skilled & Family Visa Backlog Relief Proposals"
      ],
      "rhetoric_profile": "Korean-American immigrant who invoked legal-immigration fairness and Dreamer sympathy in swing campaigns while frequently voting with House GOP leadership on border-enforcement bills.",
      "briefing_summary": "With Young Kim defeated by hardline conservative Ken Calvert following California's redistricting, Southern California loses a moderate GOP persuasion target, further concentrating Republican swing leverage in districts like FL-27 and Senate moderates.",
      "wedge_opportunity": "Use the loss of suburban GOP moderates in CA-40 and NY-17 to remind remaining GOP survivors (Salazar, Murkowski) that dodging clean Dreamer votes carries high political cost.",
      "recommended_action": "Reallocate Southern California persuasion capacity from CA-40 (Calvert = opposition) to coalition defense and CA-22 / TX-15 offensive organizing."
    },
    {
      "id": "rep-ca05-mcclintock",
      "name": "Tom McClintock",
      "chamber": "U.S. House",
      "state": "CA",
      "district": "CA-05",
      "party": "R",
      "status_2027": "Re-elected (120th Congress Incumbent; won 55.6%; House Judiciary Immigration Subcommittee Chairman/Leader)",
      "persuasion_zone": "immovable_opposition",
      "ally_score": 9.0,
      "heat_sink_urgency": 28,
      "latino_voter_pct": 31.2,
      "foreign_born_pct": 14.1,
      "district_economy_drivers": "Central Valley/Sierra foothills agriculture, forestry, tourism, suburban retail",
      "signature_bills": [
        "H.R. 2 (Secure the Border Act — Judiciary Architect)",
        "Mandatory E-Verify & Asylum-Restriction Legislation"
      ],
      "rhetoric_profile": "Constitutional-strictness restrictionist who opposes both earned legalization and expanded guestworker programs, viewing any amnesty or non-citizen pathway as a rule-of-law breach.",
      "briefing_summary": "As a top House Judiciary Immigration Subcommittee gatekeeper, McClintock bottles up H.R. 1589, H.R. 3227, and H.R. 4696 while advancing restrictionist enforcement bills.",
      "wedge_opportunity": "Notably skeptical of agricultural guestworker expansions as well as legalization, making him an obstacle even to House Ag H-2A bills—which coalition lobbyists can monitor during committee gridlock.",
      "recommended_action": "Track his subcommittee markup calendar for H.R. 2 / E-Verify bills and supply Democratic Judiciary champions with rapid counter-amendments."
    },
    {
      "id": "rep-wa07-jayapal",
      "name": "Pramila Jayapal",
      "chamber": "U.S. House",
      "state": "WA",
      "district": "WA-07",
      "party": "D",
      "status_2027": "Re-elected (120th Congress Incumbent; won 87.6%; House Judiciary Immigration Subcommittee Ranking Member)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 98.0,
      "heat_sink_urgency": 34,
      "latino_voter_pct": 9.6,
      "foreign_born_pct": 18.9,
      "district_economy_drivers": "Seattle tech, maritime ports, healthcare, higher education, hospitality",
      "signature_bills": [
        "H.R. 4696 (Registry Bill — Lead Supporter)",
        "H.R. 1589 (American Dream and Promise Act — Judiciary Champion)",
        "Dignity for Detained Immigrants Act & Detention Oversight"
      ],
      "rhetoric_profile": "First South Asian woman in the House and former immigrant-rights organizer who leads Judiciary Democrats against detention abuse, E-Verify traps, and guestworker exploitation.",
      "briefing_summary": "Jayapal's Judiciary Immigration Subcommittee role makes her indispensable for blocking Bracero 2.0 wage cuts, dismantling mandatory ICE detention quotas, and defending family-unity reforms.",
      "wedge_opportunity": "Key House Judiciary ally to ensure any compromise on Farm Workforce or Dignity Act strips punitive enforcement and second-class worker tiers.",
      "recommended_action": "Share LUPE's 5-point Bracero 2.0 worker danger dossier with Jayapal's Judiciary staff to anchor committee opposition."
    },
    {
      "id": "rep-wa04-newhouse",
      "name": "Dan Newhouse",
      "chamber": "U.S. House",
      "state": "WA",
      "district": "WA-04",
      "party": "R",
      "status_2027": "Retiring Jan 3, 2027 (Did not seek re-election; succeeded by Republican Amanda McKinney)",
      "persuasion_zone": "heat_sink_swing",
      "ally_score": 44.0,
      "heat_sink_urgency": 84,
      "latino_voter_pct": 44.8,
      "foreign_born_pct": 17.6,
      "district_economy_drivers": "Yakima Valley tree fruit, hops, wine grapes, dairy, food processing, Hanford energy",
      "signature_bills": [
        "H.R. 3227 (Farm Workforce Modernization Act — Lead Republican Co-Sponsor)"
      ],
      "rhetoric_profile": "Third-generation farmer who defended earned legal status for experienced farmworkers as essential to U.S. food security and family orchards.",
      "briefing_summary": "Newhouse's retirement removes the primary Republican co-author of the Farm Workforce Modernization Act (H.R. 3227). His successor Amanda McKinney enters a heavily agricultural, 45%-Latino Central Washington district where orchards rely heavily on both H-2A and settled immigrant labor.",
      "wedge_opportunity": "With Newhouse exiting, House Ag conservatives will push H.R. 9535 / Bracero 2.0 to fill the vacuum unless coalition partners engage incoming Rep. Amanda McKinney and other farm-state Republicans.",
      "recommended_action": "Monitor incoming Rep. Amanda McKinney's committee assignments in Jan 2027 and brief her on why Yakima/RGV growers need stable, legal resident workforces rather than unstable H-2A churn."
    },
    {
      "id": "rep-az06-ciscomani",
      "name": "Juan Ciscomani",
      "chamber": "U.S. House",
      "state": "AZ",
      "district": "AZ-06",
      "party": "R",
      "status_2027": "Outgoing Lame-Duck (Defeated Nov 2026 by Democrat JoAnna Mendoza; leaves office Jan 3, 2027)",
      "persuasion_zone": "heat_sink_swing",
      "ally_score": 41.0,
      "heat_sink_urgency": 84,
      "latino_voter_pct": 41.8,
      "foreign_born_pct": 11.9,
      "district_economy_drivers": "Tucson aerospace/defense, cross-border produce trade, healthcare, tourism, Cochise ranching",
      "signature_bills": [
        "H.R. 4498 / Border Appropriations Discussions",
        "Dignity Act / Dreamer Swing Target (119th Congress)"
      ],
      "rhetoric_profile": "Naturalized Mexican-born Republican who stressed 'earned legal entry' and CBP border enforcement while avoiding the harshest rhetoric, yet voted with GOP leadership on enforcement packages.",
      "briefing_summary": "Ciscomani's defeat by Democrat JoAnna Mendoza flips a critical Arizona border battleground to the Democrats for the 120th Congress, strengthening House Appropriations and border-caucus support for humane border management and Dreamer relief.",
      "wedge_opportunity": "Pair incoming Rep.-elect JoAnna Mendoza (AZ-06) with Bobby Pulido (TX-15), Katy Padilla Stout (TX-23), and Gabe Vasquez (NM-02) to form a revitalized Southwest Border Caucus.",
      "recommended_action": "Provide a Southwest border transition packet to JoAnna Mendoza's team linking Arizona and Texas colonia infrastructure, Dreamers, and CBP body-worn camera oversight."
    },
    {
      "id": "sen-az-gallego",
      "name": "Ruben Gallego",
      "chamber": "U.S. Senate",
      "state": "AZ",
      "district": "AZ (Statewide)",
      "party": "D",
      "status_2027": "Incumbent U.S. Senator (120th Congress; First term through Jan 2031)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 85.0,
      "heat_sink_urgency": 72,
      "latino_voter_pct": 31.4,
      "foreign_born_pct": 13.1,
      "district_economy_drivers": "Semiconductors/manufacturing, cross-border produce logistics, construction, hospitality, defense",
      "signature_bills": [
        "Comprehensive Border Security + Citizenship for Dreamers & Long-Term Residents",
        "Port-of-Entry Staffing & Fentanyl Interdiction Modernization"
      ],
      "rhetoric_profile": "Marine veteran and border-state Democrat who rejects enforcement-only cruelty while pairing tough port-of-entry technology pitches with adamant support for Dreamers and mixed-status families.",
      "briefing_summary": "Gallego carries high credibility among swing-state voters on border security and provides a crucial Senate vote to block H.R. 2 / SAVE Act excesses while championing Dream Act and fair-trade border ports.",
      "wedge_opportunity": "Keep Gallego anchored against overly punitive asylum or mandatory detention concessions during any 2027 Senate bipartisan border talks.",
      "recommended_action": "Coordinate AZ-TX border coalition briefings ahead of 2027 Senate floor votes on DHS appropriations and Dream Act (S. 3348)."
    },
    {
      "id": "rep-nm02-vasquez",
      "name": "Gabe Vasquez",
      "chamber": "U.S. House",
      "state": "NM",
      "district": "NM-02",
      "party": "D",
      "status_2027": "Re-elected to 3rd Term (120th Congress Incumbent; won ~59% over Greg Cunningham)",
      "persuasion_zone": "border_frontline_allies",
      "ally_score": 76.0,
      "heat_sink_urgency": 89,
      "latino_voter_pct": 54.2,
      "foreign_born_pct": 12.1,
      "district_economy_drivers": "Chile/pecan/dairy agriculture, Permian Basin energy, Las Cruces/border trade, defense",
      "signature_bills": [
        "House Agriculture Committee Member (Farm Bill & Ag Labor)",
        "Border Port Modernization & Colonia Infrastructure Ally",
        "H.R. 1589 (American Dream and Promise Act Supporter)"
      ],
      "rhetoric_profile": "Pragmatic southern New Mexico Democrat fluent in rural ranching and agricultural economics; strongly backs both border-port funding and fair wages/legal pathways for farmworkers.",
      "briefing_summary": "Winning a decisive 18-point victory in a historically competitive border-ag district, Vasquez sits directly on the House Agriculture Committee—making him a frontline firewall against GT Thompson and Rick Crawford's Bracero 2.0 / H.R. 9535 push in 2027.",
      "wedge_opportunity": "As an Agriculture Committee Democrat representing Doña Ana County colonias and chile/dairy farms, Vasquez can expose how Bracero 2.0's state-minimum + $2/hr formula devastates border farm wages.",
      "recommended_action": "Make Vasquez LUPE's primary House Agriculture Committee partner in 2027 to block Bracero 2.0 / SAWA amendments in Farm Bill and ag labor markups."
    },
    {
      "id": "sen-nm-lujan",
      "name": "Ben Ray Lujan",
      "chamber": "U.S. Senate",
      "state": "NM",
      "district": "NM (Statewide)",
      "party": "D",
      "status_2027": "Re-elected to 2nd Senate Term (120th Congress Incumbent; defeated Larry Marker Nov 2026)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 91.0,
      "heat_sink_urgency": 46,
      "latino_voter_pct": 48.4,
      "foreign_born_pct": 9.8,
      "district_economy_drivers": "Energy, agriculture, national labs/tech, rural healthcare, cross-border commerce",
      "signature_bills": [
        "S. 3348 (Dream Act Supporter)",
        "Colonia & Rural Broadband/Water Infrastructure Legislation",
        "S. 455 (Protecting Sensitive Locations Act Supporter)"
      ],
      "rhetoric_profile": "Steady Southwest Hispanic Caucus leader linking rural broadband, colonia clean water, and immigrant family protections.",
      "briefing_summary": "Freshly re-elected in November 2026, Lujan serves on Senate Agriculture and Finance—giving LUPE an essential senior Senate ally on USDA colonia housing/water grants and ag-labor protections.",
      "wedge_opportunity": "Pair Lujan with incoming TX Sen. James Talarico on Senate Agriculture to defend AEWR wages and block H-2A wage-freeze riders.",
      "recommended_action": "Brief Lujan's Senate Agriculture staff on Bracero 2.0's wage impacts across New Mexico and South Texas farms."
    },
    {
      "id": "sen-nv-cortez-masto",
      "name": "Catherine Cortez Masto",
      "chamber": "U.S. Senate",
      "state": "NV",
      "district": "NV (Statewide)",
      "party": "D",
      "status_2027": "Incumbent U.S. Senator (120th Congress; First Latina U.S. Senator)",
      "persuasion_zone": "border_frontline_allies",
      "ally_score": 79.0,
      "heat_sink_urgency": 86,
      "latino_voter_pct": 29.6,
      "foreign_born_pct": 19.2,
      "district_economy_drivers": "Hospitality/tourism, service unions, construction, logistics, mining, healthcare",
      "signature_bills": [
        "S. 3348 (Dream Act Co-Sponsor)",
        "TPS & Work-Authorization Protections for Nevada Culinary/Hospitality Workers",
        "Border Port & Enforcement Resource Proposals"
      ],
      "rhetoric_profile": "Pragmatic Western Democrat balancing Culinary Union pro-immigrant priorities (TPS, Dreamers, EADs) with law-enforcement and border-order messaging.",
      "briefing_summary": "Cortez Masto is a key bellwether among swing-state Senate Democrats; because Nevada's hospitality economy relies heavily on TPS holders and DACA recipients, she is firmly reachable on Dreamers and work permits while occasionally cautious on border-asylum votes.",
      "wedge_opportunity": "Hospitality and construction labor shortages give her immense incentive to back the Work Permit Reform Act and Dream Act while rejecting SAVE Act and DHS bed-quota riders.",
      "recommended_action": "Coordinate hospitality/labor coalition pressure on Cortez Masto to hold firm against detention/E-Verify poison pills in 2027 Senate packages."
    },
    {
      "id": "rep-il03-ramirez",
      "name": "Delia Ramirez",
      "chamber": "U.S. House",
      "state": "IL",
      "district": "IL-03",
      "party": "D",
      "status_2027": "Re-elected (120th Congress Incumbent; won 77.5%; House Homeland Security Committee)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 97.0,
      "heat_sink_urgency": 36,
      "latino_voter_pct": 33.8,
      "foreign_born_pct": 21.6,
      "district_economy_drivers": "Chicago manufacturing, logistics/warehousing, healthcare, hospitality, municipal services",
      "signature_bills": [
        "H.R. 1061 (Protecting Sensitive Locations Act — Key Champion)",
        "H.R. 11080 (DHS Body-Worn Camera & Oversight — Co-Sponsor)",
        "H.R. 4696 (Registry Bill — Co-Sponsor)"
      ],
      "rhetoric_profile": "Daughter of Guatemalan immigrants who leads House Homeland Security Democrats in challenging CBP/ICE misconduct, private detention profiteering, and sensitive-location raids.",
      "briefing_summary": "Ramirez sits directly on the House Homeland Security Committee and is poised to step up as a primary House champion for the Protecting Sensitive Locations Act (H.R. 1061) following Adriano Espaillat's departure.",
      "wedge_opportunity": "High-impact oversight partner to expose South Texas detention conditions and demand accountability under DHS body-worn camera bills.",
      "recommended_action": "Urge Ramirez to co-lead H.R. 1061's January 2027 reintroduction and coordinate joint Chicago-RGV rapid-response oversight hearings."
    },
    {
      "id": "sen-il-durbin",
      "name": "Dick Durbin",
      "chamber": "U.S. Senate",
      "state": "IL",
      "district": "IL (Statewide)",
      "party": "D",
      "status_2027": "Retiring Jan 3, 2027 (Stepping down after 44 years; succeeded by Democrat Juliana Stratton)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 92.0,
      "heat_sink_urgency": 75,
      "latino_voter_pct": 18.8,
      "foreign_born_pct": 14.9,
      "district_economy_drivers": "Manufacturing, logistics, agriculture, finance, healthcare, education",
      "signature_bills": [
        "S. 3348 (Dream Act of 2025 — Original Author & Lead Sponsor with Lisa Murkowski)"
      ],
      "rhetoric_profile": "Historic Senate author of the Dream Act (since 2001) and senior Judiciary leader who built bipartisan coalitions with moderate Republicans.",
      "briefing_summary": "Durbin's retirement at the end of the 119th Congress creates an immediate Senate leadership handoff for S. 3348 (the Dream Act) alongside Republican co-lead Lisa Murkowski. Incoming Illinois Sen. Juliana Stratton takes office January 3, 2027.",
      "wedge_opportunity": "Ensure Durbin's S. 3348 baton passes seamlessly to a Senate Judiciary Democrat (Padilla, Talarico, or Stratton) paired with Murkowski so bipartisan Dreamer momentum never stalls.",
      "recommended_action": "Coordinate transition outreach with Sen. Alex Padilla, Sen.-elect Juliana Stratton, and Sen.-elect James Talarico to reintroduce S. 3348 in January 2027."
    },
    {
      "id": "rep-ny13-espaillat",
      "name": "Adriano Espaillat",
      "chamber": "U.S. House",
      "state": "NY",
      "district": "NY-13",
      "party": "D",
      "status_2027": "Outgoing Member (Lost June 2026 Democratic primary to Darializa Avila Chevalier; leaves office Jan 3, 2027)",
      "persuasion_zone": "champion_co_leads",
      "ally_score": 95.0,
      "heat_sink_urgency": 72,
      "latino_voter_pct": 51.6,
      "foreign_born_pct": 34.2,
      "district_economy_drivers": "Upper Manhattan/Bronx healthcare, hospitality, retail, education, small business",
      "signature_bills": [
        "H.R. 1061 (Protecting Sensitive Locations Act — Lead House Sponsor)",
        "TPS & Work Permit Advocacy"
      ],
      "rhetoric_profile": "First formerly undocumented Dominican-American in Congress; championed school/hospital/church enforcement bans and CHC priorities.",
      "briefing_summary": "Espaillat leaves Congress on January 3, 2027 after his 2026 primary defeat to progressive challenger Darializa Avila Chevalier, who won the general election. Because Espaillat was the lead sponsor of H.R. 1061 (Protecting Sensitive Locations Act), his exit requires an immediate House sponsor handoff.",
      "wedge_opportunity": "Engage incoming NY-13 Rep.-elect Darializa Avila Chevalier alongside Delia Ramirez and Bobby Pulido to co-sponsor H.R. 1061 immediately upon swearing in.",
      "recommended_action": "Lock in H.R. 1061 reintroduction sponsorship with incoming Rep. Darializa Avila Chevalier and Rep. Delia Ramirez before February 2027."
    },
    {
      "id": "rep-ny17-lawler",
      "name": "Mike Lawler",
      "chamber": "U.S. House",
      "state": "NY",
      "district": "NY-17",
      "party": "R",
      "status_2027": "Outgoing Lame-Duck (Defeated Nov 2026 by Democrat Cait Conley; leaves office Jan 3, 2027)",
      "persuasion_zone": "heat_sink_swing",
      "ally_score": 42.0,
      "heat_sink_urgency": 82,
      "latino_voter_pct": 21.1,
      "foreign_born_pct": 18.4,
      "district_economy_drivers": "Lower Hudson Valley healthcare, finance commuting, small business, construction, education",
      "signature_bills": [
        "H.R. 4393 (Dignity Act — Bipartisan Swing Target)",
        "Suburban Legal Workforce & Visa Backlog Initiatives"
      ],
      "rhetoric_profile": "Suburban New York Republican who criticized chaotic shelter/border policies while pitching himself as open to bipartisan work-permit and Dreamer fixes.",
      "briefing_summary": "Lawler's defeat by Democrat Cait Conley in November 2026 flips a pivotal suburban New York swing seat away from the GOP, strengthening Democratic House leverage to block H.R. 2 and SAVE Act bills in the 120th Congress.",
      "wedge_opportunity": "Brief incoming Rep. Cait Conley on Work Permit Reform (H.R. 11343) and Protecting Sensitive Locations (H.R. 1061) as kitchen-table healthcare and small-business stability issues.",
      "recommended_action": "Send onboarding briefing to Rep.-elect Cait Conley connecting Hudson Valley and Texas work-permit stability and opposing SAVE Act documentary registration barriers."
    },
    {
      "id": "sen-ak-murkowski",
      "name": "Lisa Murkowski",
      "chamber": "U.S. Senate",
      "state": "AK",
      "district": "AK (Statewide)",
      "party": "R",
      "status_2027": "Incumbent U.S. Senator (120th Congress; Term through Jan 2029)",
      "persuasion_zone": "heat_sink_swing",
      "ally_score": 58.0,
      "heat_sink_urgency": 93,
      "latino_voter_pct": 9.5,
      "foreign_born_pct": 7.4,
      "district_economy_drivers": "Seafood processing, tourism/hospitality, energy, healthcare, rural aviation",
      "signature_bills": [
        "S. 3348 (Dream Act of 2025 — Lead Republican Co-Sponsor)",
        "Unaccompanied Migrant Children Legal Protection Measures"
      ],
      "rhetoric_profile": "Institutionalist Republican moderate who routinely breaks with party hardliners to protect Dreamers, unaccompanied children, and seasonal seafood/tourism labor.",
      "briefing_summary": "With Dick Durbin retiring, Lisa Murkowski stands as the indispensable Republican co-author of the Dream Act (S. 3348) and a decisive Senate Appropriations swing vote against punitive DHS detention riders and SAVE Act voter barriers.",
      "wedge_opportunity": "Alaska's seafood processing and tourism industries depend acutely on lawful immigrant and seasonal workers; Murkowski is highly receptive to clean Dreamer, child-protection, and fair work-permit solutions.",
      "recommended_action": "Coordinate bipartisan faith, business, and Dreamer outreach to Murkowski's Judiciary and Appropriations staff to lock in early 120th Congress S. 3348 reintroduction with a new Senate Democratic co-lead."
    },
    {
      "id": "rep-ar01-crawford",
      "name": "Rick Crawford",
      "chamber": "U.S. House",
      "state": "AR",
      "district": "AR-01",
      "party": "R",
      "status_2027": "Re-elected (120th Congress Incumbent; House Agriculture Committee / H-2A Working Group Leader)",
      "persuasion_zone": "guestworker_wedge",
      "ally_score": 24.0,
      "heat_sink_urgency": 79,
      "latino_voter_pct": 4.3,
      "foreign_born_pct": 2.4,
      "district_economy_drivers": "Delta rice/soybean/cotton farming, poultry processing, ag-equipment logistics, forestry",
      "signature_bills": [
        "House Agriculture H-2A Working Group Blueprint",
        "H-2A AEWR Wage Freeze Appropriations Riders",
        "H.R. 9535 (Securing Agriculture's Workforce Act — Ag Labor Coalition)"
      ],
      "rhetoric_profile": "Conservative Arkansas Delta farm-policy lawmaker who supports strict border enforcement while aggressively pursuing H-2A guestworker wage freezes and year-round agricultural visa deregulation.",
      "briefing_summary": "As former co-chair of the House Agriculture Agricultural Labor Working Group, Crawford drives the conservative H-2A wage-freeze and guestworker-only blueprint alongside Chairman GT Thompson—the exact wing pushing Bracero 2.0-style labor rules into 2027 Farm Bill debates.",
      "wedge_opportunity": "Crawford opposes amnesty and favors strict enforcement, yet Arkansas rice and poultry operations face acute labor shortfalls; press farm-economics data showing wage cuts and lack of worker mobility cause high H-2A turnover and unharvested losses.",
      "recommended_action": "Counter Crawford's AEWR freeze riders inside House Agriculture and Appropriations by arming Gabe Vasquez and Bobby Pulido with South Texas/Delta wage-retention analyses."
    },
    {
      "id": "sen-al-britt",
      "name": "Katie Britt",
      "chamber": "U.S. Senate",
      "state": "AL",
      "district": "AL (Statewide)",
      "party": "R",
      "status_2027": "Incumbent U.S. Senator (120th Congress; Senate Homeland Security Appropriations & Judiciary)",
      "persuasion_zone": "guestworker_wedge",
      "ally_score": 20.0,
      "heat_sink_urgency": 72,
      "latino_voter_pct": 6.0,
      "foreign_born_pct": 4.0,
      "district_economy_drivers": "Poultry and row-crop agriculture, automotive manufacturing, aerospace, timber, Gulf Coast shipbuilding",
      "signature_bills": [
        "P.L. 119-1 (Laken Riley Act — Lead Senate Author)",
        "DHS Appropriations Detention Capacity Riders"
      ],
      "rhetoric_profile": "Combines hardline border-detention authorship (Laken Riley Act) with Chamber-of-Commerce pragmatism on Alabama poultry, forestry, and manufacturing labor supply.",
      "briefing_summary": "Britt authored P.L. 119-1 (Laken Riley Act) and sits on Senate Appropriations (Homeland Security), giving her major power over ICE detention beds. At the same time, Alabama poultry, ag, and manufacturing lobbies pressure her quietly when enforcement sweeps disrupt legal and H-2A/H-2B labor pipelines.",
      "wedge_opportunity": "Unlikely to back legalization, but vulnerable to business-chamber pushback on mandatory E-Verify and detention-surge disruptions to rural employers.",
      "recommended_action": "Monitor her Senate Homeland Security Appropriations markups for P.L. 119-1 bed-quota expansions and coordinate national business/faith counter-briefings with Senate appropriators."
    }
  ],
  "idea_board_solutions": [
    {
      "id": "SOL-01",
      "category": "Labor & Farmworker Dignity",
      "title": "Portable Agricultural & Essential-Worker Visas + Earned Residency vs. \"Bracero 2.0\" Captive Labor",
      "title_es": "Visas Portátiles para Trabajadores Agrícolas y Esenciales con Ruta a la Residencia vs. Trabajo Cautivo \"Bracero 2.0\"",
      "problem_diagnosis": "U.S. citrus, vegetable, dairy, and construction sectors depend on millions of unauthorized workers and employer-tied H-2A guestworkers. Because H-2A visas bind legal status to a single sponsoring employer, farmworkers facing wage theft, illegal recruitment debt, or 105°F+ heat hazards cannot switch employers without losing lawful status and risking immediate deportation.",
      "false_solution_trap": "\"Bracero 2.0\" employer-expansion bills that freeze or slash Adverse Effect Wage Rates (AEWR), gut housing and transportation protections, create permanent year-round employer-tied guestworker tiers with no path to citizenship, and trigger nationwide agricultural E-Verify mandates.",
      "lupe_structural_fix": "Replace employer captivity with multi-employer portable agricultural and essential-worker visas, an earned pathway to Lawful Permanent Residence (strengthening Certified Agricultural Worker portability), enforceable AEWR wage floors, mandatory federal heat-safety standards, and joint-employer liability against abusive labor contractors.",
      "statutory_or_exec_vehicle": "Amended Farm Workforce Modernization Act (H.R. 3227 carryover) + INA § 218 (8 U.S.C. § 1188) portability & AEWR protections + Fairness for Farm Workers Act FLSA overtime parity",
      "unexpected_coalition_allies": [
        "South Texas citrus, onion, and produce grower associations seeking stable harvest crews",
        "Rural chambers of commerce and independent grocers",
        "Occupational safety and rural health clinics",
        "Supply-chain logistics and food-processing employers"
      ],
      "impact_metric": "Stabilizes over 2.4 million U.S. agricultural workers, deters wage theft and heat fatalities, and protects regional food production.",
      "horizon": "120th Congress Bipartisan Vehicle"
    },
    {
      "id": "SOL-02",
      "category": "Earned Legalization & Family Unity",
      "title": "Updating the Section 249 Registry Date (8 U.S.C. § 1259) to a Rolling 7-Year Residence Cutoff",
      "title_es": "Actualización de la Fecha de Registro de la Sección 249 (8 U.S.C. § 1259) a un Corte Móvil de 7 Años de Residencia",
      "problem_diagnosis": "Millions of long-settled immigrant parents, caregivers, and taxpayers—including thousands of RGV colonia homeowners raising U.S.-citizen children—have lived in the United States for 10 to 25+ years with no viable legalization path because INA Section 249 remains frozen at January 1, 1972.",
      "false_solution_trap": "\"Permanent limbo\" work-permit proposals that impose thousands of dollars in punitive fines while permanently barring long-term residents from green cards and citizenship, locking working-poor families into permanent second-class status.",
      "lupe_structural_fix": "Update Section 249 of the Immigration and Nationality Act (8 U.S.C. § 1259) to replace the obsolete 1972 cutoff with a rolling 7-year continuous physical presence requirement, allowing long-term residents of good moral character to apply directly for Lawful Permanent Residence through existing USCIS adjudication.",
      "statutory_or_exec_vehicle": "Renewing Immigration Provisions of the Immigration Act of 1929 (8 U.S.C. § 1259 amendment) paired with American Dream and Promise Act (H.R. 1589 / S. 3348)",
      "unexpected_coalition_allies": [
        "Regional homebuilders and skilled-trades associations facing workforce shortages",
        "Mainline Protestant, Catholic, and evangelical parish coalitions",
        "Public school superintendents and parent-teacher associations",
        "Local municipal property-tax and small-business chambers"
      ],
      "impact_metric": "Opens a straightforward green-card pathway for an estimated 6.8 million+ long-term U.S. residents, keeping mixed-status households together and expanding local tax bases.",
      "horizon": "120th Congress Bipartisan Vehicle"
    },
    {
      "id": "SOL-03",
      "category": "Border Governance & Ports of Entry",
      "title": "Commercial & Humanitarian Ports-of-Entry Modernization vs. Border Wall Seizures & State Park Militarization",
      "title_es": "Modernización Comercial y Humanitaria de Puertos de Entrada vs. Expropiaciones del Muro y Militarización de Parques Estatales",
      "problem_diagnosis": "More than 85% of illicit fentanyl enters through official Land Ports of Entry concealed in passenger and commercial vehicles, yet federal and state policy prioritizes riverfront border walls that sever South Texas floodplains, seize private family land by eminent domain, and threaten public greenspaces like Bentsen-Rio Grande Valley State Park.",
      "false_solution_trap": "Waiving federal environmental, water, and historic-preservation laws under REAL ID Act § 102(c) and pouring billions into steel bollards or state barriers on public parkland—which worsens colonia flood risk and clogs legal bridge commerce without stopping port-of-entry smuggling.",
      "lupe_structural_fix": "Redirect wall-seizure and state-barrier budgets into modernizing Land Ports of Entry with non-intrusive inspection (NII) scanners, full CBP customs staffing, cold-chain produce lanes, and orderly humanitarian asylum processing capacity, while repealing DHS environmental waivers and prohibiting border barriers on Texas state parks.",
      "statutory_or_exec_vehicle": "TX 90R HB 111 / SB 273 (State Park Border Infrastructure Prohibition) + GSA/CBP LPOE Modernization Appropriations + REAL ID Act § 102(c) (8 U.S.C. § 1103 note) Waiver Repeal",
      "unexpected_coalition_allies": [
        "RGV international bridge boards and cross-border customs brokers",
        "Fresh-produce importers and cold-storage logistics firms",
        "Rio Grande floodplain and drainage districts",
        "Texas state-park conservationists, birding tourism operators, and municipal mayors"
      ],
      "impact_metric": "Accelerates billions in legal cross-border commerce, upgrades contraband screening at official POEs, and halts floodplain wall seizures across 100+ miles of South Texas riverfront.",
      "horizon": "90R / 120th Defensive Wedge"
    },
    {
      "id": "SOL-04",
      "category": "Labor & Farmworker Dignity",
      "title": "Labor-Dispute Deferred Action (dALE) & Whistleblower U/T Visa Protection Against Wage Theft & Heat Abuse",
      "title_es": "Acción Diferida por Disputas Laborales (dALE) y Protección de Visas U/T para Denunciantes de Robo de Salarios y Abuso por Calor",
      "problem_diagnosis": "Exploitative subcontractors routinely threaten workers with ICE calls whenever crews demand unpaid overtime, shade, drinking water, or treatment for heat illness—suppressing wages and workplace safety across South Texas construction, agriculture, and service industries.",
      "false_solution_trap": "State preemption statutes (such as Texas HB 2127) that strip local heat-rest ordinances alongside employer-focused enforcement raids that punish immigrant workers while letting repeat wage-theft contractors reincorporate and bid again.",
      "lupe_structural_fix": "Codify and streamline DHS/DOL Labor-Dispute Deferred Action (dALE) and expedited U/T nonimmigrant visa certifications (INA § 101(a)(15)(U)/(T)) for workers assisting federal or state labor, OSHA, EEOC, or civil-rights investigations, backed by enforceable heat-illness rest/water rules and strict anti-retaliation damages.",
      "statutory_or_exec_vehicle": "DHS/DOL dALE Interagency Protocol + POWER Act (Protect Our Workers from Exploitation and Retaliation Act) + OSHA 29 CFR § 1910.148 & TX 90R HB 151 Heat Safety",
      "unexpected_coalition_allies": [
        "Compliant licensed contractors undercut by off-the-books wage-theft competitors",
        "Workers' compensation and commercial liability insurers",
        "Building trades councils and workplace-safety advocates",
        "Municipal code-enforcement and consumer-protection offices"
      ],
      "impact_metric": "Protects cooperating workplace witnesses from retaliatory deportation during active investigations and recovers millions in stolen wages and unpaid overtime.",
      "horizon": "Immediate Administrative / Municipal"
    },
    {
      "id": "SOL-05",
      "category": "Community Safety & Local Mobility",
      "title": "Statutory Sensitive Locations Protection (1,000-ft Buffer Around Schools, FQHCs/Clinics, Churches, Food Banks & Disaster Shelters)",
      "title_es": "Protección Legal de Lugares Sensibles (Zona de Amortiguamiento de 1,000 Pies en Escuelas, Clínicas FQHC, Iglesias, Bancos de Alimentos y Albergues)",
      "problem_diagnosis": "After the January 2025 rescission of DHS's administrative Protected Areas guidance, immigration arrests and surveillance near campuses, Community Health Centers (FQHCs), churches, food distributions, and storm shelters have caused mixed-status families to skip prenatal/pediatric care, withhold children from school, and avoid hurricane evacuation sites.",
      "false_solution_trap": "Relying on reversible executive branch memos that disappear with a single agency directive, leaving school principals, clinic nurses, and pastors without clear federal statutory protections.",
      "lupe_structural_fix": "Codify a binding 1,000-foot statutory enforcement buffer barring ICE and CBP arrests, interrogations, and surveillance at or near schools, clinics/FQHCs, houses of worship, food banks, courthouses, and disaster shelters—paired immediately with local ISD, clinic, and county judicial-warrant boundary policies.",
      "statutory_or_exec_vehicle": "Protecting Sensitive Locations Act (H.R. 1061 / S. 455 120th Congress reintroduction) + DHS Appropriations funding restrictions + Local School Board / FQHC Private-Space Protocols",
      "unexpected_coalition_allies": [
        "Public school superintendents protecting Average Daily Attendance (ADA) funding",
        "Community Health Center (FQHC) medical directors and pediatricians",
        "County emergency management and hurricane-shelter coordinators",
        "Diocesan, evangelical, and interfaith ministerial alliances"
      ],
      "impact_metric": "Safeguards daily school attendance, preventative clinic visits, and hurricane-shelter participation across 1,800+ border colonias.",
      "horizon": "90R / 120th Defensive Wedge"
    },
    {
      "id": "SOL-06",
      "category": "Community Safety & Local Mobility",
      "title": "State Driver Permits & Municipal IDs (Cutting Uninsured Collisions & Keeping Families Safe on Daily School/Work Commutes)",
      "title_es": "Permisos Estatales de Conducir e Identificaciones Municipales (Reduciendo Choques sin Seguro y Protegiendo Traslados Diarios)",
      "problem_diagnosis": "In car-dependent South Texas colonias with sparse rural transit, barring undocumented parents from driver testing and licensing forces working families onto highways without verified safety exams or auto insurance—turning a broken taillight on a school run into family separation and driving up premiums for every insured driver.",
      "false_solution_trap": "Increasing misdemeanor penalties for driving without a license or using minor traffic stops for immigration screening, which spikes hit-and-run crashes and leaves injured Texas motorists uncompensated.",
      "lupe_structural_fix": "Enact standard non-REAL-ID state driving privilege cards (proven across 19 states and D.C.) alongside immediate county and municipal photo IDs accepted by local police, utilities, hospitals, and schools—with strict statutory privacy firewalls blocking federal immigration data-scraping.",
      "statutory_or_exec_vehicle": "Texas Transportation Code Ch. 521 Driving-Privilege Card Reform (90R) + Local County/Municipal Photo ID Ordinances (Immediate Local)",
      "unexpected_coalition_allies": [
        "Auto-insurance actuaries and consumer-rate advocates",
        "Municipal police chiefs focused on cutting hit-and-run collisions",
        "Rural school transportation directors and parent councils",
        "Community credit unions and local utility billing offices"
      ],
      "impact_metric": "Peer-state evidence links driving-privilege cards to significant reductions in hit-and-run crashes and broader auto-insurance coverage across high-commute regions.",
      "horizon": "Immediate Administrative / Municipal"
    },
    {
      "id": "SOL-07",
      "category": "Community Safety & Local Mobility",
      "title": "Repealing Mandatory County 287(g) Agreements (TX SB 8 / INA § 287(g)) to Restore Community Policing Trust & Domestic-Violence Reporting",
      "title_es": "Derogación de Acuerdos Obligatorios 287(g) en Condados (TX SB 8 / INA § 287(g)) para Restaurar la Confianza Comunitaria y Denuncias de Violencia Doméstica",
      "problem_diagnosis": "Texas SB 8 (89R, compliance deadline Dec. 1, 2026) coerces county sheriffs operating jails into ICE 287(g) contracts under threat of state litigation, while federal bills push to convert street deputies into immigration agents. In colonia neighborhoods, fear of local police functioning as ICE deters domestic-violence survivors and violent-crime witnesses from calling 911.",
      "false_solution_trap": "\"Force multiplier\" mandates forcing county taxpayers to shoulder federal immigration detention, training, and civil-rights litigation costs while driving crime reporting underground.",
      "lupe_structural_fix": "Repeal mandatory state 287(g) coercion (TX SB 8), terminate INA § 287(g) Task Force and Jail Enforcement agreements, defend county commissioners' and sheriffs' local discretion to prioritize violent crime over civil detainers, and bar state Comptroller funds from coercing local policing priorities.",
      "statutory_or_exec_vehicle": "TX 90R Repeal/Amendment of SB 8 (89R) + Federal INA § 287(g) (8 U.S.C. § 1357(g)) Repeal / DHS Appropriations 287(g) Restriction Rider",
      "unexpected_coalition_allies": [
        "County judges and commissioners opposing unfunded state jail mandates",
        "Family-violence shelter directors and crime-victim advocates",
        "County and district attorneys losing cooperating witnesses",
        "Local-control sheriffs defending departmental budget autonomy"
      ],
      "impact_metric": "Protects 911 and domestic-violence reporting rates across mixed-status households while sparing counties millions in unfunded detention and liability costs.",
      "horizon": "90R / 120th Defensive Wedge"
    },
    {
      "id": "SOL-08",
      "category": "Border Governance & Ports of Entry",
      "title": "CBP / ICE Constitutional Oversight, Mandatory Body-Worn Cameras (H.R. 11080) & Civil Damages Remedies",
      "title_es": "Supervisión Constitucional de CBP/ICE, Cámaras Corporales Obligatorias (H.R. 11080) y Recursos de Daños Civiles",
      "problem_diagnosis": "Border residents live inside the 100-mile constitutional enforcement zone where CBP and ICE conduct highway checkpoints, roving stops, and high-speed vehicle pursuits—yet GAO reports documented camera cutbacks, and Supreme Court limits on Bivens claims leave abused U.S. citizens and immigrants with virtually no civil remedy in federal court.",
      "false_solution_trap": "Expanding DHS enforcement headcount and surveillance budgets with opaque internal reviews or mounting real-time facial recognition onto officer body cameras.",
      "lupe_structural_fix": "Enact mandatory always-on, auto-triggered body-worn and dashboard cameras across CBP and ICE with 30-second pre-event buffering (H.R. 11080 / S. 3683), ban real-time facial recognition on BWC feeds, enforce 3-year/75-year video retention, empower DHS OIG/CRCL independent oversight, and codify a statutory civil-damages cause of action against federal agents.",
      "statutory_or_exec_vehicle": "H.R. 11080 / S. 3683 (DHS Body-Worn Camera & Use-of-Force Accountability Acts) + DHS Appropriations Oversight Riders + Federal Officer Civil Liability Parity (42 U.S.C. § 1983 Amendment)",
      "unexpected_coalition_allies": [
        "Fourth Amendment constitutional-rights and libertarian legal groups",
        "Rural EMS and municipal transit agencies alarmed by high-speed pursuit collisions",
        "Frequent U.S.-citizen border commuters and ranch landowners",
        "Police-accountability transparency coalitions"
      ],
      "impact_metric": "Establishes verifiable video and civil accountability across 20,000+ federal border and interior immigration officers operating on South Texas roads.",
      "horizon": "90R / 120th Defensive Wedge"
    },
    {
      "id": "SOL-09",
      "category": "Earned Legalization & Family Unity",
      "title": "Mixed-Status Family Tax Equity (ITIN Child Tax Credit Parity) & Community Health Center (FQHC) Access",
      "title_es": "Equidad Fiscal para Familias de Estatus Mixto (Crédito Tributario por Hijos con ITIN) y Acceso a Centros de Salud Comunitarios (FQHC)",
      "problem_diagnosis": "Hundreds of thousands of U.S.-citizen children grow up in taxpaying households where parents file with an Individual Taxpayer Identification Number (ITIN). Recent federal cuts under P.L. 119-21 jeopardize ITIN Child Tax Credit parity, impose Medicaid red-tape barriers, and keep Community Health Centers (FQHCs) exposed to recurring funding cliffs.",
      "false_solution_trap": "Penalizing U.S.-citizen children for their parents' immigration status by stripping tax credits and clinic funding—which deepens child poverty and shifts preventable primary care onto expensive county emergency rooms.",
      "lupe_structural_fix": "Restore full Child Tax Credit parity for every SSN-holding child regardless of parent ITIN filing status, reinforce strict IRC § 6103 IRS taxpayer-privacy firewalls against immigration enforcement, repeal P.L. 119-21 Medicaid work-reporting barriers (H.R. 11194 / S. 2556), and enact multi-year mandatory FQHC funding.",
      "statutory_or_exec_vehicle": "IRC § 24 Child Tax Credit Parity & § 6103 Privacy Firewall + H.R. 11194 / S. 2556 (P.L. 119-21 Medicaid Repeal) + Multi-Year Community Health Center Fund (H.R. 11321 / H.R. 2290 Successor)",
      "unexpected_coalition_allies": [
        "Rural and county hospital districts absorbing uncompensated ER care",
        "State pediatric and family-physician associations",
        "Local retail merchants and grocers supported by CTC family spending",
        "Anti-child-poverty faith networks"
      ],
      "impact_metric": "Safeguards primary medical care and annual child-poverty tax relief for hundreds of thousands of U.S.-citizen children in Texas border counties.",
      "horizon": "120th Congress Bipartisan Vehicle"
    },
    {
      "id": "SOL-10",
      "category": "Border Governance & Ports of Entry",
      "title": "Redirecting Billions in State/Federal Border Militarization (OLS & Detention Beds) into Border Colonia Drainage, Streetlights & Rural Healthcare",
      "title_es": "Redirigir Miles de Millones de la Militarización Fronteriza (OLS y Camas de Detención) hacia Drenaje, Alumbrado y Salud Rural en Colonias",
      "problem_diagnosis": "Texas appropriated over $3.3 billion in 89R SB 1 alone (and over $11 billion cumulatively) for Operation Lone Star (OLS) deployments, razor wire, and state wall contracts—while federal DHS budgets spend billions on private detention beds—even as unincorporated RGV colonias endure flooded streets, pitch-black school bus stops, and clinic shortages.",
      "false_solution_trap": "Treating border communities purely as a perpetual military staging zone via emergency security budgets while starving permanent civilian water, drainage, streetlight, and rural health infrastructure.",
      "lupe_structural_fix": "Audit and wind down wasteful Operation Lone Star and private detention expansions via Texas 90R General Appropriations Act (GAA) and 120th Congress DHS riders, redirecting unobligated and federally reimbursed border funds into 0% match-waived TWDB EDAP/FIF colonia drainage, Luz Para Todos streetlights, modernized 10% HUD CDBG Colonia Set-Aside grants (2M MSA cap), and rural clinics.",
      "statutory_or_exec_vehicle": "Texas 90R GAA Article III/VI/IX Reallocation Riders + H.R. 4498 (Cranston-Gonzalez Sec. 916 2M MSA Cap) + THUD EDI / EPA STAG CPF & DHS Detention Cap Riders",
      "unexpected_coalition_allies": [
        "Border county commissioners courts seeking drainage and streetlight capital",
        "Regional municipal utility and drainage districts",
        "Fiscal-transparency watchdogs scrutinizing no-bid OLS contracts",
        "Rural hospital networks and residential builders"
      ],
      "impact_metric": "Reclaims hundreds of millions in recurring security outlays for permanent flood control, street lighting, and clean water across 1,800+ Texas colonias.",
      "horizon": "90R / 120th Defensive Wedge"
    }
  ],
  "rapid_response_kits": [
    {
      "id": "bracero_2_captive_labor",
      "name": "Countering \"Bracero 2.0\" / Wage-Cutting H-2A Guestworker Bills",
      "trigger_event": "Introduction or committee markup of federal guestworker expansion bills freezing/cutting AEWR wages, eliminating housing/transport floors, or mandating agricultural E-Verify without earned citizenship.",
      "turnaround_sla": "< 2 Hours from Bill Text Drop",
      "target_audiences": [
        "House & Senate Judiciary / Agriculture Committees",
        "RGV & Texas Border Congressional Delegation",
        "Agricultural & Labor Press",
        "Farmworker Members & Grower Allies"
      ],
      "press_release_en": "FOR IMMEDIATE RELEASE\nContact: La Unión del Pueblo Entero (LUPE) Communications | lupenet.org\n\nLUPE Condemns \"Bracero 2.0\" Wage-Cutting Proposal {{BILL_OR_ACTION}}, Urges {{TARGET_REP}} to Back Portable Visas and Earned Legalization for {{DISTRICT_OR_REGION}}\n\nSAN JUAN, TX — Today, La Unión del Pueblo Entero (LUPE) issued an urgent warning against {{BILL_OR_ACTION}}, a repackaged \"Bracero 2.0\" guestworker scheme that strips wage protections, locks farmworkers to single employers, and denies long-time agricultural families a path to permanence.\n\nAcross {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Yet instead of stabilizing the workforce with real dignity, {{BILL_OR_ACTION}} would depress Adverse Effect Wage Rates (AEWR), weaken housing and heat-safety accountability, and leave workers afraid to report abuse for fear of employer blacklisting and deportation.\n\n\"{{CUSTOM_QUOTE}}\" said {{LUPE_SPOKESPERSON}}. \"Farmworkers in {{DISTRICT_OR_REGION}} feed this country through blistering South Texas heat. Congress must reject captive-labor schemes and pass portable visas, enforceable wage and heat standards, and an earned path to permanent residency.\"\n\nLUPE calls on {{TARGET_REP}} to vote NO on {{BILL_OR_ACTION}} unless worker portability, AEWR wage floors, and earned legalization amendments are adopted in full.\n\n###",
      "press_release_es": "PARA PUBLICACIÓN INMEDIATA\nContacto: Comunicaciones de La Unión del Pueblo Entero (LUPE) | lupenet.org\n\nLUPE Rechaza Propuesta \"Bracero 2.0\" {{BILL_OR_ACTION}} que Recorta Salarios y Exige a {{TARGET_REP}} Apoyar Visas Portátiles y Residencia Ganada para {{DISTRICT_OR_REGION}}\n\nSAN JUAN, TX — La Unión del Pueblo Entero (LUPE) alzó la voz hoy contra {{BILL_OR_ACTION}}, una iniciativa tipo \"Bracero 2.0\" que pretende congelar salarios agrícolas, atar a las y los trabajadores del campo a un solo patrón y negarles un camino justo hacia la residencia permanente.\n\nEn {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Lejos de fortalecer nuestra economía agrícola, {{BILL_OR_ACTION}} abriría la puerta al robo de salarios, a represalias patronales y a condiciones peligrosas bajo el calor extremo sin que el trabajador pueda cambiar de empleo sin perder su estatus.\n\n\"{{CUSTOM_QUOTE}}\", señaló {{LUPE_SPOKESPERSON}}. \"Las familias campesinas de {{DISTRICT_OR_REGION}} sostienen la mesa de todo el país. No aceptaremos programas de trabajo cautivo; exigimos visas portátiles, salario justo, protección contra el calor y residencia permanente para quienes ya trabajan la tierra.\"\n\nLUPE insta a {{TARGET_REP}} a rechazar {{BILL_OR_ACTION}} y a respaldar enmiendas que protejan la dignidad, el salario y la libertad laboral de nuestra gente.\n\n###",
      "oped_pitch_en": "Headline: {{DISTRICT_OR_REGION}} Deserves Real Workforce Stability, Not a \"Bracero 2.0\" Trap in {{BILL_OR_ACTION}}\nBy {{LUPE_SPOKESPERSON}}\n\nEvery spring before dawn along the rural highways of {{DISTRICT_OR_REGION}}, farmworkers climb into buses and pickups bound for citrus groves, onion fields, melon patches, and packing sheds. Long before air-conditioned offices open, their labor stocks American grocery shelves and keeps regional agriculture alive. Across {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Yet in Washington, lawmakers pushing {{BILL_OR_ACTION}} are once again mistaking worker exploitation for serious workforce policy.\n\nSupporters package {{BILL_OR_ACTION}} as agricultural relief for growers and consumers. Look past the talking points, however, and you uncover a classic \"Bracero 2.0\" trap: tying temporary visas to a single employer, freezing or undercutting Adverse Effect Wage Rates (AEWR), weakening federal housing and transportation oversight, and pairing guestworker expansion with punitive nationwide E-Verify triggers while denying long-serving farmworkers any path to permanent residency.\n\nSouth Texas remembers the original Bracero era—and we see its shadow every week inside our legal clinics and colonia house meetings from Hidalgo to Willacy County. When a worker's lawful presence in the United States belongs exclusively to one contractor, the balance of workplace power collapses completely. Workers who suffer unpaid piece-rate wages, overcrowded labor camps, withheld identity documents, or heat exhaustion under 105-degree summer skies cannot simply walk across the road to a fairer grower. Raising their voice means losing their visa, losing their paycheck, and risking immediate deportation.\n\nThat captive-labor model fails honest agricultural employers too. Law-abiding family farms and packers across {{DISTRICT_OR_REGION}} already struggle against unscrupulous labor contractors who cut corners on overtime, drinking water, and shade. Depressing statutory wage floors under {{BILL_OR_ACTION}} subsidizes the worst middlemen in the supply chain while driving experienced domestic and immigrant harvesters out of agriculture altogether—worsening the very labor shortages lawmakers claim they want to solve.\n\nEven worse, coupling guestworker cuts with mandatory E-Verify without prior legalization threatens sudden workplace disruptions across rural counties that depend on mixed-status families to harvest, pack, and haul perishable crops within tight seasonal windows.\n\nAs {{CUSTOM_QUOTE}}, the practical alternative is neither complicated nor partisan. First, Congress must pair any agricultural visa reform with full multi-employer job portability so authorized workers can leave abusive employers without forfeiting legal status. Second, Congress must protect AEWR wage floors, enforce safe housing and transportation guarantees, establish joint-employer accountability for labor contractors, and pass binding federal heat-illness rest, shade, and hydration protections. Third, lawmakers must honor the people who have anchored American agriculture for decades by enacting an earned pathway to Lawful Permanent Residence—not permanent guestworker servitude.\n\nBorder communities know the difference between genuine economic stability and cheap-labor politics. Growers, grocers, and voters across {{DISTRICT_OR_REGION}} are watching closely how {{TARGET_REP}} responds to {{BILL_OR_ACTION}}. True leadership means standing up to corporate contractor lobbies, demanding portable worker rights and earned residency, and rejecting any \"Bracero 2.0\" rollback that treats the people who feed our nation as disposable.",
      "hill_whip_memo": "MEMORANDUM — CAPITOL HILL WHIP & FLOOR VOTE RECOMMENDATION\nTO: Legislative Director / Immigration & Labor Counsel, Office of {{TARGET_REP}}\nFROM: La Unión del Pueblo Entero (LUPE) Policy & Coalition Desk\nRE: {{BILL_OR_ACTION}} — RECOMMEND: VOTE NO (OR OFFER WORKER-PROTECTION AMENDMENTS)\nDISTRICT CONTEXT ({{DISTRICT_OR_REGION}}): {{KEY_LOCAL_STAT}}\n\nRECOMMENDATION: Oppose {{BILL_OR_ACTION}} in its current form unless amended to preserve AEWR wage floors, establish multi-employer visa portability, prohibit punitive agricultural E-Verify triggers without prior legalization, and protect earned Lawful Permanent Residence for current U.S. farmworkers.\n\nTOP 3 FLOOR / MARKUP POINTS:\n1. Captive Labor Drives Abuse: Single-employer visa ties prevent workers from reporting wage theft or heat hazards.\n2. Wage Suppression Hurts U.S. & Immigrant Workers Alike: Freezing AEWR undercuts local farm pay across {{DISTRICT_OR_REGION}}.\n3. Viable Alternative Exists: Support modified H.R. 3227 CAW portability + H-2A wage/heat guardrails instead of Bracero 2.0 rollbacks.",
      "community_whatsapp_es_en": "🚨 ALERTA URGENTE DE LUPE ({{DISTRICT_OR_REGION}}) | URGENT LUPE ALERT 🚨\n\nES: En el Congreso quieren avanzar {{BILL_OR_ACTION}}, un proyecto tipo \"Bracero 2.0\" que congelaría salarios del campo y dejaría a trabajadores sin libertad de cambiar de patrón. En nuestra región, {{KEY_LOCAL_STAT}}. ¡No queremos trabajo cautivo, queremos visas portátiles y residencia!\n👉 Llama hoy a {{TARGET_REP}} y dile: VOTA NO a los recortes salariales en {{BILL_OR_ACTION}}. Acompáñanos en la junta comunitaria esta semana: lupenet.org\n\nEN: Congress is moving {{BILL_OR_ACTION}}, a \"Bracero 2.0\" bill that cuts farmworker wage protections and ties workers to one employer. In {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Call {{TARGET_REP}} today: VOTE NO unless portable visas and earned residency are included! Info: lupenet.org"
    },
    {
      "id": "mass_enforcement_floor_bill",
      "name": "Responding to Hardline Floor Enforcement / Asylum-Ban / Mandatory-Detention Bills (H.R. 2 / Laken Riley Extensions)",
      "trigger_event": "Floor scheduling, cloture vote, or committee markup of omnibus enforcement bills expanding mandatory detention without conviction, dismantling asylum at the border, or stripping judicial review.",
      "turnaround_sla": "< 90 Minutes from Rules Committee Notice",
      "target_audiences": [
        "House & Senate Floor Whip Teams",
        "Congressional Hispanic Caucus (CHC) & Moderate Border Members",
        "Texas & National Newsrooms",
        "Mixed-Status Colonia Families"
      ],
      "press_release_en": "FOR IMMEDIATE RELEASE\nContact: La Unión del Pueblo Entero (LUPE) Communications | lupenet.org\n\nLUPE Urges {{TARGET_REP}} to Reject Extreme Detention & Asylum-Ban Bill {{BILL_OR_ACTION}} Threatening Families and Local Economies in {{DISTRICT_OR_REGION}}\n\nSAN JUAN, TX — La Unión del Pueblo Entero (LUPE) today called on {{TARGET_REP}} to vote NO on {{BILL_OR_ACTION}}, warning that sweeping mandatory-detention and asylum-elimination provisions repeat the failed enforcement-only playbook that harms border residents while ignoring real solutions.\n\nIn {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Rather than modernizing Ports of Entry or passing legal pathways for long-time taxpayers, {{BILL_OR_ACTION}} expands private detention beds, undermines due process—even on unverified allegations—and pulls local communities deeper into costly enforcement chaos.\n\n\"{{CUSTOM_QUOTE}}\" said {{LUPE_SPOKESPERSON}}. \"Residents of {{DISTRICT_OR_REGION}} want safe neighborhoods, orderly ports, and dignity for working families—not blank checks for private prison corporations and constitutional shortcuts.\"\n\nLUPE urges {{TARGET_REP}} to oppose {{BILL_OR_ACTION}} and champion real border port modernization, Section 249 registry reform, and Dreamer protections.\n\n###",
      "press_release_es": "PARA PUBLICACIÓN INMEDIATA\nContacto: Comunicaciones de La Unión del Pueblo Entero (LUPE) | lupenet.org\n\nLUPE Exige a {{TARGET_REP}} Rechazar la Ley Extrema {{BILL_OR_ACTION}} de Detención Obligatoria que Amenaza a Familias y Economías Locales en {{DISTRICT_OR_REGION}}\n\nSAN JUAN, TX — La Unión del Pueblo Entero (LUPE) llamó hoy a {{TARGET_REP}} a votar NO en contra de {{BILL_OR_ACTION}}, advirtiendo que expandir la detención obligatoria sin debido proceso y cerrar las puertas del asilo solo genera miedo, separaciones familiares y contratos millonarios para prisiones privadas.\n\nEn {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. En lugar de modernizar nuestros puentes internacionales y regularizar a quienes ya aportan a la comunidad, {{BILL_OR_ACTION}} castiga a familias trabajadoras y sobrecarga a nuestros condados y cortes.\n\n\"{{CUSTOM_QUOTE}}\", afirmó {{LUPE_SPOKESPERSON}}. \"En {{DISTRICT_OR_REGION}} conocemos la frontera de verdad: necesitamos orden en los puertos de entrada, respeto a la Constitución y un camino a la residencia para nuestra gente, no más redadas ni jaulas privadas.\"\n\nLUPE pide a {{TARGET_REP}} votar NO a {{BILL_OR_ACTION}} y respaldar soluciones humanas y reales.\n\n###",
      "oped_pitch_en": "Headline: {{DISTRICT_OR_REGION}} Knows {{BILL_OR_ACTION}} Is Enforcement Theater, Not Real Border Governance\nBy {{LUPE_SPOKESPERSON}}\n\nWhenever Washington wants to look tough on cable television, politicians reach for sweeping bills like {{BILL_OR_ACTION}}. From thousands of miles away, mandatory detention expansions, blanket asylum bans, and punitive enforcement mandates sound tidy in a thirty-second ad. Down here in {{DISTRICT_OR_REGION}}, where working families live, attend church, and cross international bridges every morning, we live with the real-world consequences. Across {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}.\n\nProposals modeled on the H.R. 2 and mandatory-detention playbook fail on both constitutional fairness and operational competence. First, they dismantle bedrock due-process protections by expanding mandatory lockups triggered by mere arrests or unverified accusations rather than criminal convictions. In border counties already burdened by strained local dockets, stripping individualized custody review opens the door to prolonged wrongful detention of legal residents and U.S.-citizen lookalikes, racial profiling, and expensive federal civil-rights litigation funded by taxpayers.\n\nSecond, slamming shut lawful asylum processing at official Ports of Entry does not magically stop human movement; it hands cartel smuggling networks a lucrative monopoly between bridges while leaving families stranded in dangerous river corridors and overwhelming county first responders. Worse still, forcing multi-billion-dollar expansions of private detention beds diverts scarce public resources toward for-profit prison contractors whose business model depends on keeping beds filled rather than resolving backlogs fairly.\n\nMeanwhile, the practical border challenges that actually affect {{DISTRICT_OR_REGION}} go starved of attention. Federal data confirms that more than 85% of illicit fentanyl enters through official Land Ports of Entry concealed inside passenger and commercial vehicles. Yet {{BILL_OR_ACTION}} pours billions into detention cages and border walls instead of non-intrusive inspection scanners, staffed customs lanes, cold-chain produce bays, and adequately resourced immigration judges who can clear cases in months rather than years.\n\nJust as damaging, endless enforcement-only bills ignore the long-term immigrant parents, Dreamers, caregivers, and agricultural workers already woven into the fabric of South Texas schools, parishes, and small businesses. Threatening mixed-status households with dragnet detention destabilizes local employers, scares families away from clinics and classrooms, and weakens neighborhood safety.\n\nResidents of border communities reject the false choice between chaos and cruelty. As {{CUSTOM_QUOTE}}, order and human dignity belong together. Real border governance means modernizing and staffing Ports of Entry so legal trade and humanitarian screening move predictably and safely. Real public safety means protecting local community policing trust rather than feeding minor county disputes into federal detention pipelines. And real economic common sense means updating the Section 249 registry cutoff and passing the Dream and Promise Act so longtime neighbors can step fully into lawful permanence.\n\nBorder voters recognize who treats our home as a partisan stage prop and who delivers practical policy. {{TARGET_REP}} faces a defining test on {{BILL_OR_ACTION}}. Voting YES on another extreme detention-and-ban package will not fix a single bridge wait, protect a single colonia drainage ditch, or legalize a single essential worker. Voting NO—and demanding port modernization, due process, and earned legalization—is how {{TARGET_REP}} stands up for {{DISTRICT_OR_REGION}}.",
      "hill_whip_memo": "MEMORANDUM — CAPITOL HILL WHIP & FLOOR VOTE RECOMMENDATION\nTO: Legislative Director, Office of {{TARGET_REP}}\nFROM: La Unión del Pueblo Entero (LUPE) Policy Desk\nRE: {{BILL_OR_ACTION}} — RECOMMEND: VOTE NO ON PASSAGE & RULE\nLOCAL DATA ({{DISTRICT_OR_REGION}}): {{KEY_LOCAL_STAT}}\n\nRECOMMENDATION: Vote NO on {{BILL_OR_ACTION}}. Mandatory detention expansions without criminal conviction, elimination of POE asylum access, and private-detention funding spikes harm border economies and erode constitutional due process.\n\nKEY WHIP ARGUMENTS:\n1. Due Process & Liability: Mandatory detention triggered by arrest/charge rather than conviction invites systemic wrongful detention.\n2. Misallocated Billions: Diverts DHS funds to private detention beds instead of POE fentanyl scanners and customs staffing.\n3. Border Coalition Opposition: Strongly opposed by RGV community, faith, and civil-rights coalitions.",
      "community_whatsapp_es_en": "🛡️ ALERTA DE LUPE EN {{DISTRICT_OR_REGION}} | LUPE COMMUNITY ALERT 🛡️\n\nES: ¡Atención! En el Congreso programaron voto sobre {{BILL_OR_ACTION}}, una ley extrema de detención obligatoria y cierre del asilo. En nuestra área, {{KEY_LOCAL_STAT}}.\n✅ Qué puedes hacer HOY:\n1) Llama a {{TARGET_REP}} y pide VOTO NO en {{BILL_OR_ACTION}}.\n2) Comparte nuestra tarjeta Conoce Tus Derechos: no abras la puerta sin orden firmada por un juez y guarda silencio.\nMás info y clínicas legales: lupenet.org\n\nEN: Urgent vote alert on {{BILL_OR_ACTION}} (mandatory detention / asylum ban). In {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Call {{TARGET_REP}} to demand a NO vote, and share LUPE's Know-Your-Rights reminder with your family: never open the door without a judge-signed warrant. Info: lupenet.org"
    },
    {
      "id": "sensitive_locations_or_287g_raid",
      "name": "Rapid Response to 287(g) Jail Mandates or Enforcement Near Schools, Clinics & Colonias",
      "trigger_event": "County/state expansion of INA § 287(g) (including TX SB 8 implementation or constable/municipal expansion) or confirmed ICE/CBP enforcement activity near schools, FQHCs, churches, or colonias.",
      "turnaround_sla": "< 45 Minutes from Verified Hotline Report",
      "target_audiences": [
        "County Sheriffs, Commissioners Courts & School Superintendents",
        "FQHC Medical Directors & Local Clergy",
        "RGV & Texas Local Broadcast/Print Media",
        "Colonia Families & Rapid-Response Observers"
      ],
      "press_release_en": "FOR IMMEDIATE RELEASE\nContact: La Unión del Pueblo Entero (LUPE) Rapid Response | lupenet.org\n\nLUPE Sounds Alarm Over {{BILL_OR_ACTION}} Impacting Schools, Clinics, and Local Policing Trust in {{DISTRICT_OR_REGION}}\n\nSAN JUAN, TX — La Unión del Pueblo Entero (LUPE) today condemned {{BILL_OR_ACTION}}, calling on {{TARGET_REP}} and local officials across {{DISTRICT_OR_REGION}} to protect sensitive community spaces and reject policies that turn local jails and neighborhood streets into federal immigration traps.\n\nAcross {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. When families fear that dropping children at school, visiting a Community Health Center, or calling 911 after domestic violence could trigger deportation, the entire community becomes less safe and less healthy.\n\n\"{{CUSTOM_QUOTE}}\" said {{LUPE_SPOKESPERSON}}. \"Schools, clinics, churches, and storm shelters must remain sanctuaries of care and learning—and local deputies must focus on violent crime, not carrying out federal deportation quotas under 287(g).\"\n\nLUPE is activating bilingual Know-Your-Rights workshops across {{DISTRICT_OR_REGION}} and urging {{TARGET_REP}} to champion statutory sensitive-locations protections (H.R. 1061 / S. 455) and repeal mandatory 287(g) coercion.\n\n###",
      "press_release_es": "PARA PUBLICACIÓN INMEDIATA\nContacto: Respuesta Rápida de La Unión del Pueblo Entero (LUPE) | lupenet.org\n\nLUPE Exige Proteger Escuelas, Clínicas y Confianza Comunitaria Ante {{BILL_OR_ACTION}} en {{DISTRICT_OR_REGION}}\n\nSAN JUAN, TX — La Unión del Pueblo Entero (LUPE) denunció hoy el grave impacto de {{BILL_OR_ACTION}} en {{DISTRICT_OR_REGION}}, exigiendo a {{TARGET_REP}} y a las autoridades locales defender las zonas sensibles y detener la conversión de policías y cárceles locales en agentes de inmigración.\n\nEn {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Sembrar miedo cerca de escuelas primarias, clínicas comunitarias (FQHC), iglesias o bancos de alimentos provoca que las familias dejen de llevar a sus hijos a consulta médica, falten a clases y teman llamar al 911 en emergencias o casos de violencia doméstica.\n\n\"{{CUSTOM_QUOTE}}\", expresó {{LUPE_SPOKESPERSON}}. \"Nuestras escuelas, clínicas y templos deben ser espacios seguros para toda la comunidad, y los departamentos del alguacil deben enfocarse en la seguridad pública, no en acuerdos 287(g) impuestos desde afuera.\"\n\nLUPE mantiene activas sus brigadas de Conoce Tus Derechos en las colonias de {{DISTRICT_OR_REGION}} y pide a {{TARGET_REP}} respaldar la protección legal de lugares sensibles y frenar la expansión del programa 287(g).\n\n###",
      "oped_pitch_en": "Headline: Keep {{DISTRICT_OR_REGION}} Safe: Keep Immigration Enforcement Out of Schools, Clinics, and Local Policing\nBy {{LUPE_SPOKESPERSON}}\n\nA community thrives when parents can walk their children through elementary school gates without dread, when a mother running a fever can visit a Community Health Center without panic, when families can enter a parish food pantry or hurricane shelter safely, and when a survivor of domestic violence can dial 911 trusting that local officers are there to protect her. Today in {{DISTRICT_OR_REGION}}, {{BILL_OR_ACTION}} threatens every single one of those civic foundations.\n\nAcross {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. For more than a decade, bipartisan federal guidance recognized a basic truth of public health and public safety: immigration enforcement should stay out of sensitive locations. Yet the January 2025 rescission of DHS Protected Areas rules, combined with state 287(g) jail mandates under Texas SB 8 and proposals to pull county constables and municipal police into street-level deportation duty, is erasing the vital boundary between neighborhood public services and federal immigration raids.\n\nWhen enforcement surveillance creeps toward clinic parking lots, school bus stops, church food distributions, or county traffic stops, the harm spreads quickly to every resident—citizen and noncitizen alike. Public school superintendents watch Average Daily Attendance (ADA) dip when frightened parents keep U.S.-citizen children home, draining per-pupil funding from rural classrooms. Pediatricians and Community Health Center (FQHC) directors see missed prenatal checkups, delayed childhood immunizations, and untreated diabetes turn into preventable crises at county hospital emergency rooms—driving up local uncompensated-care costs for everyone.\n\nAt the same time, sheriffs, prosecutors, and family-violence shelter directors across Texas warn that blurring local policing with ICE deportation pipelines destroys hard-won community trust. When a battered spouse or neighborhood witness believes calling a sheriff's deputy could trigger family separation under a 287(g) contract, violent abusers walk free and crime reporting drops. Meanwhile, county commissioners are stuck paying for unfunded jail beds, officer training hours, and civil-rights wrongful-detainer lawsuits forced by Austin mandates rather than local safety priorities.\n\nAs {{CUSTOM_QUOTE}}, the solution requires decisive action at all three levels of government. Locally, school boards, FQHCs, faith institutions, and county offices across {{DISTRICT_OR_REGION}} must post clear private-space boundaries requiring a judge-signed judicial warrant—never an administrative ICE form—before permitting entry into non-public rooms. In Austin, lawmakers must repeal mandatory 287(g) coercion in Texas SB 8 and block any expansion to constables or city police. And in Congress, {{TARGET_REP}} must co-sponsor and pass the Protecting Sensitive Locations Act (H.R. 1061 / S. 455) to write a binding 1,000-foot buffer around schools, clinics, churches, food banks, courthouses, and disaster shelters into permanent federal law.\n\nReal public safety is built on healthy families, full classrooms, and mutual trust between residents and local responders—not fear at the clinic door. {{TARGET_REP}} and local leaders in {{DISTRICT_OR_REGION}} must act immediately to halt {{BILL_OR_ACTION}} and safeguard our community spaces.",
      "hill_whip_memo": "MEMORANDUM — CAPITOL HILL / AUSTIN RAPID RESPONSE BRIEF\nTO: Chief of Staff & Judiciary/Public Safety Staff, Office of {{TARGET_REP}}\nFROM: La Unión del Pueblo Entero (LUPE) Community Defense & Policy Desk\nRE: {{BILL_OR_ACTION}} — URGENT ACTION: PROTECT SENSITIVE LOCATIONS & HALT 287(g) EXPANSION\nLOCAL DATA ({{DISTRICT_OR_REGION}}): {{KEY_LOCAL_STAT}}\n\nACTION REQUESTED: Oppose any expansion of INA § 287(g) or TX SB 8 coercion, and support statutory 1,000-foot Protected Areas guardrails (H.R. 1061 / S. 455 + DHS Appropriations riders).\n\nIMMEDIATE STAKEHOLDER IMPACTS:\n1. Public Health & Education: Chills FQHC clinical visits and public school attendance, hurting local ADA budgets.\n2. Crime Victim Silencing: 287(g) entanglement deters 911 calls and domestic-violence prosecutions.\n3. Unfunded County Mandate: Shifts federal detention overhead and wrongful-detainer liability onto local taxpayers.",
      "community_whatsapp_es_en": "📢 ALERTA COMUNITARIA DE LUPE ({{DISTRICT_OR_REGION}}) — CONOCE TUS DERECHOS 📢\n\nES: Ante reportes relacionados con {{BILL_OR_ACTION}} en {{DISTRICT_OR_REGION}} ({{KEY_LOCAL_STAT}}), recuerda tus derechos:\n1️⃣ Mantén la calma; NO corras ni firmes nada que no entiendas.\n2️⃣ Tienes derecho a guardar silencio y pedir hablar con un abogado.\n3️⃣ En casa o espacios privados, NO abras la puerta a menos que muestren una orden JUDICIAL firmada por un juez (las formas administrativas de ICE no dan permiso de entrar).\n4️⃣ Graba desde una distancia segura sin interferir. Reporta incidentes y asiste a nuestra junta: lupenet.org\n\nEN: Regarding {{BILL_OR_ACTION}} in {{DISTRICT_OR_REGION}} ({{KEY_LOCAL_STAT}}): Stay calm, assert your right to remain silent, never sign papers you don't understand, and do NOT open your door without a judge-signed judicial warrant. Updates & legal clinic info: lupenet.org"
    },
    {
      "id": "proactive_champion_bill_drop",
      "name": "Amplifying Offensive Legalization Bills (Dream & Promise, Section 249 Registry, Farm Workforce w/ Worker Amendments)",
      "trigger_event": "Introduction, reintroduction, or bipartisan co-sponsorship milestone for H.R. 1589 / S. 3348 (Dream & Promise), Section 249 Registry update, or worker-amended Farm Workforce legislation.",
      "turnaround_sla": "< 3 Hours from Bill Introduction",
      "target_audiences": [
        "Bipartisan Border & Swing-District Members of Congress",
        "National & Regional Coalition Partners",
        "Business, Faith & Higher-Ed Endorsers",
        "DACA, TPS, Farmworker & Mixed-Status Members"
      ],
      "press_release_en": "FOR IMMEDIATE RELEASE\nContact: La Unión del Pueblo Entero (LUPE) Communications | lupenet.org\n\nLUPE Applauds Introduction of {{BILL_OR_ACTION}}, Calls on {{TARGET_REP}} to Deliver Earned Legalization for {{DISTRICT_OR_REGION}} Families\n\nSAN JUAN, TX — La Unión del Pueblo Entero (LUPE) today celebrated the introduction of {{BILL_OR_ACTION}}, urging {{TARGET_REP}} and lawmakers on both sides of the aisle to advance common-sense permanent protections for Dreamers, farmworkers, TPS holders, and long-term immigrant neighbors.\n\nIn {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. These residents are teachers, nurses, agricultural harvesters, small-business owners, and parents of U.S.-citizen children who have contributed to our communities for years and deserve certainty—not endless court battles.\n\n\"{{CUSTOM_QUOTE}}\" said {{LUPE_SPOKESPERSON}}. \"Passing {{BILL_OR_ACTION}} is both moral leadership and smart economics for {{DISTRICT_OR_REGION}}. It keeps families together, strengthens our local workforce, and rewards years of hard work with a fair pathway to citizenship.\"\n\nLUPE calls on {{TARGET_REP}} to immediately co-sponsor {{BILL_OR_ACTION}}, demand a clean Judiciary markup, and reject poison-pill enforcement riders.\n\n###",
      "press_release_es": "PARA PUBLICACIÓN INMEDIATA\nContacto: Comunicaciones de La Unión del Pueblo Entero (LUPE) | lupenet.org\n\nLUPE Celebra Presentación de {{BILL_OR_ACTION}} y Llama a {{TARGET_REP}} a Impulsar la Legalización Permanente en {{DISTRICT_OR_REGION}}\n\nSAN JUAN, TX — La Unión del Pueblo Entero (LUPE) respaldó hoy con fuerza la presentación de {{BILL_OR_ACTION}}, haciendo un llamado urgente a {{TARGET_REP}} y al Congreso para garantizar un camino justo hacia la residencia y la ciudadanía para Dreamers, trabajadores agrícolas, titulares de TPS y familias con años de arraigo.\n\nEn {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Se trata de jóvenes estudiantes, trabajadoras de la salud, campesinos, emprendedores y madres y padres de hijos ciudadanos que sostienen diariamente nuestra economía regional.\n\n\"{{CUSTOM_QUOTE}}\", destacó {{LUPE_SPOKESPERSON}}. \"Aprobar {{BILL_OR_ACTION}} es justicia para nuestras familias y estabilidad para todo {{DISTRICT_OR_REGION}}. Nuestra comunidad merece vivir sin miedo y aportar plenamente al futuro de este país.\"\n\nLUPE invita a {{TARGET_REP}} a sumarse como copatrocinador de {{BILL_OR_ACTION}} y defender un proyecto limpio y sin enmiendas punitivas.\n\n###",
      "oped_pitch_en": "Headline: It's Time for {{TARGET_REP}} to Deliver on {{BILL_OR_ACTION}} for {{DISTRICT_OR_REGION}}\nBy {{LUPE_SPOKESPERSON}}\n\nAsk almost any family, small-business owner, school principal, or pastor in {{DISTRICT_OR_REGION}} what they want most from Congress on immigration, and you will hear a remarkably practical answer: protect the neighbors who are already building our communities. Across {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. That is why the advancement of {{BILL_OR_ACTION}} represents a vital opening for real leadership—if Congress finally summons the political courage to pass clean, permanent legalization.\n\nFor more than a decade, Dreamers, Temporary Protected Status (TPS) holders, agricultural harvesters, and long-settled immigrant parents have lived in exhausting legal limbo. Every two years they pay steep renewal fees, undergo background checks, and watch federal court rulings threaten their ability to keep teaching in South Texas classrooms, caring for elderly patients in local clinics, or running family businesses that employ neighbors. Meanwhile, parents who have lived and paid property and payroll taxes in our colonias for twenty years still have zero functional legal pathway because Congress has not updated the Section 249 Registry date since 1972.\n\nCongressional inaction is not neutral; it imposes a heavy price on the entire regional economy. Every delayed or revoked work permit leaves skilled positions unfilled in healthcare, construction, and education, weakens municipal and school tax bases, and inflicts daily trauma on hundreds of thousands of U.S.-citizen children growing up afraid that a traffic stop could tear their parent away.\n\n{{BILL_OR_ACTION}} replaces permanent limbo with an orderly, earned path forward. Applicants pass strict criminal and national-security background checks, prove years of continuous residence, educational attainment, military service, or essential labor, pay required filing fees, and earn the opportunity to adjust to Lawful Permanent Residence and eventually U.S. citizenship. Targeted, clean solutions—including the American Dream and Promise Act (H.R. 1589 / S. 3348), updating the Section 249 Registry to a rolling seven-year residence cutoff, and worker-protective agricultural legalization—consistently command broad support from voters, faith leaders, rural hospitals, and regional chambers of commerce across party lines. Independent economic modeling also shows earned legalization expands regional GDP, lifts household earnings, and strengthens Social Security and municipal revenues.\n\nAs {{CUSTOM_QUOTE}}, voters in {{DISTRICT_OR_REGION}} are exhausted by watching Congress treat working families as bargaining chips for ever-harsher border enforcement demands. Attaching poison-pill nationwide E-Verify mandates, unpayable restitution fines, or permanent second-class permits with no path to citizenship betrays both basic American fairness and the economic needs of border communities.\n\n{{TARGET_REP}} now has an unmistakable opportunity to stand with {{DISTRICT_OR_REGION}} families, educators, growers, and faith congregations by co-sponsoring {{BILL_OR_ACTION}}, demanding a clean Judiciary markup, and rejecting enforcement poison pills. Our neighbors have waited decades for federal law to match their lifelong commitment to this country. Passing {{BILL_OR_ACTION}} is both right and long overdue.",
      "hill_whip_memo": "MEMORANDUM — CAPITOL HILL CO-SPONSORSHIP & CLEAN FLOOR VEHICLE MEMO\nTO: Legislative Director, Office of {{TARGET_REP}}\nFROM: La Unión del Pueblo Entero (LUPE) Policy Desk\nRE: {{BILL_OR_ACTION}} — RECOMMEND: ORIGINAL / PRIORITY CO-SPONSOR & VOTE YES\nDISTRICT IMPACT ({{DISTRICT_OR_REGION}}): {{KEY_LOCAL_STAT}}\n\nRECOMMENDATION: Co-sponsor {{BILL_OR_ACTION}} immediately and support advancement as a clean legislative vehicle free of mandatory E-Verify, no-citizenship caps, or enforcement poison pills.\n\nKEY DISTRICT REASONS TO BACK:\n1. Workforce & Healthcare Retention: Stabilizes Dreamers, TPS holders, and essential workers in local schools, clinics, and agriculture.\n2. Fiscal & Tax Gain: Legalization increases regional GDP, homeownership, and payroll/sales tax collections across {{DISTRICT_OR_REGION}}.\n3. Strong Local Coalition: Broadly supported by LUPE members, faith leaders, educators, and regional employers.",
      "community_whatsapp_es_en": "🌟 ¡BUENAS NOTICIAS Y ACCIÓN EN {{DISTRICT_OR_REGION}}! | PROACTIVE ACTION ALERT 🌟\n\nES: ¡Se presentó {{BILL_OR_ACTION}} en el Congreso para abrir camino a la residencia permanente! En {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}.\n📞 Ayúdanos hoy: llama a la oficina de {{TARGET_REP}} y pídele que sea copatrocinador de {{BILL_OR_ACTION}} y defienda una ley limpia para Dreamers, trabajadores y familias. Súmate a nuestras llamadas y viajes de incidencia: lupenet.org\n\nEN: {{BILL_OR_ACTION}} has been introduced to deliver earned legalization! In {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Call {{TARGET_REP}} today and ask them to co-sponsor {{BILL_OR_ACTION}} and fight for a clean vote. Join LUPE's campaign: lupenet.org"
    },
    {
      "id": "dhs_or_ols_budget_markup",
      "name": "Rapid Response for DHS Appropriations or Texas GAA Operation Lone Star Budget Markups",
      "trigger_event": "Release of House/Senate Appropriations DHS bill text, CR rider negotiations, or Texas 90R GAA Senate Finance / House Appropriations Operation Lone Star vs. Colonia budget markup.",
      "turnaround_sla": "< 2 Hours from Committee Draft Release",
      "target_audiences": [
        "House & Senate Appropriations Committee Members",
        "Texas House Appropriations & Senate Finance Committees",
        "Statewide Budget & Fiscal Policy Coalitions",
        "Border County Commissioners & Colonia Leaders"
      ],
      "press_release_en": "FOR IMMEDIATE RELEASE\nContact: La Unión del Pueblo Entero (LUPE) Budget & Policy Desk | lupenet.org\n\nLUPE Challenges Wasteful Border Security Spending in {{BILL_OR_ACTION}}, Demands {{TARGET_REP}} Invest in {{DISTRICT_OR_REGION}} Colonia Drainage, Lighting, and Clinics\n\nSAN JUAN, TX — Following the release of {{BILL_OR_ACTION}}, La Unión del Pueblo Entero (LUPE) urged {{TARGET_REP}} to halt blank-check expansions of border militarization and private detention contracts and redirect public dollars toward urgent infrastructure needs in {{DISTRICT_OR_REGION}}.\n\nIn {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Yet {{BILL_OR_ACTION}} continues pouring billions into Operation Lone Star deployments, river barriers, and private detention beds while unincorporated colonias still wait for basic stormwater drainage, streetlights, clean water hookups, and rural healthcare funding.\n\n\"{{CUSTOM_QUOTE}}\" said {{LUPE_SPOKESPERSON}}. \"Budgets are moral documents. Taxpayers in {{DISTRICT_OR_REGION}} deserve flood-safe streets and lighted bus stops—not more no-bid security contracts.\"\n\nLUPE calls on {{TARGET_REP}} to file and back budget riders reallocating unobligated border-security funds to TWDB colonia drainage/water grants, Luz Para Todos streetlighting, CDBG colonia set-asides, and Community Health Centers.\n\n###",
      "press_release_es": "PARA PUBLICACIÓN INMEDIATA\nContacto: Mesa de Presupuesto y Políticas de LUPE | lupenet.org\n\nLUPE Cuestiona Gasto Excesivo en Militarización Dentro de {{BILL_OR_ACTION}} y Exige a {{TARGET_REP}} Invertir en Drenaje, Alumbrado y Clínicas en {{DISTRICT_OR_REGION}}\n\nSAN JUAN, TX — Ante el avance presupuestal de {{BILL_OR_ACTION}}, La Unión del Pueblo Entero (LUPE) exhortó a {{TARGET_REP}} a frenar los cheques en blanco para la militarización fronteriza y camas de detención privadas, y redirigir los recursos públicos hacia la infraestructura básica de {{DISTRICT_OR_REGION}}.\n\nEn {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Resulta inaceptable que {{BILL_OR_ACTION}} siga asignando miles de millones a operativos como Operation Lone Star, alambre de púas y detención privada mientras miles de familias en colonias viven sin drenaje pluvial, sin alumbrado público ni acceso adecuado a clínicas rurales.\n\n\"{{CUSTOM_QUOTE}}\", señaló {{LUPE_SPOKESPERSON}}. \"El presupuesto público debe reflejar las necesidades reales del pueblo. Las familias de {{DISTRICT_OR_REGION}} necesitan calles iluminadas y protección contra inundaciones, no más contratos militares sin resultados.\"\n\nLUPE pide a {{TARGET_REP}} impulsar enmiendas presupuestales que destinen fondos a drenaje, agua potable, alumbrado *Luz Para Todos* y salud comunitaria.\n\n###",
      "oped_pitch_en": "Headline: In {{BILL_OR_ACTION}}, {{TARGET_REP}} Must Choose Colonia Infrastructure Over Endless Border Militarization\nBy {{LUPE_SPOKESPERSON}}\n\nEvery budget cycle in Austin and Washington reveals what lawmakers truly value once the cameras leave the committee room. With {{BILL_OR_ACTION}} now under active markup, taxpayers across {{DISTRICT_OR_REGION}} confront a glaring mismatch between billions poured into performative border militarization and pennies spared for the roads, drainage ditches, streetlights, clean water lines, and clinics our families rely on every single day.\n\nAcross {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. After heavy Gulf rains, school buses still navigate flooded, unpaved roads in unincorporated colonias from Hidalgo to Cameron, Starr, and Willacy counties while drainage districts wait years for affordable match-free capital. Before sunrise, children still wait at pitch-black intersections because border counties lack sustainable streetlighting resources. Rural clinics and Community Health Centers (FQHCs) continue fighting biennial funding cliffs just to keep primary-care, maternal, and pediatric exam rooms staffed for working-class families.\n\nMeanwhile, Texas has already sunk more than $11 billion into Operation Lone Star—including over $3.3 billion in the 2026–2027 biennium alone—while federal DHS appropriations keep inflating private detention-bed quotas and river-barrier contracts. State audits, local officials, and riverfront residents alike have witnessed what those outlays buy: miles of concertina wire along public parks, costly no-bid vendor contracts, disrupted floodplains, and zero permanent investment in the civilian infrastructure that actually makes border neighborhoods safe and prosperous.\n\nWhen legislators advance {{BILL_OR_ACTION}} without strict accountability guardrails and reallocation riders, they are not strengthening real border governance or public safety; they are underwriting private prison corporations, inflated no-bid logistics vendors, and perpetual emergency deployments while leaving working-class border taxpayers holding an empty bag.\n\nAs {{CUSTOM_QUOTE}}, fiscal discipline and community dignity point directly toward the same set of solutions. In the 90th Texas Legislature, budget writers must audit and wind down wasteful Operation Lone Star contracts and attach General Appropriations Act riders transferring unobligated and federally reimbursed border funds into 0%-match-waived Texas Water Development Board Economically Distressed Areas Program (EDAP) and Flood Infrastructure Fund (FIF) drainage grants, alongside county *Luz Para Todos* colonia streetlighting. In the 120th Congress, appropriators must cap ICE detention beds, mandate CBP/ICE body-worn cameras (H.R. 11080), bar enforcement raids at sensitive locations, modernize Land Ports of Entry, protect the 10% HUD CDBG Colonia Set-Aside (raising the MSA ceiling to 2 million residents), and lock in multi-year Community Health Center funding.\n\nWorking families in {{DISTRICT_OR_REGION}} pay their full share of local sales, property, and federal payroll taxes every week—and they deserve tangible returns in neighborhood safety and public health. {{TARGET_REP}} must step up during this markup on {{BILL_OR_ACTION}} and insist that public dollars return home as flood-safe streets, lighted school bus stops, modernized commercial bridges, and accessible healthcare—not another cycle of barbed wire and private detention cages.",
      "hill_whip_memo": "MEMORANDUM — APPROPRIATIONS MARKUP & BUDGET RIDER BRIEF\nTO: Appropriations / Finance Associate, Office of {{TARGET_REP}}\nFROM: La Unión del Pueblo Entero (LUPE) Budget & Colonia Infrastructure Desk\nRE: {{BILL_OR_ACTION}} — RECOMMEND: OFFER REALLOCATION & ACCOUNTABILITY RIDERS\nLOCAL DATA ({{DISTRICT_OR_REGION}}): {{KEY_LOCAL_STAT}}\n\nRECOMMENDATION: Reject detention-bed / OLS funding increases in {{BILL_OR_ACTION}}; file committee riders capping enforcement outlays and directing capital to colonia water/drainage, streetlighting, POEs, and FQHCs.\n\nPRIORITY RIDER PACKAGE:\n1. DHS / Federal: Cap ICE detention beds; fund CBP NII port scanners & H.R. 11080 BWC accountability; ban sensitive-location raids; protect 10% CDBG Colonia Set-Aside.\n2. Texas GAA (90R): Redirect unobligated/reimbursed OLS funds to TWDB EDAP/FIF 0%-match colonia drainage & county streetlight grants.\n3. Healthcare Guardrail: Protect multi-year Community Health Center (FQHC) funding and Medicaid rural hospital access.",
      "community_whatsapp_es_en": "💰 ALERTA DE PRESUPUESTO EN {{DISTRICT_OR_REGION}} | BUDGET ACTION ALERT 💰\n\nES: Se discute {{BILL_OR_ACTION}} y quieren dar miles de millones más para detención y militarización en lugar de drenaje, alumbrado y clínicas en nuestras colonias ({{KEY_LOCAL_STAT}}).\n📣 Escribe o llama hoy a {{TARGET_REP}}: ¡Menos alambre y más luces, drenaje y salud para {{DISTRICT_OR_REGION}}! Organízate con LUPE: lupenet.org\n\nEN: {{BILL_OR_ACTION}} budget markup is live! In {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Tell {{TARGET_REP}} to stop funding endless detention/OLS deployments and redirect money to colonia drainage, streetlights, and clinics! Join us: lupenet.org"
    },
    {
      "id": "border_wall_land_and_park_seizure",
      "name": "Opposing Border Wall Waivers, Eminent Domain & Riverfront Park Closures (TX HB 111 / Federal Waiver Repeal)",
      "trigger_event": "New DHS border wall waiver notice in Federal Register, federal/state eminent-domain condemnation filings in South Texas, or threats to Texas HB 111 / SB 273 state-park protections.",
      "turnaround_sla": "< 2 Hours from Federal Register Waiver or Condemnation Filing",
      "target_audiences": [
        "Texas House/Senate Natural Resources & Land Committees",
        "Congressional Homeland Security & Oversight Committees",
        "Riverfront Landowners, Environmental & Floodplain Coalitions",
        "RGV Local Officials & Press"
      ],
      "press_release_en": "FOR IMMEDIATE RELEASE\nContact: La Unión del Pueblo Entero (LUPE) Land, Water & Border Justice Desk | lupenet.org\n\nLUPE Condemns Riverfront Seizures & Environmental Waivers Under {{BILL_OR_ACTION}}, Calls on {{TARGET_REP}} to Protect {{DISTRICT_OR_REGION}} Land, Parks, and Floodplains\n\nSAN JUAN, TX — La Unión del Pueblo Entero (LUPE) today condemned {{BILL_OR_ACTION}}, warning that border wall construction, eminent-domain land grabs, and sweeping legal waivers threaten family homes, flood safety, and irreplaceable public parks across {{DISTRICT_OR_REGION}}.\n\nIn {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Building rigid steel walls inside the Rio Grande floodplain—and waiving dozens of clean-water, endangered-species, and historic-preservation laws—acts as a dam during tropical storms, pushing floodwaters back onto nearby neighborhoods and colonias while cutting off public access to parks like Bentsen-Rio Grande Valley and Estero Llano Grande.\n\n\"{{CUSTOM_QUOTE}}\" said {{LUPE_SPOKESPERSON}}. \"South Texans should never have their ancestral land seized or their neighborhoods flooded for a political wall. We urge {{TARGET_REP}} to back state park protections like TX HB 111, repeal DHS wall waivers, and invest in Ports of Entry and flood mitigation instead.\"\n\n###",
      "press_release_es": "PARA PUBLICACIÓN INMEDIATA\nContacto: Mesa de Tierra, Agua y Justicia Fronteriza de LUPE | lupenet.org\n\nLUPE Condena Expropiaciones y Exenciones Ambientales de {{BILL_OR_ACTION}} y Exige a {{TARGET_REP}} Proteger Tierras, Parques y Zonas de Inundación en {{DISTRICT_OR_REGION}}\n\nSAN JUAN, TX — La Unión del Pueblo Entero (LUPE) rechazó hoy {{BILL_OR_ACTION}}, denunciando que la construcción de muros fronterizos, las expropiaciones por dominio eminente y la suspensión de leyes ambientales ponen en grave peligro a familias, parques estatales y colonias vulnerables a inundaciones en {{DISTRICT_OR_REGION}}.\n\nEn {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Levantar muros en la planicie de inundación del Río Bravo bloquea el flujo natural del agua en temporada de tormentas, desvía inundaciones hacia comunidades trabajadoras y destruye tesoros comunitarios como el Parque Estatal Bentsen y Estero Llano Grande.\n\n\"{{CUSTOM_QUOTE}}\", declaró {{LUPE_SPOKESPERSON}}. \"No permitiremos que nos quiten la tierra ni que inunden nuestras colonias por un muro político. Exigimos a {{TARGET_REP}} defender leyes como HB 111, derogar las exenciones de DHS e invertir en drenaje y puertos de entrada.\"\n\n###",
      "oped_pitch_en": "Headline: Don't Flood {{DISTRICT_OR_REGION}} or Seize Family Land for {{BILL_OR_ACTION}}\nBy {{LUPE_SPOKESPERSON}}\n\nFor families who live along the Rio Grande, a border wall is never just an abstract line on a distant briefing slide. Here in {{DISTRICT_OR_REGION}}, a wall means bulldozers clearing riverside wildlife corridors, government attorneys serving eminent-domain condemnation notices on multi-generational family homesteads and small farms, and massive steel bollards anchored directly across the natural floodway of a subtropical river. Today, {{BILL_OR_ACTION}} threatens to inflict that damage across South Texas all over again.\n\nAcross {{DISTRICT_OR_REGION}}, {{KEY_LOCAL_STAT}}. Anyone who survived the devastating Valley floods of recent hurricane seasons understands basic river hydraulics: when tropical-storm rains swell the Rio Grande and regional resacas, floodwaters need room to spread and drain safely. Concrete barrier bases and thirty-foot steel walls bolted into the floodplain trap branches and debris, acting like a leaky dam that forces stormwaters backward into nearby subdivisions, irrigation canals, and low-lying colonias.\n\nTo force these projects past local flood engineers and property owners, federal officials routinely invoke Section 102(c) of the REAL ID Act—an extraordinary waiver power that suspends dozens of bedrock protections overnight, including the Clean Water Act, the National Environmental Policy Act, the Endangered Species Act, and safeguards for historic family cemeteries and cultural sites. Worse still, state-level barrier pushes have targeted irreplaceable public greenspaces like Bentsen-Rio Grande Valley State Park and Estero Llano Grande—threatening world-renowned ecotourism assets and some of the only shaded parks available to working Valley families.\n\nNor do riverfront walls achieve their stated security purpose. Federal enforcement statistics consistently confirm that more than 85% of illicit fentanyl enters through official paved Ports of Entry concealed inside passenger and commercial vehicles, not across state parks or wildlife refuges. Tearing apart private family farms and public riverfront parks does nothing to speed up bridge commerce, expand cold-chain agricultural inspection bays, or screen incoming commercial freight—where non-intrusive inspection scanners and customs staffing actually stop contraband.\n\nAs {{CUSTOM_QUOTE}}, defending our land, water, and public parks requires coordinated action in both Austin and Washington. In the 90th Texas Legislature, lawmakers must pass HB 111 and SB 273 into law to permanently prohibit the installation or construction of border security walls and barriers on Texas state park property. In the 120th Congress, {{TARGET_REP}} must co-sponsor legislation repealing DHS's REAL ID Act § 102(c) environmental waiver authority, halt new eminent-domain wall appropriations, and redirect infrastructure capital into floodplain drainage restoration and non-intrusive Port-of-Entry scanning technology.\n\nThe Rio Grande Valley is our home—a thriving region of working families, farmers, small businesses, and vibrant neighborhoods—not an empty map margin to be walled off, condemned, and flooded. {{TARGET_REP}} must stand squarely with {{DISTRICT_OR_REGION}} landowners, drainage districts, conservationists, and colonia families—reject {{BILL_OR_ACTION}}, pass state park protections, and keep our riverfront free.",
      "hill_whip_memo": "MEMORANDUM — LAND, FLOODPLAIN & BORDER INFRASTRUCTURE BRIEF\nTO: Legislative Director, Office of {{TARGET_REP}}\nFROM: La Unión del Pueblo Entero (LUPE) Border & Floodplain Coalition\nRE: {{BILL_OR_ACTION}} — OPPOSE WALL WAIVERS & CONDEMNATION; BACK TX HB 111 / SB 273 & WAIVER REPEAL\nLOCAL DATA ({{DISTRICT_OR_REGION}}): {{KEY_LOCAL_STAT}}\n\nRECOMMENDATION: Oppose wall construction funding and Federal Register environmental waivers under {{BILL_OR_ACTION}}; co-sponsor REAL ID § 102(c) waiver repeal and back TX 90R HB 111 / SB 273 (State Park Protection).\n\nCRITICAL CONCERNS:\n1. Flood Risk & Colonia Liability: Bollard barriers trap debris in Rio Grande floodways, endangering downstream homes.\n2. Private Property & Public Parks: Protects generational Texas landowners from eminent domain and preserves RGV state parks.\n3. Smarter Security: Redirects funds to Port-of-Entry NII contraband scanners where >85% of fentanyl enters.",
      "community_whatsapp_es_en": "🌳⚠️ ALERTA POR TIERRA, PARQUES Y COLONIAS ({{DISTRICT_OR_REGION}}) ⚠️🌳\n\nES: ¡Peligro de muro y expropiación! Con {{BILL_OR_ACTION}} amenazan tierras familiares, parques y zonas de inundación ({{KEY_LOCAL_STAT}}).\n📲 Llama a {{TARGET_REP}} HOY: ¡NO al muro ni a las expropiaciones! Apoya HB 111 / SB 273 para proteger nuestros parques y derogar exenciones ambientales. Únete a la defensa comunitaria: lupenet.org\n\nEN: Border wall / eminent-domain alert in {{DISTRICT_OR_REGION}} ({{KEY_LOCAL_STAT}})! Tell {{TARGET_REP}}: NO border wall waivers or land seizures under {{BILL_OR_ACTION}}—protect our parks (HB 111 / SB 273) and floodplains! Join LUPE: lupenet.org"
    }
  ],
  "calendar_2027": [
    {
      "month": "Jan 2027",
      "date_window": "Jan 3, 2027",
      "venue": "D.C. 120th Congress",
      "event_title": "120th U.S. Congress Convenes — Anchor Reintroductions",
      "immigration_stakes": "All un-enacted 119th Congress bills expire sine die; opening-week bill numbers determine early committee momentum for Dream & Promise (H.R. 1589 successor), Section 249 Registry, Protecting Sensitive Locations (H.R. 1061), and DHS BWC Accountability (H.R. 11080) vs. hardline H.R. 2 / mandatory-detention reintroductions.",
      "lupe_and_coalition_action": "Deliver joint LUPE + national coalition reintroduction memos to TX-15, TX-28, TX-34, and CHC Whip leads; lock in Day-1 original co-sponsorships."
    },
    {
      "month": "Jan 2027",
      "date_window": "Jan 12, 2027",
      "venue": "Austin 90R",
      "event_title": "90th Texas Legislature (90R) Opening Day",
      "immigration_stakes": "State lawmakers convene for the 140-day regular session; early battle lines form around protecting TX HB 111 / SB 273 (State Park Wall Ban), repealing/containing SB 8 287(g) mandates, heat safety (HB 151), and challenging Operation Lone Star baseline funding in the draft GAA.",
      "lupe_and_coalition_action": "Activate Austin legislative desk, publish LUPE 90R Colonia & Immigrant Rights Scorecard criteria, and launch bilingual RGV bill-watch briefings."
    },
    {
      "month": "Feb 2027",
      "date_window": "Feb 1–26, 2027",
      "venue": "D.C. 120th Congress",
      "event_title": "House/Senate Committee Assignments & FY28 Appropriations Portal Opens",
      "immigration_stakes": "Judiciary, Homeland Security, Agriculture, and Appropriations subcommittees finalize rosters; Members open Community Project Funding (CPF/CDS) and programmatic rider portals covering LPOEs, CDBG Colonias (Sec. 916), FQHCs, and DHS oversight.",
      "lupe_and_coalition_action": "Submit LUPE FY28 DHS/THUD/Labor-HHS appropriations rider requests and deploy Rapid-Response Kit #5 if DHS detention-bed hikes surface early."
    },
    {
      "month": "Mar 2027",
      "date_window": "Mar 12, 2027",
      "venue": "Austin 90R",
      "event_title": "Texas 90R Day-60 Unrestricted Bill Filing Cutoff",
      "immigration_stakes": "Final day to file non-local Texas bills without a 4/5 floor suspension; reveals every anti-immigrant preemption, 287(g) expansion, driver-license restriction, or OLS supplemental threat—alongside defensive and proactive colonia bills.",
      "lupe_and_coalition_action": "Run full 90R bill-filing audit within 24 hours; trigger Rapid-Response Kits #3 and #6 for any constable/municipal 287(g) or border-barrier filings."
    },
    {
      "month": "Mar 2027",
      "date_window": "Mar 22–Apr 2, 2027",
      "venue": "RGV In-District",
      "event_title": "Spring Congressional Recess — Colonia & Port-of-Entry Oversight Tours",
      "immigration_stakes": "Representatives return home before spring committee markups; critical window to put Members face-to-face with RGV farmworkers, mixed-status families, bridge traffic bottlenecks, and floodplain wall hazards.",
      "lupe_and_coalition_action": "Host in-district bilingual town halls, bridge/POE briefings with customs brokers, and junta casera constituent delegations for TX-15, TX-28, and TX-34."
    },
    {
      "month": "Apr 2027",
      "date_window": "Apr 1–30, 2027",
      "venue": "Austin 90R",
      "event_title": "Texas GAA (HB 1 / SB 1) Committee Markup & Operation Lone Star Fight",
      "immigration_stakes": "Senate Finance and House Appropriations finalize biennial budget drafts and Article IX riders; billions in OLS border security funds compete directly against TWDB EDAP/FIF colonia drainage waivers, streetlights, and rural health.",
      "lupe_and_coalition_action": "Mobilize RGV colonia delegations to Austin committee hearings with 2-minute bilingual witness cards and GAA reallocation rider packets."
    },
    {
      "month": "May 2027",
      "date_window": "May 1–31, 2027",
      "venue": "Austin 90R",
      "event_title": "90R Floor Deadlines, Conference Committee & Sine Die (May 31, 2027)",
      "immigration_stakes": "High-speed House/Senate floor calendar deadlines and midnight amendments frequently carry surprise immigration enforcement, local preemption, or border-infrastructure riders before the May 31 constitutional adjournment.",
      "lupe_and_coalition_action": "Operate 24/7 floor-amendment war room with Texas Immigration & Colonia Table allies; deploy <2-hour whip alerts on defensive floor amendments and HB 111 / SB 273 final passage."
    },
    {
      "month": "Jun 2027",
      "date_window": "Jun 1–20, 2027",
      "venue": "Austin 90R",
      "event_title": "Texas Post-Session Veto Window (June 20) & Special Session Watch",
      "immigration_stakes": "Governor has 20 days post-sine die to sign, veto, or line-item veto GAA provisions, and may call special legislative sessions targeting border enforcement or local county authority.",
      "lupe_and_coalition_action": "Issue line-item veto defense memos protecting colonia infrastructure and HB 111; hold rapid-response legal briefings on any newly signed state laws."
    },
    {
      "month": "Jun 2027",
      "date_window": "Jun 14–30, 2027",
      "venue": "D.C. 120th Congress",
      "event_title": "House & Senate Appropriations Full Committee DHS/THUD Markups",
      "immigration_stakes": "Subcommittee and full-committee markups set FY28 funding ceilings for ICE detention beds, CBP LPOE scanners, body-worn cameras, sensitive-locations riders, Community Health Centers, and HUD 10% CDBG Colonia Set-Aside.",
      "lupe_and_coalition_action": "Deliver Hill Whip Memos (Kit #5) to appropriators and border members; coordinate joint op-ed drops with national partners in D.C. and Texas press."
    },
    {
      "month": "Jul 2027",
      "date_window": "Jul 12–30, 2027",
      "venue": "D.C. 120th Congress",
      "event_title": "Pre-August Floor Push on Farm Bill, Labor/Guestworker & Judiciary Bills",
      "immigration_stakes": "Leadership frequently schedules messaging floor votes or Farm Bill labor riders ahead of August recess—prime danger window for Bracero 2.0 AEWR cuts (Kit #1) or Laken Riley / H.R. 2 floor extensions (Kit #2).",
      "lupe_and_coalition_action": "Run pre-recess D.C. fly-in with RGV farmworkers and Dreamers; trigger instant floor-whip memos opposing Bracero 2.0 and mandatory detention while pushing H.R. 1589 & Sec. 249."
    },
    {
      "month": "Aug 2027",
      "date_window": "Aug 2–Sep 3, 2027",
      "venue": "RGV In-District",
      "event_title": "August Congressional Work Period — Heat Safety, Clinics & Town Halls",
      "immigration_stakes": "Peak South Texas 100°F+ harvest heat intersects with OSHA 29 CFR § 1910.148 rulemaking pressure, back-to-school sensitive-locations anxiety, and pre-September appropriations accountability.",
      "lupe_and_coalition_action": "Convene bilingual town halls in Hidalgo, Cameron, Starr, and Willacy counties; present Member report cards; run school/FQHC Know-Your-Rights boundary audits."
    },
    {
      "month": "Sep 2027",
      "date_window": "Sep 7–30, 2027",
      "venue": "D.C. 120th Congress",
      "event_title": "FY28 Federal Appropriations & Sept. 30 Continuing Resolution Showdown",
      "immigration_stakes": "High-stakes government-funding negotiations create intense pressure to trade DHS enforcement concessions, wall waivers, or asylum restrictions inside must-pass CR or minibus packages.",
      "lupe_and_coalition_action": "Hold daily coalition whip calls with FIRM Action, NILC, and UnidosUS; deploy <90-minute rapid-response alerts opposing enforcement riders in CR negotiations."
    },
    {
      "month": "Oct 2027",
      "date_window": "Oct 12–22, 2027",
      "venue": "National Coalition",
      "event_title": "National Coalition Fall Week of Action & County 287(g) / Budget Audits",
      "immigration_stakes": "New Texas county fiscal years begin Oct. 1 while federal CR/omnibus negotiations continue; critical checkpoint to audit TX SB 8 287(g) contracts, county sheriff budgets, and municipal ID rollouts.",
      "lupe_and_coalition_action": "Publish joint county-by-county 287(g) fiscal/safety audit with RAICES, TCRP, and BNHR; submit local budget accountability briefs to county commissioners courts."
    },
    {
      "month": "Nov 2027",
      "date_window": "Nov 2–19, 2027",
      "venue": "RGV In-District",
      "event_title": "Texas Constitutional Election & Off-Year Civic Mobilization",
      "immigration_stakes": "November 2027 Texas constitutional amendment and local municipal/school-board ballots shape state infrastructure funds, drainage bonds, and local school sensitive-locations governance.",
      "lupe_and_coalition_action": "Execute 501(c)(3) nonpartisan bilingual voter education & turnout across colonias (while c4 sister partners conduct independent issue/candidate accountability)."
    },
    {
      "month": "Dec 2027",
      "date_window": "Dec 1–18, 2027",
      "venue": "National Coalition",
      "event_title": "Year-End Omnibus / Extenders & Cumbre de Miembros Strategy Reset",
      "immigration_stakes": "Lame-duck December packages decide Community Health Center (FQHC) multi-year extensions, tax/ITIN Child Tax Credit riders, and final FY28 DHS funding ahead of 2028.",
      "lupe_and_coalition_action": "Lock in year-end FQHC and tax-parity coalition letters; synthesize 2027 legislative outcomes for LUPE's grassroots Cumbre de Miembros 2028 roadmap."
    }
  ],
  "coalition_support_guide": {
    "c3_permissible_support_levers": [
      {
        "lever": "District Economic & Fiscal Impact Briefs",
        "description": "Equip Members of Congress and state legislators with localized, nonpartisan county data on farmworker labor supply, ITIN tax contributions, FQHC uncompensated-care savings, and colonia drainage/flood losses.",
        "legal_guardrail": "Permissible 501(c)(3) nonpartisan education and technical assistance when provided evenly or in support of specific policy positions without referencing elections."
      },
      {
        "lever": "Constituent Story & Witness Delegations",
        "description": "Organize Dreamers, farmworkers, colonia homeowners, and mixed-status parents to deliver 2-minute bilingual committee testimony and structured legislative office visits in Austin, D.C., and district offices.",
        "legal_guardrail": "Counts as direct lobbying only when urging support/opposition to specific legislation; track cleanly under IRC § 501(h) expenditure limits."
      },
      {
        "lever": "In-District Bilingual Town Halls & Colonia Tours",
        "description": "Host moderated community forums in Hidalgo, Cameron, Starr, and Willacy counties where elected officials hear directly from colonia families on streetlights, heat safety, and border port wait times.",
        "legal_guardrail": "Nonpartisan public forums must allow equal opportunity if multiple candidates appear during an election window; outside candidate races, keep focus strictly on official legislative duties."
      },
      {
        "lever": "Nonpartisan Legislative Issue Scorecards",
        "description": "Publish clear, factual voting records on LUPE's community-voted pillars (immigration dignity, colonia water/drainage, heat safety, healthcare) covering all members of a legislative body.",
        "legal_guardrail": "Must cover all legislators without endorsing/opposing candidates, avoid timing spikes tied to elections, and rely strictly on objective roll-call votes (IRS Rev. Rul. 78-248 / 2007-41)."
      },
      {
        "lever": "Earned-Media Thank-You & Accountability Op-Eds",
        "description": "Publish rapid-response press releases and regional op-eds applauding champions who introduce or vote for Dreamer, Section 249, or HB 111 protections—or calling out harmful roll-call votes.",
        "legal_guardrail": "Permissible issue advocacy when focused solely on the bill or official legislative vote without urging voters to elect or defeat the official."
      },
      {
        "lever": "USCIS & Legal-Clinic Caseload Data Sharing with Congressional Caseworkers",
        "description": "Compile anonymized patterns of USCIS processing delays, DACA/TPS renewal backlogs, or improper enforcement encounters near clinics/schools for congressional constituent-services directors.",
        "legal_guardrail": "Constituent casework coordination and agency-oversight data sharing are non-lobbying charitable/educational activities that give Members concrete oversight evidence."
      }
    ],
    "c4_and_coalition_accountability_levers": {
      "legal_firewall_principle": "Under Internal Revenue Code § 501(c)(3), a charitable organization is strictly prohibited from intervening in any partisan political campaign for or against a candidate for public office—zero endorsements, zero PAC contributions, and zero campaign coordination. Electoral accountability, candidate endorsements, and independent expenditures belong exclusively to separate § 501(c)(4) social-welfare organizations and affiliated PACs operating under formal cost-sharing, time-tracking, and resource-separation agreements.",
      "c3_allowed_vs_c4_exclusive": [
        {
          "activity": "Bill Analysis, Hill Briefings, Committee Testimony & Direct/Grassroots Issue Advocacy",
          "c3_status": "Permissible (subject to IRC § 501(h) lobbying expenditure caps)",
          "c4_status": "Unlimited primary-purpose social-welfare lobbying allowed"
        },
        {
          "activity": "Nonpartisan Know-Your-Rights Clinics, USCIS Legal Aid & Census/Voter Registration Drives",
          "c3_status": "Permissible (must be strictly nonpartisan and issue-neutral on voter registration)",
          "c4_status": "Permissible alongside broader civic advocacy"
        },
        {
          "activity": "Candidate Endorsements, Slate Cards, Voter Accountability Ads & Election-Season Scorecards Targeting Incumbents",
          "c3_status": "STRICTLY PROHIBITED under IRC § 501(c)(3)",
          "c4_status": "Permissible (secondary activity within § 501(c)(4) limits; PAC required for direct candidate contributions)"
        }
      ],
      "operational_checklist": [
        "Maintain separate bank accounts, legal entities, logos/disclaimers, and board governance minutes between 501(c)(3) and 501(c)(4) operations.",
        "Log staff hours daily via timesheets whenever shared staff perform 501(c)(4) work, reimbursing salaries, rent, and digital lists at fair-market rates.",
        "Ensure 501(c)(3) rapid-response alerts, op-eds, and scorecards end at the bill or official policy vote—never adding 'vote him/her out' electioneering language."
      ]
    },
    "national_and_texas_partner_matrix": [
      {
        "partner": "FIRM Action / Fair Immigration Reform Movement",
        "specialty": "National grassroots immigrant-led federation coordinating federal floor whips, DHS appropriations campaigns, and coordinated state-to-D.C. Days of Action.",
        "how_lupe_plugs_in": "Anchors South Texas border mobilization inside national rapid-response calls, supplies colonia/farmworker speakers for D.C. fly-ins, and synchronizes Kit #2 and Kit #4 whip alerts."
      },
      {
        "partner": "UFW Foundation & Farmworker Justice",
        "specialty": "Agricultural labor law, H-2A adverse-wage (AEWR) defense, OSHA heat-safety rulemaking, and earned legalization for farmworkers.",
        "how_lupe_plugs_in": "Co-authors worker-protective amendments to Farm Workforce bills, swaps field wage-theft and heat-hazard evidence, and jointly activates Kit #1 against Bracero 2.0 rollbacks."
      },
      {
        "partner": "National Immigration Law Center (NILC)",
        "specialty": "Federal constitutional litigation, Section 249 / Dreamer statutory drafting, mixed-status tax/healthcare access (ITIN CTC & Medicaid/FQHCs), and dALE labor guidance.",
        "how_lupe_plugs_in": "Uses NILC statutory analyses in Hill Whip Memos, feeds RGV clinic and mixed-status family impacts into federal litigation/rulemaking comments, and aligns Kit #3 and Kit #5 briefs."
      },
      {
        "partner": "UnidosUS & CHC Whip Liaison",
        "specialty": "Congressional Hispanic Caucus (CHC) legislative coordination, bipartisan Hill briefings, and national Hispanic economic/fiscal research.",
        "how_lupe_plugs_in": "Provides district-level TX-15, TX-28, and TX-34 briefing memos for CHC leadership and distributes bilingual constituent impact packs ahead of House floor votes."
      },
      {
        "partner": "American Immigration Council (AIC)",
        "specialty": "Empirical border-port economics, CBP/ICE FOIA oversight, detention fiscal tracking, and legal pathways research.",
        "how_lupe_plugs_in": "Integrates AIC port-of-entry and detention cost metrics into LUPE's budget reallocation riders (Kit #5) and regional op-ed pitches."
      },
      {
        "partner": "RAICES & Texas Civil Rights Project (TCRP)",
        "specialty": "Texas border legal defense, anti-SB 8 / 287(g) constitutional litigation, eminent-domain border-wall representation, and Austin 90R advocacy.",
        "how_lupe_plugs_in": "Pairs TCRP/RAICES legal-defense filings with LUPE colonia organizing on TX HB 111 / SB 273, riverfront landowner defense (Kit #6), and county 287(g) audits."
      },
      {
        "partner": "Border Network for Human Rights (BNHR)",
        "specialty": "El Paso-to-Brownsville border human-rights documentation, CBP/ICE use-of-force accountability (H.R. 11080), and Port-of-Entry reform.",
        "how_lupe_plugs_in": "Coordinates cross-Texas border rapid-response statements on CBP oversight, body-worn camera riders, and bi-regional congressional briefings."
      },
      {
        "partner": "Texas Immigration & Colonia Table",
        "specialty": "Cross-Texas 90R legislative coalition aligning Rio Grande Valley, Houston, Dallas, Austin, and San Antonio organizations on Austin bills and GAA riders.",
        "how_lupe_plugs_in": "Leads the colonia infrastructure, heat-safety, and border-oversight working track inside the Table, circulating unified Austin witness cards and floor-amendment whips."
      }
    ]
  },
  "states_summary": {
    "AK": {
      "state": "AK",
      "state_name": "Alaska",
      "rep_count": 1,
      "avg_ally_score": 58.0,
      "max_heat_sink_urgency": 93,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "heat_sink_swing": 1
      },
      "top_members": [
        {
          "id": "sen-ak-murkowski",
          "name": "Lisa Murkowski",
          "chamber": "U.S. Senate",
          "district": "AK (Statewide)",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 58.0,
          "heat_sink_urgency": 93
        }
      ]
    },
    "AL": {
      "state": "AL",
      "state_name": "Alabama",
      "rep_count": 1,
      "avg_ally_score": 20.0,
      "max_heat_sink_urgency": 72,
      "dominant_zone": "guestworker_wedge",
      "zone_counts": {
        "guestworker_wedge": 1
      },
      "top_members": [
        {
          "id": "sen-al-britt",
          "name": "Katie Britt",
          "chamber": "U.S. Senate",
          "district": "AL (Statewide)",
          "party": "R",
          "persuasion_zone": "guestworker_wedge",
          "ally_score": 20.0,
          "heat_sink_urgency": 72
        }
      ]
    },
    "AR": {
      "state": "AR",
      "state_name": "Arkansas",
      "rep_count": 1,
      "avg_ally_score": 24.0,
      "max_heat_sink_urgency": 79,
      "dominant_zone": "guestworker_wedge",
      "zone_counts": {
        "guestworker_wedge": 1
      },
      "top_members": [
        {
          "id": "rep-ar01-crawford",
          "name": "Rick Crawford",
          "chamber": "U.S. House",
          "district": "AR-01",
          "party": "R",
          "persuasion_zone": "guestworker_wedge",
          "ally_score": 24.0,
          "heat_sink_urgency": 79
        }
      ]
    },
    "AZ": {
      "state": "AZ",
      "state_name": "Arizona",
      "rep_count": 2,
      "avg_ally_score": 63.0,
      "max_heat_sink_urgency": 84,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "champion_co_leads": 1,
        "heat_sink_swing": 1
      },
      "top_members": [
        {
          "id": "rep-az06-ciscomani",
          "name": "Juan Ciscomani",
          "chamber": "U.S. House",
          "district": "AZ-06",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 41.0,
          "heat_sink_urgency": 84
        },
        {
          "id": "sen-az-gallego",
          "name": "Ruben Gallego",
          "chamber": "U.S. Senate",
          "district": "AZ (Statewide)",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 85.0,
          "heat_sink_urgency": 72
        }
      ]
    },
    "CA": {
      "state": "CA",
      "state_name": "California",
      "rep_count": 5,
      "avg_ally_score": 57.0,
      "max_heat_sink_urgency": 85,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "champion_co_leads": 2,
        "heat_sink_swing": 2,
        "immovable_opposition": 1
      },
      "top_members": [
        {
          "id": "rep-ca22-valadao",
          "name": "David Valadao",
          "chamber": "U.S. House",
          "district": "CA-22",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 46.0,
          "heat_sink_urgency": 85
        },
        {
          "id": "rep-ca40-kim",
          "name": "Young Kim",
          "chamber": "U.S. House",
          "district": "CA-40",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 40.0,
          "heat_sink_urgency": 78
        },
        {
          "id": "rep-ca18-lofgren",
          "name": "Zoe Lofgren",
          "chamber": "U.S. House",
          "district": "CA-18",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 94.0,
          "heat_sink_urgency": 48
        },
        {
          "id": "sen-ca-padilla",
          "name": "Alex Padilla",
          "chamber": "U.S. Senate",
          "district": "CA (Statewide)",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 96.0,
          "heat_sink_urgency": 44
        },
        {
          "id": "rep-ca05-mcclintock",
          "name": "Tom McClintock",
          "chamber": "U.S. House",
          "district": "CA-05",
          "party": "R",
          "persuasion_zone": "immovable_opposition",
          "ally_score": 9.0,
          "heat_sink_urgency": 28
        }
      ]
    },
    "CO": {
      "state": "CO",
      "state_name": "Colorado",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "CT": {
      "state": "CT",
      "state_name": "Connecticut",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "DE": {
      "state": "DE",
      "state_name": "Delaware",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "FL": {
      "state": "FL",
      "state_name": "Florida",
      "rep_count": 1,
      "avg_ally_score": 54.0,
      "max_heat_sink_urgency": 96,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "heat_sink_swing": 1
      },
      "top_members": [
        {
          "id": "rep-fl27-salazar",
          "name": "Maria Elvira Salazar",
          "chamber": "U.S. House",
          "district": "FL-27",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 54.0,
          "heat_sink_urgency": 96
        }
      ]
    },
    "GA": {
      "state": "GA",
      "state_name": "Georgia",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "HI": {
      "state": "HI",
      "state_name": "Hawaii",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "IA": {
      "state": "IA",
      "state_name": "Iowa",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "ID": {
      "state": "ID",
      "state_name": "Idaho",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "IL": {
      "state": "IL",
      "state_name": "Illinois",
      "rep_count": 2,
      "avg_ally_score": 94.5,
      "max_heat_sink_urgency": 75,
      "dominant_zone": "champion_co_leads",
      "zone_counts": {
        "champion_co_leads": 2
      },
      "top_members": [
        {
          "id": "sen-il-durbin",
          "name": "Dick Durbin",
          "chamber": "U.S. Senate",
          "district": "IL (Statewide)",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 92.0,
          "heat_sink_urgency": 75
        },
        {
          "id": "rep-il03-ramirez",
          "name": "Delia Ramirez",
          "chamber": "U.S. House",
          "district": "IL-03",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 97.0,
          "heat_sink_urgency": 36
        }
      ]
    },
    "IN": {
      "state": "IN",
      "state_name": "Indiana",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "KS": {
      "state": "KS",
      "state_name": "Kansas",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "KY": {
      "state": "KY",
      "state_name": "Kentucky",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "LA": {
      "state": "LA",
      "state_name": "Louisiana",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MA": {
      "state": "MA",
      "state_name": "Massachusetts",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MD": {
      "state": "MD",
      "state_name": "Maryland",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "ME": {
      "state": "ME",
      "state_name": "Maine",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MI": {
      "state": "MI",
      "state_name": "Michigan",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MN": {
      "state": "MN",
      "state_name": "Minnesota",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MO": {
      "state": "MO",
      "state_name": "Missouri",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MS": {
      "state": "MS",
      "state_name": "Mississippi",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MT": {
      "state": "MT",
      "state_name": "Montana",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "NC": {
      "state": "NC",
      "state_name": "North Carolina",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "ND": {
      "state": "ND",
      "state_name": "North Dakota",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "NE": {
      "state": "NE",
      "state_name": "Nebraska",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "NH": {
      "state": "NH",
      "state_name": "New Hampshire",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "NJ": {
      "state": "NJ",
      "state_name": "New Jersey",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "NM": {
      "state": "NM",
      "state_name": "New Mexico",
      "rep_count": 2,
      "avg_ally_score": 83.5,
      "max_heat_sink_urgency": 89,
      "dominant_zone": "border_frontline_allies",
      "zone_counts": {
        "border_frontline_allies": 1,
        "champion_co_leads": 1
      },
      "top_members": [
        {
          "id": "rep-nm02-vasquez",
          "name": "Gabe Vasquez",
          "chamber": "U.S. House",
          "district": "NM-02",
          "party": "D",
          "persuasion_zone": "border_frontline_allies",
          "ally_score": 76.0,
          "heat_sink_urgency": 89
        },
        {
          "id": "sen-nm-lujan",
          "name": "Ben Ray Lujan",
          "chamber": "U.S. Senate",
          "district": "NM (Statewide)",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 91.0,
          "heat_sink_urgency": 46
        }
      ]
    },
    "NV": {
      "state": "NV",
      "state_name": "Nevada",
      "rep_count": 1,
      "avg_ally_score": 79.0,
      "max_heat_sink_urgency": 86,
      "dominant_zone": "border_frontline_allies",
      "zone_counts": {
        "border_frontline_allies": 1
      },
      "top_members": [
        {
          "id": "sen-nv-cortez-masto",
          "name": "Catherine Cortez Masto",
          "chamber": "U.S. Senate",
          "district": "NV (Statewide)",
          "party": "D",
          "persuasion_zone": "border_frontline_allies",
          "ally_score": 79.0,
          "heat_sink_urgency": 86
        }
      ]
    },
    "NY": {
      "state": "NY",
      "state_name": "New York",
      "rep_count": 2,
      "avg_ally_score": 68.5,
      "max_heat_sink_urgency": 82,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "champion_co_leads": 1,
        "heat_sink_swing": 1
      },
      "top_members": [
        {
          "id": "rep-ny17-lawler",
          "name": "Mike Lawler",
          "chamber": "U.S. House",
          "district": "NY-17",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 42.0,
          "heat_sink_urgency": 82
        },
        {
          "id": "rep-ny13-espaillat",
          "name": "Adriano Espaillat",
          "chamber": "U.S. House",
          "district": "NY-13",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 95.0,
          "heat_sink_urgency": 72
        }
      ]
    },
    "OH": {
      "state": "OH",
      "state_name": "Ohio",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "OK": {
      "state": "OK",
      "state_name": "Oklahoma",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "OR": {
      "state": "OR",
      "state_name": "Oregon",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "PA": {
      "state": "PA",
      "state_name": "Pennsylvania",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "RI": {
      "state": "RI",
      "state_name": "Rhode Island",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "SC": {
      "state": "SC",
      "state_name": "South Carolina",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "SD": {
      "state": "SD",
      "state_name": "South Dakota",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "TN": {
      "state": "TN",
      "state_name": "Tennessee",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "TX": {
      "state": "TX",
      "state_name": "Texas",
      "rep_count": 12,
      "avg_ally_score": 62.7,
      "max_heat_sink_urgency": 96,
      "dominant_zone": "champion_co_leads",
      "zone_counts": {
        "border_frontline_allies": 3,
        "champion_co_leads": 5,
        "guestworker_wedge": 1,
        "heat_sink_swing": 1,
        "immovable_opposition": 2
      },
      "top_members": [
        {
          "id": "rep-tx15-pulido",
          "name": "Bobby Pulido",
          "chamber": "U.S. House",
          "district": "TX-15",
          "party": "D",
          "persuasion_zone": "border_frontline_allies",
          "ally_score": 78.0,
          "heat_sink_urgency": 96
        },
        {
          "id": "rep-tx28-cuellar",
          "name": "Henry Cuellar",
          "chamber": "U.S. House",
          "district": "TX-28",
          "party": "D",
          "persuasion_zone": "border_frontline_allies",
          "ally_score": 66.0,
          "heat_sink_urgency": 95
        },
        {
          "id": "rep-tx34-gonzalez",
          "name": "Vicente Gonzalez",
          "chamber": "U.S. House",
          "district": "TX-34",
          "party": "D",
          "persuasion_zone": "border_frontline_allies",
          "ally_score": 72.0,
          "heat_sink_urgency": 92
        },
        {
          "id": "rep-tx23-gonzales",
          "name": "Tony Gonzales",
          "chamber": "U.S. House",
          "district": "TX-23",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 38.0,
          "heat_sink_urgency": 88
        },
        {
          "id": "sen-tx-talarico",
          "name": "James Talarico",
          "chamber": "U.S. Senate",
          "district": "TX (Statewide)",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 87.0,
          "heat_sink_urgency": 88
        }
      ]
    },
    "UT": {
      "state": "UT",
      "state_name": "Utah",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "VA": {
      "state": "VA",
      "state_name": "Virginia",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "VT": {
      "state": "VT",
      "state_name": "Vermont",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "WA": {
      "state": "WA",
      "state_name": "Washington",
      "rep_count": 2,
      "avg_ally_score": 71.0,
      "max_heat_sink_urgency": 84,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "champion_co_leads": 1,
        "heat_sink_swing": 1
      },
      "top_members": [
        {
          "id": "rep-wa04-newhouse",
          "name": "Dan Newhouse",
          "chamber": "U.S. House",
          "district": "WA-04",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 44.0,
          "heat_sink_urgency": 84
        },
        {
          "id": "rep-wa07-jayapal",
          "name": "Pramila Jayapal",
          "chamber": "U.S. House",
          "district": "WA-07",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 98.0,
          "heat_sink_urgency": 34
        }
      ]
    },
    "WI": {
      "state": "WI",
      "state_name": "Wisconsin",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "WV": {
      "state": "WV",
      "state_name": "West Virginia",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "WY": {
      "state": "WY",
      "state_name": "Wyoming",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    }
  },
  "state_Rollup": {
    "AK": {
      "state": "AK",
      "state_name": "Alaska",
      "rep_count": 1,
      "avg_ally_score": 58.0,
      "max_heat_sink_urgency": 93,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "heat_sink_swing": 1
      },
      "top_members": [
        {
          "id": "sen-ak-murkowski",
          "name": "Lisa Murkowski",
          "chamber": "U.S. Senate",
          "district": "AK (Statewide)",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 58.0,
          "heat_sink_urgency": 93
        }
      ]
    },
    "AL": {
      "state": "AL",
      "state_name": "Alabama",
      "rep_count": 1,
      "avg_ally_score": 20.0,
      "max_heat_sink_urgency": 72,
      "dominant_zone": "guestworker_wedge",
      "zone_counts": {
        "guestworker_wedge": 1
      },
      "top_members": [
        {
          "id": "sen-al-britt",
          "name": "Katie Britt",
          "chamber": "U.S. Senate",
          "district": "AL (Statewide)",
          "party": "R",
          "persuasion_zone": "guestworker_wedge",
          "ally_score": 20.0,
          "heat_sink_urgency": 72
        }
      ]
    },
    "AR": {
      "state": "AR",
      "state_name": "Arkansas",
      "rep_count": 1,
      "avg_ally_score": 24.0,
      "max_heat_sink_urgency": 79,
      "dominant_zone": "guestworker_wedge",
      "zone_counts": {
        "guestworker_wedge": 1
      },
      "top_members": [
        {
          "id": "rep-ar01-crawford",
          "name": "Rick Crawford",
          "chamber": "U.S. House",
          "district": "AR-01",
          "party": "R",
          "persuasion_zone": "guestworker_wedge",
          "ally_score": 24.0,
          "heat_sink_urgency": 79
        }
      ]
    },
    "AZ": {
      "state": "AZ",
      "state_name": "Arizona",
      "rep_count": 2,
      "avg_ally_score": 63.0,
      "max_heat_sink_urgency": 84,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "champion_co_leads": 1,
        "heat_sink_swing": 1
      },
      "top_members": [
        {
          "id": "rep-az06-ciscomani",
          "name": "Juan Ciscomani",
          "chamber": "U.S. House",
          "district": "AZ-06",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 41.0,
          "heat_sink_urgency": 84
        },
        {
          "id": "sen-az-gallego",
          "name": "Ruben Gallego",
          "chamber": "U.S. Senate",
          "district": "AZ (Statewide)",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 85.0,
          "heat_sink_urgency": 72
        }
      ]
    },
    "CA": {
      "state": "CA",
      "state_name": "California",
      "rep_count": 5,
      "avg_ally_score": 57.0,
      "max_heat_sink_urgency": 85,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "champion_co_leads": 2,
        "heat_sink_swing": 2,
        "immovable_opposition": 1
      },
      "top_members": [
        {
          "id": "rep-ca22-valadao",
          "name": "David Valadao",
          "chamber": "U.S. House",
          "district": "CA-22",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 46.0,
          "heat_sink_urgency": 85
        },
        {
          "id": "rep-ca40-kim",
          "name": "Young Kim",
          "chamber": "U.S. House",
          "district": "CA-40",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 40.0,
          "heat_sink_urgency": 78
        },
        {
          "id": "rep-ca18-lofgren",
          "name": "Zoe Lofgren",
          "chamber": "U.S. House",
          "district": "CA-18",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 94.0,
          "heat_sink_urgency": 48
        },
        {
          "id": "sen-ca-padilla",
          "name": "Alex Padilla",
          "chamber": "U.S. Senate",
          "district": "CA (Statewide)",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 96.0,
          "heat_sink_urgency": 44
        },
        {
          "id": "rep-ca05-mcclintock",
          "name": "Tom McClintock",
          "chamber": "U.S. House",
          "district": "CA-05",
          "party": "R",
          "persuasion_zone": "immovable_opposition",
          "ally_score": 9.0,
          "heat_sink_urgency": 28
        }
      ]
    },
    "CO": {
      "state": "CO",
      "state_name": "Colorado",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "CT": {
      "state": "CT",
      "state_name": "Connecticut",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "DE": {
      "state": "DE",
      "state_name": "Delaware",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "FL": {
      "state": "FL",
      "state_name": "Florida",
      "rep_count": 1,
      "avg_ally_score": 54.0,
      "max_heat_sink_urgency": 96,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "heat_sink_swing": 1
      },
      "top_members": [
        {
          "id": "rep-fl27-salazar",
          "name": "Maria Elvira Salazar",
          "chamber": "U.S. House",
          "district": "FL-27",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 54.0,
          "heat_sink_urgency": 96
        }
      ]
    },
    "GA": {
      "state": "GA",
      "state_name": "Georgia",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "HI": {
      "state": "HI",
      "state_name": "Hawaii",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "IA": {
      "state": "IA",
      "state_name": "Iowa",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "ID": {
      "state": "ID",
      "state_name": "Idaho",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "IL": {
      "state": "IL",
      "state_name": "Illinois",
      "rep_count": 2,
      "avg_ally_score": 94.5,
      "max_heat_sink_urgency": 75,
      "dominant_zone": "champion_co_leads",
      "zone_counts": {
        "champion_co_leads": 2
      },
      "top_members": [
        {
          "id": "sen-il-durbin",
          "name": "Dick Durbin",
          "chamber": "U.S. Senate",
          "district": "IL (Statewide)",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 92.0,
          "heat_sink_urgency": 75
        },
        {
          "id": "rep-il03-ramirez",
          "name": "Delia Ramirez",
          "chamber": "U.S. House",
          "district": "IL-03",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 97.0,
          "heat_sink_urgency": 36
        }
      ]
    },
    "IN": {
      "state": "IN",
      "state_name": "Indiana",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "KS": {
      "state": "KS",
      "state_name": "Kansas",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "KY": {
      "state": "KY",
      "state_name": "Kentucky",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "LA": {
      "state": "LA",
      "state_name": "Louisiana",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MA": {
      "state": "MA",
      "state_name": "Massachusetts",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MD": {
      "state": "MD",
      "state_name": "Maryland",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "ME": {
      "state": "ME",
      "state_name": "Maine",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MI": {
      "state": "MI",
      "state_name": "Michigan",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MN": {
      "state": "MN",
      "state_name": "Minnesota",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MO": {
      "state": "MO",
      "state_name": "Missouri",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MS": {
      "state": "MS",
      "state_name": "Mississippi",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "MT": {
      "state": "MT",
      "state_name": "Montana",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "NC": {
      "state": "NC",
      "state_name": "North Carolina",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "ND": {
      "state": "ND",
      "state_name": "North Dakota",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "NE": {
      "state": "NE",
      "state_name": "Nebraska",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "NH": {
      "state": "NH",
      "state_name": "New Hampshire",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "NJ": {
      "state": "NJ",
      "state_name": "New Jersey",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "NM": {
      "state": "NM",
      "state_name": "New Mexico",
      "rep_count": 2,
      "avg_ally_score": 83.5,
      "max_heat_sink_urgency": 89,
      "dominant_zone": "border_frontline_allies",
      "zone_counts": {
        "border_frontline_allies": 1,
        "champion_co_leads": 1
      },
      "top_members": [
        {
          "id": "rep-nm02-vasquez",
          "name": "Gabe Vasquez",
          "chamber": "U.S. House",
          "district": "NM-02",
          "party": "D",
          "persuasion_zone": "border_frontline_allies",
          "ally_score": 76.0,
          "heat_sink_urgency": 89
        },
        {
          "id": "sen-nm-lujan",
          "name": "Ben Ray Lujan",
          "chamber": "U.S. Senate",
          "district": "NM (Statewide)",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 91.0,
          "heat_sink_urgency": 46
        }
      ]
    },
    "NV": {
      "state": "NV",
      "state_name": "Nevada",
      "rep_count": 1,
      "avg_ally_score": 79.0,
      "max_heat_sink_urgency": 86,
      "dominant_zone": "border_frontline_allies",
      "zone_counts": {
        "border_frontline_allies": 1
      },
      "top_members": [
        {
          "id": "sen-nv-cortez-masto",
          "name": "Catherine Cortez Masto",
          "chamber": "U.S. Senate",
          "district": "NV (Statewide)",
          "party": "D",
          "persuasion_zone": "border_frontline_allies",
          "ally_score": 79.0,
          "heat_sink_urgency": 86
        }
      ]
    },
    "NY": {
      "state": "NY",
      "state_name": "New York",
      "rep_count": 2,
      "avg_ally_score": 68.5,
      "max_heat_sink_urgency": 82,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "champion_co_leads": 1,
        "heat_sink_swing": 1
      },
      "top_members": [
        {
          "id": "rep-ny17-lawler",
          "name": "Mike Lawler",
          "chamber": "U.S. House",
          "district": "NY-17",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 42.0,
          "heat_sink_urgency": 82
        },
        {
          "id": "rep-ny13-espaillat",
          "name": "Adriano Espaillat",
          "chamber": "U.S. House",
          "district": "NY-13",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 95.0,
          "heat_sink_urgency": 72
        }
      ]
    },
    "OH": {
      "state": "OH",
      "state_name": "Ohio",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "OK": {
      "state": "OK",
      "state_name": "Oklahoma",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "OR": {
      "state": "OR",
      "state_name": "Oregon",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "PA": {
      "state": "PA",
      "state_name": "Pennsylvania",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "RI": {
      "state": "RI",
      "state_name": "Rhode Island",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "SC": {
      "state": "SC",
      "state_name": "South Carolina",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "SD": {
      "state": "SD",
      "state_name": "South Dakota",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "TN": {
      "state": "TN",
      "state_name": "Tennessee",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "TX": {
      "state": "TX",
      "state_name": "Texas",
      "rep_count": 12,
      "avg_ally_score": 62.7,
      "max_heat_sink_urgency": 96,
      "dominant_zone": "champion_co_leads",
      "zone_counts": {
        "border_frontline_allies": 3,
        "champion_co_leads": 5,
        "guestworker_wedge": 1,
        "heat_sink_swing": 1,
        "immovable_opposition": 2
      },
      "top_members": [
        {
          "id": "rep-tx15-pulido",
          "name": "Bobby Pulido",
          "chamber": "U.S. House",
          "district": "TX-15",
          "party": "D",
          "persuasion_zone": "border_frontline_allies",
          "ally_score": 78.0,
          "heat_sink_urgency": 96
        },
        {
          "id": "rep-tx28-cuellar",
          "name": "Henry Cuellar",
          "chamber": "U.S. House",
          "district": "TX-28",
          "party": "D",
          "persuasion_zone": "border_frontline_allies",
          "ally_score": 66.0,
          "heat_sink_urgency": 95
        },
        {
          "id": "rep-tx34-gonzalez",
          "name": "Vicente Gonzalez",
          "chamber": "U.S. House",
          "district": "TX-34",
          "party": "D",
          "persuasion_zone": "border_frontline_allies",
          "ally_score": 72.0,
          "heat_sink_urgency": 92
        },
        {
          "id": "rep-tx23-gonzales",
          "name": "Tony Gonzales",
          "chamber": "U.S. House",
          "district": "TX-23",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 38.0,
          "heat_sink_urgency": 88
        },
        {
          "id": "sen-tx-talarico",
          "name": "James Talarico",
          "chamber": "U.S. Senate",
          "district": "TX (Statewide)",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 87.0,
          "heat_sink_urgency": 88
        }
      ]
    },
    "UT": {
      "state": "UT",
      "state_name": "Utah",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "VA": {
      "state": "VA",
      "state_name": "Virginia",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "VT": {
      "state": "VT",
      "state_name": "Vermont",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "WA": {
      "state": "WA",
      "state_name": "Washington",
      "rep_count": 2,
      "avg_ally_score": 71.0,
      "max_heat_sink_urgency": 84,
      "dominant_zone": "heat_sink_swing",
      "zone_counts": {
        "champion_co_leads": 1,
        "heat_sink_swing": 1
      },
      "top_members": [
        {
          "id": "rep-wa04-newhouse",
          "name": "Dan Newhouse",
          "chamber": "U.S. House",
          "district": "WA-04",
          "party": "R",
          "persuasion_zone": "heat_sink_swing",
          "ally_score": 44.0,
          "heat_sink_urgency": 84
        },
        {
          "id": "rep-wa07-jayapal",
          "name": "Pramila Jayapal",
          "chamber": "U.S. House",
          "district": "WA-07",
          "party": "D",
          "persuasion_zone": "champion_co_leads",
          "ally_score": 98.0,
          "heat_sink_urgency": 34
        }
      ]
    },
    "WI": {
      "state": "WI",
      "state_name": "Wisconsin",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "WV": {
      "state": "WV",
      "state_name": "West Virginia",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    },
    "WY": {
      "state": "WY",
      "state_name": "Wyoming",
      "rep_count": 0,
      "avg_ally_score": 0.0,
      "max_heat_sink_urgency": 0,
      "dominant_zone": "untracked",
      "zone_counts": {},
      "top_members": []
    }
  }
};
