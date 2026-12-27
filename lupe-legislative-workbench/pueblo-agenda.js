/*
 * THE PUEBLO AGENDA — Public Campaign & Legislative Agenda Page Controller
 * Renders LUPE's 90th Texas Session & 120th Congress Agenda in lupenet.org grassroots style
 * with 1-click EN/ES bilingual toggle, URL-synced filters, Divest-vs-Invest ledger,
 * Live Linked Bills preview, WhatsApp mobilization copy, and Legislator Script Modal.
 */
(function () {
  "use strict";

  const PUEBLO = window.LUPE_PUEBLO_AGENDA || {
    title: "THE PUEBLO AGENDA",
    subtitle: "90th Texas Legislative Session — Divest from Harm, Invest in El Pueblo",
    preamble: [],
    chapters: [],
    red_lines_intro: "",
    defensive_red_lines: [],
    contacts: []
  };

  const EXPANSION = window.LUPE_STRATEGIC_EXPANSION || {};
  const FED_AGENDA = (EXPANSION && EXPANSION.federal_agenda) || {
    title: "LUPE Federal Legislative & Appropriations Agenda — 120th U.S. Congress (2027–2028)",
    subtitle: "",
    chapters: []
  };

  const CUMBRES = window.LUPE_CUMBRES_DATA || {
    democratic_process: { steps: [], active_campaigns: [] },
    pillar_to_cumbre_badge: {},
    summits: []
  };

  const LEGISLATIVE_SOURCE = window.LUPE_LEGISLATIVE_DATA || window.LUPE_LEGISLATIVE_BUNDLE || {
    bills: [],
    delegation: [],
    pillars: []
  };

  const ALL_BILLS = Array.isArray(LEGISLATIVE_SOURCE.bills) ? LEGISLATIVE_SOURCE.bills : [];
  const ALL_DELEGATION = Array.isArray(LEGISLATIVE_SOURCE.delegation) ? LEGISLATIVE_SOURCE.delegation : [];

  const state = {
    lang: "en",
    scope: "tx",
    issue: "ALL",
    selectedLedgerPair: "ALL"
  };

  // ============================================================================
  // AUTHENTIC SOUTH TEXAS / RGV BILINGUAL COPY & TRANSLATIONS
  // ============================================================================
  const UI_COPY = {
    en: {
      nav_preamble: "Why It Connects",
      nav_ledger: "Divest vs. Invest",
      nav_issues: "Issues We Push",
      nav_redlines: "6 Red Lines",
      nav_mandate: "Cumbre Mandate",
      btn_print_short: "PRINT / PDF",
      hero_eyebrow: "LA UNIÓN DEL PUEBLO ENTERO · 90TH TEXAS LEGISLATIVE SESSION & 120TH CONGRESS",
      hero_marker: "¡El Pueblo Decide! · Built by RGV Working Families",
      hero_headline_html: 'THE PUEBLO AGENDA:<br /><span class="hero-hl-gold">DIVEST FROM HARM,</span><br />INVEST IN EL PUEBLO',
      hero_lead: "Forged through democratic yellow-ballot votes at LUPE's 2026 <em>Cumbre de Miembros</em> by hundreds of colonia residents, farmworkers, youth, and immigrant families organizing across Hidalgo, Cameron, Starr, and Willacy Counties.",
      hero_quote_text: "“We have already won together. We have already demonstrated our strength. And we have the power to achieve much more.”",
      hero_quote_cite: "— Tania Chávez Camacho, President & Executive Director · Cumbre de Miembros, Pharr, TX (Aug. 29, 2026)",
      cta_explore_text: "EXPLORE OUR 7 PRIORITIES",
      cta_lang: "CAMBIAR A ESPAÑOL",
      cta_print: "PRINT / SAVE REPORT PDF",
      cta_track: "TRACK LIVE BILLS",
      hero_badge_label: "2026 CUMBRE MANDATE",
      hero_photo_caption: "Cumbre de Miembros 2026 · Pharr, TX — LUPE members ratify The Pueblo Agenda",
      doc_tag_1: "MARCHA DEL PUEBLO · RGV",
      doc_cap_1: "Tania Chávez Camacho rallies families beneath Valle Fuerte, Valle Libre & Defend DACA #AquiNosQuedamos banners.",
      doc_tag_2: "CUMBRE DE MIEMBROS · PHARR, TX",
      doc_cap_2: "Colonia delegates in cobalt Cumbre shirts debate resolutions before casting democratic yellow-ballot votes.",
      doc_tag_3: "LUZ PARA TODOS · COLONIAS",
      doc_cap_3: "Member-led organizing turning dark colonia bus stops and unlit blocks into illuminated, safer neighborhoods.",
      divest_badge: "DIVEST FROM HARM",
      invest_badge: "INVEST IN EL PUEBLO",
      print_report_title: "THE PUEBLO AGENDA — 90TH TEXAS LEGISLATURE & 120TH U.S. CONGRESS",
      callout_kicker: "¡SÍ SE PUEDE! · FROM THE COLONIAS TO THE CAPITOL",
      callout_title: "Stand With 8,000+ LUPE Members Across South Texas",
      callout_desc: "Take The Pueblo Agenda into your junta casera, share bilingual action alerts in your comité chat, or open the live Austin and Washington bill workbenches.",
      callout_btn_tx: "Open TX 90R Workbench →",
      callout_btn_pdf: "Download / Print PDF Agenda",
      footer_offices: "<strong>RGV Community Offices:</strong> San Juan (HQ) · Alton · Mercedes · San Benito",
      footer_votes_note: "Civic Power & Voter Mobilization",
      fed_spotlight_kicker: "FEDERAL ROUNDTABLE · MAY 28, 2026 · SAN JUAN, TX",
      fed_spotlight_title: "From the San Juan Salón to the 120th U.S. Congress",
      fed_spotlight_caption: "May 28, 2026 · LUPE San Juan Salón: U.S. Sen. Alex Padilla meets with LUPE members & President Tania Chávez Camacho on permanent citizenship and border civil rights.",
      metric_tx_chapters: "Texas 90R Priority Chapters",
      metric_tx_demands: "Member-Voted Policy Demands",
      metric_dc_chapters: "Federal 120th Congress Chapters",
      metric_red_lines: "Non-Negotiable Red Lines",
      metric_counties: "RGV Counties Organizing Together",
      preamble_kicker: "01 · THE MANDATE FROM SOUTH TEXAS",
      preamble_title: "Why Policies Intersect in Our Colonias",
      preamble_subtitle: "Working families do not live in policy silos. Every dollar diverted into border militarization is a dollar stolen from our streetlights, clinics, classrooms, and wages.",
      ledger_kicker: "02 · FISCAL & MORAL RECKONING",
      ledger_title: "The Divest-vs.-Invest Interactive Ledger",
      ledger_subtitle: "Click any harmful policy on the left to trace the exact community reinvestment El Pueblo demands on the right.",
      divest_col_title: "Punitive Spending & Preemption We End",
      invest_col_title: "Community Reinvestment We Win",
      issues_kicker: "03 · LEGISLATIVE & BUDGET DEMANDS",
      issues_title: "The Issues We Are Pushing in Austin & Washington, D.C.",
      issues_subtitle: "Switch between our Texas 90th Session priorities and our 120th U.S. Congress demands, explore live linked bills, draft statutory language, or mobilize your comité.",
      scope_tx_label: "Texas 90th Session Agenda (7 Chapters · 27 Demands)",
      scope_dc_label: "Federal 120th Congress Agenda (6 Chapters)",
      redlines_kicker: "04 · DEFENSIVE MOBILIZATION MANDATE",
      redlines_title: "Holding the Line: LUPE's 6 Non-Negotiable Red Lines",
      timeline_kicker: "05 · DEMOCRATIC PROCESS & GRASSROOTS POWER",
      timeline_title: "From Juntas Caseras to Austin & Washington: Our Mandate",
      timeline_subtitle: "Every priority on this page was debated, testimonies heard, and voted on with yellow ballots by LUPE members across the Rio Grande Valley.",
      footer_founded: "Founded by César Chávez & Dolores Huerta · San Juan, Texas",
      footer_hq: "<strong>LUPE San Juan Headquarters:</strong> 1601 US-83 BUS, San Juan, TX 78589 · Organizing across Hidalgo, Cameron, Starr, and Willacy Counties.",
      footer_cumbre_link: "2026 Cumbre Recap ↗",
      footer_contacts_title: "Official Pueblo Agenda Contacts",
      footer_portals_title: "Legislative Workbenches",
      portal_tx: "Texas 90R Bill Tracker & TLC Drafter",
      portal_dc: "Federal 120th Congress & HOLC Workbench",
      portal_imm: "National Immigration War Room & 287(g) Map",
      footer_bottom_note: "The Pueblo Agenda — 90th Texas Legislative Session & 120th U.S. Congress · Divest from Harm, Invest in El Pueblo",
      all_issues: "All Issues",
      chapter_prefix_tx: "Chapter",
      chapter_prefix_dc: "Federal Chapter",
      story_kicker: "Lived Reality in South Texas",
      demands_heading: "What El Pueblo Demands — Policy Solutions",
      budget_heading: "State Budget & Reinvestment Priorities",
      draft_btn: "Draft Bill / Testimony →",
      draft_fed_btn: "Draft Federal Testimony / HOLC →",
      linked_bills_tx: "Live Linked Texas Bills (90R / 89R)",
      linked_bills_dc: "Live Linked Federal Bills (120th / 119th)",
      see_all_tx: "Open in TX 90R Tracker →",
      see_all_dc: "Open in Federal Tracker →",
      mobilize_label: "Mobilize Your Colonia & Comité:",
      btn_whatsapp: "Copy WhatsApp / Social Share (EN/ES)",
      btn_legislator: "Message Your Legislator on This Issue",
      redline_badge: "NON-NEGOTIABLE RED LINE",
      redline_watch_label: "Watch Target:",
      redline_draft_btn: "Draft Floor Amendment →",
      all_pairs: "Show All 6 Contrasts",
      clear_pair: "Showing Selected Contrast · Reset All",
      toast_copied_wa: "Bilingual WhatsApp share copied! Ready to paste in your comité chat.",
      toast_copied_script: "Legislator message script copied to clipboard!",
      modal_kicker: "CONSTITUENT MOBILIZATION SCRIPT",
      modal_title_prefix: "Message Your Legislator:",
      modal_rep_label: "1. Choose Your RGV / Texas Representative",
      modal_lang_label: "2. Script Language",
      modal_script_label: "3. Customize & Send Your Message",
      modal_copy_btn: "Copy Message Script",
      modal_portal_btn: "Open Delegation Whip",
      modal_close_btn: "Close"
    },
    es: {
      nav_preamble: "Por Qué Se Conecta",
      nav_ledger: "Desinvertir vs. Invertir",
      nav_issues: "Temas Que Impulsamos",
      nav_redlines: "6 Líneas Rojas",
      nav_mandate: "Mandato de Cumbre",
      btn_print_short: "IMPRIMIR / PDF",
      hero_eyebrow: "LA UNIÓN DEL PUEBLO ENTERO · 90.ª SESIÓN LEGISLATIVA DE TEXAS Y 120.º CONGRESO",
      hero_marker: "¡El Pueblo Decide! · Construido por Familias Trabajadoras del Valle",
      hero_headline_html: 'LA AGENDA DEL PUEBLO:<br /><span class="hero-hl-gold">DESINVERTIR DEL DAÑO,</span><br />INVERTIR EN EL PUEBLO',
      hero_lead: "Forjada mediante votos democráticos con boletas amarillas en la <em>Cumbre de Miembros 2026</em> de LUPE por cientos de residentes de colonias, trabajadores agrícolas, jóvenes y familias inmigrantes organizadas en los condados de Hidalgo, Cameron, Starr y Willacy.",
      hero_quote_text: "“Ya ganamos juntos. Ya demostramos nuestra fuerza. Y tenemos el poder para lograr mucho más.”",
      hero_quote_cite: "— Tania Chávez Camacho, Presidenta y Directora Ejecutiva · Cumbre de Miembros, Pharr, TX (29 de agosto de 2026)",
      cta_explore_text: "EXPLORAR NUESTRAS 7 PRIORIDADES",
      cta_lang: "SWITCH TO ENGLISH",
      cta_print: "IMPRIMIR / GUARDAR PDF",
      cta_track: "VER PROYECTOS EN VIVO",
      hero_badge_label: "MANDATO CUMBRE 2026",
      hero_photo_caption: "Cumbre de Miembros 2026 · Pharr, TX — Miembros de LUPE ratifican La Agenda del Pueblo",
      doc_tag_1: "MARCHA DEL PUEBLO · RGV",
      doc_cap_1: "Tania Chávez Camacho encabeza la movilización bajo las mantas Valle Fuerte, Valle Libre y Defend DACA #AquiNosQuedamos.",
      doc_tag_2: "CUMBRE DE MIEMBROS · PHARR, TX",
      doc_cap_2: "Delegados de colonias con playeras azul cobalto debaten resoluciones antes de votar con boletas amarillas.",
      doc_tag_3: "LUZ PARA TODOS · COLONIAS",
      doc_cap_3: "Organización vecinal que transforma paradas escolares oscuras y cuadras sin luz en calles iluminadas y seguras.",
      divest_badge: "DESINVERTIR DEL DAÑO",
      invest_badge: "INVERTIR EN EL PUEBLO",
      print_report_title: "LA AGENDA DEL PUEBLO — 90.ª LEGISLATURA DE TEXAS Y 120.º CONGRESO",
      callout_kicker: "¡SÍ SE PUEDE! · DE LAS COLONIAS AL CAPITOLIO",
      callout_title: "Únete a Más de 8,000 Miembros de LUPE en el Sur de Texas",
      callout_desc: "Lleva La Agenda del Pueblo a tu junta casera, comparte alertas bilingües en el chat de tu comité o abre las mesas legislativas de Austin y Washington.",
      callout_btn_tx: "Abrir Mesa 90R en Austin →",
      callout_btn_pdf: "Descargar / Imprimir Agenda PDF",
      footer_offices: "<strong>Oficinas Comunitarias del Valle:</strong> San Juan (Sede) · Alton · Mercedes · San Benito",
      footer_votes_note: "Poder Cívico y Movilización Electoral",
      fed_spotlight_kicker: "MESA FEDERAL · 28 DE MAYO DE 2026 · SAN JUAN, TX",
      fed_spotlight_title: "Del Salón de San Juan al 120.º Congreso de EE. UU.",
      fed_spotlight_caption: "28 de mayo de 2026 · Salón de LUPE en San Juan: El Senador Alex Padilla se reúne con miembros de LUPE y la Presidenta Tania Chávez Camacho sobre ciudadanía permanente y derechos civiles fronterizos.",
      metric_tx_chapters: "Capítulos Prioritarios de Texas 90R",
      metric_tx_demands: "Demandas Votadas por Miembros",
      metric_dc_chapters: "Capítulos Federales (120.º Congreso)",
      metric_red_lines: "Líneas Rojas Innegociables",
      metric_counties: "Condados del Valle Organizados",
      preamble_kicker: "01 · EL MANDATO DEL SUR DE TEXAS",
      preamble_title: "Por Qué las Políticas Se Cruzan en Nuestras Colonias",
      preamble_subtitle: "Las familias trabajadoras no viven en compartimentos separados. Cada dólar desviado hacia la militarización fronteriza es un dólar robado de nuestro alumbrado público, clínicas, escuelas y salarios.",
      ledger_kicker: "02 · BALANCE FISCAL Y MORAL",
      ledger_title: "Libro Interactivo: Desinvertir del Daño vs. Invertir en El Pueblo",
      ledger_subtitle: "Haz clic en cualquier política dañina a la izquierda para ver la reinversión comunitaria exacta que El Pueblo exige a la derecha.",
      divest_col_title: "Gasto Punitivo y Bloqueos Que Terminamos",
      invest_col_title: "Reinversión Comunitaria Que Ganamos",
      issues_kicker: "03 · DEMANDAS LEGISLATIVAS Y PRESUPUESTARIAS",
      issues_title: "Los Temas Que Impulsamos en Austin y Washington, D.C.",
      issues_subtitle: "Cambia entre nuestras prioridades de la 90.ª Sesión de Texas y nuestras demandas del 120.º Congreso, revisa proyectos en vivo, redacta leyes o moviliza a tu comité.",
      scope_tx_label: "Agenda Estatal de Texas 90R (7 Capítulos · 27 Demandas)",
      scope_dc_label: "Agenda Federal 120.º Congreso (6 Capítulos)",
      redlines_kicker: "04 · MANDATO DE MOVILIZACIÓN DEFENSIVA",
      redlines_title: "Manteniendo la Línea: Las 6 Líneas Rojas Innegociables de LUPE",
      timeline_kicker: "05 · PROCESO DEMOCRÁTICO Y PODER POPULAR",
      timeline_title: "De las Juntas Caseras a Austin y Washington: Nuestro Mandato",
      timeline_subtitle: "Cada prioridad en esta página fue debatida, escuchada en testimonios y votada con boletas amarillas por miembros de LUPE en todo el Valle del Río Grande.",
      footer_founded: "Fundada por César Chávez y Dolores Huerta · San Juan, Texas",
      footer_hq: "<strong>Sede Central de LUPE en San Juan:</strong> 1601 US-83 BUS, San Juan, TX 78589 · Organizando en los condados de Hidalgo, Cameron, Starr y Willacy.",
      footer_cumbre_link: "Resumen Cumbre 2026 ↗",
      footer_contacts_title: "Contactos Oficiales de La Agenda del Pueblo",
      footer_portals_title: "Mesas de Trabajo Legislativo",
      portal_tx: "Rastreador Estatal 90R y Redactor TLC",
      portal_dc: "Portal Federal 120.º Congreso y HOLC",
      portal_imm: "Sala de Respuesta Migratoria y Mapa 287(g)",
      footer_bottom_note: "La Agenda del Pueblo — 90.ª Sesión Legislativa de Texas y 120.º Congreso · Desinvertir del Daño, Invertir en El Pueblo",
      all_issues: "Todos los Temas",
      chapter_prefix_tx: "Capítulo",
      chapter_prefix_dc: "Capítulo Federal",
      story_kicker: "Realidad Vivida en el Sur de Texas",
      demands_heading: "Lo Que Exige El Pueblo — Soluciones de Política Pública",
      budget_heading: "Prioridades del Presupuesto Estatal y Reinversión",
      draft_btn: "Redactar Proyecto / Testimonio →",
      draft_fed_btn: "Redactar Testimonio Federal / HOLC →",
      linked_bills_tx: "Proyectos de Ley Vinculados en Texas (90R / 89R)",
      linked_bills_dc: "Proyectos Federales Vinculados (120.º / 119.º)",
      see_all_tx: "Abrir en Rastreador 90R →",
      see_all_dc: "Abrir en Rastreador Federal →",
      mobilize_label: "Moviliza Tu Colonia y Comité:",
      btn_whatsapp: "Copiar Mensaje WhatsApp / Redes (EN/ES)",
      btn_legislator: "Escribir a Tu Legislador Sobre Este Tema",
      redline_badge: "LÍNEA ROJA INNEGOCIABLE",
      redline_watch_label: "Objetivo de Vigilancia:",
      redline_draft_btn: "Redactar Enmienda Defensiva →",
      all_pairs: "Ver los 6 Contrastes",
      clear_pair: "Mostrando Contraste Seleccionado · Ver Todos",
      toast_copied_wa: "¡Mensaje bilingüe para WhatsApp copiado! Listo para pegar en el chat de tu comité.",
      toast_copied_script: "¡Guion de mensaje al legislador copiado al portapapeles!",
      modal_kicker: "GUION DE MOVILIZACIÓN COMUNITARIA",
      modal_title_prefix: "Escribe a Tu Legislador:",
      modal_rep_label: "1. Elige a Tu Representante del Valle / Texas",
      modal_lang_label: "2. Idioma del Mensaje",
      modal_script_label: "3. Personaliza y Envía Tu Mensaje",
      modal_copy_btn: "Copiar Mensaje",
      modal_portal_btn: "Ver Delegación Completa",
      modal_close_btn: "Cerrar"
    }
  };

  const PREAMBLE_ES = [
    "Al iniciar la 90.ª Legislatura de Texas, nuestro estado se encuentra en una encrucijada histórica. Durante años, las familias trabajadoras del Valle del Río Grande y del sur de Texas han sido obligadas a estar a la defensiva. Hemos visto miles de millones de dólares de los contribuyentes estatales desviados hacia la militarización fronteriza, la persecución antiinmigrante y leyes punitivas, mientras nuestras escuelas, atención médica, salarios y colonias quedaron en el abandono.",
    "Sin embargo, tras años de políticas crueles, los miembros de LUPE jamás retrocedieron. Incluso cuando se aprobaron leyes diseñadas para intimidar, vigilar y atacar a nuestras familias, seguimos comprometidos con organizar nuestros vecindarios y ganar para El Pueblo. Este nuevo panorama político no llegó por accidente. Los cambios que podemos conquistar tampoco llegarán por accidente. Estamos listos para cogobernar y diseñar un nuevo Texas donde todas y todos podamos prosperar y vivir con libertad.",
    "La Agenda del Pueblo fue construida directamente por cientos de familias trabajadoras a través de la Cumbre de Miembros bienal de LUPE 2026, comités vecinales y sesiones de escucha comunitaria en todo el Valle del Río Grande. Nuestros miembros no viven sus vidas en compartimentos políticos aislados, y esta agenda reconoce cómo múltiples leyes se entrelazan e impactan la vida diaria de las familias trabajadoras.",
    "Por ejemplo, mientras Texas ha pasado años desviando miles de millones de dólares hacia la Operación Lone Star —incluyendo fondos recortados de salud y servicios humanos—, las familias en nuestras colonias lo sienten cada día. Una madre con salario de pobreza no puede pagar los recibos crecientes de luz ni sus medicinas básicas. Un vecindario sin alumbrado público, drenaje ni hidrantes que funcionen se vuelve intransitable para las ambulancias durante una lluvia fuerte. Un joven que creció en Texas queda bloqueado de la matrícula universitaria y certificaciones laborales. Un votante enfrenta obstáculos fabricados en las urnas para silenciar su voz.",
    "La solución es clara y está conectada: desinvertir de políticas de persecución dañinas y costosas, y reinvertir directamente en la salud, seguridad, educación y dignidad económica de las familias de Texas. LUPE está lista para trabajar con legisladores que se paren firmes con El Pueblo y exigir cuentas a quien se interponga en el camino."
  ];

  const PREAMBLE_TAGS = {
    en: [
      "01 · HISTORIC CROSSROADS",
      "02 · READY TO CO-GOVERN",
      "03 · BUILT BY HUNDREDS OF FAMILIES",
      "04 · CONNECTED COLONIAS REALITY",
      "05 · DIVEST FROM HARM, INVEST IN EL PUEBLO"
    ],
    es: [
      "01 · ENCRUCIJADA HISTÓRICA",
      "02 · LISTOS PARA COGOBERNAR",
      "03 · CONSTRUIDA POR CIENTOS DE FAMILIAS",
      "04 · REALIDAD CONECTADA EN COLONIAS",
      "05 · DESINVERTIR DEL DAÑO, INVERTIR EN EL PUEBLO"
    ]
  };

  // Interactive Divest vs. Invest Contrast Ledger Pairs
  const LEDGER_PAIRS = [
    {
      id: "pair-ols-wages",
      filterEn: "OLS Billions → $18/hr & Relief",
      filterEs: "Operación Lone Star → $18/hr",
      divestCode: "OPERATION LONE STAR",
      divestStat: "$11B+ DIVERTED",
      divestTitleEn: "Operation Lone Star Billions & HHSC Diversions",
      divestTitleEs: "Miles de Millones a Operación Lone Star y Desvíos de Salud",
      divestDescEn: "Billions stripped from health, human services, and public safety budgets into wasteful border deployments and no-bid contracts.",
      divestDescEs: "Miles de millones recortados de salud y servicios humanos para financiar despliegues fronterizos y contratos sin licitación.",
      investCode: "LIVING WAGES · CH. 2",
      investStat: "$18/HR FLOOR",
      investTitleEn: "$18/Hr Living Wage, Repeal HB 2127 & Fair Utilities",
      investTitleEs: "Salario Digno de $18/Hora, Derogar HB 2127 y Tarifas Justas",
      investDescEn: "Raise Texas minimum wage to at least $18/hr indexed to inflation, restore city/county worker standards, and curb utility & insurance hikes.",
      investDescEs: "Subir el salario mínimo en Texas a por lo menos $18/hora ajustado a la inflación, restaurar protecciones locales y frenar alzas de luz y seguros."
    },
    {
      id: "pair-walls-colonias",
      filterEn: "Walls & Wire → Luz Para Todos",
      filterEs: "Muros y Alambre → Luz Para Todos",
      divestCode: "WALLS, BUOYS & WIRE",
      divestStat: "SB 3 / GAA RIDERS",
      divestTitleEn: "Border Walls, Floating Buoys & Concertina Wire",
      divestTitleEs: "Muros Fronterizos, Boyas y Alambre de Púas en el Río",
      divestDescEn: "Riverfront eminent domain seizures, dangerous floating buoys, and National Guard militarization hurting Valley neighborhoods.",
      divestDescEs: "Expropiaciones de tierras junto al río, boyas peligrosas y militarización que dañan nuestras comunidades y medio ambiente.",
      investCode: "COLONIAS · CH. 4",
      investStat: "0% MATCH + LIGHTS",
      investTitleEn: "Luz Para Todos Streetlights & 0%-Match Flood Drainage",
      investTitleEs: "Alumbrado Luz Para Todos y Drenaje con 0% Contrapartida",
      investDescEn: "Permanent state colonia streetlighting funds, 0%-match TWDB flood drainage, working fire hydrants, paved roads, and Model Subdivision enforcement.",
      investDescEs: "Fondo estatal permanente para alumbrado público en colonias, drenaje pluvial sin contrapartida local, hidrantes y calles pavimentadas."
    },
    {
      id: "pair-287g-health",
      filterEn: "287(g) & GA-46 → Medicaid & Hospital",
      filterEs: "287(g) y GA-46 → Medicaid y Hospital",
      divestCode: "287(g) & GA-46",
      divestStat: "SB 8 MANDATE",
      divestTitleEn: "Mandatory 287(g) Sheriff Contracts & Hospital Status Checks",
      divestTitleEs: "Contratos 287(g) Obligatorios e Interrogatorios en Hospitales",
      divestDescEn: "Coercing local sheriffs into ICE jail contracts and forcing hospitals under GA-46 to chill prenatal and emergency care.",
      divestDescEs: "Obligar a los alguaciles a colaborar con ICE y forzar a hospitales a preguntar estatus migratorio, alejando a familias de emergencias.",
      investCode: "HEALTH CARE · CH. 3",
      investStat: "ACA + RGV HOSPITAL",
      investTitleEn: "Medicaid Expansion & RGV Trauma/Specialty Hospital",
      investTitleEs: "Expansión de Medicaid y Hospital de Especialidades en el Valle",
      investDescEn: "Expand ACA Medicaid, restore diverted HHSC clinic funds, lower Rx prices, and fund a local RGV community hospital with specialists.",
      investDescEs: "Expandir Medicaid, restaurar fondos para clínicas comunitarias, bajar precios de medicinas y financiar un hospital regional con especialistas."
    },
    {
      id: "pair-sb4-licenses",
      filterEn: "SB 4 Separation → Licenses & Protections",
      filterEs: "SB 4 Separación → Licencias y Escuelas",
      divestCode: "SB 4 & SB 17",
      divestStat: "ANTI-IMMIGRANT",
      divestTitleEn: "SB 4 Family Separation & Anti-Immigrant Criminalization",
      divestTitleEs: "Ley SB 4 de Separación Familiar y Criminalización",
      divestDescEn: "State immigration crimes (SB 4), Border Patrol state arrest powers (SB 602), and status bans that turn school runs into family crises.",
      divestDescEs: "Delitos estatales de inmigración (SB 4) y prohibiciones que convierten el camino a la escuela o al trabajo en un riesgo constante.",
      investCode: "DIGNITY · CH. 1",
      investStat: "LICENSES FOR ALL",
      investTitleEn: "Driver's Licenses for All & Protected Sensitive Locations",
      investTitleEs: "Licencias de Conducir para Todos y Lugares Sensibles Protegidos",
      investDescEn: "Repeal SB 1 (2011) so all qualified Texans get driver's licenses, register vehicles, and keep schools, churches, and clinics off-limits to ICE.",
      investDescEs: "Derogar SB 1 (2011) para otorgar licencias de conducir a todo residente calificado y blindar escuelas, clínicas e iglesias.",
    },
    {
      id: "pair-preemption-youth",
      filterEn: "Tuitions & Preemption → Texas Dream Act",
      filterEs: "Bloqueos Educativos → Texas Dream Act",
      divestCode: "ED & LICENSE BANS",
      divestStat: "SB 498 THREAT",
      divestTitleEn: "Attacks on Plyler v. Doe, In-State Tuition & Workforce Licenses",
      divestTitleEs: "Ataques a Plyler v. Doe, Matrícula Estatal y Licencias",
      divestDescEn: "Proposals threatening K-12 public school access, stripping Dreamer tuition equity, and blocking trained Texans from CDLs and trades.",
      divestDescEs: "Iniciativas que amenazan la educación K-12, bloquean la matrícula estatal a jóvenes Dreamers e impiden licencias CDL y oficios.",
      investCode: "YOUTH & ED · CH. 6",
      investStat: "DREAM + PLYLER",
      investTitleEn: "Modernized Texas Dream Act, Bilingual Schools & CDLs",
      investTitleEs: "Texas Dream Act Modernizado, Escuelas Bilingües y Licencias CDL",
      investDescEn: "Enshrine Plyler v. Doe in the Texas Constitution, restore in-state tuition & TEXAS Grants, and open occupational licenses regardless of status.",
      investDescEs: "Garantizar Plyler v. Doe en la Constitución estatal, restaurar matrícula estatal y abrir licencias ocupacionales sin barreras de estatus."
    },
    {
      id: "pair-suppression-voting",
      filterEn: "Voter Suppression → Barrier-Free Voting",
      filterEs: "Supresión del Voto → Voto Sin Barreras",
      divestCode: "SB 1 (2021) & SB 16",
      divestStat: "VOTER BARRIERS",
      divestTitleEn: "Voter Suppression, Purges & Anti-LGBTQ+ Censorship",
      divestTitleEs: "Supresión Electoral, Purgas y Censura Anti-LGBTQ+",
      divestDescEn: "Criminalized bilingual voter assistance under SB 1, poll-watcher intimidation, discriminatory maps, and harmful 2025 anti-LGBTQ+ laws.",
      divestDescEs: "Asistencia bilingüe criminalizada bajo SB 1, intimidación en casillas, mapas injustos y leyes discriminatorias de 2025 contra personas LGBTQ+.",
      investCode: "DEMOCRACY · CH. 5 & 7",
      investStat: "2030 CENSUS + VRA",
      investTitleEn: "Barrier-Free Bilingual Voting, 2030 Census & Equality",
      investTitleEs: "Voto Bilingüe Sin Barreras, Censo 2030 e Igualdad Estatal",
      investDescEn: "Repeal SB 1 (2021), launch online voter registration, fund a complete 2030 Census count, and pass statewide LGBTQ+ nondiscrimination.",
      investDescEs: "Derogar SB 1 (2021), crear registro electoral en línea, financiar el Censo 2030 y aprobar protecciones estatales contra la discriminación LGBTQ+."
    }
  ];

  // Natural RGV Spanish translations for State Chapters (keyed by chapter/rec/budget id)
  const STATE_ES = {
    chapters: {
      pueblo_1_immigration_border: {
        title: "Inmigración y Justicia Fronteriza",
        subtitle: "Cada Texano Merece Dignidad, Seguridad y Unidad Familiar, No Militarización",
        narrative: "Toda familia merece vivir sin miedo, permanecer unida y recibir trato digno. Sin embargo, en el Valle del Río Grande, años de militarización fronteriza y leyes punitivas han convertido los traslados diarios al trabajo, la escuela o la tienda en momentos de angustia constante. Cuando el estado gasta recursos públicos en muros, alambre y en separar familias, toda la comunidad paga el precio. Poner fin a la militarización imprudente en la frontera significa elegir la compasión y la seguridad comunitaria."
      },
      pueblo_2_economy_wages: {
        title: "Economía y Salarios Dignos",
        subtitle: "Todo Trabajador Texano Merece un Salario Digno y Costos Justos en el Hogar",
        narrative: "El trabajo duro debe garantizar una vida digna, no una lucha diaria para sobrevivir. En todo el sur de Texas, madres y padres trabajan turnos largos y múltiples empleos solo para ver cómo los recibos de agua, electricidad, comida y seguros superan cada cheque. Cuando una semana completa de trabajo obliga a elegir entre pagar la luz o comprar medicinas, el sistema falla. Subir salarios y proteger a las familias trabajadoras asegura prosperidad compartida."
      },
      pueblo_3_health_care: {
        title: "Atención Médica",
        subtitle: "Cada Texano Merece Salud Accesible, Económica y Completa",
        narrative: "La salud es un derecho humano, no un lujo reservado para quien pueda pagarlo. En nuestras colonias, demasiados vecinos esperan meses por una cita o dejan de surtir sus recetas porque pagar por atención médica significa atrasarse en la renta o los servicios. Las enfermedades prevenibles jamás deben convertirse en crisis de por vida por el código postal, los ingresos o el estatus migratorio."
      },
      pueblo_4_colonia_infrastructure: {
        title: "Infraestructura en Colonias",
        subtitle: "Cada Colonia Merece Calles Seguras, Drenaje Funcional y Servicios Públicos Básicos",
        narrative: "Cada vecindario merece estar seguro, iluminado y habitable sin importar su código postal. En colonias del Valle del Río Grande, las familias aún enfrentan calles inundadas que bloquean ambulancias bajo la lluvia, paradas oscuras donde niñas y niños esperan el autobús escolar y servicios básicos ausentes. Por décadas, miembros de LUPE han caminado sus cuadras para documentar estos peligros y exigir dignidad básica."
      },
      pueblo_5_civic_voting: {
        title: "Participación Cívica y Derecho al Voto",
        subtitle: "Cada Texano Elegible Merece Representación Justa, Accesible e Igualitaria",
        narrative: "Nuestra democracia es más fuerte cuando cada voz elegible es bienvenida y contada. Para las familias trabajadoras del sur de Texas, la urna es cómo defendemos nuestras colonias y exigimos cuentas. Demasiadas veces, barreras fabricadas, reglas confusas y falta de acceso bilingüe o por discapacidad han dificultado votar a las comunidades latinas y trabajadoras."
      },
      pueblo_6_youth_higher_ed: {
        title: "Juventud y Educación Superior",
        subtitle: "Todo Joven en Texas Merece Acceso a la Educación",
        narrative: "El futuro de una persona joven debe definirse por su esfuerzo y sus sueños, no por su código postal o estatus migratorio. En el Valle, miles de estudiantes que crecieron en aulas de Texas desean graduarse, aprender oficios especializados y retribuir a sus comunidades. Cerrarles las puertas de la universidad y de las licencias laborales daña a todo el estado."
      },
      pueblo_7_lgbtq_dignity: {
        title: "Igualdad y Dignidad LGBTQ+",
        subtitle: "Cada Texano Merece Vivir Libre de Discriminación en Comunidades Seguras y Solidarias",
        narrative: "Ningún texano debe ser perseguido por su propio gobierno por quién es o a quién ama. En el Valle del Río Grande, nuestros vecinos, familiares y jóvenes LGBTQ+ merecen entrar a escuelas, trabajos, clínicas y espacios públicos sintiéndose seguros, respetados y bienvenidos. Defender la dignidad y la igualdad ante la ley fortalece a toda nuestra comunidad."
      }
    },
    recs: {
      "p1-rec-1-repeal-anti-immigrant": {
        headline: "Derogar Leyes Punitivas Antiinmigrantes y de Militarización",
        detail: "Derogar SB 4 (2017), SB 4 (2023), SB 8 (2025, acuerdos 287(g) obligatorios), SB 3 (2023, $1.5B fronterizos), SB 602 (2023), SB 17 (2025) y SB 1133 (2023)."
      },
      "p1-rec-2-audit-ols": {
        headline: "Auditar el Gasto de la Operación Lone Star",
        detail: "Ordenar una auditoría independiente y completa de contratos, subvenciones, manejo fiscal y resultados de Operación Lone Star para dar transparencia total a los contribuyentes."
      },
      "p1-rec-3-end-ice-collaboration": {
        headline: "Terminar la Colaboración Estatal y Local con ICE",
        detail: "Desmantelar de inmediato el acuerdo 287(g) de DPS con ICE, prohibir por ley acuerdos 287(g) estatales o locales y vedar el uso de fondos estatales para control migratorio federal."
      },
      "p1-rec-4-sensitive-locations": {
        headline: "Proteger Lugares Sensibles",
        detail: "Codificar protecciones estatales que resguarden escuelas, hospitales, clínicas comunitarias e iglesias frente a operativos de control migratorio."
      },
      "p1-rec-5-detention-transition": {
        headline: "Regular y Transicionar Fuera de la Detención Migratoria",
        detail: "Establecer supervisión estatal y control local sobre centros de detención, impedir que prisiones estatales se conviertan en centros de detención y financiar empleos alternativos."
      },
      "p1-rec-6-drivers-licenses": {
        headline: "Licencias de Conducir, Registro Vehicular y Acceso Público para Todos",
        detail: "Derogar SB 1 (2011) para crear licencias de conducir en Texas para residentes calificados sin importar su estatus migratorio y eliminar requisitos de estatus para registrar vehículos."
      },
      "p2-rec-1-minimum-wage-18": {
        headline: "Subir el Salario Mínimo Estatal a Por lo Menos $18/Hora",
        detail: "Aumentar el salario mínimo estatal de $7.25 a por lo menos $18 por hora e indexarlo a la inflación para cubrir el costo real de vida en el Valle y todo Texas."
      },
      "p2-rec-2-repeal-hb2127": {
        headline: "Derogar la Preempción Local (HB 2127)",
        detail: "Derogar HB 2127 (2023) y devolver a ciudades y condados de Texas la autoridad para establecer salarios mínimos locales más altos y normas de seguridad y descansos por calor."
      },
      "p2-rec-3-utility-insurance": {
        headline: "Frenar Alzas Abusivas en Servicios Públicos y Seguros",
        detail: "Aprobar protecciones estatales para usuarios frente a aumentos excesivos en agua, electricidad y seguros de hogar y auto, exigiendo rendición de cuentas."
      },
      "p2-rec-4-economic-assistance": {
        headline: "Garantizar Asistencia Económica para Todos los Texanos",
        detail: "Asegurar que programas estatales de apoyo laboral, alivio de emergencia y asistencia económica estén abiertos a todos los residentes de Texas sin importar su estatus."
      },
      "p3-rec-1-medicaid-expansion": {
        headline: "Expandir Medicaid Bajo la Ley ACA",
        detail: "Cerrar la brecha de cobertura médica en Texas expandiendo Medicaid bajo ACA para adultos trabajadores de bajos ingresos y rescatando hospitales rurales y fronterizos."
      },
      "p3-rec-2-universal-dental": {
        headline: "Avanzar Hacia Cobertura Universal con Cuidado Dental Básico",
        detail: "Construir cobertura médica universal y asequible para todos los residentes sin importar edad, ingresos o estatus, incluyendo prevención, cuidado dental básico, salud mental y especialistas."
      },
      "p3-rec-3-rx-equipment-costs": {
        headline: "Controlar Costos de Medicamentos y Equipo Médico",
        detail: "Promulgar medidas estatales de control de precios y transparencia para bajar los gastos de bolsillo en recetas esenciales y equipo médico."
      },
      "p4-rec-1-model-subdivision-rules": {
        headline: "Ampliar y Modernizar las Reglas Modelo de Subdivisión",
        detail: "Exigir a desarrolladores infraestructura completa desde el inicio —calles pavimentadas, drenaje pluvial, alumbrado, servicios e hidrantes— con estricta vigilancia del condado y estado."
      },
      "p4-rec-2-county-regulatory-authority": {
        headline: "Ampliar Autoridad Regulatoria del Condado en Colonias",
        detail: "Dar a condados fronterizos y rurales facultad clara para limitar peso de camiones pesados en calles de colonias, atender predios abandonados y frenar tiraderos ilegales."
      },
      "p4-rec-3-road-safety-hydrants": {
        headline: "Exigir Seguridad Vial e Hidrantes Funcionales en Colonias",
        detail: "Fijar normas claras para señalización escolar y topes cerca de paradas de autobús escolar, y definir responsabilidad para instalar y mantener hidrantes contra incendios."
      },
      "p5-rec-1-repeal-sb1-2021": {
        headline: "Derogar la Ley Restrictiva SB 1 (2021)",
        detail: "Eliminar las barreras impuestas por SB 1 sobre horarios de votación anticipada, voto en auto y 24 horas, voto por correo y asistencia a votantes bilingües o con discapacidad."
      },
      "p5-rec-2-2030-census": {
        headline: "Financiar un Conteo Completo y Preciso del Censo 2030",
        detail: "Asignar fondos estatales dedicados —incluyendo recursos reinvertidos de Operación Lone Star— para alcance bilingüe temprano en colonias rumbo al Censo 2030."
      },
      "p5-rec-3-online-voter-reg": {
        headline: "Implementar Registro Electoral en Línea en Todo Texas",
        detail: "Modernizar el sistema electoral creando registro seguro en línea para que todo texano elegible pueda inscribirse o actualizar su dirección fácilmente."
      },
      "p5-rec-4-bilingual-disability-access": {
        headline: "Garantizar Acceso Bilingüe y para Personas con Discapacidad",
        detail: "Fortalecer requisitos obligatorios para boletas y materiales precisos en español, traductores en casillas y adaptaciones accesibles para votantes con discapacidad."
      },
      "p5-rec-5-fair-representation-disinfo": {
        headline: "Proteger la Representación Justa y Frenar Desinformación",
        detail: "Impulsar redistritación justa y transparente contra la dilución del voto latino y frenar campañas engañosas dirigidas a votantes inmigrantes y trabajadores."
      },
      "p6-rec-1-texas-dream-act": {
        headline: "Aprobar un Texas Dream Act Modernizado y Blindado Legalmente",
        detail: "Restaurar la matrícula estatal equitativa y acceso a becas TEXAS Grant para graduados de preparatoria en Texas sin importar su estatus migratorio."
      },
      "p6-rec-2-plyler-v-doe": {
        headline: "Consagrar Plyler v. Doe en la Ley y Constitución de Texas",
        detail: "Blindar en el Código de Educación y en la Constitución estatal el derecho de cada niña y niño a educación pública gratuita PreK-12 sin importar su estatus."
      },
      "p6-rec-3-occupational-licenses": {
        headline: "Eliminar Barreras de Estatus en Licencias Ocupacionales",
        detail: "Suprimir requisitos de estatus migratorio en juntas de licencias de Texas para que residentes capacitados obtengan licencias comerciales (CDL) y certificaciones de oficio."
      },
      "p7-rec-1-repeal-2025-laws": {
        headline: "Derogar Leyes Discriminatorias de 2025",
        detail: "Derogar SB 8 (2.ª Sesión Especial 2025), SB 13 (2025, censura y prohibición de libros en bibliotecas escolares) y HB 229 (2025, restricciones sobre identidad y actas)."
      },
      "p7-rec-2-nondiscrimination": {
        headline: "Aprobar Protecciones Estatales Contra la Discriminación",
        detail: "Promulgar protecciones integrales de derechos civiles que prohíban discriminación por orientación sexual e identidad de género en empleo, vivienda y servicios."
      },
      "p7-rec-3-affirming-healthcare": {
        headline: "Proteger Atención Médica Afirmativa y Libre de Estigma",
        detail: "Eliminar barreras estatales al cuidado médico físico y de salud mental culturalmente sensible y afirmativo para texanos LGBTQ+."
      }
    },
    budgets: {
      "p1-bud-1-divest-ols": {
        headline: "Desinvertir de la Operación Lone Star",
        detail: "Terminar toda asignación estatal a Operación Lone Star y financiar el retiro de boyas, alambre de púas y Guardia Nacional, además de reparar daños comunitarios."
      },
      "p1-bud-2-reinvest-communities": {
        headline: "Reinvertir en Comunidades de Texas",
        detail: "Redirigir miles de millones de Operación Lone Star hacia salud en el sur de Texas, infraestructura en colonias, escuelas públicas y alivio familiar."
      },
      "p2-bud-1-wage-theft-enforcement": {
        headline: "Fortalecer Inspección Contra Robo de Salarios",
        detail: "Financiar plenamente a la Comisión Laboral de Texas (TWC) para combatir el robo de salarios, clasificación errónea y violaciones salariales."
      },
      "p2-bud-2-working-family-relief": {
        headline: "Invertir en Alivio Familiar y Capacitación Laboral",
        detail: "Redirigir fondos de Operación Lone Star hacia alivio económico directo y formación laboral de salarios dignos en el sur de Texas."
      },
      "p3-bud-1-restore-hhsc": {
        headline: "Restaurar Fondos Desviados de Salud (HHSC)",
        detail: "Devolver a los programas de salud pública y red de seguridad de HHSC los fondos estatales desviados hacia Operación Lone Star desde 2022."
      },
      "p3-bud-2-rgv-community-hospital": {
        headline: "Financiar un Hospital Comunitario con Especialistas en el Valle",
        detail: "Asignar fondos estatales dedicados para ampliar infraestructura clínica regional, incluyendo un hospital comunitario con especialistas en el Valle del Río Grande."
      },
      "p3-bud-3-restore-clinics": {
        headline: "Restaurar Financiamiento a Clínicas Comunitarias",
        detail: "Revertir recortes pasados a clínicas de salud reproductiva y ampliar subvenciones a centros de salud comunitarios accesibles en el sur de Texas."
      },
      "p4-bud-1-permanent-streetlighting": {
        headline: "Crear Fondo Permanente de Alumbrado en Colonias",
        detail: "Establecer un fondo estatal permanente para instalar y dar mantenimiento continuo al alumbrado público en colonias para que ningún vecindario quede a oscuras."
      },
      "p4-bud-2-flood-drainage": {
        headline: "Ampliar Fondos de Drenaje y Mitigación de Inundaciones",
        detail: "Aumentar partidas estatales priorizadas específicamente para drenaje pluvial, mantenimiento de canales y prevención de inundaciones en colonias."
      },
      "p4-bud-3-roads-hydrants-waste-housing": {
        headline: "Financiar Calles, Hidrantes, Basura y Reparación de Vivienda",
        detail: "Dedicar fondos de infraestructura para pavimentación rural, hidrantes contra incendios, recolección asequible de basura y reparación de viviendas en colonias."
      },
      "p5-bud-1-county-election-admin": {
        headline: "Financiar Administración Electoral del Condado y Educación Bilingüe",
        detail: "Otorgar subvenciones estatales a condados rurales y del sur de Texas para ampliar casillas, capacitar trabajadores electorales bilingües y equipo accesible."
      }
    },
    red_lines_intro: "Aunque la 90.ª Legislatura presenta una oportunidad histórica para avanzar reformas proactivas, LUPE sigue plenamente organizada para mantener la línea contra propuestas dañinas, especialmente en el Senado de Texas y durante las negociaciones presupuestarias. Nos opondremos y movilizaremos contra cualquier proyecto o partida presupuestaria que:",
    red_lines: {
      "redline-1-operation-lone-star": {
        headline: "Extienda o Amplíe la Operación Lone Star",
        detail: "Cualquier nueva partida estatal para muros fronterizos, boyas, alambre de púas, despliegues de Guardia Nacional o fuerzas estatales de control migratorio."
      },
      "redline-2-anti-immigrant-enforcement": {
        headline: "Profundice la Persecución o Detención Antiinmigrante",
        detail: "Cualquier proyecto que amplíe acuerdos 287(g) obligatorios, cree nuevos delitos por estatus, convierta cárceles estatales en centros de detención o fuerce a hospitales y escuelas a reportar estatus."
      },
      "redline-3-local-control-workers": {
        headline: "Recorte Control Local o Protecciones Laborales",
        detail: "Cualquier ampliación de la preempción estatal que impida a ciudades y condados subir salarios locales, proteger trabajadores contra el calor o atender riesgos en colonias."
      },
      "redline-4-safety-net-colonia-cuts": {
        headline: "Recorte o Desvíe Fondos de Salud y Colonias",
        detail: "Cualquier desvío de recursos de HHSC, Medicaid, CHIP, clínicas comunitarias, agua, control de inundaciones o infraestructura rural fuera del sur de Texas."
      },
      "redline-5-voting-access-dilution": {
        headline: "Restrinja el Voto o Diluya la Representación",
        detail: "Cualquier nueva barrera de ciudadanía para votar, purgas de padrones, límites a la asistencia bilingüe o por discapacidad, intimidación de observadores, mapas discriminatorios o exclusión del Censo 2030."
      },
      "redline-6-students-lgbtq": {
        headline: "Ataque a Estudiantes Inmigrantes o Texanos LGBTQ+",
        detail: "Cualquier intento de restringir la inscripción escolar bajo Plyler v. Doe, levantar barreras a la universidad o impulsar leyes anti-LGBTQ+ en baños, actas, salud o censura de libros."
      }
    }
  };

  const FED_ES = {
    "fed-ch-1": {
      title: "Ciudadanía Permanente, Actualización del Registro (INA § 249) y Protección DACA/Dreamers",
      theme: "Legalización Ganada, Unidad Familiar y Permanencia para Dreamers",
      tier: "Mandato Central Nivel 1",
      recs: [
        "Aprobar un camino limpio y permanente hacia la residencia y ciudadanía estadounidense para beneficiarios de DACA, Dreamers y titulares de TPS/DED mediante la Ley Dream and Promise (H.R. 1589) y Dream Act (S. 3348), incorporando los 14 Puntos de LUPE.",
        "Actualizar la Sección 249 de la Ley de Inmigración y Nacionalidad (Registro) para reemplazar la fecha obsoleta de 1972 por un plazo móvil de 7 años de presencia continua, abriendo tarjetas verdes a millones de madres y padres de familias mixtas.",
        "Rechazar permisos temporales de segunda clase sin camino a la ciudadanía, multas punitivas o mandatos nacionales de E-Verify salvo que vengan ligados a ciudadanía universal sin barreras.",
        "Blindar los permisos de trabajo DACA y permisos de viaje anticipado frente a fallos judiciales mientras se amplían exenciones de tarifas de USCIS en español en el sur de Texas."
      ]
    },
    "fed-ch-2": {
      title: "Derrotar 'Bracero 2.0' (H.R. 4367 / H.R. 9535) y Lograr Visas Portátiles + Derechos Laborales",
      theme: "Paridad Salarial Agrícola, Portabilidad de Visas y Fin al Cautiverio Laboral",
      tier: "Línea Roja Defensiva",
      recs: [
        "Derrotar cualquier reintroducción o anexo en la Ley Agrícola de 'Bracero 2.0' (H.R. 4367) o H.R. 9535, que recortan salarios agrícolas (AEWR) a $9.25/hora en Texas y expanden contratos cautivos todo el año sin camino a residencia.",
        "Enmendar la legislación agrícola (H.R. 3227) para garantizar portabilidad total de visas en manos del trabajador y cambiar de empleador sin perder estatus ante robo de salario o abuso por calor.",
        "Proteger e indexar al alza las tarifas salariales AEWR del USDA/DOL, extender horas extra bajo FLSA a trabajadores agrícolas y responsabilizar solidariamente a contratistas abusivos.",
        "Codificar Acción Diferida por Disputas Laborales (DALE) y certificaciones rápidas de visas U/T para trabajadores que cooperen en investigaciones de OSHA o robo salarial."
      ]
    },
    "fed-ch-3": {
      title: "Desinvertir de Detención DHS/ICE, 287(g) y Muro; Invertir en Comunidades Fronterizas",
      theme: "Desmilitarización Fronteriza, Lugares Sensibles y Derechos Civiles",
      tier: "Línea Roja Defensiva",
      recs: [
        "Adjuntar candados presupuestarios en DHS para reducir camas de detención de ICE, prohibir fondos federales para contratos 287(g) y redirigir fondos del muro hacia modernización comercial de puertos de entrada.",
        "Codificar la Ley de Protección a Lugares Sensibles (H.R. 1061 / S. 455) creando un perímetro legal de 1,000 pies alrededor de escuelas, paradas escolares, clínicas FQHC, iglesias, bancos de alimentos y refugios.",
        "Exigir cámaras corporales y de patrulla encendidas todo el tiempo en CBP e ICE, prohibiendo reconocimiento facial en vivo y máscaras que oculten identidad (H.R. 11080 / S. 3683).",
        "Hacer valer las demandas de rendición de cuentas fronteriza del condado de Starr: frenar expropiaciones del muro en planicies del Río Grande y proteger residentes de colonias en retenes interiores."
      ]
    },
    "fed-ch-4": {
      title: "Infraestructura Federal de Colonias, Drenaje, Luz Para Todos CDBG y Cero Contrapartida",
      theme: "Reserva HUD CDBG, FEMA BRIC 0% Contrapartida, USDA 306C e Internet",
      tier: "Prioridad Presupuestaria",
      recs: [
        "Aprobar H.R. 4498 y modernizar Cranston-Gonzalez § 916: elevar el límite poblacional a 2M, ampliar del 10% al 15% la reserva estatal CDBG para colonias e incluir alumbrado solar/LED ('Luz Para Todos'), drenaje e internet subterráneo.",
        "Enmendar la Ley Stafford § 203 y H.R. 4669 para asegurar fondos permanentes FEMA BRIC/HMGP con cobertura federal del 100% (0% contrapartida local) para colonias no incorporadas.",
        "Incrementar asignaciones para USDA 306C de Agua y Saneamiento en Colonias, Instalaciones Comunitarias y el programa EPA-NADBank BWIP para resolver el rezago sanitario fronterizo.",
        "Asegurar que fondos NTIA BEAD y Subvenciones de Equidad Digital prioricen manzanas censales de colonias del Valle con planes accesibles mensuales."
      ]
    },
    "fed-ch-5": {
      title: "Norma Federal Contra Calor (OSHA), Salario Digno y Justicia Fiscal ITIN",
      theme: "Ley Asunción Valdivia, Regla OSHA 29 CFR § 1910.148 y Equidad Fiscal",
      tier: "Mandato Central Nivel 1",
      recs: [
        "Aprobar la Ley Asunción Valdivia de Prevención de Enfermedades y Muertes por Calor (H.R. 4443 / S. 2298) estableciendo una norma federal obligatoria que supere la preempción de HB 2127 en Texas.",
        "Defender la regla propuesta de OSHA sobre calor (29 CFR § 1910.148) manteniendo el umbral inicial de 80°F, descansos pagados obligatorios de 15 minutos desde 90°F, capacitación en español y protección contra represalias.",
        "Restaurar el Crédito Tributario por Hijos (CTC) y EITC para familias trabajadoras con ITIN y revertir recortes de nutrición SNAP de P.L. 119-21 mediante H.R. 6088 / S. 3281.",
        "Aumentar el salario mínimo federal hacia un salario digno y reforzar la vigilancia bilingüe de Horas y Salarios del Departamento de Trabajo en el sur de Texas."
      ]
    },
    "fed-ch-6": {
      title: "Equidad en Salud (Ley HEAL para Familias Inmigrantes) y Derecho al Voto (Ley John R. Lewis)",
      theme: "Eliminar Espera de 5 Años en Medicaid/CHIP, Fondos Multianuales FQHC y Preaprobación VRA",
      tier: "Mandato Central Nivel 1",
      recs: [
        "Aprobar la Ley HEAL para Familias Inmigrantes para eliminar la espera federal de 5 años en Medicaid y CHIP y abrir el mercado ACA sin importar el estatus migratorio.",
        "Derogar las trampas de requisitos laborales en Medicaid de P.L. 119-21 (H.R. 11194 / S. 2556) y reautorizar fondos obligatorios multianuales para Centros Comunitarios de Salud (FQHC) en el Valle.",
        "Aprobar la Ley de Avance del Derecho al Voto John R. Lewis (H.R. 14 / S. 2523) para restaurar la preaprobación nacional, proteger boletas bilingües de Sección 203 y defender a votantes del sur de Texas.",
        "Reforzar el cumplimiento federal de acceso lingüístico bajo Sección 203 y prevenir cierres de casillas en colonias o redistritaciones discriminatorias."
      ]
    }
  };

  // ============================================================================
  // HELPERS
  // ============================================================================
  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(key) {
    const dict = UI_COPY[state.lang] || UI_COPY.en;
    return dict[key] !== undefined ? dict[key] : (UI_COPY.en[key] || key);
  }

  function showToast(msg) {
    const el = document.getElementById("lupeToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      el.classList.remove("show");
    }, 3400);
  }

  function copyToClipboard(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(okMsg);
      }).catch(function () {
        fallbackCopy(text, okMsg);
      });
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(okMsg);
    } catch (_) {
      showToast(okMsg);
    }
    document.body.removeChild(ta);
  }

  function readUrlState() {
    const sp = new URLSearchParams(window.location.search);
    const lang = sp.get("lang");
    if (lang === "es" || lang === "en") state.lang = lang;
    const scope = sp.get("scope");
    if (scope === "tx" || scope === "dc") state.scope = scope;
    const issue = sp.get("issue");
    if (issue) state.issue = issue;
  }

  function syncUrlState() {
    const sp = new URLSearchParams();
    if (state.lang !== "en") sp.set("lang", state.lang);
    if (state.scope !== "tx") sp.set("scope", state.scope);
    if (state.issue !== "ALL") sp.set("issue", state.issue);
    const qs = sp.toString();
    const nextUrl = window.location.pathname + (qs ? "?" + qs : "") + window.location.hash;
    try {
      window.history.replaceState(null, "", nextUrl);
    } catch (_) {}
  }

  // Match real bills from LUPE_LEGISLATIVE_BUNDLE for each State or Federal chapter
  function getBillsForStateChapter(ch) {
    const txBills = ALL_BILLS.filter(function (b) { return b.jurisdiction === "TX"; });
    if (ch.id === "pueblo_4_colonia_infrastructure") {
      return txBills.filter(function (b) {
        return b.primary_pillar === "luz_para_todos_streetlights_subdivision" ||
          b.primary_pillar === "colonia_drainage_flood_mitigation" ||
          b.bill_uid === "TX_90R_90R-HB869" ||
          b.bill_uid === "TX_89R_BENCHMARK_89R-SB1405";
      });
    }
    if (ch.id === "pueblo_6_youth_higher_ed") {
      return txBills.filter(function (b) {
        return b.primary_pillar === "broadband_digital_inclusion" &&
          b.bill_uid !== "TX_90R_90R-HB869" &&
          b.bill_uid !== "TX_89R_BENCHMARK_89R-SB1405";
      });
    }
    return txBills.filter(function (b) {
      return b.primary_pillar === ch.mapped_pillar;
    });
  }

  function getBillsForFederalChapter(ch) {
    const dcBills = ALL_BILLS.filter(function (b) { return b.jurisdiction === "DC"; });
    const nums = Array.isArray(ch.linked_bill_numbers) ? ch.linked_bill_numbers : [];
    const matched = dcBills.filter(function (b) {
      return nums.some(function (n) {
        return b.bill_number === n || (b.bill_number && b.bill_number.indexOf(n) !== -1) || (n && n.indexOf(b.bill_number) !== -1);
      });
    });
    return matched;
  }

  function stanceClass(stance) {
    const s = (stance || "").toLowerCase();
    if (s === "support") return "stance-support";
    if (s === "oppose") return "stance-oppose";
    if (s === "amend") return "stance-amend";
    return "stance-monitor";
  }

  function stanceLabel(stance) {
    if (state.lang !== "es") return stance || "Monitor";
    const s = (stance || "").toLowerCase();
    if (s === "support") return "Apoyar";
    if (s === "oppose") return "Oponer";
    if (s === "amend") return "Enmendar";
    return "Vigilar";
  }

  const SVG_ICONS = {
    share: '<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    mail: '<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
    copy: '<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    capitol: '<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V10"/><path d="M19 21V10"/><path d="M9 21V10"/><path d="M15 21V10"/><path d="M2 10h20L12 3 2 10z"/></svg>'
  };

  // Authentic lupenet.org Documentary Photography mapped to key State & Federal Chapters
  const CHAPTER_MEDIA = {
    pueblo_1_immigration_border: {
      src: "assets/photo_homepage_rompe_muro.jpg",
      pos: "center 30%",
      altEn: "LUPE members carrying hand-painted ¡ROMPE EL MURO! banner in McAllen, Texas",
      tagEn: "MCALLEN, TX · ¡ROMPE EL MURO!",
      tagEs: "MCALLEN, TX · ¡ROMPE EL MURO!",
      captionEn: "RGV families march with hand-painted ¡Rompe el Muro! banners demanding border demilitarization and family unity.",
      captionEs: "Familias del Valle marchan con la manta ¡Rompe el Muro! exigiendo desmilitarización fronteriza y unidad familiar."
    },
    pueblo_2_economy_wages: {
      src: "assets/photo_cumbre_2026_vote.jpg",
      pos: "center 22%",
      altEn: "LUPE Comité de Economía members displaying Texas $7.25 minimum wage comparison chart at Cumbre 2026",
      tagEn: "COMITÉ DE ECONOMÍA · PHARR, TX",
      tagEs: "COMITÉ DE ECONOMÍA · PHARR, TX",
      captionEn: "Comité de Economía members spotlight Texas's $7.25 wage floor at Cumbre de Miembros 2026 to launch the $18/hr campaign.",
      captionEs: "El Comité de Economía expone el salario de $7.25 en Texas durante la Cumbre 2026 para impulsar la meta de $18/hora."
    },
    pueblo_4_colonia_infrastructure: {
      src: "assets/photo_luz_streetlights.png",
      pos: "center center",
      altEn: "Luz Para Todos colonia streetlights illuminating a Rio Grande Valley street",
      tagEn: "LUZ PARA TODOS · RGV COLONIAS",
      tagEs: "LUZ PARA TODOS · COLONIAS DEL VALLE",
      captionEn: "Colonia streetlighting won through LUPE's Luz Para Todos organizing across rural Hidalgo and Cameron Counties.",
      captionEs: "Alumbrado público ganado mediante la campaña Luz Para Todos de LUPE en colonias de Hidalgo y Cameron."
    },
    pueblo_5_civic_voting: {
      src: "assets/photo_marcha_2026_crowd.jpg",
      pos: "center 25%",
      altEn: "LUPE members rallying together during Marcha del Pueblo in the Rio Grande Valley",
      tagEn: "MARCHA DEL PUEBLO · RGV",
      tagEs: "MARCHA DEL PUEBLO · VALLE",
      captionEn: "Hundreds of Valley voters and families mobilize to defend bilingual ballot access and a full 2030 Census count.",
      captionEs: "Cientos de votantes y familias del Valle se movilizan por boletas bilingües y un conteo completo del Censo 2030."
    },
    pueblo_6_youth_higher_ed: {
      src: "assets/photo_daca_membership.jpg",
      pos: "center 22%",
      altEn: "Multigenerational LUPE members and youth standing together at press conference",
      tagEn: "RGV YOUTH & FAMILIES",
      tagEs: "JUVENTUD Y FAMILIAS DEL VALLE",
      captionEn: "Multigenerational LUPE members defend Plyler v. Doe, Texas Dream Act tuition equity, and occupational licenses.",
      captionEs: "Miembros multigeneracionales de LUPE defienden Plyler v. Doe, la matrícula estatal del Texas Dream Act y licencias laborales."
    },
    "fed-ch-1": {
      src: "assets/photo_daca_membership.jpg",
      pos: "center 22%",
      altEn: "LUPE members and Dreamers standing together in defense of DACA and permanent citizenship",
      tagEn: "DEFEND DACA · #AQUINOSQUEDAMOS",
      tagEs: "DEFENDER DACA · #AQUINOSQUEDAMOS",
      captionEn: "RGV mixed-status families and Dreamers demand permanent citizenship via Dream & Promise and INA § 249 Registry.",
      captionEs: "Familias mixtas y Dreamers del Valle exigen ciudadanía permanente mediante Dream & Promise y Registro INA § 249."
    },
    "fed-ch-3": {
      src: "assets/photo_homepage_rompe_muro.jpg",
      pos: "center 30%",
      altEn: "LUPE members carrying ¡ROMPE EL MURO! banner in McAllen, Texas",
      tagEn: "BORDER ACCOUNTABILITY · MCALLEN",
      tagEs: "JUSTICIA FRONTERIZA · MCALLEN",
      captionEn: "Community leaders in Starr and Hidalgo Counties challenge wall seizures and interior enforcement checkpoints.",
      captionEs: "Líderes de Starr e Hidalgo enfrentan expropiaciones del muro y abusos en retenes interiores."
    },
    "fed-ch-4": {
      src: "assets/photo_luz_streetlights.png",
      pos: "center center",
      altEn: "Luz Para Todos colonia streetlights in South Texas",
      tagEn: "HUD CDBG & FEMA BRIC 0% MATCH",
      tagEs: "HUD CDBG Y FEMA BRIC 0% CONTRAPARTIDA",
      captionEn: "Federal Cranston-Gonzalez CDBG set-asides and 0%-match FEMA BRIC grants bring streetlights and flood drainage to colonias.",
      captionEs: "Fondos federales CDBG y FEMA BRIC sin contrapartida llevan alumbrado y drenaje pluvial a nuestras colonias."
    },
    "fed-ch-6": {
      src: "assets/pd_us_capitol_dc.jpg",
      pos: "center 35%",
      altEn: "West Front of the U.S. Capitol in Washington, D.C.",
      tagEn: "WASHINGTON, D.C. · 120TH CONGRESS",
      tagEs: "WASHINGTON, D.C. · 120.º CONGRESO",
      captionEn: "South Texas delegations carry the John R. Lewis Voting Rights Act and HEAL for Immigrant Families Act to Capitol Hill.",
      captionEs: "Delegaciones del sur de Texas llevan la Ley John R. Lewis y la Ley HEAL al Capitolio en Washington."
    }
  };

  function padChapterNum(num) {
    const n = Number(num);
    return n < 10 ? "0" + n : String(n);
  }

  function renderChapterMediaStrip(chId) {
    const media = CHAPTER_MEDIA[chId];
    if (!media) return "";
    const tag = state.lang === "es" ? media.tagEs : media.tagEn;
    const cap = state.lang === "es" ? media.captionEs : media.captionEn;
    return (
      '<figure class="chapter-doc-figure">' +
        '<div class="chapter-doc-media">' +
          '<img src="' + escHtml(media.src) + '" alt="' + escHtml(media.altEn) + '" class="chapter-doc-img" style="object-position:' + escHtml(media.pos || "center center") + ';" />' +
        "</div>" +
        '<figcaption class="chapter-doc-cap">' +
          '<span class="chapter-doc-tag">' + escHtml(tag) + "</span>" +
          '<span class="chapter-doc-text">' + escHtml(cap) + "</span>" +
        "</figcaption>" +
      "</figure>"
    );
  }

  function renderFederalSpotlight() {
    return (
      '<article class="fed-spotlight-card" aria-label="Federal Roundtable Spotlight">' +
        '<div class="fed-spotlight-media">' +
          '<img src="assets/photo_salon_2026_roundtable.jpg" alt="U.S. Sen. Alex Padilla with LUPE President Tania Chávez Camacho and community leaders inside LUPE San Juan Salón on May 28, 2026" class="fed-spotlight-img" />' +
        "</div>" +
        '<div class="fed-spotlight-body">' +
          '<div class="fed-spotlight-kicker">' + escHtml(t("fed_spotlight_kicker")) + "</div>" +
          '<h3 class="fed-spotlight-title">' + escHtml(t("fed_spotlight_title")) + "</h3>" +
          '<p class="fed-spotlight-caption">' + escHtml(t("fed_spotlight_caption")) + "</p>" +
        "</div>" +
      "</article>"
    );
  }

  // ============================================================================
  // RENDER STATIC I18N SHELL
  // ============================================================================
  function renderStaticCopy() {
    document.documentElement.lang = state.lang;

    const i18nNodes = document.querySelectorAll("[data-i18n]");
    i18nNodes.forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (key === "footer_hq" || key === "footer_offices") {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    const btnEn = document.getElementById("btnLangEn");
    const btnEs = document.getElementById("btnLangEs");
    if (btnEn && btnEs) {
      btnEn.classList.toggle("active", state.lang === "en");
      btnEs.classList.toggle("active", state.lang === "es");
    }

    const heroEyebrow = document.getElementById("heroEyebrow");
    const heroMarker = document.getElementById("heroMarkerAccent");
    const heroHeadline = document.getElementById("heroHeadline");
    const heroLead = document.getElementById("heroLead");
    const heroQuoteText = document.getElementById("heroQuoteText");
    const heroQuoteCite = document.getElementById("heroQuoteCite");
    const ctaLangText = document.getElementById("ctaToggleLangText");
    const ctaPrintText = document.getElementById("ctaPrintReportText");
    const ctaTrackText = document.getElementById("ctaTrackBillsText");

    if (heroEyebrow) heroEyebrow.textContent = t("hero_eyebrow");
    if (heroMarker) heroMarker.textContent = t("hero_marker");
    if (heroHeadline) heroHeadline.innerHTML = t("hero_headline_html");
    if (heroLead) heroLead.innerHTML = t("hero_lead");
    if (heroQuoteText) heroQuoteText.textContent = t("hero_quote_text");
    if (heroQuoteCite) heroQuoteCite.textContent = t("hero_quote_cite");
    if (ctaLangText) ctaLangText.textContent = t("cta_lang");
    if (ctaPrintText) ctaPrintText.textContent = t("cta_print");
    if (ctaTrackText) ctaTrackText.textContent = t("cta_track");
  }

  // ============================================================================
  // SECTION B1: PREAMBLE CARDS
  // ============================================================================
  function renderPreamble() {
    const container = document.getElementById("preambleCards");
    if (!container) return;
    const paragraphs = state.lang === "es"
      ? PREAMBLE_ES
      : (Array.isArray(PUEBLO.preamble) ? PUEBLO.preamble : []);
    const tags = PREAMBLE_TAGS[state.lang] || PREAMBLE_TAGS.en;

    container.innerHTML = paragraphs.map(function (para, idx) {
      const isLead = idx === 4 || idx === 0;
      return (
        '<article class="preamble-card' + (idx === 4 ? " preamble-card-lead" : "") + '">' +
          '<div class="preamble-card-tag">' + escHtml(tags[idx] || ("0" + (idx + 1))) + "</div>" +
          "<p>" + escHtml(para) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  // ============================================================================
  // SECTION B2: DIVEST VS INVEST INTERACTIVE LEDGER
  // ============================================================================
  function renderLedger() {
    const filterRow = document.getElementById("ledgerFilterRow");
    const divestList = document.getElementById("divestList");
    const investList = document.getElementById("investList");
    if (!filterRow || !divestList || !investList) return;

    const filterBtns = [
      '<button class="ledger-pair-btn' + (state.selectedLedgerPair === "ALL" ? " active" : "") + '" data-pair="ALL" type="button">' +
        escHtml(t("all_pairs")) +
      "</button>"
    ].concat(LEDGER_PAIRS.map(function (p) {
      const lbl = state.lang === "es" ? p.filterEs : p.filterEn;
      return (
        '<button class="ledger-pair-btn' + (state.selectedLedgerPair === p.id ? " active" : "") + '" data-pair="' + escHtml(p.id) + '" type="button">' +
          escHtml(lbl) +
        "</button>"
      );
    }));
    filterRow.innerHTML = filterBtns.join("");

    divestList.innerHTML = LEDGER_PAIRS.map(function (p) {
      const isSelected = state.selectedLedgerPair === p.id;
      const isDimmed = state.selectedLedgerPair !== "ALL" && !isSelected;
      const title = state.lang === "es" ? p.divestTitleEs : p.divestTitleEn;
      const desc = state.lang === "es" ? p.divestDescEs : p.divestDescEn;
      return (
        '<button class="ledger-item' + (isSelected ? " is-selected-divest" : "") + (isDimmed ? " is-dimmed" : "") + '" data-pair-toggle="' + escHtml(p.id) + '" type="button">' +
          '<div class="ledger-item-top">' +
            '<span class="ledger-item-code code-divest">✕ ' + escHtml(p.divestCode) + "</span>" +
            '<span class="ledger-item-stat">' + escHtml(p.divestStat) + "</span>" +
          "</div>" +
          '<div class="ledger-item-title">' + escHtml(title) + "</div>" +
          '<div class="ledger-item-desc">' + escHtml(desc) + "</div>" +
        "</button>"
      );
    }).join("");

    investList.innerHTML = LEDGER_PAIRS.map(function (p) {
      const isSelected = state.selectedLedgerPair === p.id;
      const isDimmed = state.selectedLedgerPair !== "ALL" && !isSelected;
      const title = state.lang === "es" ? p.investTitleEs : p.investTitleEn;
      const desc = state.lang === "es" ? p.investDescEs : p.investDescEn;
      return (
        '<button class="ledger-item' + (isSelected ? " is-selected-invest" : "") + (isDimmed ? " is-dimmed" : "") + '" data-pair-toggle="' + escHtml(p.id) + '" type="button">' +
          '<div class="ledger-item-top">' +
            '<span class="ledger-item-code code-invest">✓ ' + escHtml(p.investCode) + "</span>" +
            '<span class="ledger-item-stat">' + escHtml(p.investStat) + "</span>" +
          "</div>" +
          '<div class="ledger-item-title">' + escHtml(title) + "</div>" +
          '<div class="ledger-item-desc">' + escHtml(desc) + "</div>" +
        "</button>"
      );
    }).join("");
  }

  // ============================================================================
  // SECTION C: INTERACTIVE ISSUE EXPLORER (TX 90R & FEDERAL 120TH)
  // ============================================================================
  function renderIssueExplorer() {
    const tabTx = document.getElementById("tabScopeTx");
    const tabDc = document.getElementById("tabScopeDc");
    const filterBar = document.getElementById("issueFilterBar");
    const stage = document.getElementById("chaptersStage");
    if (!tabTx || !tabDc || !filterBar || !stage) return;

    tabTx.classList.toggle("active", state.scope === "tx");
    tabTx.setAttribute("aria-selected", state.scope === "tx" ? "true" : "false");
    tabDc.classList.toggle("active", state.scope === "dc");
    tabDc.setAttribute("aria-selected", state.scope === "dc" ? "true" : "false");

    const chapters = state.scope === "tx"
      ? (Array.isArray(PUEBLO.chapters) ? PUEBLO.chapters : [])
      : (Array.isArray(FED_AGENDA.chapters) ? FED_AGENDA.chapters : []);

    // Ensure current issue filter exists in active scope
    if (state.issue !== "ALL" && !chapters.some(function (c) { return c.id === state.issue; })) {
      state.issue = "ALL";
    }

    // Quick Jump-Filter Pills
    const pills = [
      '<button class="issue-pill' + (state.issue === "ALL" ? " active" : "") + '" data-issue="ALL" type="button">' +
        escHtml(t("all_issues")) + " (" + chapters.length + ")" +
      "</button>"
    ].concat(chapters.map(function (c) {
      let shortTitle = c.title;
      if (state.lang === "es") {
        if (state.scope === "tx" && STATE_ES.chapters[c.id]) {
          shortTitle = STATE_ES.chapters[c.id].title;
        } else if (state.scope === "dc" && FED_ES[c.id]) {
          shortTitle = FED_ES[c.id].title;
        }
      }
      if (shortTitle.length > 42) shortTitle = shortTitle.slice(0, 40) + "…";
      return (
        '<button class="issue-pill' + (state.issue === c.id ? " active" : "") + '" data-issue="' + escHtml(c.id) + '" type="button">' +
          '<span class="pill-num">' + escHtml(padChapterNum(c.number)) + "</span> " + escHtml(shortTitle) +
        "</button>"
      );
    }));
    filterBar.innerHTML = pills.join("");

    const visibleChapters = state.issue === "ALL"
      ? chapters
      : chapters.filter(function (c) { return c.id === state.issue; });

    if (state.scope === "tx") {
      stage.innerHTML = visibleChapters.map(renderStateChapterCard).join("");
    } else {
      stage.innerHTML = renderFederalSpotlight() + visibleChapters.map(renderFederalChapterCard).join("");
    }
  }

  function renderStateChapterCard(ch) {
    const esCh = (state.lang === "es" && STATE_ES.chapters[ch.id]) || null;
    const chTitle = esCh ? esCh.title : ch.title;
    const chSub = esCh ? esCh.subtitle : ch.subtitle;
    const chNarr = esCh ? esCh.narrative : ch.narrative;
    const cumbreMeta = (CUMBRES.pillar_to_cumbre_badge && CUMBRES.pillar_to_cumbre_badge[ch.mapped_pillar]) || null;
    const linkedBills = getBillsForStateChapter(ch);

    const recsHtml = (ch.policy_recommendations || []).map(function (rec) {
      const esRec = (state.lang === "es" && STATE_ES.recs[rec.id]) || null;
      const rHead = esRec ? esRec.headline : rec.headline;
      const rDetail = esRec ? esRec.detail : rec.detail;
      const laws = Array.isArray(rec.target_statutes_or_laws) ? rec.target_statutes_or_laws : [];
      const tmplId = rec.template_id || ch.default_template_id || "";
      const draftHref = "index.html?view=drafter" + (tmplId ? "&tmpl=" + encodeURIComponent(tmplId) : "");

      return (
        '<article class="rec-card">' +
          "<div>" +
            '<h4 class="rec-headline">' + escHtml(rHead) + "</h4>" +
            '<p class="rec-detail">' + escHtml(rDetail) + "</p>" +
            (laws.length
              ? '<div class="statute-badges">' + laws.map(function (l) {
                  return '<span class="statute-badge">' + escHtml(l) + "</span>";
                }).join("") + "</div>"
              : "") +
          "</div>" +
          '<div class="rec-actions">' +
            '<a class="draft-link-btn" href="' + draftHref + '">' + escHtml(t("draft_btn")) + "</a>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    const budgets = Array.isArray(ch.budget_priorities) ? ch.budget_priorities : [];
    const budgetHtml = budgets.length
      ? '<div class="budget-callout-box">' +
          '<h4 class="budget-callout-title">' + escHtml(t("budget_heading")) + "</h4>" +
          '<div class="budget-items-grid">' +
            budgets.map(function (bp) {
              const esBp = (state.lang === "es" && STATE_ES.budgets[bp.id]) || null;
              return (
                '<div class="budget-item">' +
                  "<h5>" + escHtml(esBp ? esBp.headline : bp.headline) + "</h5>" +
                  "<p>" + escHtml(esBp ? esBp.detail : bp.detail) + "</p>" +
                "</div>"
              );
            }).join("") +
          "</div>" +
        "</div>"
      : "";

    const linkedBillsHtml =
      '<div class="linked-bills-box">' +
        '<div class="linked-bills-head">' +
          '<div class="linked-bills-title">' +
            "<span>" + escHtml(t("linked_bills_tx")) + "</span>" +
            '<span class="linked-count-pill">' + linkedBills.length + "</span>" +
          "</div>" +
          '<a class="linked-tracker-all" href="index.html?pillar=' + encodeURIComponent(ch.mapped_pillar || "ALL") + '">' +
            escHtml(t("see_all_tx")) +
          "</a>" +
        "</div>" +
        '<div class="linked-bills-list">' +
          linkedBills.slice(0, 6).map(function (b) {
            return (
              '<a class="linked-bill-chip" href="index.html?bill=' + encodeURIComponent(b.bill_uid) + '">' +
                '<div class="lbc-top">' +
                  '<span class="lbc-num">' + escHtml(b.bill_number) + "</span>" +
                  '<span class="stance-tag ' + stanceClass(b.stance) + '">' + escHtml(stanceLabel(b.stance)) + "</span>" +
                "</div>" +
                '<div class="lbc-title">' + escHtml(b.title || b.caption || "") + "</div>" +
              "</a>"
            );
          }).join("") +
        "</div>" +
      "</div>";

    const chMediaHtml = renderChapterMediaStrip(ch.id);
    const introRowClass = chMediaHtml ? "chapter-intro-grid has-media" : "chapter-intro-grid";

    return (
      '<article class="chapter-card" id="card-' + escHtml(ch.id) + '">' +
        '<header class="chapter-banner">' +
          '<div class="chapter-banner-meta">' +
            '<span class="chapter-num-badge">' + escHtml(t("chapter_prefix_tx")) + " " + escHtml(padChapterNum(ch.number)) + "</span>" +
            (cumbreMeta ? '<span class="chapter-cumbre-tag">' + escHtml(cumbreMeta.tag) + "</span>" : "") +
          "</div>" +
          '<h3 class="chapter-title">' + escHtml(chTitle) + "</h3>" +
          '<p class="chapter-subtitle">' + escHtml(chSub) + "</p>" +
        "</header>" +
        '<div class="chapter-body">' +
          '<div class="' + introRowClass + '">' +
            '<div class="chapter-narrative">' +
              '<div class="chapter-narrative-kicker">' + escHtml(t("story_kicker")) + "</div>" +
              "<p>" + escHtml(chNarr) + "</p>" +
            "</div>" +
            chMediaHtml +
          "</div>" +
          "<div>" +
            '<h4 class="subsection-heading">' + escHtml(t("demands_heading")) + "</h4>" +
            '<div class="recs-grid">' + recsHtml + "</div>" +
          "</div>" +
          budgetHtml +
          linkedBillsHtml +
          '<div class="mobilize-bar">' +
            '<span class="mobilize-label">' + escHtml(t("mobilize_label")) + "</span>" +
            '<div class="mobilize-actions">' +
              '<button class="mob-btn mob-btn-whatsapp" data-wa-scope="tx" data-wa-id="' + escHtml(ch.id) + '" type="button">' + SVG_ICONS.share + "<span>" + escHtml(t("btn_whatsapp")) + "</span></button>" +
              '<button class="mob-btn mob-btn-legislator" data-leg-scope="tx" data-leg-id="' + escHtml(ch.id) + '" type="button">' + SVG_ICONS.mail + "<span>" + escHtml(t("btn_legislator")) + "</span></button>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderFederalChapterCard(ch) {
    const esFed = (state.lang === "es" && FED_ES[ch.id]) || null;
    const chTitle = esFed ? esFed.title : ch.title;
    const chTheme = esFed ? esFed.theme : ch.theme;
    const chTier = esFed ? esFed.tier : ch.priority_tier;
    const recs = Array.isArray(ch.recommendations) ? ch.recommendations : [];
    const linkedBills = getBillsForFederalChapter(ch);

    let tierCls = "tier-core";
    if ((ch.priority_tier || "").toLowerCase().includes("red line")) tierCls = "tier-redline";
    else if ((ch.priority_tier || "").toLowerCase().includes("appropriations")) tierCls = "tier-approp";

    const recsHtml = recs.map(function (recText, idx) {
      const displayTxt = (esFed && esFed.recs && esFed.recs[idx]) ? esFed.recs[idx] : recText;
      return (
        '<article class="rec-card">' +
          "<div>" +
            '<h4 class="rec-headline">' + escHtml(t("chapter_prefix_dc")) + " " + ch.number + " · #" + (idx + 1) + "</h5>" +
            '<p class="rec-detail">' + escHtml(displayTxt) + "</p>" +
          "</div>" +
          '<div class="rec-actions">' +
            '<a class="draft-link-btn" href="federal.html?view=fed_drafter">' + escHtml(t("draft_fed_btn")) + "</a>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    const linkedBillsHtml =
      '<div class="linked-bills-box">' +
        '<div class="linked-bills-head">' +
          '<div class="linked-bills-title">' +
            "<span>" + escHtml(t("linked_bills_dc")) + "</span>" +
            '<span class="linked-count-pill">' + linkedBills.length + "</span>" +
          "</div>" +
          '<a class="linked-tracker-all" href="federal.html">' + escHtml(t("see_all_dc")) + "</a>" +
        "</div>" +
        '<div class="linked-bills-list">' +
          linkedBills.map(function (b) {
            return (
              '<a class="linked-bill-chip" href="federal.html?bill=' + encodeURIComponent(b.bill_uid) + '">' +
                '<div class="lbc-top">' +
                  '<span class="lbc-num">' + escHtml(b.bill_number) + "</span>" +
                  '<span class="stance-tag ' + stanceClass(b.stance) + '">' + escHtml(stanceLabel(b.stance)) + "</span>" +
                "</div>" +
                '<div class="lbc-title">' + escHtml(b.title || b.caption || "") + "</div>" +
              "</a>"
            );
          }).join("") +
        "</div>" +
      "</div>";

    const chMediaHtml = renderChapterMediaStrip(ch.id);

    return (
      '<article class="chapter-card" id="card-' + escHtml(ch.id) + '">' +
        '<header class="chapter-banner chapter-banner-fed">' +
          '<div class="chapter-banner-meta">' +
            '<span class="chapter-num-badge">' + escHtml(t("chapter_prefix_dc")) + " " + escHtml(padChapterNum(ch.number)) + "</span>" +
            '<span class="chapter-tier-badge ' + tierCls + '">' + escHtml(chTier) + "</span>" +
          "</div>" +
          '<h3 class="chapter-title">' + escHtml(chTitle) + "</h3>" +
          '<p class="chapter-subtitle">' + escHtml(chTheme) + "</p>" +
        "</header>" +
        '<div class="chapter-body">' +
          chMediaHtml +
          "<div>" +
            '<h4 class="subsection-heading">' + escHtml(t("demands_heading")) + "</h4>" +
            '<div class="recs-grid">' + recsHtml + "</div>" +
          "</div>" +
          linkedBillsHtml +
          '<div class="mobilize-bar">' +
            '<span class="mobilize-label">' + escHtml(t("mobilize_label")) + "</span>" +
            '<div class="mobilize-actions">' +
              '<button class="mob-btn mob-btn-whatsapp" data-wa-scope="dc" data-wa-id="' + escHtml(ch.id) + '" type="button">' + SVG_ICONS.share + "<span>" + escHtml(t("btn_whatsapp")) + "</span></button>" +
              '<button class="mob-btn mob-btn-legislator" data-leg-scope="dc" data-leg-id="' + escHtml(ch.id) + '" type="button">' + SVG_ICONS.mail + "<span>" + escHtml(t("btn_legislator")) + "</span></button>" +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  // ============================================================================
  // SECTION D: 6 NON-NEGOTIABLE RED LINES
  // ============================================================================
  function renderRedLines() {
    const introEl = document.getElementById("redLinesIntro");
    const gridEl = document.getElementById("redLinesGrid");
    if (!introEl || !gridEl) return;

    introEl.textContent = state.lang === "es"
      ? STATE_ES.red_lines_intro
      : (PUEBLO.red_lines_intro || "");

    const lines = Array.isArray(PUEBLO.defensive_red_lines) ? PUEBLO.defensive_red_lines : [];
    gridEl.innerHTML = lines.map(function (rl, idx) {
      const esRl = (state.lang === "es" && STATE_ES.red_lines[rl.id]) || null;
      const tmpl = rl.template_id || "tlc-defensive-floor-amendment";
      return (
        '<article class="redline-card">' +
          "<div>" +
            '<div class="redline-top">' +
              '<span class="redline-num">' + escHtml(t("redline_badge")) + " · 0" + (idx + 1) + "</span>" +
            "</div>" +
            '<h3 style="margin-top:10px;">' + escHtml(esRl ? esRl.headline : rl.headline) + "</h3>" +
            '<p style="margin-top:8px;">' + escHtml(esRl ? esRl.detail : rl.detail) + "</p>" +
            '<div class="redline-watch" style="margin-top:12px;">' +
              "<strong>" + escHtml(t("redline_watch_label")) + "</strong> " + escHtml(rl.watch_target || "") +
            "</div>" +
          "</div>" +
          '<a class="redline-cta" href="index.html?view=drafter&tmpl=' + encodeURIComponent(tmpl) + '">' +
            escHtml(t("redline_draft_btn")) +
          "</a>" +
        "</article>"
      );
    }).join("");
  }

  // ============================================================================
  // SECTION E: GRASSROOTS MANDATE TIMELINE & FOOTER CONTACTS
  // ============================================================================
  function renderTimelineAndFooter() {
    const stepsEl = document.getElementById("processStepsGrid");
    const timelineEl = document.getElementById("mandateTimeline");
    const contactsEl = document.getElementById("footerContactsGrid");

    if (stepsEl) {
      const stepsEs = [
        { step: "01 · Juntas Caseras", title: "Reuniones Vecinales en Colonias", detail: "Meses antes de la cumbre, residentes y familias trabajadoras se reúnen en juntas caseras en Hidalgo, Cameron, Starr y Willacy para identificar los problemas diarios." },
        { step: "02 · Grupos de Trabajo", title: "Mesas de Resoluciones de Miembros", detail: "Grupos dirigidos por miembros recopilan los hallazgos y redactan resoluciones parlamentarias con evidencia comunitaria y mandatos de acción." },
        { step: "03 · La Cumbre y Boletas Amarillas", title: "Testimonios y Voto Democrático", detail: "Delegados presentan cada resolución con testimonios vivos; los miembros activos votan con boletas amarillas para priorizar los siguientes dos años." },
        { step: "04 · Comités → Austin y D.C.", title: "Comités Permanentes y Campañas", detail: "Las resoluciones ganadoras forman Comités (Valle Fuerte, Valle Libre; Luz Para Todos) que impulsan peticiones en condados, proyectos 90R y el 120.º Congreso." }
      ];
      const rawSteps = (CUMBRES.democratic_process && CUMBRES.democratic_process.steps) || [];
      const steps = state.lang === "es" ? stepsEs : rawSteps;
      stepsEl.innerHTML = steps.map(function (st) {
        return (
          '<article class="process-step-card">' +
            '<div class="process-step-code">' + escHtml(st.step) + "</div>" +
            "<h3>" + escHtml(st.title) + "</h3>" +
            "<p>" + escHtml(st.detail) + "</p>" +
          "</article>"
        );
      }).join("");
    }

    if (timelineEl) {
      const summits = Array.isArray(CUMBRES.summits) ? CUMBRES.summits : [];
      const s2022 = summits.find(function (s) { return s.year === "2022"; });
      const s2024 = summits.find(function (s) { return s.year === "2024"; });
      const s2026 = summits.find(function (s) { return s.year === "2026"; });

      const nodes = [
        {
          year: "OCT 21, 2022",
          title: state.lang === "es" ? "Cumbre de Colonias 2022 (8 Resoluciones)" : (s2022 ? s2022.name_en : "Cumbre de Colonias 2022"),
          meta: s2022 ? s2022.location : "San Juan, Texas",
          desc: state.lang === "es"
            ? "Más de 100 delegados de colonias lanzaron Luz Para Todos, drenaje pluvial (Colonia San Carlos) y permisos de conducir para todos."
            : "100+ colonia delegates launched Luz Para Todos streetlighting, flood drainage (Colonia San Carlos), and Texas driving permits for all.",
          url: s2022 ? (state.lang === "es" ? s2022.hub_url_es : s2022.hub_url_en) : "https://lupenet.org/cumbre-2022-resolutions/",
          linkLabel: state.lang === "es" ? "Ver Resoluciones 2022 ↗" : "View 2022 Resolutions ↗",
          highlight: false
        },
        {
          year: "SEPT 14, 2024",
          title: state.lang === "es" ? "Cumbre de Miembros 2024 (10 Resoluciones)" : (s2024 ? s2024.name_en : "Cumbre de Miembros 2024"),
          meta: s2024 ? s2024.location : "San Juan, Texas",
          desc: state.lang === "es"
            ? "Ampliada a toda la base de más de 8,000 miembros con 10 resoluciones bilingües oficiales sobre reforma migratoria, salud, empleo y protección del voto."
            : "Expanded to LUPE's entire 8,000+ membership base with 10 bilingual resolutions spanning immigration reform, health care, jobs, and voter protection.",
          url: s2024 ? (state.lang === "es" ? s2024.hub_url_es : s2024.hub_url_en) : "https://lupenet.org/cumbre-de-miembros-2024/",
          linkLabel: state.lang === "es" ? "Ver Resoluciones 2024 ↗" : "View 2024 Resolutions ↗",
          highlight: false
        },
        {
          year: "AUG 29, 2026",
          title: state.lang === "es" ? "Cumbre de Miembros 2026 (Mandato 2026–2028)" : (s2026 ? s2026.name_en : "Cumbre de Miembros 2026"),
          meta: s2026 ? s2026.location : "Pharr, Texas",
          desc: state.lang === "es"
            ? "Más de 190 miembros votantes con boletas amarillas aprobaron los 7 capítulos de La Agenda del Pueblo y los Comités de acción hacia Austin y Washington."
            : "190+ voting LUPE members cast yellow ballots establishing The Pueblo Agenda's 7 State chapters and member-led action Comités.",
          url: s2026 ? (state.lang === "es" ? s2026.hub_url_es : s2026.hub_url_en) : "https://lupenet.org/2026/09/10/cumbre-de-miembros-2026/",
          linkLabel: state.lang === "es" ? "Ver Cumbre 2026 ↗" : "View 2026 Cumbre ↗",
          highlight: true
        },
        {
          year: "2027 SESSION",
          title: state.lang === "es" ? "Marcha del Pueblo 2027, Austin 90R y 120.º Congreso" : "Marcha del Pueblo 2027, Austin 90R & 120th Congress",
          meta: "Pharr → Texas Capitol → Washington, D.C.",
          desc: state.lang === "es"
            ? "Movilización regional en el Valle del Río Grande, delegaciones de testigos en Austin y visitas al Congreso en Washington para convertir las demandas en ley."
            : "Regional RGV Cesar Chavez legacy mobilization, Texas Capitol witness delegations, and D.C. congressional advocacy turning member demands into law.",
          url: "https://lupenet.org/marcha-del-pueblo-2027/",
          linkLabel: state.lang === "es" ? "Ver Marcha del Pueblo ↗" : "View Marcha del Pueblo ↗",
          highlight: true
        }
      ];

      timelineEl.innerHTML = nodes.map(function (n) {
        return (
          '<article class="timeline-node' + (n.highlight ? " timeline-node-highlight" : "") + '">' +
            "<div>" +
              '<div class="timeline-year">' + escHtml(n.year) + "</div>" +
              "<h4>" + escHtml(n.title) + "</h4>" +
              '<div class="timeline-meta">' + escHtml(n.meta) + "</div>" +
              '<p style="margin-top:8px;">' + escHtml(n.desc) + "</p>" +
            "</div>" +
            '<a class="timeline-link" href="' + escHtml(n.url) + '" target="_blank" rel="noopener noreferrer">' + escHtml(n.linkLabel) + "</a>" +
          "</article>"
        );
      }).join("");
    }

    if (contactsEl) {
      const contacts = Array.isArray(PUEBLO.contacts) ? PUEBLO.contacts : [];
      contactsEl.innerHTML = contacts.map(function (c) {
        return (
          '<div class="contact-card">' +
            '<div class="contact-name">' + escHtml(c.name) + "</div>" +
            '<div class="contact-role">' + escHtml(c.role) + "</div>" +
            '<a class="contact-email" href="mailto:' + escHtml(c.email) + '">' + escHtml(c.email) + "</a>" +
          "</div>"
        );
      }).join("");
    }
  }

  // ============================================================================
  // WHATSAPP / SOCIAL SHARE & LEGISLATOR ADVOCACY SCRIPT MODAL
  // ============================================================================
  function getChapterByScopeAndId(scope, id) {
    if (scope === "tx") {
      return (PUEBLO.chapters || []).find(function (c) { return c.id === id; }) || null;
    }
    return (FED_AGENDA.chapters || []).find(function (c) { return c.id === id; }) || null;
  }

  function buildWhatsAppMessage(scope, id) {
    const ch = getChapterByScopeAndId(scope, id);
    if (!ch) return "";
    const pageUrl = window.location.href.split("#")[0];

    if (scope === "tx") {
      const esCh = STATE_ES.chapters[ch.id] || {};
      const firstRec = (ch.policy_recommendations && ch.policy_recommendations[0]) || {};
      const esFirst = STATE_ES.recs[firstRec.id] || {};
      if (state.lang === "es") {
        return (
          "*LA AGENDA DEL PUEBLO (LUPE — 90.ª Sesión de Texas)*\n" +
          "Capítulo " + ch.number + ": *" + (esCh.title || ch.title) + "*\n\n" +
          "Desinvertir del daño, invertir en El Pueblo:\n" +
          "• " + (esFirst.headline || firstRec.headline || ch.subtitle) + "\n" +
          "• " + (esCh.subtitle || ch.subtitle) + "\n\n" +
          "¡Comparte con tu comité y familia! Lee el capítulo completo: " + pageUrl
        );
      }
      return (
        "*THE PUEBLO AGENDA (LUPE — 90th Texas Session)*\n" +
        "Chapter " + ch.number + ": *" + ch.title + "*\n" +
        "_" + (esCh.title || ch.title) + "_\n\n" +
        "Divest from Harm, Invest in El Pueblo:\n" +
        "• " + (firstRec.headline || ch.subtitle) + "\n" +
        "• " + ch.subtitle + "\n\n" +
        "Share with your comité & neighbors! Read the full agenda: " + pageUrl
      );
    }

    const esFed = FED_ES[ch.id] || {};
    if (state.lang === "es") {
      return (
        "*AGENDA FEDERAL DE LUPE (120.º Congreso)*\n" +
        "Capítulo Federal " + ch.number + ": *" + (esFed.title || ch.title) + "*\n\n" +
        "• " + ((esFed.recs && esFed.recs[0]) || (ch.recommendations && ch.recommendations[0]) || ch.theme) + "\n\n" +
        "¡Comparte con tu comité en el Valle! Lee más: " + pageUrl
      );
    }
    return (
      "*LUPE FEDERAL AGENDA (120th U.S. Congress)*\n" +
      "Federal Chapter " + ch.number + ": *" + ch.title + "*\n\n" +
      "• " + ((ch.recommendations && ch.recommendations[0]) || ch.theme) + "\n\n" +
      "Share with your RGV comité! Read more: " + pageUrl
    );
  }

  function buildLegislatorScript(scope, id, rep, scriptLang) {
    const ch = getChapterByScopeAndId(scope, id);
    if (!ch) return "";
    const repTitle = rep
      ? (rep.chamber.indexOf("Senate") !== -1 ? "Senator " : "Representative ") + rep.name + " (" + rep.district + ")"
      : (scope === "tx" ? "Texas Legislator" : "Member of Congress");

    if (scope === "tx") {
      const esCh = STATE_ES.chapters[ch.id] || {};
      const recs = (ch.policy_recommendations || []).slice(0, 3);
      if (scriptLang === "es") {
        const bullets = recs.map(function (r) {
          const er = STATE_ES.recs[r.id] || {};
          return "- " + (er.headline || r.headline);
        }).join("\n");
        return (
          "Estimado/a " + repTitle + ":\n\n" +
          "Le escribo como residente del Valle del Río Grande y miembro/aliado de La Unión del Pueblo Entero (LUPE) para pedirle su apoyo firme al Capítulo " + ch.number + " de La Agenda del Pueblo: " + (esCh.title || ch.title) + ".\n\n" +
          "Nuestras familias exigen desinvertir de políticas dañinas y costosas como la Operación Lone Star e invertir en El Pueblo mediante:\n" +
          bullets + "\n\n" +
          "Las familias trabajadoras de nuestras colonias esperan su voto y liderazgo en esta 90.ª Sesión Legislativa de Texas.\n\n" +
          "Atentamente,\n[Tu Nombre]\n[Tu Colonia / Ciudad, TX]"
        );
      }
      const bulletsEn = recs.map(function (r) {
        return "- " + r.headline;
      }).join("\n");
      return (
        "Dear " + repTitle + ",\n\n" +
        "I am writing as a Rio Grande Valley constituent and supporter of La Unión del Pueblo Entero (LUPE) to urge your strong support for Chapter " + ch.number + " of The Pueblo Agenda: " + ch.title + ".\n\n" +
        "Working families across South Texas call on the 90th Texas Legislature to divest from harmful, wasteful enforcement and invest directly in El Pueblo by advancing:\n" +
        bulletsEn + "\n\n" +
        "Please stand with RGV families and cosponsor these solutions during the 90th Regular Session.\n\n" +
        "Sincerely,\n[Your Name]\n[Your Colonia / City, TX]"
      );
    }

    const esFed = FED_ES[ch.id] || {};
    if (scriptLang === "es") {
      const fBullets = ((esFed.recs || ch.recommendations || []).slice(0, 2)).map(function (txt) {
        return "- " + txt;
      }).join("\n");
      return (
        "Estimado/a " + repTitle + ":\n\n" +
        "Como residente del sur de Texas y miembro/aliado de LUPE, le pido actuar en el 120.º Congreso sobre nuestra prioridad federal: " + (esFed.title || ch.title) + ".\n\n" +
        "Le pedimos apoyar:\n" + fBullets + "\n\n" +
        "Gracias por defender a las familias trabajadoras del Valle del Río Grande.\n\n" +
        "Atentamente,\n[Tu Nombre]\n[Tu Ciudad, TX]"
      );
    }
    const fBulletsEn = ((ch.recommendations || []).slice(0, 2)).map(function (txt) {
      return "- " + txt;
    }).join("\n");
    return (
      "Dear " + repTitle + ",\n\n" +
      "As a South Texas constituent and supporter of La Unión del Pueblo Entero (LUPE), I urge you to champion our 120th Congress priority: " + ch.title + ".\n\n" +
      "Specifically, we ask you to act on:\n" + fBulletsEn + "\n\n" +
      "Thank you for standing with Rio Grande Valley working families.\n\n" +
      "Sincerely,\n[Your Name]\n[Your City, TX]"
    );
  }

  let activeModalContext = null;

  function openAdvocacyModal(scope, id) {
    const backdrop = document.getElementById("advocacyModalBackdrop");
    const titleEl = document.getElementById("advocacyModalTitle");
    const kickerEl = document.getElementById("advocacyModalKicker");
    const bodyEl = document.getElementById("advocacyModalBody");
    const ch = getChapterByScopeAndId(scope, id);
    if (!backdrop || !titleEl || !bodyEl || !ch) return;

    const jur = scope === "tx" ? "TX" : "DC";
    const reps = ALL_DELEGATION.filter(function (d) { return d.jurisdiction === jur; });
    const defaultRep = reps[0] || null;
    const chTitle = scope === "tx"
      ? ((state.lang === "es" && STATE_ES.chapters[ch.id] && STATE_ES.chapters[ch.id].title) || ch.title)
      : ((state.lang === "es" && FED_ES[ch.id] && FED_ES[ch.id].title) || ch.title);

    activeModalContext = {
      scope: scope,
      id: id,
      scriptLang: state.lang,
      repId: defaultRep ? defaultRep.id : ""
    };

    if (kickerEl) kickerEl.textContent = t("modal_kicker");
    titleEl.textContent = t("modal_title_prefix") + " " + chTitle;

    const optionsHtml = reps.map(function (r) {
      return '<option value="' + escHtml(r.id) + '">' + escHtml(r.district + " — " + r.name + " (" + r.party + ") · " + r.chamber) + "</option>";
    }).join("");

    const initialScript = buildLegislatorScript(scope, id, defaultRep, activeModalContext.scriptLang);
    const repNote = defaultRep
      ? ((defaultRep.colonia_footprint ? "Footprint: " + defaultRep.colonia_footprint + " · " : "") +
          (defaultRep.contact && defaultRep.contact.role_note ? defaultRep.contact.role_note : ""))
      : "";

    const whipUrl = scope === "tx" ? "index.html?view=delegation" : "federal.html?view=fed_delegation";

    bodyEl.innerHTML =
      '<div class="modal-field-row">' +
        '<label class="modal-field-label" for="modalRepSelect">' + escHtml(t("modal_rep_label")) + "</label>" +
        '<select class="modal-select" id="modalRepSelect">' + optionsHtml + "</select>" +
      "</div>" +
      '<div class="modal-rep-note" id="modalRepNote">' + escHtml(repNote) + "</div>" +
      '<div class="modal-field-row">' +
        '<span class="modal-field-label">' + escHtml(t("modal_lang_label")) + "</span>" +
        '<div class="lang-toggle-group">' +
          '<button class="lang-btn' + (activeModalContext.scriptLang === "en" ? " active" : "") + '" id="modalLangEn" type="button">ENGLISH</button>' +
          '<button class="lang-btn' + (activeModalContext.scriptLang === "es" ? " active" : "") + '" id="modalLangEs" type="button">ESPAÑOL</button>' +
        "</div>" +
      "</div>" +
      '<div class="modal-field-row">' +
        '<label class="modal-field-label" for="modalScriptTextarea">' + escHtml(t("modal_script_label")) + "</label>" +
        '<textarea class="modal-textarea" id="modalScriptTextarea">' + escHtml(initialScript) + "</textarea>" +
      "</div>" +
      '<div class="modal-actions-row">' +
        '<button class="cta-btn cta-gold" id="modalCopyScriptBtn" type="button">' + SVG_ICONS.copy + "<span>" + escHtml(t("modal_copy_btn")) + "</span></button>" +
        '<a class="cta-btn cta-cobalt" href="' + whipUrl + '">' + SVG_ICONS.capitol + "<span>" + escHtml(t("modal_portal_btn")) + "</span></a>" +
      "</div>";

    backdrop.hidden = false;

    const sel = document.getElementById("modalRepSelect");
    const ta = document.getElementById("modalScriptTextarea");
    const noteEl = document.getElementById("modalRepNote");
    const mEn = document.getElementById("modalLangEn");
    const mEs = document.getElementById("modalLangEs");
    const copyBtn = document.getElementById("modalCopyScriptBtn");

    function refreshScript() {
      const rep = reps.find(function (r) { return r.id === activeModalContext.repId; }) || null;
      if (ta) ta.value = buildLegislatorScript(scope, id, rep, activeModalContext.scriptLang);
      if (noteEl && rep) {
        noteEl.textContent = (rep.colonia_footprint ? "Footprint: " + rep.colonia_footprint + " · " : "") +
          (rep.contact && rep.contact.role_note ? rep.contact.role_note : "");
      }
      if (mEn && mEs) {
        mEn.classList.toggle("active", activeModalContext.scriptLang === "en");
        mEs.classList.toggle("active", activeModalContext.scriptLang === "es");
      }
    }

    if (sel) {
      sel.addEventListener("change", function () {
        activeModalContext.repId = sel.value;
        refreshScript();
      });
    }
    if (mEn) {
      mEn.addEventListener("click", function () {
        activeModalContext.scriptLang = "en";
        refreshScript();
      });
    }
    if (mEs) {
      mEs.addEventListener("click", function () {
        activeModalContext.scriptLang = "es";
        refreshScript();
      });
    }
    if (copyBtn && ta) {
      copyBtn.addEventListener("click", function () {
        copyToClipboard(ta.value, t("toast_copied_script"));
      });
    }
  }

  function closeAdvocacyModal() {
    const backdrop = document.getElementById("advocacyModalBackdrop");
    if (backdrop) backdrop.hidden = true;
    activeModalContext = null;
  }

  // ============================================================================
  // FULL RENDER & EVENT WIRING
  // ============================================================================
  function renderAll() {
    renderStaticCopy();
    renderPreamble();
    renderLedger();
    renderIssueExplorer();
    renderRedLines();
    renderTimelineAndFooter();
  }

  function setLanguage(lang) {
    if (lang !== "en" && lang !== "es") return;
    state.lang = lang;
    syncUrlState();
    renderAll();
  }

  function wireEvents() {
    const btnEn = document.getElementById("btnLangEn");
    const btnEs = document.getElementById("btnLangEs");
    const ctaLang = document.getElementById("ctaToggleLang");
    const btnStickyPrint = document.getElementById("btnStickyPrint");
    const ctaPrint = document.getElementById("ctaPrintReport");
    const btnCalloutPrint = document.getElementById("btnCalloutPrint");
    const tabTx = document.getElementById("tabScopeTx");
    const tabDc = document.getElementById("tabScopeDc");
    const btnCloseModal = document.getElementById("btnCloseAdvocacyModal");
    const modalBackdrop = document.getElementById("advocacyModalBackdrop");

    if (btnEn) btnEn.addEventListener("click", function () { setLanguage("en"); });
    if (btnEs) btnEs.addEventListener("click", function () { setLanguage("es"); });
    if (ctaLang) {
      ctaLang.addEventListener("click", function () {
        setLanguage(state.lang === "en" ? "es" : "en");
      });
    }

    function triggerPrint() {
      window.print();
    }
    if (btnStickyPrint) btnStickyPrint.addEventListener("click", triggerPrint);
    if (ctaPrint) ctaPrint.addEventListener("click", triggerPrint);
    if (btnCalloutPrint) btnCalloutPrint.addEventListener("click", triggerPrint);

    if (tabTx) {
      tabTx.addEventListener("click", function () {
        state.scope = "tx";
        state.issue = "ALL";
        syncUrlState();
        renderIssueExplorer();
      });
    }
    if (tabDc) {
      tabDc.addEventListener("click", function () {
        state.scope = "dc";
        state.issue = "ALL";
        syncUrlState();
        renderIssueExplorer();
      });
    }

    if (btnCloseModal) btnCloseModal.addEventListener("click", closeAdvocacyModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", function (e) {
        if (e.target === modalBackdrop) closeAdvocacyModal();
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modalBackdrop && !modalBackdrop.hidden) {
        closeAdvocacyModal();
      }
    });

    // Event delegation for ledger, issue pills, WhatsApp share, and legislator modal
    document.addEventListener("click", function (e) {
      const pairBtn = e.target.closest("[data-pair]");
      if (pairBtn) {
        state.selectedLedgerPair = pairBtn.getAttribute("data-pair") || "ALL";
        renderLedger();
        return;
      }

      const pairToggle = e.target.closest("[data-pair-toggle]");
      if (pairToggle) {
        const pid = pairToggle.getAttribute("data-pair-toggle");
        state.selectedLedgerPair = state.selectedLedgerPair === pid ? "ALL" : pid;
        renderLedger();
        return;
      }

      const issuePill = e.target.closest("[data-issue]");
      if (issuePill) {
        state.issue = issuePill.getAttribute("data-issue") || "ALL";
        syncUrlState();
        renderIssueExplorer();
        return;
      }

      const waBtn = e.target.closest("[data-wa-id]");
      if (waBtn) {
        const waScope = waBtn.getAttribute("data-wa-scope") || "tx";
        const waId = waBtn.getAttribute("data-wa-id") || "";
        const msg = buildWhatsAppMessage(waScope, waId);
        if (msg) copyToClipboard(msg, t("toast_copied_wa"));
        return;
      }

      const legBtn = e.target.closest("[data-leg-id]");
      if (legBtn) {
        const legScope = legBtn.getAttribute("data-leg-scope") || "tx";
        const legId = legBtn.getAttribute("data-leg-id") || "";
        openAdvocacyModal(legScope, legId);
      }
    });
  }

  readUrlState();
  wireEvents();
  renderAll();
})();
