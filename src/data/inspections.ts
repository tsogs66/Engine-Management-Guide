import type { InspectionRegime } from "@/lib/types";

export const inspections: InspectionRegime[] = [
  {
    slug: "psc-paris",
    name: "Paris MoU Port State Control",
    kind: "Port State Control",
    regions: ["Europe", "North Atlantic", "Canada (participating)"],
    whoBoards: "National PSCO under the Paris Memorandum — Belgium, France, Germany, Greece, Netherlands, Norway, UK, Spain, Italy and the other members.",
    whatTheyWant:
      "Confirmation that the ship in this European or North Atlantic port complies with SOLAS, MARPOL, STCW, MLC and the ISM Code, using IMO PSC procedures and a ship-risk targeting system.",
    engineFocus: [
      "Cleanliness of the engine room (still a high-count deficiency)",
      "Fire doors, dampers, FO leaks, oil-soaked lagging, emergency fire pump",
      "Electrical installations — a rising deficiency area",
      "ISM Code 10: maintenance that matches the plant",
      "Steering gear, propulsion, safety valves",
      "MLC rest hours when a CIC or expanded inspection samples them",
    ],
    officerRoles: [
      { rank: "Chief Engineer", duty: "Opening meeting with Master; declare defects; decide safe tests; attend closing meeting; report to flag/class/office." },
      { rank: "Second Engineer", duty: "Escort the ER; demonstrate plant; produce PMS and test records; keep juniors on stations." },
      { rank: "3rd / 4th / ETO", duty: "Start assigned machines (generator, OWS, emergency generator) without being prompted twice." },
    ],
    detainable: [
      "Inoperable emergency fire pump, emergency generator, or steering",
      "Serious FO leaks or disabled QCVs",
      "ISM failure evidenced by systematic lack of maintenance",
      "Expired statutory certificates or overdue surveys",
    ],
    prepare: [
      "Walk the ER the day before every European call as if the PSCO were already there",
      "Test emergency plant and record parameters, not ticks",
      "Close or honestly declare last-port deficiencies",
    ],
    sources: [
      { title: "Paris MoU Annual Reports (deficiency tables)", note: "ISM, fire doors, ER cleanliness, electrical installations recur." },
      { title: "Joint Paris/Tokyo CIC on fire safety (2023)", note: "Worst results on fire drills; high compliance on grouped ventilation stops." },
    ],
  },
  {
    slug: "psc-tokyo",
    name: "Tokyo MoU Port State Control",
    kind: "Port State Control",
    regions: ["Asia-Pacific: Japan, Korea, China, Singapore, Hong Kong, Vietnam, Philippines, New Zealand and other members"],
    whoBoards: "National PSCOs under the Tokyo Memorandum. Style varies: Singapore is systematic; some Chinese ports are highly operational; Japan is precise on records and fire safety.",
    whatTheyWant:
      "The same IMO conventions, with a documented rise in propulsion/auxiliary machinery deficiencies and RO-responsible detentions after the pandemic years.",
    engineFocus: [
      "Propulsion and auxiliary machinery condition",
      "Fire safety: dampers, drills, fixed systems",
      "MARPOL equipment and ORB consistency",
      "ISM maintenance — Tokyo has flagged insufficient maintenance as a regional concern",
      "Ballast water management (joint CIC theme with Paris in 2025)",
    ],
    officerRoles: [
      { rank: "Chief Engineer", duty: "Same command role as Paris; expect more operational tests in some ports and a close look at PMS hours." },
      { rank: "Second Engineer", duty: "Have running-hour files ready; do not argue that 'Asia is less strict' — Tokyo detention numbers are not small." },
      { rank: "Juniors", duty: "OWS and generator demonstrations; English or the working language must be enough for a procedure." },
    ],
    detainable: [
      "Main or auxiliary engines not maintained as required",
      "Fire-safety failures including unsatisfactory drills",
      "Pollution-prevention equipment inoperative",
      "ISM systematic failure",
    ],
    prepare: [
      "Treat Singapore, Hong Kong, Tokyo, Busan, Shanghai and Ningbo as high-competence ports",
      "Keep BWM records as ready as the ORB",
    ],
    sources: [
      { title: "Tokyo MoU Annual Report", note: "Maintenance, machinery and under-performing ships highlighted post-COVID." },
      { title: "IMO PSC machinery guidance (Tokyo/Indian Ocean/Caribbean contributors)", note: "How PSCOs judge ER maintenance and UMS." },
    ],
  },
  {
    slug: "amsa",
    name: "AMSA (Australia)",
    kind: "Port State Control + national focus",
    regions: ["Australian ports — Newcastle, Port Hedland, Fremantle, Brisbane, Melbourne, Gladstone, Hay Point and others"],
    whoBoards: "AMSA inspectors acting under Tokyo MoU and Indian Ocean MoU, with a distinct national enforcement style.",
    whatTheyWant:
      "Safe ships in Australian waters. Planned maintenance of propulsion and power is a standing focus (Marine Notice 2024/08), not a time-limited CIC. AMSA will call class if critical equipment is in doubt.",
    engineFocus: [
      "PMS implementation versus the actual plant",
      "Main engine and generator reliability for the next coastal or ocean passage",
      "Fire dampers and fire-safety maintenance (published detention examples)",
      "ISM Code 10 evidence: tests of stand-by equipment, reported non-conformities",
      "Deficiency codes 13101/13102 (main/aux engines) and 18420 (ER cleanliness)",
    ],
    officerRoles: [
      { rank: "Chief Engineer", duty: "Be ready to discuss degraded operations (reduced MCR, extra generators, towage) with class and flag before AMSA invents the control." },
      { rank: "Second Engineer", duty: "PMS must be true. A 'done' job on a seized damper is how you get an ISM detention." },
      { rank: "Master + Chief", duty: "Incident reporting (AMSA forms) after technical failures — hiding a blackout makes the next inspection worse." },
    ],
    detainable: [
      "Maintenance deficiencies used as objective evidence of ISM failure",
      "Propulsion or power that cannot be shown fit for the voyage",
      "Fire-safety equipment that does not work",
    ],
    prepare: [
      "Read AMSA Marine Notice 2024/08 before the first Australian port of the year",
      "Critical-equipment test file: emergency fire pump, emergency generator, steering, stand-by SW/FO/LO pumps, QCVs",
      "Do not arrive with cardboard signs instead of documented isolations",
    ],
    sources: [
      { title: "AMSA Marine Notice 2024/08 Planned Maintenance on Ships", note: "Standing focus; class may be required to attend." },
      { title: "AMSA Maritime Safety Awareness Bulletin Issue 20", note: "Maintenance-related detentions ~35% of detentions in cited years." },
    ],
  },
  {
    slug: "uscg",
    name: "United States Coast Guard",
    kind: "Port State Control (independent regime)",
    regions: ["US ports and waterways — Houston, New Orleans, LA/Long Beach, New York, Tacoma, Oakland, South Louisiana and others"],
    whoBoards: "USCG Port State Control Officers. PSC A is expanded (tests and drills). PSC B is standard documents plus a walk, and may expand.",
    whatTheyWant:
      "Compliance with international conventions as applied by the United States, plus US environmental criminal enforcement culture. OWS and oil records are not theoretical.",
    engineFocus: [
      "Oily water separator operational test, monitor record, IMO/CG label",
      "Bilges: oil, structure, cleanliness",
      "Fuel oil quick-closing valves — never blocked or modified; test a valve that will not kill a running engine",
      "Machinery ventilation remote stops",
      "Hot-surface protection / lagging free of oil",
      "Marine sanitation device; 'Discharge of Oil Prohibited' placards",
    ],
    officerRoles: [
      { rank: "Chief Engineer", duty: "Offer a safe QCV to test; refuse a test that would starve a running machine; attend any COTP discussion." },
      { rank: "Second Engineer", duty: "OWS demonstration ready; QCV stations walked; lagging defects already in the SMS." },
      { rank: "4th Engineer", duty: "USCG will often ask the person who actually runs the OWS." },
    ],
    detainable: [
      "Inoperable or bypassed OWS / monitor",
      "Disabled QCVs",
      "Serious fire-safety failures in the ER",
      "False ORB or missing records that suggest illegal discharge",
    ],
    prepare: [
      "USCG Safety Alert on QCVs: maintenance plan, crew knowledge, spare parts",
      "Do not 'prepare' the OWS by defeating the 15 ppm device — that is a crime",
      "Voyage damage already reported to class/flag is treated differently from concealed damage",
    ],
    sources: [
      { title: "USCG MSM / PSC policy (COMDTINST)", note: "Engine-room exam items including OWS and bilges." },
      { title: "USCG Enhanced Examination on ER fire safety (2024)", note: "QCV, ventilation stops, lagging." },
      { title: "USCG NVIC 15-14", note: "STCW III/2 endorsement guidance for US mariners — useful competence map." },
    ],
  },
  {
    slug: "class",
    name: "Classification society surveys",
    kind: "Class + often RO statutory work",
    regions: ["Worldwide — DNV, LR, BV, ABS, ClassNK, KR, CCS, RINA, IRS and other IACS and non-IACS societies"],
    whoBoards: "Class surveyor, sometimes the same person endorsing statutory certificates for the flag.",
    whatTheyWant:
      "Evidence that hull and machinery still meet the society's rules and that statutory items they cover as RO remain valid.",
    engineFocus: [
      "Annual: general ER examination, leaks, safety devices, steering, emergency systems, bilge, OWS as applicable",
      "Intermediate: annual scope plus deeper structural/tank items as required by age and type",
      "Special / renewal (5 years): openings, measurements, tailshaft/sea valves as applicable, full machinery verification",
      "CMS/PMS: credit only with records",
      "Occasional: damage, repair, condition of class",
    ],
    officerRoles: [
      { rank: "Chief Engineer", duty: "Survey planning, conditions of class, honesty about damage, maker attendance when needed." },
      { rank: "Second Engineer", duty: "Openings, measurements, try-outs, CMS files." },
      { rank: "ETO", duty: "Switchboard, safety systems, automation software versions." },
    ],
    detainable: [
      "Overdue surveys discovered by PSC become detainable certificate issues",
      "Unreported damage that should have been a condition or an occasional survey",
    ],
    prepare: [
      "Know the next due dates without opening the certificate box",
      "Keep measurement sheets as if the surveyor were arriving tomorrow",
    ],
    sources: [
      { title: "IACS 'Classification societies – what, why and how?'", note: "Annual / intermediate / special periodicity and intent." },
      { title: "ABS / DNV PSC deficiency publications", note: "Machinery detention patterns: QCVs, generators, dampers, leaks." },
    ],
  },
  {
    slug: "flag",
    name: "Flag State inspection and audit",
    kind: "Flag State",
    regions: ["Wherever the ship is — Liberia, Marshall Islands, Panama, Bahamas, Singapore, Malta, Cyprus, Hong Kong and others"],
    whoBoards: "Approved nautical inspector or Administration surveyor; ISM/ISPS/MLC auditors (sometimes the RO).",
    whatTheyWant:
      "The registry's ship must not embarrass the flag in Paris, Tokyo or USCG statistics. Annual Safety Inspection plus ISM/ISPS/MLC audits.",
    engineFocus: [
      "Liberian-style ER checklist: leaks on ME/AE, lighting, ventilation, alarm panel, guards, OMD, sea chest, bilges",
      "ISM: SMS implementation, internal audits, defect reporting to the company",
      "MLC: rest hours, food, accommodation interfaces with ER overtime culture",
      "Certificates matching the registry's database",
    ],
    officerRoles: [
      { rank: "Chief Engineer", duty: "Treat ASI like PSC. Outstanding flag conditions can become ISM non-conformities." },
      { rank: "Second Engineer", duty: "Plant and records as for class." },
      { rank: "Master + Chief", duty: "Internal audit evidence and Master's/Chief's reviews that are not copy-paste." },
    ],
    detainable: [
      "Overdue flag ASI can be an ISM non-conformity (e.g. Bahamas MN 91)",
      "Audit major non-conformities that withdraw SMC",
    ],
    prepare: [
      "Know your flag's marine notices (Liberia machinery-space fire advisories, Marshall Islands, Singapore MPA, etc.)",
      "Keep the last ASI close-out file",
    ],
    sources: [
      { title: "Liberia RLM inspection checklist / marine advisories", note: "ER leaks and fire focus." },
      { title: "Bahamas MN 91", note: "Annual flag inspection is mandatory; overdue can be ISM NC." },
    ],
  },
  {
    slug: "sire",
    name: "OCIMF SIRE 2.0",
    kind: "Commercial tanker vetting",
    regions: ["Oil and product tanker trades worldwide — Rotterdam, Houston, Singapore, Fujairah, Ulsan, Ningbo"],
    whoBoards: "OCIMF-accredited SIRE 2.0 inspector for a submitting oil company / terminal / charterer.",
    whatTheyWant:
      "A risk picture of hardware, process and human factors for charterer acceptance. Not a statutory certificate — commercially decisive.",
    engineFocus: [
      "Chief Engineer's Standing and Daily Orders, signed",
      "Testing of propulsion, steering, thrusters and power at critical points — checklists and logs",
      "Machinery-space rounds logged",
      "UMS entry, dead-man alarm, engineers' alarm",
      "Bunker sampling and fuel-grade changeover records",
      "Switchboard insulation, earth-fault policy",
      "Crew interviews, including ratings",
    ],
    officerRoles: [
      { rank: "Chief Engineer", duty: "Own the conversation on process and leadership; do not hide juniors." },
      { rank: "Second Engineer", duty: "Plant tour; test evidence; UMS and changeover files." },
      { rank: "All engineers", duty: "Answer the SMS as you actually work, not as you wish you worked." },
    ],
    detainable: [
      "Not a detention regime — findings can still take the ship off a charterer's list",
      "Serious safety findings will be reported and may trigger PSC or flag",
    ],
    prepare: [
      "Quarterly self-assessment against the CVIQ-style engine questions",
      "Overlap and officer matrix accurate on the OCIMF database",
      "Engineering audit by the company as declared on the PIQ",
    ],
    sources: [
      { title: "OCIMF SIRE 2.0 programme description", note: "Hardware / process / human; inspector training on human factors." },
      { title: "Published SIRE 2.0 engine-and-steering question sets (industry summaries)", note: "Standing orders, rounds, UMS, bunkers, changeover." },
    ],
  },
  {
    slug: "rightship",
    name: "RightShip RISQ (dry cargo)",
    kind: "Commercial dry-bulk / dry-cargo vetting",
    regions: ["Iron ore, coal, grain and other dry trades — Australia, Brazil, China, South Africa, Europe"],
    whoBoards: "RightShip-accredited inspector using the RightShip Inspection Ship Questionnaire.",
    whatTheyWant:
      "Safety, environmental and operational risk for RightShip customers. Officer matrix and engine-room condition are in scope.",
    engineFocus: [
      "Machinery-space condition, leaks, housekeeping",
      "Critical machinery maintenance records",
      "Steering gear, sounding pipes, portable lights",
      "OWS and pollution-prevention equipment",
      "Officer matrix: Chief and 2nd details, overlap, CRA validity",
    ],
    officerRoles: [
      { rank: "Chief Engineer", duty: "Own ER, OWS and machinery questions; confirm matrix with the Master the day you join." },
      { rank: "Second Engineer", duty: "Plant escort; PMS evidence." },
      { rank: "Ratings", duty: "Enclosed-space and spill questions are now normal." },
    ],
    detainable: [
      "Not PSC — findings and star rating affect fixtures, especially Australian iron ore and coal",
    ],
    prepare: [
      "Do not change Chief and 2nd the same day without a documented sister-ship procedure",
      "Daily housekeeping — RISQ in Port Hedland is not scheduled around your painting party",
    ],
    sources: [
      { title: "RightShip RISQ 3.1 / 3.2", note: "Matrix, overlap, machinery space, pollution prevention." },
    ],
  },
  {
    slug: "cdi",
    name: "CDI (chemical tanker inspection)",
    kind: "Commercial chemical-tanker vetting",
    regions: ["Chemical trades — Rotterdam, Houston, Yokohama, Singapore, Antwerp"],
    whoBoards: "CDI inspector using the CDI-M questionnaire.",
    whatTheyWant:
      "Crew knowledge and proficiency as well as hardware. Engineering officers will be interviewed.",
    engineFocus: [
      "Familiarity with company procedures and Chief's standing orders (never N/A)",
      "UMS responsibility changeover",
      "Alternative-fuel training if not on conventional HFO/distillate only",
      "Engine-department section of the report",
    ],
    officerRoles: [
      { rank: "Chief Engineer", duty: "Standing orders that this crew has actually signed and can discuss." },
      { rank: "All engineer officers", duty: "Interview performance is the inspection." },
    ],
    detainable: [
      "Commercial findings; serious items escalate to flag/PSC",
    ],
    prepare: [
      "Practice interviews, not only painting",
      "UMS changeover procedure rehearsed at every crew change",
    ],
    sources: [
      { title: "CDI-M amendments (e.g. 10.5)", note: "Section 6 engine department knowledge items." },
    ],
  },
  {
    slug: "other-vetting",
    name: "Other surveys: P&I, terminals, canals, TMSA evidence",
    kind: "Insurance, terminal, canal and company",
    regions: ["Worldwide"],
    whoBoards: "P&I condition surveyors, terminal superintendents, Panama / Suez inspectors, company superintendents, green-award or insurance surveyors.",
    whatTheyWant:
      "Condition for insurance, terminal acceptance, canal transit, or company TMSA/DryBMS evidence.",
    engineFocus: [
      "P&I: leaks, fire risk, pollution equipment, maintenance culture",
      "Terminals: IG, cargo pumps, ESD, bunker connections, ER manning during cargo",
      "Canals: steering, generators, hot-work ban compliance, extra lookouts are deck — but blackout risk is yours",
      "Superintendent: the truth, in writing",
    ],
    officerRoles: [
      { rank: "Chief Engineer", duty: "One plant, one truth, every visitor." },
      { rank: "Second Engineer", duty: "Same escort standard as PSC." },
    ],
    detainable: [
      "Canal denial of transit; terminal rejection; insurance recommendations that become conditions",
    ],
    prepare: [
      "Keep a single defect list — do not keep a 'P&I list' and a 'real list'",
    ],
    sources: [
      { title: "Company SMS and P&I club loss-prevention circulars", note: "Swedish Club and others publish engine-room instruction sets used in this course's role design." },
    ],
  },
];
