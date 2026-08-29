import type { CaseStudy } from "@/lib/types";

export const cases: CaseStudy[] = [
  {
    slug: "amsa-damper-pms",
    title: "Seized damper, honest-looking PMS, ISM detention",
    vesselType: "Supramax bulk carrier",
    flag: "Open registry (typical)",
    port: "Australian bulk port (Newcastle / Fremantle pattern)",
    regime: "AMSA",
    year: "2023–2024 pattern",
    situation:
      "AMSA boarded for a routine PSC. The purifier-room fire damper was seized open; the operating wheel failed. PMS showed the damper inspected the previous month. Several other maintenance items were also found. AMSA treated the set as objective evidence that ISM Code 10 was not implemented and detained the ship. This matches published AMSA bulletin examples and Marine Notice 2024/08's focus on planned maintenance.",
    secondRole:
      "The 2nd owned fire-safety rounds and PMS close-out. Signing a job that was not done — or not checking the 3rd's signature — is how a damper becomes a career event. After detention the 2nd leads the physical repair, the evidence pack (photos, class attendance if required), and the rewritten PMS procedure.",
    chiefRole:
      "The Chief cannot say PMS is the 2nd's private software. Command means sampling jobs with your own hands, especially fire dampers, QCVs and emergency plant. The Chief writes the notification to flag, class and the DPA, and agrees any operational limitation before AMSA imposes one.",
    outcome:
      "Detention until repairs, class verification as required, and an ISM corrective-action plan. The ship's Tokyo MoU risk profile worsens for the next Asian ports.",
    takeaways: [
      "PMS fiction is an ISM detention, not a paperwork slap.",
      "AMSA may require class to attend critical equipment — plan that conversation early.",
      "A promoting 2nd is judged on whether jobs are true; a promoting Chief is judged on whether they sampled the truth.",
    ],
  },
  {
    slug: "uscg-qcv",
    title: "Quick-closing valve wired 'so it wouldn't slam'",
    vesselType: "Product tanker",
    flag: "Open registry",
    port: "US Gulf (Houston / New Orleans pattern)",
    regime: "USCG",
    year: "Ongoing USCG focus",
    situation:
      "USCG PSCOs have repeatedly found FO QCVs blocked, modified or poorly maintained. On this teaching scenario a wire held a daily-service QCV open because it had slammed during a previous test and blacked out a generator. The ship also had oil-contaminated lagging on the aux-engine exhaust. USCG policy treats disabled QCVs as unacceptable in any circumstance.",
    secondRole:
      "Never accept a wired or wedged QCV as a 'temporary' 3rd's solution. Plan tests on tanks that do not feed a running machine. Replace or overhaul the slamming valve; do not disable it. Walk every remote station before a US port.",
    chiefRole:
      "Offer the PSCO a safe valve to test. Explain which valves cannot be slammed now and why. If a COTP control is threatened, you already have class/flag notified if the valve is defective. Standing orders must forbid blocking QCVs.",
    outcome:
      "Operational control or detention until valves operate as designed. Possible expanded exam of the rest of the fire-safety system. Commercial delay in the US Gulf.",
    takeaways: [
      "A valve that slams is a maintenance job, not a reason to defeat SOLAS II-2/4.2.2.3.4.",
      "USCG will look at lagging and ventilation stops on the same walk.",
      "The Chief who argues with the PSCO instead of offering a safe test loses the room.",
    ],
  },
  {
    slug: "paris-leaks-hamburg",
    title: "We'll clean it in Singapore",
    vesselType: "2,800 TEU feeder",
    flag: "EU or open registry",
    port: "Hamburg / Antwerp / Rotterdam pattern",
    regime: "Paris MoU",
    year: "Recurring",
    situation:
      "The ship was mid-loop Europe–Asia. Engine-room bilges were oily, FO pump glands were spraying, lagging was stained, and the emergency fire pump would not pick up on the first start. The Chief intended to 'make nice' in Singapore before a Tokyo MoU call. Paris MoU detained on fire safety and machinery. ER cleanliness remains a high-count Paris deficiency.",
    secondRole:
      "Housekeeping and gland leaks are daily 2nd work. A Europe–Asia loop is not a reason to store dirt for the other ocean. The 2nd should have raised a defect when the emergency fire pump first stumbled — in Europe, not in the Malacca Strait.",
    chiefRole:
      "You do not trade one MoU against another. The same ship is targeted more heavily after a European detention when it reaches Singapore or Shanghai. The Chief's monthly report should have asked for packing, a pump overhaul, or attendance.",
    outcome:
      "Detention, ISM-related findings, delayed feeder connections, and a worse risk profile into Asia.",
    takeaways: [
      "There is no 'Asian standard' and 'European standard' of bilge.",
      "Emergency fire pump first-start failure is a 2nd's test discipline and a Chief's defect-reporting failure.",
    ],
  },
  {
    slug: "tokyo-ows-busan",
    title: "Only the 2nd knows the OWS",
    vesselType: "Handymax bulk carrier",
    flag: "Open registry",
    port: "Busan / Kaohsiung / Singapore pattern",
    regime: "Tokyo MoU",
    year: "Recurring",
    situation:
      "PSCO asked the 4th Engineer to demonstrate the oily water separator. The 4th had never started it without the 2nd. The sample line was dry; the overboard valve key was in the Chief's cabin. The inspector expanded to ORB entries and ISM familiarisation. Finding: crew unfamiliar with pollution-prevention equipment.",
    secondRole:
      "Train the assigned junior in a safe port, with the overboard controlled, until they can start, run, and stop without you in the room. You still supervise legality. You do not become the only person who can operate a MARPOL machine.",
    chiefRole:
      "ORB reconciliation is yours. If only one officer can run the OWS, your familiarisation system has failed — a vetting and PSC item. Keep the overboard key under SMS control, not as a personality cult.",
    outcome:
      "Deficiencies, possible detention if records also fail, and a commercial stain before the next RightShip or charterer review.",
    takeaways: [
      "Inspectors interview the person who should know, not the person who is best at the job.",
      "A promoting 2nd who hoards the OWS is not protecting the ship.",
    ],
  },
  {
    slug: "sire-rotterdam",
    title: "Standing orders from the last ship",
    vesselType: "Aframax oil tanker",
    flag: "Marshall Islands / Liberia pattern",
    port: "Rotterdam, before an Asia discharge",
    regime: "SIRE 2.0",
    year: "SIRE 2.0 era",
    situation:
      "A newly promoted Chief pasted standing orders from a container ship. The inspector asked about engine-room management expectations, UMS entry, and fuel changeover for the coming ECA/Suez/Asia legs. Officers had signed without reading. A wiper, asked how to raise the alarm for a FO leak, pointed at the Chief's cabin. Hardware was acceptable. Process and human elements were not.",
    secondRole:
      "Read the orders, ask what is wrong for this ship, and refuse to sign fiction. During the inspection, escort honestly. Produce test logs for propulsion, steering and rounds that match the SMS.",
    chiefRole:
      "Write orders for this tanker: IG interfaces, pump-room ventilation, UMS, call-out, and bunkering. Brief ratings. SIRE 2.0 is a conversation. If only you can speak, you have already failed the human element.",
    outcome:
      "Observations that can drop the ship down a charterer's list for the Singapore / Ningbo window. Not a PSC detention — still a lost fixture.",
    takeaways: [
      "Vetting interviews ratings. Toolbox talks are inspection evidence.",
      "Signed orders that do not match the ship are worse than no performance theatre.",
    ],
  },
  {
    slug: "rightship-hedland",
    title: "Matrix still shows the last 2nd",
    vesselType: "Kamsarmax / Newcastlemax",
    flag: "Open registry",
    port: "Port Hedland",
    regime: "RightShip RISQ",
    year: "RISQ 3.x",
    situation:
      "RightShip inspection for an Australian iron-ore stem. The officer matrix on the inspector's pack still listed the previous Second Engineer. Chief and 2nd had been changed within days of each other with no documented sister-ship overlap. The inspector recorded findings before the engine-room walk. RISQ text is explicit on matrix accuracy and Chief/2nd overlap.",
    secondRole:
      "On joining, check that the office has your CoC, endorsement and joining date. A 2nd who assumes 'the office knows' creates a finding that looks like a management-system failure.",
    chiefRole:
      "Do not accept a same-day Chief and 2nd change without a written procedure. Mail the office the day you sign on. You own the matrix as much as the Master does for the engine column.",
    outcome:
      "Findings against crew management. Possible fixture friction with the mining charterer. The ER walk may still add machinery findings on top.",
    takeaways: [
      "Commercial inspections start in the documents, not at the turbocharger.",
      "Overlap exists to protect the ship, not to annoy the manning agent.",
    ],
  },
  {
    slug: "class-zhoushan",
    title: "CMS files the surveyor will not credit",
    vesselType: "Capesize bulk carrier",
    flag: "Open registry",
    port: "Zhoushan / Shanghai docking",
    regime: "Class special / CMS",
    year: "Typical special-survey story",
    situation:
      "The ship entered a Chinese yard for special survey. Three Continuous Machinery Survey items (air compressor, SW pump, generator cooler) had been 'done at sea' but measurement sheets were blank or in the 2nd's personal notebook. The surveyor refused credit. Extra openings and days on the dock followed. IACS special survey is a re-verification — records are part of the machinery.",
    secondRole:
      "A job done for class credit is not finished until the sheet would convince a surveyor who was not there. Photograph, measure, file in the ship's system, not in your email drafts.",
    chiefRole:
      "Sample CMS files every month, not in the anchorage outside the yard. The extra dock days are your specification failure and your report to the owner.",
    outcome:
      "Cost and delay. Possible condition of class if items cannot be completed. Owner remembers the Chief, not the fitter.",
    takeaways: [
      "CMS is a privilege earned by records.",
      "Yard time is the worst moment to discover your files are empty.",
    ],
  },
  {
    slug: "flag-piraeus",
    title: "Flag ASI while class is 'already done'",
    vesselType: "Product tanker",
    flag: "Liberia (checklist pattern)",
    port: "Piraeus",
    regime: "Flag Annual Safety Inspection",
    year: "Typical",
    situation:
      "A Liberian-style nautical inspector attended between European cargoes. Class annual had been endorsed two months earlier. The flag inspector still recorded FO leaks on the auxiliary engines, missing guards, a half-dead alarm panel lamp, and oily bilges. Flag checklists (e.g. Liberia RLM) treat ER condition as a first-principles walk, not a certificate check.",
    secondRole:
      "Class endorsement is not a licence to let glands go. The 2nd's daily standard is what flag will see.",
    chiefRole:
      "Walk with the flag inspector. Close items before they become the next Paris MoU deficiency. Overdue ASI on some flags is itself an ISM problem.",
    outcome:
      "Flag deficiencies with due dates. If ignored, they become PSC and vetting history.",
    takeaways: [
      "Flag is not a softer class.",
      "The walk is the inspection — lamps, guards, leaks.",
    ],
  },
];
