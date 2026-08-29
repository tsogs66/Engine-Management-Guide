import type { Module } from "@/lib/types";

export const secondModules: Module[] = [
  {
    slug: "role-shift",
    track: "second",
    number: 1,
    title: "The role shift: from watchkeeper to engine-room manager",
    duration: "1 week / first contract week",
    focus: "What a 2nd Engineer actually owns on a working ship, and why STCW says you must be able to assume the Chief at any time.",
    stcwFunctions: ["F1", "F4"],
    objectives: [
      { id: "s1-k1", level: "know", text: "State the STCW III/2 sea-time rule and the difference between operational-level and management-level competence.", stcw: "A-III/2 §1–4" },
      { id: "s1-d1", level: "do", text: "Write a one-page handover note covering plant status, open isolations, overdue PMS, and people issues as if you were taking over tonight." },
      { id: "s1-l1", level: "lead", text: "Run the 07:30 work meeting: assign jobs, name isolations, and stop any job that has no permit or no second person." },
      { id: "s1-p1", level: "prove", text: "Show signed standing orders, a dated worklist, and rest-hour entries that match the work actually done." },
    ],
    theory: [
      {
        heading: "Why 2nd and Chief share the same STCW table",
        body: "Table A-III/2 is one table for both ranks. The Code is explicit: a second engineer officer shall be in a position to assume the responsibilities of the chief engineer officer at any time. Assessment is designed to test whether you can assimilate all available information that affects safe operation of the machinery and protection of the marine environment. You are not a senior 3rd. You are the Chief's understudy from day one.",
      },
      {
        heading: "Common machinery assignment — and why you must still read the SMS",
        body: "On most cargo ships the 2nd owns the main engine, shafting and much of the deck machinery; the 3rd owns generators; the 4th owns OWS, sewage and hotel services. That is custom, not law. A feeder in the intra-Asia trade may have no 4th. A North Sea supply vessel may have a different split. Open the company's job description and the Chief's standing orders before you rearrange anyone's plant.",
      },
    ],
    actualWork: [
      { title: "Morning rounds before the worklist", detail: "Walk the plant with your own eyes: bilges, leaks, hot surfaces, running hours, air bottles, FO/DO service tanks, stern tube tank, and yesterday's unfinished jobs. Then sit with the Chief and publish the day's work. Do not invent the worklist from the PMS screen alone." },
      { title: "You are the isolator of record", detail: "Hot work, enclosed space, electrical, and working aloft on engine-room gratings are your permits to check. A 3rd may fill the form. You confirm the isolation, the gas test, the standby man, and the time limit." },
      { title: "When the Chief is ashore", detail: "In Rotterdam, Singapore or Busan the Chief will attend the superintendent, the bunker surveyor, or class. You are then the department. Call the Master for anything that changes the ship's readiness: one generator down, steering on local, or a leaking stern tube." },
    ],
    examples: [
      { vessel: "3,400 TEU feeder", trade: "Kaohsiung — Manila — Singapore — Port Klang", region: "South-East Asia", lesson: "The 2nd who treated the Chief's night in the hotel as 'I just keep watches' left a turbocharger job with a missing locking plate. The next 3rd found it. That is a Chief-level near miss on a 2nd's watch." },
      { vessel: "Handymax bulk carrier", trade: "Newcastle NSW — Qingdao", region: "Australia / East Asia", lesson: "AMSA boarded at Newcastle. The Chief was at the agent's office. The 2nd met the inspector, produced the defect list for a weeping FO pump, and showed the requisition. No detention. Hiding the leak would have been an ISM finding." },
    ],
    inspectionAngle:
      "SIRE 2.0 and CDI both ask whether the Chief has issued standing orders and whether all engineer officers have signed them. RISQ checks that Chief and 2nd are not changed out on the same day without overlap. Your first management act is to read, question, and sign those orders — then run them.",
    assessment: [
      "Oral: explain three things you would call the Chief for at 02:00, and three you would handle yourself.",
      "Practical: produce tomorrow's worklist from current PMS, voyage plan, and a known port stay of 14 hours.",
      "Evidence: handover note marked up by the sitting 2nd.",
    ],
  },
  {
    slug: "theory-depth",
    track: "second",
    number: 2,
    title: "Theory you now use as a manager, not as an exam subject",
    duration: "1 week",
    focus: "Thermodynamics, materials, fuel chemistry and ship construction at the depth needed to plan an overhaul or a ballast/fuel move.",
    stcwFunctions: ["F1", "F4"],
    objectives: [
      { id: "s2-k1", level: "know", text: "Explain heat balance, scavenge fire conditions, and bearing-oil film limits for the ship's actual main engine type.", stcw: "A-III/2 F1" },
      { id: "s2-k2", level: "know", text: "State how a flooded engine-room compartment changes trim and residual stability, and what the damage-control plan requires of engineering.", stcw: "A-III/2 F4" },
      { id: "s2-d1", level: "do", text: "Use cylinder-oil feed rate, scavenge-space inspection and drain reports to decide whether to raise or lower feed — and record the reason." },
      { id: "s2-p1", level: "prove", text: "Show a worked example of fuel consumption versus speed/output that you would send to the Chief for a weather-routing request." },
    ],
    theory: [
      {
        heading: "The same subjects, a deeper purpose",
        body: "STCW A-III/2 incorporates, expands and extends Table A-III/1. Thermodynamics, hydromechanics, propulsive characteristics, heat balance of diesel, steam and gas plant, materials, and naval architecture including damage control are not for the oral exam only. They are how you decide whether a unit can stay in service until Singapore or must come out in the next calm.",
      },
      {
        heading: "Fuels and lubricants as chemistry you will be blamed for",
        body: "VLSFO, ULSFO, MGO, bio-blends and, on some ships, methanol or LNG, have different cat-fines, stability and changeover times. ISO 8217 grade on the BDN is not a certificate that the fuel in the settling tank is safe. You need the ship's fuel-management procedure, the last two analysis reports, and the changeover calculation for the next ECA or Chinese DECA.",
      },
    ],
    actualWork: [
      { title: "Read the engine as a system", detail: "Do not chase one high exhaust temperature. Cross-plot load, scavenge pressure, turbocharger rpm, and the previous noon report. A 2nd who changes a fuel pump on a guess wastes a day and may hide a scavenge-fire risk." },
      { title: "Materials and NDT on board", detail: "Know when a crack in a bedplate bracket is a class item, when a pipe clamp is enough, and when dye-penetrant after a welding repair is mandatory before returning a line to FO service." },
    ],
    examples: [
      { vessel: "Suezmax tanker", trade: "Primorsk — Rotterdam", region: "Baltic / North Europe", lesson: "Changeover to 0.10% sulphur before the North Sea ECA was started too late. The 2nd who only 'knew the procedure' and did not run the tank-volume calculation put off-spec fuel in the service tank. Paris MoU later asked for the changeover log. The log was honest. The planning was not." },
      { vessel: "Capesize bulk carrier", trade: "Tubarão — Qingdao via Cape", region: "Atlantic / East Asia", lesson: "A 2nd used noon-report heat-balance thinking to justify a 2-knot speed drop instead of a cylinder overhaul in a swell. The liner glazed. Theory without a decision is still a 3rd's knowledge." },
    ],
    inspectionAngle:
      "Class surveyors and vetting inspectors will ask you to explain operating limits, not recite them. If you cannot say why the MEGO trip is set where it is, you do not manage the plant.",
    assessment: [
      "Written: heat-balance sketch of the ship's main engine at 75% MCR with three actionable observations.",
      "Oral: flooding of the engine room — first five engineering actions and effect on stability.",
    ],
  },
  {
    slug: "main-engine",
    track: "second",
    number: 3,
    title: "The main engine: the plant the 2nd is judged on",
    duration: "2 weeks",
    focus: "Start-up, watch, manoeuvring, overhaul planning, and living with the engine between drydocks.",
    stcwFunctions: ["F1", "F3"],
    objectives: [
      { id: "s3-k1", level: "know", text: "State start-up, warm-up and shutdown criteria for the ship's main engine, including cooling, lube and fuel limits.", stcw: "A-III/2 F1" },
      { id: "s3-d1", level: "do", text: "Prepare the plant for stand-by, manoeuvring and FWE, including steering, generators, and air, using the SMS checklists — not memory alone." },
      { id: "s3-d2", level: "do", text: "Plan a unit overhaul: hours, spares, weather, isolation, risk assessment, and restoration tests." },
      { id: "s3-l1", level: "lead", text: "Stop a unit overhaul if the locking devices, torque procedure or second checker are missing." },
      { id: "s3-p1", level: "prove", text: "File running hours, last overhaul, wear measurements, and oil analysis so a class surveyor can follow the story in ten minutes." },
    ],
    theory: [
      {
        heading: "Operating limits are a management tool",
        body: "STCW requires knowledge of operating limits and of automatic control of the main engine and auxiliaries. On a modern electronically controlled engine that includes HCU / FIVA logic, auxiliary blowers, and the PMS interface. On a mechanical engine it includes VIT, fuel-rack limits and the overspeed trip. You must know both the book limit and the ship's degraded limit after a turbocharger or cooler defect.",
      },
    ],
    actualWork: [
      { title: "Arrival and departure are your show", detail: "Two hours before stand-by: test telegraph, steering (from all positions), emergency steering communication, starting air, and standby generator. Walk the shaft tunnel. Confirm no unauthorised isolation on FO QCVs. Brief the duty 3rd on what 'call the 2nd' means during the pilotage." },
      { title: "Unit overhaul at sea", detail: "Pick a weather window, not a calendar date. Isolate starting air, fuel, and turning gear. Tag the telegraph. The fitter does not decide when the piston is free to land. You do. Measure rings, liner, and piston crown against the maker's table, not 'looks OK'." },
      { title: "Scavenge and under-piston discipline", detail: "Weekly scavenge-space inspection is how you prevent a fire that USCG and Paris MoU both treat as a fire-safety failure. Oil-soaked residues and leaking stuffing boxes are 2nd Engineer work, not a wiper's private cleaning job." },
    ],
    examples: [
      { vessel: "Ro-Ro / ConRo", trade: "Zeebrugge — Santander — Casablanca", region: "Europe / North Africa", lesson: "A 2nd skipped the pre-departure steering test because 'we did it yesterday'. Paris MoU in Antwerp later found the local steering position stiff. That is a 2nd's job, not a 3rd's surprise." },
      { vessel: "Kamsarmax", trade: "Taboneo — Kashima", region: "Indonesia / Japan", lesson: "Unit overhaul in a Java Sea swell with incomplete locking of a connecting-rod bolt. The ship was lucky. ClassNK at Kashima asked for the measurement sheet. Incomplete sheets are now a class conversation." },
    ],
    inspectionAngle:
      "IMO PSC machinery guidance (Tokyo / Indian Ocean / Caribbean MoUs) tells PSCOs to form a view of overall maintenance from cleanliness, leaks, and whether stand-by plant looks used. A polished rail and a seized standby LO pump is a story they will read in thirty seconds.",
    assessment: [
      "Practical: talk-through of a full unit overhaul on the ship's engine, including torque and locking.",
      "Drill: blackout during manoeuvring — 2nd's actions in the first three minutes.",
    ],
  },
  {
    slug: "pms",
    track: "second",
    number: 4,
    title: "Planned maintenance you can defend",
    duration: "1 week",
    focus: "ISM Code 10 is not software. It is the difference between a deficiency and a detention when AMSA or a Paris MoU inspector asks why a job is 400 hours overdue.",
    stcwFunctions: ["F3", "F4"],
    objectives: [
      { id: "s4-k1", level: "know", text: "State ISM Code section 10 requirements for inspection, maintenance, stand-by testing, and reporting of non-conformities." },
      { id: "s4-d1", level: "do", text: "Close PMS jobs the day they are done, with running hours, measurements, and the name of the person who did the work." },
      { id: "s4-l1", level: "lead", text: "Escalate to the Chief and the office when a critical job is blocked by missing spares — in writing, before the due date explodes." },
      { id: "s4-p1", level: "prove", text: "Produce a critical-equipment list, overdue report, and last three stand-by generator / emergency fire pump tests." },
    ],
    theory: [
      {
        heading: "AMSA made this a standing focus, not a campaign",
        body: "AMSA Marine Notice 2024/08 states that planned maintenance of propulsion and auxiliary systems is a sustained inspection focus. Inspectors may require class to attend if critical equipment condition is in doubt. Tokyo MoU has also flagged insufficient maintenance as a post-pandemic detention driver. A 2nd who 'will update PMS on Saturday' is writing the next ISM 10 deficiency.",
      },
    ],
    actualWork: [
      { title: "Critical equipment is not a poster", detail: "Know which items on this ship are critical: ME, generators, steering, emergency generator, emergency fire pump, QCV, OWS, bilge, fixed fire-fighting. Test the ones that do not run every day. Record the test as a test, not as 'checked OK' with no parameters." },
      { title: "Breakdown versus planned", detail: "When a job becomes breakdown maintenance, open a defect, not a silent overdue. Tell the Chief. If the ship cannot meet the next voyage condition, the Master must know before the pilot is booked." },
    ],
    examples: [
      { vessel: "Supramax", trade: "Fremantle — Esperance coastal", region: "Australia", lesson: "AMSA found a seized purifier-room fire damper and a PMS that showed the damper as 'done' last month. Detention followed as ISM evidence, not as one seized damper. The 2nd had signed the PMS." },
      { vessel: "Product tanker", trade: "Amsterdam — Hamburg — Szczecin", region: "North Europe", lesson: "A 2nd kept a paper shadow log of actual hours because the office PMS clock was wrong. That honesty saved the ship at a Paris MoU inspection. Lying to the software is still a false record." },
    ],
    inspectionAngle:
      "PSCOs use professional judgement on whether the machinery space looks maintained. Clear grounds for a more detailed inspection include oil leaks, oil-soaked lagging, inoperable stand-by plant, and PMS that does not match the plant.",
    assessment: [
      "Audit exercise: take last month's PMS and mark three jobs that an AMSA inspector would not believe.",
      "Write the defect report you should have sent seven days before a critical spare ran out.",
    ],
  },
  {
    slug: "fuel-bunkers",
    track: "second",
    number: 5,
    title: "Fuel, lube oil and bunkering — the 2nd on the manifold",
    duration: "1 week",
    focus: "Quantity, quality, changeover, and the commercial fight that follows a bad stem.",
    stcwFunctions: ["F1", "F4"],
    objectives: [
      { id: "s5-k1", level: "know", text: "Explain MARPOL Annex VI sulphur limits, ECA / DECA changeover, and what the BDN does and does not prove." },
      { id: "s5-d1", level: "do", text: "Plan and run a bunker: tank programme, overflow risk, sampling (MARPOL sample), and Chief/Master brief." },
      { id: "s5-l1", level: "lead", text: "Stop bunkering when the barge rate, hose, or comms are unsafe — even if the agent is shouting about the tide." },
      { id: "s5-p1", level: "prove", text: "Show changeover logs, retained samples, and analysis that match the last ECA transit." },
    ],
    theory: [
      {
        heading: "Bunkering is a critical operation in the SMS",
        body: "You will often be the officer at the manifold while the Chief agrees figures. Overflow in Singapore, Rotterdam, Fujairah or Houston is a pollution case, a commercial case, and sometimes a criminal case. The 2nd who 'only watches the hose' is not doing the job.",
      },
    ],
    actualWork: [
      { title: "Before the barge is alongside", detail: "Confirm tank ullages, overflow tank, scuppers, SOPEP, radio channel, max rate, and which tanks are on the line. Brief the rating at the station. Agree stop signals in two languages if needed." },
      { title: "Sampling is not a souvenir", detail: "MARPOL sample, commercial sample, and company's extra sample. Do not accept a sample that was not drawn in your sight. Cat-fines and water are how you destroy a main engine two weeks later in the South China Sea." },
      { title: "Lube oil is a trend, not a drum count", detail: "Cylinder oil, system oil, and stern-tube oil analysis tell you about wear before the scavenge inspection does. A 2nd who never opens the last three reports is flying the engine blind." },
    ],
    examples: [
      { vessel: "Aframax", trade: "Fujairah stem then Singapore STS", region: "Arabian Gulf / South-East Asia", lesson: "Off-spec VLSFO with high aluminium + silicon. The 2nd who insisted on witnessed sampling gave the company a claim. The sister ship that accepted a barge-drawn sample paid for a set of fuel pumps." },
      { vessel: "Container ship", trade: "Le Havre — Hamburg — Gdansk", region: "Europe", lesson: "ECA changeover recorded as a tick. Service tank still mixed. Paris MoU asked for the calculation. There was none." },
    ],
    inspectionAngle:
      "SIRE 2.0 asks whether officers know bunker sampling and fuel-grade changeover procedures and whether records show compliance with MARPOL. USCG will look at the OWS and the FO QCV on the same walk.",
    assessment: [
      "Plan a 1,200 t VLSFO + 200 t MGO stem in Singapore with the ship's actual tank plan.",
      "Write the stop-work statement you would make if the barge starts at twice the agreed rate.",
    ],
  },
  {
    slug: "electrical-ums",
    track: "second",
    number: 6,
    title: "Power generation, HV awareness and UMS",
    duration: "1 week",
    focus: "The 3rd may own the generators. The 2nd still owns blackout risk and unmanned-space discipline.",
    stcwFunctions: ["F2", "F1"],
    objectives: [
      { id: "s6-k1", level: "know", text: "Explain load sharing, reverse-power, preferential trip, and the ship's blackout-recovery sequence.", stcw: "A-III/2 F2" },
      { id: "s6-k2", level: "know", text: "State STCW B-III/2 HV points: switching strategy, isolation documents, and who may operate HV on this ship." },
      { id: "s6-d1", level: "do", text: "Test dead-man / UMS entry procedure and engineers' alarm; record the test." },
      { id: "s6-p1", level: "prove", text: "Show earth-fault policy in action: a recorded hunt, not a taped-over alarm." },
    ],
    theory: [
      {
        heading: "Electrical competence at management level",
        body: "You must manage operation and troubleshooting of electrical and electronic control equipment, including safety devices for the main engine, generators and boilers, and design features of HV installations. Software version control of control systems is in the table. After a maker's upgrade in a Chinese yard, confirm the version in the PMS and the spare-part list.",
      },
    ],
    actualWork: [
      { title: "Never leave the ship one-generator-safe in confined waters", detail: "In the Singapore Strait, the Bosphorus, or the Elbe, the 2nd confirms two machines on the board and starting air ready. This is not the 3rd's private decision." },
      { title: "UMS is a privilege you can lose", detail: "If the dead-man alarm is bypassed, if rounds are not logged, or if the bridge cannot hear the extension alarm, you are not UMS — you are unwatched. IMO PSC machinery guidance treats UMS function tests as a more-detailed-inspection item." },
    ],
    examples: [
      { vessel: "Reefer container ship", trade: "Valencia — Port Said — Jebel Ali — Nhava Sheva", region: "Med / Middle East / India", lesson: "Earth fault on a reefer feeder ignored for a week. Fire in a cargo socket. The 2nd who said 'that's ETO work' still owned the space." },
      { vessel: "Passenger / Ro-Pax", trade: "Piraeus — Heraklion", region: "Eastern Mediterranean", lesson: "UMS notation with an engineers' alarm that did not reach the bridge cabin. Flag (Malta) and Paris MoU both treated it as a manning/safety item." },
    ],
    inspectionAngle:
      "PSC more-detailed inspection of UMS includes documents (safe manning vs watch bill), and performance tests of alarms, interlocks, and power supply to alarm systems.",
    assessment: [
      "Talk-through of blackout recovery on this ship, including steering and fire pump.",
      "HV permit: write the isolation for a 6.6 kV cargo-compressor starter (or the ship's actual HV consumer).",
    ],
  },
  {
    slug: "workshop-faults",
    track: "second",
    number: 7,
    title: "Workshop, overhauls and fault-finding that does not make it worse",
    duration: "1 week",
    focus: "Planning maintenance and repairs, NDT, and the discipline of putting plant back together.",
    stcwFunctions: ["F3"],
    objectives: [
      { id: "s7-k1", level: "know", text: "Describe how you compare actual operating conditions with recommended limits before you open a machine.", stcw: "A-III/2 F3" },
      { id: "s7-d1", level: "do", text: "Lead a pump or cooler overhaul with measurements recorded against maker data." },
      { id: "s7-l1", level: "lead", text: "Enforce lock-out/tag-out and a second check on rotating machinery before 'try out'." },
      { id: "s7-p1", level: "prove", text: "Produce a repair file a class surveyor can credit under a Continuous Machinery Survey item." },
    ],
    theory: [
      {
        heading: "Detection of malfunction",
        body: "STCW wants you to locate faults and act to prevent damage, using inspection, adjustment and non-destructive examination. Vibration, oil analysis, thermography (if the company provides it), and your own ear are tools. Replacing parts until the symptom goes away is not management-level maintenance.",
      },
    ],
    actualWork: [
      { title: "The try-out is part of the job", detail: "A job is not finished when the last bolt is tight. It is finished when the machine has run, leaks are dry, alarms are healthy, and PMS is closed with measurements." },
      { title: "Fitters and riding gangs", detail: "In a Chinese or Turkish yard, or with a riding squad in the Indian Ocean, you remain responsible for isolation and for what is left inside the crankcase. Count the rags. Count the tools. Sign the confined-space board." },
    ],
    examples: [
      { vessel: "General cargo / MPP", trade: "Antwerp — West Africa — back via Las Palmas", region: "Europe / Africa", lesson: "A riding fitter left a glove in a turbocharger inlet. The 2nd had not done a close-up inspection. That is your name in the incident report." },
      { vessel: "Chemical tanker", trade: "Rotterdam — Houston", region: "Europe / US Gulf", lesson: "CMS item on a cargo-pump turbine. Incomplete measurement sheet. Class surveyor in Houston would not credit the item. Commercial delay sat with the 2nd's paperwork." },
    ],
    inspectionAngle:
      "Class annual machinery survey is a general examination plus tests. Special survey is a different depth. Know which jobs you are doing for class credit and keep the file as if the surveyor were already on board.",
    assessment: [
      "Fault tree: high ME LO temperature — five causes in priority order and the first measurement for each.",
      "Practical standard: torque and locking on a sample flange or bearing cap.",
    ],
  },
  {
    slug: "environment",
    track: "second",
    number: 8,
    title: "Environmental compliance the 2nd cannot delegate away",
    duration: "1 week",
    focus: "OWS, ORB Part I, garbage, sewage, incinerator, and the junior who will be asked to demonstrate.",
    stcwFunctions: ["F4", "F1"],
    objectives: [
      { id: "s8-k1", level: "know", text: "State MARPOL Annex I discharge rules and what must be entered in Oil Record Book Part I." },
      { id: "s8-d1", level: "do", text: "Supervise an OWS test from a known dirty-water tank with the 15 ppm monitor visible and the overboard locked when not in use." },
      { id: "s8-l1", level: "lead", text: "Refuse any request to 'adjust' the 15 ppm device, sample line, or overboard valve." },
      { id: "s8-p1", level: "prove", text: "Reconcile tank soundings, incinerator hours, reception receipts and ORB entries so they tell one story." },
    ],
    theory: [
      {
        heading: "The record is the discharge",
        body: "USCG, AMSA, Paris MoU and Tokyo MoU all treat inconsistent ORB entries as a serious deficiency and often as evidence of a false record. The Chief signs. The 2nd is usually the officer who knows whether the numbers are possible. If they are not possible, you stop the entry.",
      },
    ],
    actualWork: [
      { title: "Walk the MARPOL piping", detail: "Compare the engine-room piping with the IOPP Supplement diagram. Extra hoses, blanked sample points, and 'temporary' connections are how ships get criminal cases in the United States and detentions in Australia and Europe." },
      { title: "Train the 4th in front of you", detail: "The inspector will ask the junior to start the OWS. If the 4th freezes, that is your training failure. Practice in a safe port, with the overboard sealed, using the SMS procedure." },
    ],
    examples: [
      { vessel: "Handymax", trade: "Cebu — Kaohsiung — Busan", region: "South-East / North-East Asia", lesson: "Tokyo MoU PSCO asked the 4th to run the OWS. Sample line was dry because the 2nd 'always did it himself'. Finding: crew unfamiliar with equipment — ISM as well as MARPOL." },
      { vessel: "Tanker", trade: "Houston Ship Channel", region: "United States", lesson: "USCG operational test of OWS and review of the monitor record. A gap in the printout that matched a night discharge story the ORB did not support. The 2nd who had 'left it to the 4th' still sat in the cabin for the interview." },
    ],
    inspectionAngle:
      "USCG engine-room exam includes OWS label, bilge monitor, operational test, 'Discharge of Oil Prohibited' placards, and bilge condition. This is not optional knowledge for a promoting 2nd.",
    assessment: [
      "Reconcile a set of tank soundings with a draft ORB page and find the impossible entry.",
      "Demonstrate OWS start-to-stop on the ship's procedure, observed by the Chief.",
    ],
  },
  {
    slug: "safety-emergency",
    track: "second",
    number: 9,
    title: "Safety systems, permits and the emergency plant",
    duration: "1 week",
    focus: "Fire, flooding, enclosed space, and the equipment PSC and USCG will test without warning.",
    stcwFunctions: ["F3", "F4"],
    objectives: [
      { id: "s9-k1", level: "know", text: "Locate and explain remote FO shut-off, machinery ventilation stops, emergency fire pump, emergency generator, and steering.", stcw: "SOLAS II-1 / II-2" },
      { id: "s9-d1", level: "do", text: "Test at least one FO QCV remotely without starving a running engine; record which valve and why the others were visual only." },
      { id: "s9-l1", level: "lead", text: "Run the engine-room team in a fire or flooding drill as the on-scene leader when the Chief is in the ECR." },
      { id: "s9-p1", level: "prove", text: "Show PTW records, gas-test calibration, and last emergency-equipment tests that match the logbook." },
    ],
    theory: [
      {
        heading: "Hot surfaces and fuel isolation",
        body: "USCG enhanced exams and Paris/Tokyo fire-safety CICs keep returning to three items: remote fuel shut-off, machinery-space ventilation stops, and lagging free of oil. Liberia and other flags have issued advisories on the same leaks: FO pumps, rocker covers, purifier rooms, oil-soaked lagging. This is daily 2nd Engineer housekeeping, not a pre-inspection panic.",
      },
    ],
    actualWork: [
      { title: "QCVs are never wired, wedged or 'temporarily' blocked", detail: "USCG has published that blocked or modified quick-closing valves are unacceptable in any circumstance. If a valve slams and kills an engine during a test, you planned the test on the wrong tank. You do not disable the valve." },
      { title: "Enclosed space in the engine room", detail: "Scavenge spaces, boilers, sewage tanks, cofferdams under the ER, and the stern-tube cooler chest are enclosed spaces. The 2nd who 'just puts his head in' is the next casualty report." },
    ],
    examples: [
      { vessel: "Bulk carrier", trade: "Port Hedland — Qingdao", region: "Australia / China", lesson: "AMSA: purifier-room damper seized open. Maintenance deficiency used as ISM evidence. The damper was on the 2nd's fire-safety round, not the 3rd's." },
      { vessel: "Boxship", trade: "Los Angeles — Oakland", region: "United States", lesson: "USCG asked for remote stop of machinery ventilation and a QCV test on a tank not feeding the running generator. The 2nd who had never walked the remote stations failed in public." },
    ],
    inspectionAngle:
      "Fire dampers that do not close, unmarked open/closed, leaking exhaust, and oil in bilges are in every class and PSC top-ten list. They are 2nd Engineer standards, enforced every day.",
    assessment: [
      "Walk-through: inspector role-play on QCV, ventilation stops, emergency fire pump, emergency generator.",
      "Permit pack for hot work on a FO line in port — complete or stop.",
    ],
  },
  {
    slug: "inspection-deputy",
    track: "second",
    number: 10,
    title: "Inspections as the Chief's deputy",
    duration: "1 week",
    focus: "How a 2nd Engineer works during PSC, class, flag and vetting — without performing, lying, or disappearing.",
    stcwFunctions: ["F4"],
    objectives: [
      { id: "s10-k1", level: "know", text: "Name the purpose of PSC, class, flag ASI, ISM audit, SIRE 2.0, CDI and RightShip RISQ, and who leads each on board." },
      { id: "s10-d1", level: "do", text: "Build the engine-room inspection pack: certificates, ORB, PMS critical list, last tests, defect list, bunker samples." },
      { id: "s10-l1", level: "lead", text: "Brief juniors and ratings on what they may be asked and that 'I don't know, I will call the 2nd' is an acceptable answer." },
      { id: "s10-p1", level: "prove", text: "Escort a mock inspector for 45 minutes without opening a locked cabinet you cannot explain." },
    ],
    theory: [
      {
        heading: "Different visitors, same plant",
        body: "A class surveyor is there to confirm the ship still meets class and, often as RO, statutory certificates. A PSCO is there to verify the ship is fit to sail from this port under IMO procedures. A flag inspector is checking the registry's own ship. A SIRE or RISQ inspector is making a commercial risk picture for a charterer. You do not give them different truths. You give them the same plant and the same records.",
      },
    ],
    actualWork: [
      { title: "The escort job", detail: "Walk slightly ahead, not to hide but to open and to keep the inspector off live machinery. Do not wipe a leak as they approach. Point to the tagged defect and the work order." },
      { title: "Tests you must be ready to do", detail: "Emergency generator (off-load then on-load if safe), emergency fire pump, steering, QCV (selected), ventilation stops, OWS, bilge pump, and a fire drill if asked. Know which tests you will refuse because they would stop a running engine — and say so clearly." },
    ],
    examples: [
      { vessel: "Tanker", trade: "Rotterdam vetting then sailing for Singapore", region: "Europe / Asia", lesson: "SIRE 2.0 inspector asked the 2nd about UMS entry and dead-man tests. The 2nd recited the SMS and then showed last week's record. Process + human + hardware — that is the new inspection." },
      { vessel: "Bulker", trade: "Newcastle NSW", region: "Australia", lesson: "AMSA asked why a stand-by SW pump had a 'do not start' cardboard sign and no defect in the SMS. The 2nd's honest answer still became an ISM finding. Cardboard is not a barrier; a documented isolation is." },
    ],
    inspectionAngle:
      "This module is practised on the Inspections pages of this course. Do not wait for the Chief to 'handle inspections'. On the day, you are the plant.",
    assessment: [
      "Pack a document case for AMSA, for USCG, and for SIRE — list what differs.",
      "Role-play: inspector finds oil-soaked lagging. Your first three sentences.",
    ],
  },
  {
    slug: "people-worklist",
    track: "second",
    number: 11,
    title: "People, rest hours and a worklist that is honest",
    duration: "1 week",
    focus: "Leadership at management level: assignment, fatigue, and the difference between busy and effective.",
    stcwFunctions: ["F4"],
    objectives: [
      { id: "s11-k1", level: "know", text: "Apply STCW/MLC rest-hour rules to an arrival day with bunkers, survey and a generator overhaul.", stcw: "A-III/2 leadership" },
      { id: "s11-d1", level: "do", text: "Write a week's worklist that fits the voyage, the people, and the rest-hour sheet." },
      { id: "s11-l1", level: "lead", text: "Give a toolbox talk that names the hazard, the isolation, and the stop-work authority." },
      { id: "s11-p1", level: "prove", text: "Show rest-hour records that would survive an MLC inspection on the same day as the worklist." },
    ],
    theory: [
      {
        heading: "Leadership is in the STCW table",
        body: "Task and workload management, resource management, communication, assertiveness, and decision-making are mandatory competences. A 2nd who does every skilled job themselves and leaves ratings to clean is failing the table, even if the engine is perfect.",
      },
    ],
    actualWork: [
      { title: "Port days are where people get hurt", detail: "Surveyors, bunker barges, store boats, and riding gangs arrive together in Singapore and Rotterdam. Sequence the work. One confined space at a time. One hot-work permit at a time unless the SMS and the risk assessment say otherwise." },
      { title: "Appraise as you go", detail: "You will be asked for a 3rd's promotion opinion. Keep notes on isolation discipline and honesty with records — not only on who can change a nozzle fastest." },
    ],
    examples: [
      { vessel: "LNG dual-fuel container ship", trade: "Rotterdam — Singapore service", region: "Europe / Asia", lesson: "Arrival, LNG bunker, and a class annual on the same day. Rest hours were fiction. An MLC CIC later asked the 3rd. The 2nd who 'needed everyone' created the false record." },
      { vessel: "Log carrier", trade: "New Zealand — China", region: "Pacific / East Asia", lesson: "A rating injured on a greasy floor during a rushed pre-RightShip clean-up. The clean-up was the 2nd's plan. Housekeeping is a daily standard, not a vetting event." },
    ],
    inspectionAngle:
      "Paris MoU CIC work on MLC (wages and SEAs) and routine MLC inspections will still look at rest hours. SIRE 2.0 treats fatigue and human factors as inspection topics, not HR topics.",
    assessment: [
      "Build a 72-hour work and rest plan for a 14-hour Singapore call with bunkers and a generator job.",
      "Recorded toolbox talk assessed against stop-work and isolation content.",
    ],
  },
  {
    slug: "capstone-second",
    track: "second",
    number: 12,
    title: "Capstone: taking over as 2nd Engineer",
    duration: "3–5 days on board or in classroom",
    focus: "A single assessed takeover: plant, people, papers, and the first inspection week.",
    stcwFunctions: ["F1", "F2", "F3", "F4"],
    objectives: [
      { id: "s12-d1", level: "do", text: "Complete a structured takeover from the off-signing 2nd using the company's form plus this course checklist." },
      { id: "s12-l1", level: "lead", text: "Run three consecutive workdays as 2nd under the sitting Chief's observation." },
      { id: "s12-p1", level: "prove", text: "Pass a 90-minute oral and walk-through mapped to the objectives of modules 1–11." },
    ],
    theory: [
      {
        heading: "You are ready when the evidence is ready",
        body: "Promotion is not a feeling. It is a file: CoC, sea service, company matrix, and a Chief who will tell the office you can be left with the plant. This capstone is the on-board version of that file.",
      },
    ],
    actualWork: [
      { title: "Takeover checklist (minimum)", detail: "Critical defects, overdue PMS, open permits, spare-part pipeline, bunker and lube figures, ORB state, survey windows, standing orders, people (competence and rest), and the next port's inspection risk (AMSA, USCG, Paris, Tokyo, vetting)." },
      { title: "First standing conversation with the Chief", detail: "Agree what you will call at night, how Daily Orders will be written, and who meets the inspector if both of you are on board." },
    ],
    examples: [
      { vessel: "Any ship, any flag", trade: "First contract as 2nd", region: "Europe to Asia", lesson: "The 2nds who fail first contract are rarely weak on theory. They fail on worklists, records, and the courage to stop a job." },
    ],
    inspectionAngle:
      "Treat the capstone walk-through as if AMSA boarded at 08:00 on your third day in rank.",
    assessment: [
      "Signed takeover form.",
      "Oral board: Chief + (where possible) superintendent or training officer.",
      "One inspected space brought to a standard you would show USCG tomorrow.",
    ],
  },
];
