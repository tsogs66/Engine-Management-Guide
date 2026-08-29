import type { Finding } from "@/lib/types";

export const findings: Finding[] = [
  {
    slug: "er-cleanliness-oil-bilges",
    title: "Insufficient cleanliness of engine room / oily bilges",
    regimes: ["psc-paris", "psc-tokyo", "amsa", "uscg", "flag", "class"],
    codes: ["18420", "SOLAS II-1", "IMO PSC detainable list item 2"],
    severity: "detainable",
    typicalWording:
      "Insufficient cleanliness of engine-room; excess oily-water mixture in bilges; insulation of piping including exhaust pipes contaminated by oil; improper operation of bilge pumping arrangements.",
    why: "IMO Procedures for Port State Control (Res. A.1185(33), carried forward in A.1206(34)) list this wording as an example that may warrant detention. Paris MoU recorded 654 engine-room cleanliness deficiencies in 2025 alone (~1.3% of all deficiencies). Oil on lagging is also a fire-safety item under SOLAS II-2.",
    howFound:
      "The PSCO forms a first impression from the stair: tank tops, bilge wells, drip trays, lagging colour, and whether a standby bilge pump looks used. USCG policy tells officers to check bilges for oil and structural integrity on the same walk as the OWS.",
    secondAction:
      "Do not wipe in front of the inspector. Point to tagged leaks already in the defect list. Start a documented clean-up only after the walk if asked. Fix glands, purifier drips and stuffing boxes as daily work so this finding never appears.",
    chiefAction:
      "Declare known leaks at the opening meeting. If bilges are genuinely unsafe, you already have a defect and a class/flag notice — hiding them converts a machinery deficiency into an ISM detention.",
    closeOut:
      "Photos of dry tank tops, restored lagging, working bilge pump test with parameters, PMS jobs closed, and an ISM non-conformity if the condition was systematic.",
    resources: [
      { title: "IMO Procedures for Port State Control (Res. A.1185(33) PDF)", url: "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1185%2833%29.pdf", kind: "document", note: "Detainable-deficiency examples, including engine-room cleanliness." },
      { title: "IMO Port State Control page", url: "https://www.imo.org/en/ourwork/iiis/pages/port%20state%20control.aspx", kind: "page", note: "Current resolution status (A.1206(34) from 2026)." },
      { title: "Paris MoU Annual Report 2025", url: "https://parismou.org/paris-mou-publishes-the-annual-report-of-2025/", kind: "page", note: "ER cleanliness still a high-count item." },
    ],
  },
  {
    slug: "propulsion-essential-machinery",
    title: "Failure of propulsion or essential machinery",
    regimes: ["psc-paris", "psc-tokyo", "amsa", "class"],
    codes: ["13101", "13102", "SOLAS II-1", "IMO PSC detainable list item 1"],
    severity: "detainable",
    typicalWording:
      "Failure of proper operation of propulsion and other essential machinery, as well as electrical installations. Main engine / auxiliary engine not maintained as required.",
    why: "If the ship cannot manoeuvre or keep essential power for the next voyage, detention is the default. AMSA may require class to attend in person. Tokyo MoU highlighted rising propulsion and auxiliary machinery deficiencies after the pandemic years.",
    howFound:
      "PSCO asks for last overhaul hours, oil analysis, and a start of the standby generator. A machine with a cardboard 'do not start' sign and no SMS defect is treated as ISM failure as well as machinery failure.",
    secondAction:
      "Have running hours, last overhaul measurements and the critical-equipment test file in one folder. Be able to start the standby generator and explain any isolated machine.",
    chiefAction:
      "If propulsion is degraded, tell the Master, office, class and (for Australia) AMSA before arrival. Reduced MCR or extra generators must be a documented, class-agreed measure — not a surprise.",
    closeOut:
      "Class attendance if required, maker report if needed, PMS and defect close-out, and a voyage risk assessment signed by Master and Chief.",
    resources: [
      { title: "AMSA Marine Notice 2024/08 — Planned maintenance on ships", url: "https://www.amsa.gov.au/202408-planned-maintenance-ships", kind: "document", note: "Standing AMSA focus; class may be called to the ship." },
      { title: "AMSA deficiency notice codes", url: "https://www.amsa.gov.au/vessels-operators/port-state-control/deficiency-notice-codes", kind: "page", note: "13101 main engine, 13102 auxiliary engine." },
      { title: "IACS Recommendation 74 — managing maintenance under the ISM Code", url: "https://iacs.org.uk/resolutions/recommendations", kind: "document", note: "Cited by AMSA as further reading." },
    ],
  },
  {
    slug: "steering-gear",
    title: "Main or auxiliary steering gear not operating properly",
    regimes: ["psc-paris", "psc-tokyo", "uscg", "class", "sire", "rightship"],
    codes: ["SOLAS II-1 / V", "IMO PSC detainable list item 4"],
    severity: "detainable",
    typicalWording:
      "Failure of proper operation of the main and auxiliary steering gear. Emergency steering communication defective. Local steering position stiff / not tested.",
    why: "A ship that cannot steer cannot leave. SIRE 2.0 and RISQ both sample steering tests at critical points. Paris/Tokyo fire and machinery CICs sit beside this as a core SOLAS item.",
    howFound:
      "Ask for the last pre-departure test from all positions, including emergency steering and the telephone or talkback. A 2nd who skipped 'because we did it yesterday' fails the record and often the plant.",
    secondAction:
      "Test steering from the wheelhouse, local and emergency positions before every departure and canal. Log times, who tested, and any abnormality. Keep the steering flat clean and the rams dry.",
    chiefAction:
      "If one pump or one control system is down, that is a sailing decision with the Master and often class — not a silent workaround.",
    closeOut:
      "Successful test witnessed, class endorsement if a statutory item was affected, and a closed defect.",
    resources: [
      { title: "IMO PSC Procedures PDF (steering as detainable example)", url: "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1185%2833%29.pdf", kind: "document", note: "Item 4 under detainable deficiencies." },
    ],
  },
  {
    slug: "qcv-disabled",
    title: "Fuel oil quick-closing valve blocked, wired or inoperable",
    regimes: ["uscg", "psc-paris", "psc-tokyo", "flag", "sire"],
    codes: ["SOLAS II-2/4.2.2.3.4", "USCG Safety Alert"],
    severity: "detainable",
    typicalWording:
      "Remote fuel-oil shut-off valves inoperable / intentionally blocked or modified. Positive shut-off from outside the space not demonstrated.",
    why: "USCG has published that blocked or modified QCVs are unacceptable in any circumstance. The 2024 Enhanced Examination Program required verification of at least one remote FO shut-off, machinery ventilation stops, and lagging condition.",
    howFound:
      "PSCO walks the remote station outside the ER and asks to close a valve that will not starve a running engine. A wire, wedge or missing handle is enough.",
    secondAction:
      "Never accept a wired valve. Plan tests on tanks not feeding running machinery. Overhaul a slamming valve; do not disable it. Walk every remote station before a US or European port.",
    chiefAction:
      "Offer a safe valve to test. Standing orders must forbid blocking QCVs. If a valve is defective, class/flag are already told.",
    closeOut:
      "Operational test recorded, maintenance plan updated, spare parts for the operator on board.",
    resources: [
      { title: "USCG Safety Alert — Inspection of Fuel Oil Quick-Closing Valves", url: "https://www.marinelink.com/news/quickclosing-inspection336984", kind: "page", note: "Industry reprint of the USCG alert on blocked QCVs." },
      { title: "DNV: USCG engine-room fire-safety enhanced exam", url: "https://www.dnv.com/news/2024/port-state-control-be-prepared-for-new-campaigns-and-restrictions/", kind: "page", note: "QCV, ventilation stops, lagging — how to prepare." },
    ],
  },
  {
    slug: "fire-dampers-seized",
    title: "Engine-room fire dampers seized, unmarked or not closing",
    regimes: ["amsa", "psc-tokyo", "psc-paris", "flag", "class"],
    codes: ["SOLAS II-2", "ClassNK PSC Bulletin (Australia)"],
    severity: "detainable",
    typicalWording:
      "Fire damper for purifier room / engine-room ventilation seized in open position; operating wheel failed; dampers not marked open/closed; funnel flaps not closing fully.",
    why: "AMSA and ClassNK have repeatedly named seized ER ventilation dampers as detainable in Australian ports. Combined with a false PMS entry this becomes an ISM Code 10 detention, not a single hardware item.",
    howFound:
      "Inspector operates the damper from the station and looks inside the trunk. A PMS job marked 'done' last month on a seized damper is objective evidence that the SMS is fiction.",
    secondAction:
      "Operate and internally inspect dampers on a real interval. Do not sign a job you did not see close. Mark open/closed so a stranger can use them in a fire.",
    chiefAction:
      "Sample damper jobs with your own hands before Australian and Asian ports. If one is seized, open a defect before the inspector does.",
    closeOut:
      "Free operation demonstrated, photographs, class if structure is wasted, PMS rewritten so the next job is a test not a tick.",
    resources: [
      { title: "ClassNK PSC Bulletin — Australian detentions (dampers, ISM, OWS)", url: "https://www.classnk.com/hp/pdf/info_service/psc/bulletin/nkpsc21_e.pdf", kind: "document", note: "Seized/wasted/holed ER dampers listed as detainable." },
      { title: "AMSA Maritime Safety Awareness Bulletin Issue 20", url: "https://www.amsa.gov.au/sites/default/files/msab-20.pdf", kind: "document", note: "Published damper detention used as ISM evidence." },
    ],
  },
  {
    slug: "emergency-fire-pump",
    title: "Emergency fire pump will not pick up or deliver pressure",
    regimes: ["psc-paris", "psc-tokyo", "amsa", "uscg", "flag", "sire"],
    codes: ["SOLAS II-2", "15102 / fire-fighting equipment"],
    severity: "detainable",
    typicalWording:
      "Emergency fire pump failed to start / failed to pick up suction / did not deliver required pressure. Crew unfamiliar with priming.",
    why: "Without an emergency fire pump the ship cannot fight an ER fire if the main pumps are dead. This is a classic first-start failure on inspection day.",
    howFound:
      "Operational test, often with a drill. A pump that only works after five attempts and a bucket of priming water is a finding.",
    secondAction:
      "Weekly test with recorded suction pressure, discharge pressure and start time. Keep the sea suction and priming arrangement honest. The 3rd should be able to start it without you.",
    chiefAction:
      "If it failed last week, it is a defect with a plan — not a hope that this port will skip the test.",
    closeOut:
      "Witnessed test, spare parts if the fault was mechanical, and a drill record that names what failed last time.",
    resources: [
      { title: "Paris/Tokyo CIC on Fire Safety 2023 (DNV briefing)", url: "https://www.dnv.com/news/2024/port-state-control-be-prepared-for-new-campaigns-and-restrictions/", kind: "page", note: "Drills were the weak CIC item; pumps still detain." },
    ],
  },
  {
    slug: "emergency-generator",
    title: "Emergency generator will not start or take load",
    regimes: ["psc-paris", "psc-tokyo", "amsa", "uscg", "class", "sire"],
    codes: ["SOLAS II-1"],
    severity: "detainable",
    typicalWording:
      "Emergency source of electrical power failed to start automatically / failed to take load / batteries flat / fuel tank QCV isolated shut.",
    why: "Blackout recovery is a life-saving and steering issue. Passenger and Ro-Pax ships are judged even harder.",
    howFound:
      "Start test, preferably off-load then on-load if safe. Inspector watches the sequence, not only the engine noise.",
    secondAction:
      "Weekly start, monthly on-load if SMS requires, batteries and fuel kept ready, QCV not left shut 'for safety' without a documented isolation.",
    chiefAction:
      "Know the ship's actual blackout-recovery sequence and who goes where. A Chief who runs to the EDG and empties the ECR has abandoned command.",
    closeOut:
      "Successful sequence recorded, battery/fuel defects closed, class if a statutory survey item.",
    resources: [
      { title: "IMO PSC Procedures — essential machinery and electrical installations", url: "https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/AssemblyDocuments/A.1185%2833%29.pdf", kind: "document", note: "Failure of electrical installations is detainable example 1." },
    ],
  },
  {
    slug: "ows-orb",
    title: "Oily water separator inoperative or Oil Record Book false",
    regimes: ["uscg", "psc-tokyo", "psc-paris", "amsa", "sire", "rightship"],
    codes: ["MARPOL I/14, I/17", "MEPC.1/Circ.736/Rev.2"],
    severity: "detainable",
    typicalWording:
      "OWS 15 ppm alarm defective / sample line dry / piping not as IOPP diagram. ORB Part I entries inconsistent with tank soundings, incinerator hours or reception receipts.",
    why: "USCG treats OWS and ORB as environmental-crime evidence, not paperwork. Tokyo MoU will ask the junior who should operate the machine. Impossible numbers are a false record.",
    howFound:
      "Operational test from a dirty-water tank with the monitor in view; then a reconciliation of the last month of ORB against soundings.",
    secondAction:
      "Train the 4th until they can start and stop without you. Never 'help' the 15 ppm device. Stop any ORB entry that is physically impossible.",
    chiefAction:
      "You sign the page. If the story cannot be true, it is not entered. Extra hoses and blanked sample points are how ships get criminal cases in the United States.",
    closeOut:
      "Correct piping, working monitor printout, reconciled tanks, flag/class as required. A criminal investigation is not 'closed' by a new filter.",
    resources: [
      { title: "MEPC.1/Circ.736/Rev.2 — ORB Part I recording guidance (AMSA host)", url: "https://www.amsa.gov.au/sites/default/files/2025-02/MEPC1-Circ736-Rev2-Guidance-For-The-Recording-Of-Operations-In-The-Oil-Record-Book-Part-I-Machinery-Space-Secretariat%20%281%29.pdf", kind: "document", note: "Official examples for codes C–I, corrections, signatures." },
      { title: "IMO Rules text of MEPC.1/Circ.736/Rev.2", url: "https://imorules.com/MEPCCIRC_736.html", kind: "page", note: "Same circular in HTML form." },
    ],
  },
  {
    slug: "ism-10-maintenance",
    title: "ISM Code 10 — maintenance system not implemented",
    regimes: ["amsa", "psc-paris", "psc-tokyo", "flag"],
    codes: ["ISM 10", "15150 / 07107 style ISM codes", "Paris MoU ISM ~4.5%"],
    severity: "nc",
    typicalWording:
      "Safety management system as implemented on board failed to satisfy ISM Code section 10. Planned maintenance not carried out; stand-by equipment not tested; non-conformities not reported.",
    why: "Paris MoU recorded 2,322 ISM deficiencies in 2025 (~4.5%). AMSA uses clusters of maintenance defects as objective evidence of SMS failure and detains on ISM, not only on the seized damper. A single leak can become a detention if the trail of reporting and corrective action is empty.",
    howFound:
      "Compare PMS ticks with the plant. Ask for the last emergency-fire-pump test parameters. Ask the 3rd how to start the OWS. Ask whether the office answered the last critical spare requisition.",
    secondAction:
      "Close jobs the day they are done, with measurements and names. Escalate missing critical spares in writing before the due date explodes.",
    chiefAction:
      "Sample jobs. Own the critical-equipment list. Your monthly report must be specific enough that the DPA cannot claim they were not told.",
    closeOut:
      "Corrective-action plan, internal audit, office response, and evidence that the next similar job was done truly.",
    resources: [
      { title: "AMSA MN 2024/08", url: "https://www.amsa.gov.au/sites/default/files/MN%202024%2008%20-%20Planned%20Maintenance%20on%20Ships-1.pdf", kind: "document", note: "ISM 10 focus; IACS Rec. 74 cited." },
      { title: "Paris MoU 2025 report commentary", url: "https://safety4sea.com/paris-mou-annual-report-2025-detentions-and-bans-rise-as-fire-safety-tops-psc-deficiencies/", kind: "page", note: "ISM 4.5% of deficiencies; fire safety still first." },
    ],
  },
  {
    slug: "electrical-installations",
    title: "Electrical installations deteriorated or earth faults ignored",
    regimes: ["psc-paris", "psc-tokyo", "class", "sire"],
    codes: ["SOLAS II-1", "Paris MoU electrical 646 findings in 2025"],
    severity: "deficiency",
    typicalWording:
      "Electrical installations in general not maintained. Junction boxes open, missing covers, earth fault alarm accepted as normal, switchboard insulation mats damaged.",
    why: "Paris MoU electrical findings rose to 646 in 2025. SIRE 2.0 asks whether officers understand insulation monitoring and whether switchboards are free of significant earth faults.",
    howFound:
      "Walk the boards, look at taped-over alarms, missing mats, and temporary cables.",
    secondAction:
      "Hunt earth faults; do not silence them. Keep mats, labels and guards in place. HV work only under permit.",
    chiefAction:
      "Earth-fault policy in standing orders. If an ETO is carried, you still own the space.",
    closeOut:
      "Fault isolated, insulation readings filed, temporary cables removed or class-approved.",
    resources: [
      { title: "Paris MoU 2025 annual report (electrical installations)", url: "https://parismou.org/paris-mou-publishes-the-annual-report-of-2025/", kind: "page", note: "Electrical installations among recurring high-count items." },
    ],
  },
  {
    slug: "sire-standing-orders",
    title: "SIRE 2.0 — standing orders missing, generic or unsigned",
    regimes: ["sire", "cdi"],
    codes: ["SIRE 2.0 engine & steering CVIQ", "CDI 6.5.1"],
    severity: "observation",
    typicalWording:
      "Chief Engineer had not prepared Standing Orders supplemented by Daily Orders, or engineer officers had not signed to acknowledge them. Orders copied from another ship type.",
    why: "SIRE 2.0 inspects hardware, process and human factors. CDI 6.5.1 (familiarity with standing orders) must never be N/A. Generic container-ship orders on a tanker fail the first interview.",
    howFound:
      "Ask for the posted orders and the signature sheet, then ask a 3rd what they would call the Chief for at 02:00.",
    secondAction:
      "Read, question and sign. Refuse fiction. Produce matching Daily Orders and round records.",
    chiefAction:
      "Write orders for this ship this crew. Brief ratings — SIRE interviews them too.",
    closeOut:
      "New signed orders, toolbox-talk record, and a self-assessment against the engine CVIQ set.",
    resources: [
      { title: "OCIMF SIRE 2.0 programme", url: "https://www.ocimf.org/programmes/sire-2-0", kind: "page", note: "Official programme page." },
      { title: "OCIMF SIRE 2.0 technical training videos", url: "https://www.ocimf.org/programmes/sire-2-0/sire-2-0-technical-videos", kind: "video", note: "CVIQ, question types, recording observations — downloadable for ships." },
    ],
  },
  {
    slug: "sire-ums-records",
    title: "SIRE 2.0 — machinery-space mode and UMS records missing",
    regimes: ["sire", "cdi"],
    codes: ["SIRE 2.0 Q 4.3.2 (published observation pattern)"],
    severity: "observation",
    typicalWording:
      "No clear evidence showing machinery-space manning / UMS composition during the voyage. Dead-man alarm not tested. Engineers' alarm not recorded.",
    why: "Published SIRE 2.0 observation summaries require daily engine-log evidence of watch level during the voyage and critical operations. CDI asks UMS responsibility changeover.",
    howFound:
      "Random check of the engine log versus the SMS UMS procedure.",
    secondAction:
      "Log manned / UMS / stand-by for arrival every day. Test dead-man and engineers' alarm and write the result.",
    chiefAction:
      "Standing orders must define UMS entry and call-out. If the log is empty, the process element has already failed.",
    closeOut:
      "Corrected log practice, briefing of all E/R officers, and a week of complete records.",
    resources: [
      { title: "OCIMF SIRE 2.0 technical videos — recording observations", url: "https://www.ocimf.org/programmes/sire-2-0/sire-2-0-technical-videos", kind: "video", note: "How inspectors record negative observations." },
    ],
  },
  {
    slug: "rightship-matrix",
    title: "RightShip — officer matrix or Chief/2nd overlap wrong",
    regimes: ["rightship"],
    codes: ["RISQ 3.1 / 3.2 crew-management questions"],
    severity: "observation",
    typicalWording:
      "Officer matrix not updated to officers on board. Chief Engineer and Second Engineer changed on the same day without documented sister-ship transfer. CRA older than three months.",
    why: "RISQ text is explicit: sufficient overlap for Chief/2nd; both senior engineers not changed together; matrix checked against crew list and seaman books.",
    howFound:
      "Document check before the engine-room walk. A finding can be written in the office.",
    secondAction:
      "On joining, confirm the office has your CoC, endorsement and date.",
    chiefAction:
      "Do not accept a same-day double change without a written procedure. Mail the office the day you sign on.",
    closeOut:
      "Corrected matrix uploaded, CRA/endorsement in date, overlap documented for the next change.",
    resources: [
      { title: "RightShip — about inspections", url: "https://rightship.com/", kind: "page", note: "Operator entry point for RISQ and GHG rating." },
    ],
  },
  {
    slug: "class-cms-records",
    title: "Class — CMS / survey item refused for empty measurement files",
    regimes: ["class"],
    codes: ["IACS special / CMS credit practice"],
    severity: "nc",
    typicalWording:
      "Continuous Machinery Survey item cannot be credited — measurement sheet blank / job claimed at sea without evidence. Condition of class issued for overdue item.",
    why: "Special survey is a re-verification. CMS is a privilege earned by records. Empty files mean extra openings and dock days.",
    howFound:
      "Surveyor asks for the sheet that would convince someone who was not there.",
    secondAction:
      "Measure, photograph, file in the ship's system the day the job is done.",
    chiefAction:
      "Sample CMS files monthly, not in the anchorage outside Zhoushan.",
    closeOut:
      "Repeat opening if required, complete sheet, surveyor credit or condition with a due date you own.",
    resources: [
      { title: "IACS — Classification societies: what, why and how", url: "https://iacs.org.uk/", kind: "page", note: "Annual / intermediate / special survey intent." },
    ],
  },
  {
    slug: "annex-vi-changeover",
    title: "MARPOL Annex VI — fuel changeover not evidenced",
    regimes: ["psc-paris", "psc-tokyo", "sire", "uscg"],
    codes: ["MARPOL VI/14.6", "ECA / Chinese DECA"],
    severity: "deficiency",
    typicalWording:
      "Record of fuel-oil changeover missing or incomplete. Sulphur content of fuel in use not demonstrated. Changeover started too late for the ECA.",
    why: "Regulation 14.6 requires a written procedure and a log of changeover. SIRE 2.0 asks whether officers know company and ship-specific changeover procedures and whether records show compliance.",
    howFound:
      "Ask for the calculation, tank volumes, start/stop times and the BDN sulphur.",
    secondAction:
      "Run the volume/time calculation, not a tick. Keep retained samples.",
    chiefAction:
      "Voyage fuel plan with the Master before Suez, Singapore or a North Sea ECA.",
    closeOut:
      "Complete changeover log, analysis if required, and a rewritten procedure if the last one was impossible.",
    resources: [
      { title: "IMO MARPOL Annex VI overview", url: "https://www.imo.org/en/OurWork/Environment/Pages/Air-Pollution.aspx", kind: "page", note: "Air pollution and ECA framework." },
    ],
  },
  {
    slug: "rest-hours-false",
    title: "MLC / STCW rest hours that cannot be true",
    regimes: ["psc-paris", "flag", "sire", "amsa"],
    codes: ["MLC 2.3", "STCW A-VIII/1", "Paris MoU SEA / MLC CIC themes"],
    severity: "nc",
    typicalWording:
      "Hours of rest records do not reflect actual work during arrival, bunkering and survey. Seafarers' employment agreement or rest-hour non-compliance.",
    why: "Paris MoU still records SEA findings. SIRE 2.0 treats fatigue as a human-factor topic. A 2nd who needed everyone for a 14-hour Singapore call often creates the false sheet.",
    howFound:
      "Compare the worklist, bunker time, survey time and the rest-hour software.",
    secondAction:
      "Plan the port day so the sheet can be honest. One confined space at a time.",
    chiefAction:
      "Protect rest hours on inspection days. Do not sign a fiction.",
    closeOut:
      "Corrected records if the flag allows a supplementary note, and a real work plan for the next port.",
    resources: [
      { title: "ILO MLC 2006 text (ILO)", url: "https://www.ilo.org/international-labour-standards/maritime-labour-convention-2006", kind: "page", note: "Hours of rest and employment framework." },
    ],
  },
  {
    slug: "fire-doors-wedged",
    title: "Fire doors and openings in fire-resisting divisions",
    regimes: ["psc-paris", "psc-tokyo", "amsa", "uscg", "flag", "sire"],
    codes: ["SOLAS II-2", "Paris MoU 1,609 findings in 2025 (3.1%)"],
    severity: "detainable",
    typicalWording:
      "Fire door in engine-room casing / workshop / purifier room wedged open or does not self-close and latch. Openings in fire-resisting divisions not maintained. Hold-back hooks fitted contrary to SOLAS.",
    why: "Paris MoU 2025 recorded fire doors as the single most frequent individual deficiency (1,609 / 3.1% of all findings). Fire safety as a group was 16.8% of all deficiencies. DNV's 2025 detention summaries list fire doors and openings in machinery spaces among the most common detainable items. A door that cannot close is a fire-spread path from the engine room.",
    howFound:
      "PSCO walks the stair and the workshop. A wooden wedge, a lashing, or a door that stops two centimetres short of the latch is enough. They will also look at the self-closer and the intumescent seal.",
    secondAction:
      "Remove every wedge. Repair closers before the port. Brief ratings that a hot workshop is not a reason to disable a fire door. Test self-close on the weekly fire-safety round and write the result.",
    chiefAction:
      "If a door must stay open for a lift or a job, it is a documented isolation with a fire watch — not a culture. Sample the casing doors yourself before a European or Australian call.",
    closeOut:
      "Door self-closes and latches on camera, closer adjusted or replaced, PMS job rewritten as a test, ISM NC if the same door was found last port.",
    resources: [
      { title: "Paris MoU Annual Report 2025 (press release)", url: "https://parismou.org/paris-mou-publishes-the-annual-report-of-2025/", kind: "page", note: "Fire doors 3.1%; fire safety 16.8% of all deficiencies." },
      { title: "Paris MoU 2025 report commentary (Safety4Sea)", url: "https://safety4sea.com/paris-mou-annual-report-2025-detentions-and-bans-rise-as-fire-safety-tops-psc-deficiencies/", kind: "page", note: "16,474 inspections; 688 detentions; fire doors still first at item level." },
      { title: "DNV: PSC Q2 2025 detention summary", url: "https://www.dnv.com/news/2025/port-state-control-a-summary-of-q2-detentions/", kind: "page", note: "Fire doors, dampers, QCVs and fixed fire systems in detainable fire-safety cluster." },
    ],
  },
  {
    slug: "bwts-records",
    title: "Ballast water management system or record book defective",
    regimes: ["psc-paris", "psc-tokyo", "amsa", "uscg", "sire"],
    codes: ["BWM Convention", "Paris/Tokyo joint CIC theme"],
    severity: "deficiency",
    typicalWording:
      "Ballast water record book entries inconsistent with BWMS operation log / GPS. Treatment system in bypass without a documented contingency. Crew unable to demonstrate sampling or TRO reading.",
    why: "Paris and Tokyo ran a joint CIC on ballast water. USCG and AMSA both treat an inoperable BWMS as a convention failure. Engine officers own the plant even when deck owns the book.",
    howFound:
      "Ask the 2nd or 3rd to start the BWMS, show the last TRO/UV reading, and reconcile three ballast operations with the record book and the noon position.",
    secondAction:
      "Know the ship's treatment mode, filters, TRO kit calibration and the contingency if the unit fails on arrival. Do not invent a treatment that the log cannot support.",
    chiefAction:
      "If the BWMS is degraded, the Master, office and often flag/class already have a written plan — not a silent bypass.",
    closeOut:
      "Working demonstration, reconciled book, spare parts or class-agreed contingency, and a briefing record for deck and engine.",
    resources: [
      { title: "IMO Ballast Water Management", url: "https://www.imo.org/en/OurWork/Environment/Pages/BallastWaterManagement.aspx", kind: "page", note: "Convention framework and record-keeping." },
      { title: "AMSA ballast water management", url: "https://www.amsa.gov.au/marine-environment/ballast-water", kind: "page", note: "Australian arrival expectations." },
    ],
  },
  {
    slug: "sewage-msd",
    title: "Sewage treatment plant or MSD not operational",
    regimes: ["uscg", "psc-paris", "psc-tokyo", "amsa", "flag"],
    codes: ["MARPOL Annex IV", "USCG 33 CFR 159"],
    severity: "deficiency",
    typicalWording:
      "Sewage treatment plant inoperative / chlorination not evidenced / overboard valve not secured as required. MSD certification expired or unit bypassed to overboard.",
    why: "USCG treats sewage as an environmental exam item alongside OWS. Annex IV failures are written in Paris and Tokyo and can expand into ISM if the plant has been silently bypassed.",
    howFound:
      "Look at the unit, the overboard lock, the chemical log, and whether the crew can explain the mode in a special area.",
    secondAction:
      "Keep the unit on the PMS with chemical residuals or maker parameters. The 4th should be able to show the mode without you.",
    chiefAction:
      "A dead STP with an open overboard is a pollution case, not a spare-part story. Report it before a US or Australian port.",
    closeOut:
      "Operational test, chemical/residual record, overboard secured as designed, and a defect if parts are outstanding.",
    resources: [
      { title: "IMO MARPOL Annex IV — sewage", url: "https://www.imo.org/en/OurWork/Environment/Pages/Sewage-Default.aspx", kind: "page", note: "Discharge standards and special areas." },
      { title: "USCG Marine Sanitation Devices (overview)", url: "https://www.dco.uscg.mil/Our-Organization/Assistant-Commandant-for-Prevention-Policy-CG-5P/Inspections-Compliance-CG-5PC-/Office-of-Operating-and-Environmental-Standards-CG-OES/", kind: "page", note: "US MSD policy entry point." },
    ],
  },
];

export function findingsForRegime(slug: string) {
  return findings.filter((f) => f.regimes.includes(slug));
}
