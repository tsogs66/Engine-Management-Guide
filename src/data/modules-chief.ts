import type { Module } from "@/lib/types";

export const chiefModules: Module[] = [
  {
    slug: "command",
    track: "chief",
    number: 1,
    title: "Command of the department: standing orders and the SMS",
    duration: "1 week / first ten days in rank",
    focus: "You no longer 'help the Chief'. You are the technical commander. The Master must be able to trust your word on whether the ship can sail.",
    stcwFunctions: ["F4", "F1"],
    objectives: [
      { id: "c1-k1", level: "know", text: "State the Chief Engineer's legal and SMS responsibilities versus the Master's overriding authority.", stcw: "STCW I/14, ISM 5" },
      { id: "c1-d1", level: "do", text: "Write vessel-specific Standing Orders and the first week's Daily Orders; take signatures before anyone stands a watch." },
      { id: "c1-l1", level: "lead", text: "Set call-out criteria, night orders, and the standard for defect reporting to the office." },
      { id: "c1-p1", level: "prove", text: "Show an inspector the signed orders, the last Master's briefing note, and an open defect that the office has answered." },
    ],
    theory: [
      {
        heading: "STCW definition",
        body: "The chief engineer officer is the senior engineer officer responsible for the mechanical propulsion of the ship and for the operation and maintenance of mechanical and electrical installations. In an emergency you have overriding authority for the ship's technical operation, exercised with the Master. The 2nd is your representative. You remain accountable.",
      },
      {
        heading: "Standing orders are a vetting item",
        body: "SIRE 2.0 and CDI both test whether Standing Orders exist, whether they reinforce company expectations, and whether officers have signed them. Generic orders copied from the last ship fail when the inspector asks about this ship's UMS, this ship's fuel, or this ship's one-man night round.",
      },
    ],
    actualWork: [
      { title: "The first 72 hours", detail: "Walk every space you own, including steering, emergency generator, bosun's store hydraulics, and the incinerator flat. Read the last two Superintendents' reports, last PSC, last vetting, open conditions of class, and the officer matrix. Then write orders that match this ship, not your last one." },
      { title: "Daily conversation with the Master", detail: "Fuel, water, lube, critical defects, survey windows, and any reduction of redundancy. If you cannot sail at full manoeuvring power, the Master hears it from you before the agent does." },
      { title: "You are the ORB and the bunker signature", detail: "False records are how Chiefs lose licences and liberty in the United States and elsewhere. If a number is impossible, it is not entered." },
    ],
    examples: [
      { vessel: "VLCC", trade: "Ras Tanura — Ningbo", region: "Arabian Gulf / East Asia", lesson: "A new Chief issued yesterday's standing orders from a container ship. SIRE 2.0 inspector asked about IG blower interlocks and cargo-pump trips. The orders were silent. Finding against process — and against the human element of leadership." },
      { vessel: "Ice-class tanker", trade: "Primorsk — Rotterdam winter", region: "Baltic / North Europe", lesson: "Standing orders that ignored sub-zero sea chests and trace heating. Paris MoU later asked about Polar / winter procedures. The 2nd knew the plant; the Chief's orders did not." },
    ],
    inspectionAngle:
      "Every visitor will decide in the first twenty minutes whether you run the department or the department runs you. Signed orders, a clean defect list, and a 2nd who can speak without fear are the evidence.",
    assessment: [
      "Submit Standing Orders for this ship, reviewed against SIRE/CDI/RISQ questions.",
      "Oral: three things you would tell the Master that would delay sailing, and how you would phrase them.",
    ],
  },
  {
    slug: "survey-command",
    track: "chief",
    number: 2,
    title: "Class, flag and statutory survey command",
    duration: "1 week",
    focus: "Annual, intermediate, special, occasional, CMS/PMS, conditions of class, and the RO who wears two hats.",
    stcwFunctions: ["F4", "F3"],
    objectives: [
      { id: "c2-k1", level: "know", text: "Explain the five-year class cycle and which engine-room items belong to annual versus special survey." },
      { id: "c2-d1", level: "do", text: "Build a 12-month survey calendar: class, statutory, flag ASI, ISM/ISPS/MLC, and commercial inspections." },
      { id: "c2-l1", level: "lead", text: "Prepare the plant and the files so a surveyor can work without hunting for keys or last year's measurements." },
      { id: "c2-p1", level: "prove", text: "Close or escalate every condition of class before it becomes a PSC statutory-certificate problem." },
    ],
    theory: [
      {
        heading: "What class is doing in your engine room",
        body: "IACS societies (DNV, LR, BV, ABS, ClassNK, KR, CCS, RINA, IRS and others) confirm that hull and machinery still meet the rules. Annual survey is a general examination and tests. Intermediate (2nd or 3rd anniversary) is deeper. Special / renewal at five years is a re-verification: openings, measurements, and often drydock. Continuous Machinery Survey spreads special-survey items across the cycle — only if your records are good enough to credit.",
      },
      {
        heading: "The RO problem",
        body: "The same surveyor may endorse statutory certificates (SOLAS, MARPOL, Load Line, BWM) for the flag. If you hide a defect from class, you have also hidden it from the flag. Tokyo MoU has reported rises in RO-responsible detentions where maintenance was poor. That lands on the company — and on your name in the last survey file.",
      },
    ],
    actualWork: [
      { title: "Before the surveyor climbs down the engine-room stair", detail: "Open the spaces, isolate what must be isolated, provide lighting, and lay out measurement sheets, spare-part evidence, and the last oil analysis. Do not offer lunch before you offer the crankcase door." },
      { title: "Conditions of class are not wallpaper", detail: "A condition to 'renew FO flexible hoses by next annual' that is still there at PSC is a statutory story. You own the due date. The 2nd owns the physical job." },
      { title: "Flag Annual Safety Inspection", detail: "Liberia, Marshall Islands, Panama, Bahamas, Singapore and others send or appoint inspectors. They will look at ER leaks, electrical fittings, bilges, guards, and ISM records. Treat ASI with the same seriousness as PSC — it is often how the flag decides whether you are an embarrassment." },
    ],
    examples: [
      { vessel: "Capesize", trade: "Special survey in a Zhoushan yard", region: "East Asia", lesson: "Chief who left CMS files to the 2nd without review. Surveyor would not credit three items. Extra days on the dock were the Chief's, not the 2nd's." },
      { vessel: "Product tanker", trade: "Annual class + flag ASI in Piraeus", region: "Europe", lesson: "Liberian inspector used the engine-room checklist: leaks, lighting, alarm panel, OMD, sea chest, bilges. The Chief walked with the inspector. The 2nd stayed on the job that would have failed the walk." },
    ],
    inspectionAngle:
      "PSC detentions for overdue surveys and expired certificates are still in every annual report. A Chief who does not know the next due date is not in command.",
    assessment: [
      "Produce the ship's survey status in one page: overdue, due in 90 days, conditions, memoranda.",
      "Write the email to the superintendent requesting class attendance after a ME turbocharger failure at sea.",
    ],
  },
  {
    slug: "psc-command",
    track: "chief",
    number: 3,
    title: "PSC command: Paris, Tokyo, AMSA, USCG and the other MoUs",
    duration: "1 week",
    focus: "How a Chief Engineer runs the engine department during port State control from Europe to Asia and the United States.",
    stcwFunctions: ["F4"],
    objectives: [
      { id: "c3-k1", level: "know", text: "Explain initial versus more-detailed inspection, clear grounds, and detention versus deficiency." },
      { id: "c3-d1", level: "do", text: "Run the engine-room side of a PSC: opening brief, escort plan, tests, and closing meeting notes." },
      { id: "c3-l1", level: "lead", text: "Decide which operational tests are safe today and say no, with a reason, to any test that would starve a running engine." },
      { id: "c3-p1", level: "prove", text: "Close last-port deficiencies with evidence before the next PSCO asks." },
    ],
    theory: [
      {
        heading: "The regimes your trades will meet",
        body: "Paris MoU (Europe and North Atlantic), Tokyo MoU (Asia-Pacific), Indian Ocean MoU, USCG (its own regime), AMSA (Tokyo and Indian Ocean, with a national style), plus Black Sea, Mediterranean, Caribbean, Viña del Mar, Riyadh and Abuja. Targeting uses ship risk profiles. A previous detention follows you into the next ocean.",
      },
      {
        heading: "Machinery guidance PSCOs now carry",
        body: "IMO papers from China, Caribbean, Indian Ocean and Tokyo MoUs tell PSCOs to judge overall machinery maintenance against SOLAS II-1 and ISM 10. Clear grounds for a more detailed inspection include a plant that does not look operational or maintained. UMS ships get document checks and function tests of alarms and interlocks.",
      },
    ],
    actualWork: [
      { title: "Opening meeting", detail: "With the Master, declare known defects, outstanding conditions, and last PSC. Offer the SMS non-conformity file. Hiding a known defect is how a deficiency becomes an ISM detention." },
      { title: "AMSA is not 'just Tokyo MoU'", detail: "AMSA's standing focus on planned maintenance means they may call class to the ship if propulsion or power is in doubt. Coastal towage or reduced MCR is a conversation you have with class and flag before AMSA invents it for you." },
      { title: "USCG is operational", detail: "Expect OWS tests, QCV and ventilation-stop interest, bilge condition, and MSD. COTP can detain or issue operational controls (tugs, daylight transit). Voyage damage that you have already reported to class and flag is treated differently from damage you hoped nobody would see." },
    ],
    examples: [
      { vessel: "Handy tanker", trade: "Detained in Newcastle NSW", region: "Australia", lesson: "Maintenance-related detention: PMS fiction plus a damper that did not close. AMSA used ISM 10. The Chief's defence that 'the 2nd looks after PMS' did not exist in the Code." },
      { vessel: "Feeder", trade: "Detained in Hamburg", region: "Europe", lesson: "Oil leaks, oil-soaked lagging, and an emergency fire pump that would not pick up. Paris MoU fire safety + machinery. The Chief had planned to 'fix in Singapore'." },
      { vessel: "Bulker", trade: "USCG exam in Tacoma", region: "United States", lesson: "QCV on the running generator was not tested — correctly. The Chief offered a service-tank QCV instead and a ventilation-stop test. That is command, not obstruction." },
    ],
    inspectionAngle:
      "Cleanliness of engine room remains a high-count Paris MoU deficiency. Electrical installations are rising. You cannot clean for Europe and ignore Asia. The same plant sails both.",
    assessment: [
      "Table-top: PSCO finds a wired QCV. Your words in the first two minutes, and the report you send to flag and class.",
      "Prepare an AMSA-ready critical-equipment test file for the next Australian port.",
    ],
  },
  {
    slug: "vetting-command",
    track: "chief",
    number: 4,
    title: "Commercial vetting: SIRE 2.0, CDI, RightShip and terminals",
    duration: "1 week",
    focus: "Charterers do not care that you passed class last month. They care whether their cargo and their terminal will be safe this week.",
    stcwFunctions: ["F4", "F1"],
    objectives: [
      { id: "c4-k1", level: "know", text: "Distinguish SIRE 2.0, CDI, RightShip RISQ, TMSA/DryBMS, and terminal inspections by purpose and audience." },
      { id: "c4-d1", level: "do", text: "Prepare engine and steering spaces for a human-factor inspection: procedures lived, not recited." },
      { id: "c4-l1", level: "lead", text: "Brief every engineer and rating who may be interviewed; do not coach them to lie." },
      { id: "c4-p1", level: "prove", text: "Show officer-matrix accuracy, overlap with the off-signing Chief, and a closed vetting-finding file." },
    ],
    theory: [
      {
        heading: "SIRE 2.0 is hardware, process and human",
        body: "OCIMF's programme asks whether Standing Orders exist, whether propulsion and steering are tested at critical points, whether rounds are logged, whether UMS entry and dead-man alarms work, whether bunker sampling and fuel changeover are real, and whether officers understand the SMS. Inspectors are trained to have conversations, not only to tick a VIQ. A Chief who hides the 4th fails the human element.",
      },
      {
        heading: "RightShip RISQ on dry ships",
        body: "RISQ is not PSC. It is a charterer's risk picture. Engine-room condition, OWS, critical machinery records, officer matrix, and overlap between Chief/2nd all appear. Changing Chief and 2nd on the same day without a documented sister-ship transfer is a finding.",
      },
      {
        heading: "CDI on chemical tankers",
        body: "Section 6 interviews engineering officers on standing orders, UMS changeover, and alternative-fuel training. 'N/A' on familiarity with standing orders is not allowed.",
      },
    ],
    actualWork: [
      { title: "Vetting is a standard of operation, not a painting party", detail: "If you only clean for SIRE, the inspector will still find the leak you painted over. Daily standard is the only standard that survives a surprise RISQ in Newcastle or a CDI in Rotterdam." },
      { title: "Matrix and certificates", detail: "Your CoC, flag endorsement, tanker/gas/chemical endorsements, and time on type must match what the office uploaded. A CRA older than three months is a finding. Check your own documents the day you join." },
    ],
    examples: [
      { vessel: "MR tanker", trade: "SIRE 2.0 in Rotterdam before an Asia voyage", region: "Europe", lesson: "Inspector asked a wiper how to stop a fuel leak and where the SOPEP locker was. The wiper knew. That was the Chief's toolbox talks, not luck." },
      { vessel: "Kamsarmax", trade: "RightShip in Port Hedland", region: "Australia", lesson: "Officer matrix still showed the previous 2nd. Finding before the inspector reached the engine room. The Chief is responsible for telling the office on the day of signing on." },
      { vessel: "Chemical tanker", trade: "CDI in Houston", region: "United States", lesson: "Officers could not explain UMS responsibility changeover. CDI 6.5.2. The Chief had assumed 'everyone knows'." },
    ],
    inspectionAngle:
      "TMSA and DryBMS sit in the office, but the evidence is on board: incident reports, near misses, and whether your last blackout was analysed or buried.",
    assessment: [
      "Answer the SIRE engine-and-steering question set for this ship in writing.",
      "Correct a sample officer matrix with three planted errors.",
    ],
  },
  {
    slug: "drydock-budget",
    track: "chief",
    number: 5,
    title: "Drydock, stores, budget and the superintendent",
    duration: "1 week",
    focus: "The work you cannot do with a spanner: specification, money, and the office that will judge your next contract.",
    stcwFunctions: ["F3", "F4"],
    objectives: [
      { id: "c5-k1", level: "know", text: "List what belongs in a docking specification from the engine department, including class items and owner extras." },
      { id: "c5-d1", level: "do", text: "Write a monthly technical report the superintendent can act on: facts, risk, options, and a recommended decision." },
      { id: "c5-l1", level: "lead", text: "Hold a yard or riding-squad coordination meeting that keeps isolation under ship's command." },
      { id: "c5-p1", level: "prove", text: "Show a spare-part critical list with open POs and the operational risk if they miss the next port." },
    ],
    theory: [
      {
        heading: "You are the ship's technical manager",
        body: "The superintendent is not on board at 03:00. Your job is to give them enough truth to spend money or accept risk. Quiet ships that later fail AMSA are not 'easy Chiefs'. They are unreported risk.",
      },
    ],
    actualWork: [
      { title: "Dock spec in time", detail: "ME overhaul extent, tailshaft, sea valves, coolers, ballast-tank coatings in ER-adjacent spaces, emergency generator load test, and maker attendance. A spec written on the way to Zhoushan is a spec the yard will price as variation." },
      { title: "Stores discipline", detail: "Critical spares (FO pumps, injectors, breaker, OWS filter, QCV parts) are not the same as a nice-to-have workshop order. Know the maker's recommended onboard spare list and where you are short." },
    ],
    examples: [
      { vessel: "Boxship", trade: "Docking in Guangzhou after a Europe–Asia loop", region: "East Asia", lesson: "Chief added tailshaft and sea valves late. Extra days. The 2nd had told him in Rotterdam. Command includes listening to the 2nd." },
      { vessel: "Bulker", trade: "Waiting for a turbocharger cartridge in Singapore", region: "South-East Asia", lesson: "Requisition sat in 'draft' for three weeks. Tokyo MoU later asked about reduced propulsion. The email trail was the Chief's defence — and there was none." },
    ],
    inspectionAngle:
      "ISM requires the company to respond to the ship's reports. Your reports must be specific enough that a DPA cannot claim they were not told.",
    assessment: [
      "Write a docking specification extract for machinery (minimum 20 items) for this ship.",
      "Write one monthly report with a decision request, not a diary of jobs.",
    ],
  },
  {
    slug: "energy-fuel-strategy",
    track: "chief",
    number: 6,
    title: "Energy, CII, SEEMP and fuel strategy",
    duration: "1 week",
    focus: "The Chief is now a commercial officer: how the plant is run changes the ship's rating and its next charter.",
    stcwFunctions: ["F1", "F4"],
    objectives: [
      { id: "c6-k1", level: "know", text: "Explain SEEMP, CII, EEXI (if applicable), and how noon reports become a rating." },
      { id: "c6-d1", level: "do", text: "Set a voyage fuel plan with the Master: speed, FO/MGO split, and changeover points for the next ECA or Chinese DECA." },
      { id: "c6-l1", level: "lead", text: "Stop waste: unnecessary running of a second generator, leaking steam, dirty coolers, and 'always on' equipment." },
      { id: "c6-p1", level: "prove", text: "Show SEEMP actions that were actually done — not only printed." },
    ],
    theory: [
      {
        heading: "SIRE and charterers already ask",
        body: "SIRE 2.0 asks whether senior officers know the SEEMP and have implemented it. RightShip's GHG rating sits beside inspection findings. A Chief who treats CII as 'office work' will still be asked why the auxiliary-engine hours are double the sister ship on the same loop.",
      },
    ],
    actualWork: [
      { title: "You own the numbers", detail: "ROB figures that jump, unaccounted sludge, and 'weather' used to hide a dirty hull or a worn engine will be found. Align flowmeters, tank soundings, and BDNs." },
      { title: "New fuels", detail: "Bio-blends, methanol, LNG and scrubber operations need training evidence. CDI already asks about alternative-fuel training. Do not let a 3rd learn a methanol changeover from a laminated card during the pilotage." },
    ],
    examples: [
      { vessel: "Dual-fuel container ship", trade: "AE7-style Europe–Asia loop", region: "Europe / Asia", lesson: "LNG/fuel-oil changeover records incomplete entering a sulphur ECA on oil mode. Both MARPOL and vetting. The Chief owns the plan; the 2nd owns the valves." },
      { vessel: "Capesize", trade: "Brazil — China", region: "Atlantic / East Asia", lesson: "CII heading for D. Office asked for a speed reduction. Chief had to tell the Master the engine's efficient window and the risk of cold corrosion at too-low load." },
    ],
    inspectionAngle:
      "Annex VI, BWM and SEEMP sit with the Chief in every document inspection. Know the certificates and the last BWN entries as well as you know the ORB.",
    assessment: [
      "Build a fuel-changeover timeline for a voyage Rotterdam — Suez — Singapore — Shanghai.",
      "Explain three SEEMP measures you can evidence from this ship's last month.",
    ],
  },
  {
    slug: "emergency-command",
    track: "chief",
    number: 7,
    title: "Emergency command: blackout, fire, flooding, pollution",
    duration: "1 week",
    focus: "Damage-control plans and the first fifteen minutes when the 2nd is in the space and you are in the ECR or on the phone to the Master.",
    stcwFunctions: ["F4", "F1"],
    objectives: [
      { id: "c7-k1", level: "know", text: "State the ship's emergency generator, battery, steering, bilge, and fixed-fire capabilities and their limits.", stcw: "A-III/2 F4" },
      { id: "c7-d1", level: "do", text: "Lead a blackout-recovery and an ER fire table-top using the ship's actual plans." },
      { id: "c7-l1", level: "lead", text: "Allocate ER team roles so the 2nd is not also the only person who can start the emergency generator." },
      { id: "c7-p1", level: "prove", text: "Show drill records that include what failed and what changed — not only 'drill completed satisfactorily'." },
    ],
    theory: [
      {
        heading: "STCW emergency competence",
        body: "You must develop emergency and damage-control plans, handle fire, explosion, collision and grounding from the engineering side, and keep LSA/FFA operational. Tokyo MoU's fire-safety CIC found the worst results on fire drills, not on ventilation stops. Drills that always 'go well' are not drills.",
      },
    ],
    actualWork: [
      { title: "Blackout in confined waters", detail: "Singapore Strait, Dover, Seto Inland Sea, Bosporus. Your standing orders must say who goes where. The Chief who runs to the emergency generator and leaves the ECR empty has abandoned command." },
      { title: "Pollution", detail: "SOPEP/SMPEP is yours for engine-room sources. The first phone call after people are safe is the Master — then the office as the SMS says. Do not start an unauthorised 'clean-up' that destroys evidence or makes the discharge worse." },
    ],
    examples: [
      { vessel: "Ro-Pax", trade: "English Channel", region: "Europe", lesson: "Blackout on departure. Emergency generator took load; steering recovered. The Chief stayed in the ECR and talked to the Master. That is the job." },
      { vessel: "Tanker", trade: "Malacca Strait", region: "South-East Asia", lesson: "Purifier-room fire. QCVs worked because they were never wired. The Chief who had tested them in Fujairah owned that outcome." },
    ],
    inspectionAngle:
      "PSC and vetting will witness drills. A crew that cannot don BA or start the emergency fire pump is a detainable fire-safety failure, regardless of your last class ticket.",
    assessment: [
      "Write the ER section of a damage-control briefing for flooding of the auxiliary-engine flat.",
      "Critique a 'satisfactory' drill record and rewrite it as an actual learning record.",
    ],
  },
  {
    slug: "people-tmsa",
    track: "chief",
    number: 8,
    title: "People, officer matrix, training and TMSA-style evidence",
    duration: "1 week",
    focus: "The department is a crew, not a toolbox. Fatigue, training and appraisals are how you avoid the next ISM detention.",
    stcwFunctions: ["F4"],
    objectives: [
      { id: "c8-k1", level: "know", text: "Explain safe-manning versus company manning, officer matrix, and overlap rules used by RightShip and tanker charterers." },
      { id: "c8-d1", level: "do", text: "Complete appraisals and a training plan that match actual gaps (OWS, HV, changeover, English for inspectors)." },
      { id: "c8-l1", level: "lead", text: "Protect rest hours on inspection days; do not create the false record yourself." },
      { id: "c8-p1", level: "prove", text: "Show familiarisation records for every engineer and a closed-out near-miss from this department." },
    ],
    theory: [
      {
        heading: "Human factors are now inspected",
        body: "SIRE 2.0, RISQ interviews, and AMSA ISM detentions all look at whether people understand the job. English for the interview is a safety issue. A 4th who cannot explain the OWS in the working language is a Chief's training defect.",
      },
    ],
    actualWork: [
      { title: "Do not change Chief and 2nd on the same day", detail: "Unless the SMS has a sister-ship transfer procedure, you create a finding and an operational hole. Stay for the overlap you wish the last Chief had given you." },
      { title: "Stop-work is a leadership behaviour", detail: "STCW lists assertiveness and motivation. If you shout at a 3rd for stopping a job, you have trained the department to hurt someone for your schedule." },
    ],
    examples: [
      { vessel: "LNG carrier", trade: "Australia West — Tokyo Bay", region: "Asia-Pacific", lesson: "Officer matrix failed time-on-type. Charterer delayed. The Chief had joined from oil tankers without the office updating SIGTTO/company requirements. Check your own matrix." },
      { vessel: "General cargo", trade: "Antwerp — Manila", region: "Europe / Asia", lesson: "Near-miss: almost entered a sewage tank without a permit. Chief filed it. Next internal audit praised the report. That is TMSA evidence. Burying it is how the next man dies." },
    ],
    inspectionAngle:
      "MLC inspections (including Paris MoU CIC themes) will still sample rest hours and employment agreements. Your engine-room overtime culture is visible on the sheet.",
    assessment: [
      "Write a 90-day training plan for a new 3rd and a weak 4th.",
      "Role-play: office asks you to sail short of the company manning scale but within safe manning. Your answer.",
    ],
  },
  {
    slug: "ship-types",
    track: "chief",
    number: 9,
    title: "Command by ship type: tanker, bulk, box, gas, Ro-Ro",
    duration: "1 week",
    focus: "The rank is the same. The plant, the inspector, and the commercial knife are not.",
    stcwFunctions: ["F1", "F4"],
    objectives: [
      { id: "c9-k1", level: "know", text: "Map which inspection regimes and engine interfaces dominate each major ship type." },
      { id: "c9-d1", level: "do", text: "List the extra engine-department duties on your next ship type (IG, cargo pumps, hatch hydraulics, reefer, reliquefaction, ramps)." },
      { id: "c9-p1", level: "prove", text: "Produce a type-specific familiarisation gap list before you take command." },
    ],
    theory: [
      {
        heading: "Type is not a specialism you can ignore",
        body: "A bulk-carrier Chief who joins a tanker without cargo-interface competence will fail SIRE on IG fans, PV valves' heating, and pump-room ventilation even if the main engine is perfect. The opposite is also true: hatch-cover hydraulics and deck-seal systems detain bulkers.",
      },
    ],
    actualWork: [
      { title: "Oil / product / chemical tankers", detail: "SIRE 2.0 or CDI; pump room; IG; nitrogen; tank-cleaning heaters; cargo-pump turbines or hydraulic power packs; cofferdam gas. You will walk those spaces with the inspector." },
      { title: "Gas carriers", detail: "Reliquefaction or LNG fuel plant; cargo compressor motors (HV); water-spray; ESD that may trip your generators. SIGTTO competence and company matrix are unforgiving." },
      { title: "Bulk and ore", detail: "RightShip; hatch and deck hydraulics; hold-washing pumps; grab or crane power units; air-pipe heads that class will open. AMSA and Tokyo MoU love poorly maintained hydraulic decks." },
      { title: "Container", detail: "Reefer load and earth faults; bow thruster; sometimes scrubber; high hotel load in port. Terminal pressure in Rotterdam, Singapore and Shanghai does not pause your isolations." },
      { title: "Ro-Ro / Ro-Pax", detail: "Ramps, bow doors (if in your SMS), extra fire zones, passenger-related emergency power. Paris MoU and flag will treat a dead emergency generator as a passenger-ship event, not a workshop delay." },
    ],
    examples: [
      { vessel: "LNG dual-fuel boxship", trade: "Europe — Asia loop", region: "Both", lesson: "Chief from conventional FO ships did not own the gas-handling permit. Maker's riding engineer became the de-facto Chief for a week. That is not command." },
      { vessel: "Capesize", trade: "Port Hedland — Qingdao", region: "Australia / China", lesson: "Hatch-hydraulic leak treated as 'deck'. RightShip and AMSA both asked the Chief. If the power pack is yours, the leak is yours." },
    ],
    inspectionAngle:
      "Read the last two inspection reports of this ship type in this company before you write standing orders.",
    assessment: [
      "Type-conversion brief: 10 engine-department risks you do not yet know on the ship you are joining.",
    ],
  },
  {
    slug: "capstone-chief",
    track: "chief",
    number: 10,
    title: "Capstone: the first 30 days as Chief Engineer",
    duration: "First contract month, assessed",
    focus: "A command file: orders, survey status, inspection risk, people, and one emergency drill that taught something.",
    stcwFunctions: ["F1", "F2", "F3", "F4"],
    objectives: [
      { id: "c10-d1", level: "do", text: "Complete the 30-day command file defined in this module." },
      { id: "c10-l1", level: "lead", text: "Run one external or internal inspection as Chief and write the lessons." },
      { id: "c10-p1", level: "prove", text: "Sit an oral board with a superintendent or training Chief mapped to modules 1–9." },
    ],
    theory: [
      {
        heading: "Command is a file other people can audit",
        body: "If your first month only exists in your head, you are still a 2nd with a new title. The file is how the company, the next inspector, and you will know the department is under control.",
      },
    ],
    actualWork: [
      { title: "30-day command file (minimum contents)", detail: "Signed standing orders; survey and certificate status; open defects and conditions; last three inspection reports with close-out; bunker and lube strategy for the next 30 days; rest-hour spot check; training plan; emergency drill with findings; letter to the Master on residual risk." },
      { title: "The conversation with the office", detail: "One decision you need from them (spare, attendance, postponement) written so they cannot misunderstand the risk." },
    ],
    examples: [
      { vessel: "Any management-level first command", trade: "First month", region: "Europe to Asia", lesson: "Chiefs who survive first command are the ones who told the truth early, wrote orders for this ship, and did not leave inspections to the 2nd." },
    ],
    inspectionAngle:
      "Assume AMSA, USCG or a SIRE inspector boards on day 31. The file is what you would hand them.",
    assessment: [
      "Command file reviewed by superintendent or training officer.",
      "Oral: detention scenario in the next port — your first five actions.",
    ],
  },
];
