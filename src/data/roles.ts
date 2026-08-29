import type { RankRole } from "@/lib/types";

export const ranks: RankRole[] = [
  {
    rank: "Chief Engineer",
    stcw: "STCW III/2 — Chief Engineer Officer (management level)",
    reportsTo: "Master, with a technical line to the superintendent / technical manager",
    typicalPlant: [
      "Overall technical command of every machinery space, not a single plant list",
      "Critical systems: propulsion, power, steering, fire, bilge, pollution prevention",
      "Class, flag, statutory and commercial certification of the engine department",
    ],
    dailyWork: [
      "Issue and refresh Standing Orders and Daily Orders; walk the plant at least once per watch cycle",
      "Approve the worklist, permit-to-work, and any departure from PMS intervals",
      "Sign Oil Record Book Part I, bunker documents, and defect reports to the office",
      "Brief the Master on fuel, water, lube, critical defects, and survey windows",
      "Lead arrival/departure from the ECR or the plant, depending on company SMS",
    ],
    inspectionWork: [
      "Meet the inspector with the Master; set the engine-room escort and document pack",
      "Answer process and human-factor questions (SIRE 2.0, RISQ, AMSA ISM)",
      "Decide whether to stop a test that would starve a running engine of fuel",
      "Own conditions of class, flag deficiencies, and commercial findings until closed",
    ],
    promotionGap:
      "A 2nd Engineer who can run the plant still fails as Chief if they cannot write standing orders, hold the office to a spare-part decision, or sit across from an AMSA or SIRE inspector and show that the SMS is lived, not laminated.",
  },
  {
    rank: "Second Engineer (First Assistant)",
    stcw: "STCW III/2 — Second Engineer Officer (management level; must be able to assume the Chief at any time)",
    reportsTo: "Chief Engineer",
    typicalPlant: [
      "Main engine and turbochargers, shafting, CPP or fixed pitch, stern tube",
      "Deck machinery hydraulics, cranes, hatch systems, windlass and winches (common assignment)",
      "PMS execution for the whole department; spare-part follow-up",
    ],
    dailyWork: [
      "Publish the daily worklist after morning rounds with the Chief",
      "Supervise juniors and ratings on overhauls; hold toolbox talks and isolation checks",
      "Keep PMS closed out the same day the job is done — not at the end of the month",
      "Prepare the plant for arrival, departure, canal, and STS: air, power, steering, standby",
      "Act as Chief whenever the Chief is ashore, sleeping, or attending an audit",
    ],
    inspectionWork: [
      "Escort the inspector through the engine room; do not hide defects — show the defect report",
      "Demonstrate QCV, ventilation stops, emergency fire pump, steering gear, and emergency generator",
      "Produce running-hour records, last overhaul reports, and oil analysis trends",
      "Keep the plant inspection-ready every day; vetting is not a special clean-up",
    ],
    promotionGap:
      "A 3rd Engineer who is an excellent watchkeeper still fails as 2nd if they cannot plan a week of work around a port stay, isolate a main-engine unit safely, and keep three juniors productive without standing over them.",
  },
  {
    rank: "Third Engineer (Second Assistant)",
    stcw: "STCW III/1 — Officer in charge of an engineering watch (operational level)",
    reportsTo: "Second Engineer; Chief Engineer for watch and emergency matters",
    typicalPlant: [
      "Auxiliary generators and associated systems (common assignment)",
      "Starting air, service air, and often fuel or lube oil separators",
      "Electrical distribution if no ETO is carried",
    ],
    dailyWork: [
      "Stand assigned watches or UMS duty engineer rounds",
      "Execute PMS jobs issued by the 2nd; report defects before they become leaks",
      "Keep generator load-sharing, fuel changeover readiness, and starting-air capacity honest",
      "Assist main-engine overhauls as second pair of hands and isolator",
    ],
    inspectionWork: [
      "Be ready to start a standby generator and explain interlocks, trips, and reverse power",
      "Show separator operation, sludge tank levels, and last bowl-clean records",
      "Do not guess answers to an inspector — fetch the 2nd or Chief",
    ],
    promotionGap:
      "Promotion to 2nd is not more of the same watch. It is ownership of the main engine, the worklist, and other people's safety.",
  },
  {
    rank: "Fourth Engineer (Third Assistant)",
    stcw: "STCW III/1 — Officer in charge of an engineering watch (operational level)",
    reportsTo: "Second Engineer",
    typicalPlant: [
      "Oily water separator, sewage, freshwater generator, incinerator (common assignment)",
      "Pumps, bilge, ballast assistance, and hotel services",
      "Boiler / economiser on many steam-or-thermal-oil ships",
    ],
    dailyWork: [
      "Operate and test OWS only under SMS rules; never 'help' the 15 ppm alarm",
      "Keep ORB source documents (tank soundings, reception receipts) ready for the Chief",
      "Maintain bilge wells, strum boxes, and housekeeping in assigned spaces",
    ],
    inspectionWork: [
      "Demonstrate OWS from dirty-water tank to overboard with the 15 ppm monitor in view",
      "Show that piping matches the IOPP diagram — no extra hoses, no blanked sample points",
      "USCG and AMSA will ask the junior who actually runs the machine, not only the Chief",
    ],
    promotionGap:
      "A 4th who treats the OWS as 'just my machine' is already thinking like a 2nd: one defect here becomes a detention and a criminal case.",
  },
  {
    rank: "Electro-Technical Officer (ETO)",
    stcw: "STCW III/6 — Electro-technical officer (where carried)",
    reportsTo: "Chief Engineer",
    typicalPlant: [
      "Main switchboard, emergency switchboard, HV switchgear if fitted",
      "Automation, PMS/power-management, cargo electrics, reefer, IG and inert-gas fans",
    ],
    dailyWork: [
      "Insulation monitoring, earth-fault hunt, battery and UPS maintenance",
      "Support cargo and deck systems that the 2nd does not isolate alone",
    ],
    inspectionWork: [
      "Explain earth-fault policy, HV permit, and last megger / PI results",
      "Show dead-man / UMS / engineers' alarm tests with records",
    ],
    promotionGap:
      "On ships without an ETO the 2nd and 3rd share this work. A promoting 2nd must still be able to isolate HV with a permit, even if they are not the maintainer.",
  },
  {
    rank: "Engine ratings (oiler, wiper, fitter)",
    stcw: "STCW III/4 or III/5 as applicable",
    reportsTo: "Duty engineer and Second Engineer",
    typicalPlant: [
      "Assigned rounds, cleaning, sounding, and assistance on overhauls",
    ],
    dailyWork: [
      "Report oil on lagging, unusual noise, and missing guards on the same round they are found",
      "SIRE 2.0 and RISQ now interview ratings — they must know PTW, enclosed space, and oil-spill action",
    ],
    inspectionWork: [
      "Answer in the working language: where is the SOPEP locker, how do you stop a fuel leak, who do you call",
    ],
    promotionGap:
      "Officers who never brief ratings fail inspections that no longer stop at the Chief's office.",
  },
];

export const assignmentNote =
  "Machinery assignment is a company SMS decision, not an IMO rule. On a 6,500 kW feeder the 2nd may own generators as well as the main engine. On a VLCC with an ETO the 3rd may never touch HV. Teach the common pattern, then open the vessel's job description and the Chief's standing orders and follow those.";
