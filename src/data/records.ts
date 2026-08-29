import type { RecordGuide } from "@/lib/types";

export const records: RecordGuide[] = [
  {
    slug: "orb-part-i",
    title: "Oil Record Book Part I — machinery-space operations",
    legal: "MARPOL Annex I regulation 17; MEPC.1/Circ.736/Rev.2 (6 October 2011). Required on ships ≥ 400 GT (and oil tankers ≥ 150 GT).",
    who: "Officer in charge of the operation signs each entry (usually 2nd or 4th). Chief checks numbers. Master signs each completed page.",
    retention: "Three years after the last entry (MARPOL I/17.6). Keep reception receipts with the book.",
    why: "USCG, AMSA, Paris and Tokyo MoU treat inconsistent entries as a serious deficiency and often as evidence of a false record. The book is the discharge.",
    howToWrite: [
      "Chronological order as executed — not reconstructed at the end of the week.",
      "Date format dd-MONTH-yyyy (example 16-MAR-2009) as in Circ.736.",
      "Code letter (C–I in the circular's examples) plus item number, then particulars.",
      "Ink. No empty full lines between entries.",
      "Corrections: one line through, still legible, signed and dated; new entry follows. Never erase.",
      "Incineration of oily garbage and used filters goes in the Garbage Record Book only — not double-entered as sludge in a way Circ.736 forbids.",
      "If sludge or bilge is transferred from multiple tanks, make a separate entry for each transfer. Tanker slop transfers also need Part II.",
      "Reconcile with sounding book, engine log, incinerator hours and reception receipts before the Chief lets the Master sign.",
    ],
    sampleEntry:
      "16-MAR-2026  C  11.1  Sludge collected in FO separator sludge tank (designation as IOPP 3.1)  0.15 m³  signed: A. Reyes 2/E\n16-MAR-2026  C  12.2  Sludge landed to barge 'CLEAN PORT' rec. no. 4421  1.20 m³  signed: A. Reyes 2/E\n16-MAR-2026  D  13  Bilge water transferred from ER bilge well to bilge holding tank  0.40 m³  signed: J. Lim 4/E\n16-MAR-2026  D  15.1  Discharged through 15 ppm equipment, position …  start 14:10 stop 15:05  0.35 m³  signed: J. Lim 4/E",
    commonErrors: [
      "Volumes that exceed tank capacity or do not match soundings.",
      "Discharge hours when the ship was in port or in a special area without the right conditions.",
      "OWS run with no 15 ppm printout / electronic record.",
      "Empty lines, pencil, white-out, pages signed in a batch a month later.",
      "Code I used for a cargo-hold transfer that Circ.736 says must be identified as such.",
    ],
    resources: [
      { title: "MEPC.1/Circ.736/Rev.2 (PDF hosted by AMSA)", url: "https://www.amsa.gov.au/sites/default/files/2025-02/MEPC1-Circ736-Rev2-Guidance-For-The-Recording-Of-Operations-In-The-Oil-Record-Book-Part-I-Machinery-Space-Secretariat%20%281%29.pdf", kind: "document", note: "Worked examples for codes C–I and correction rules." },
      { title: "Danish DMA copy of the same circular", url: "https://mtsd.dk/media/pdf/imo/MEPC.1-Circ.736-Rev.2%20-%20Guidance%20For%20The-Recording-Of-Operations-In-The-Oil-Record-Book-Part-I.pdf", kind: "document", note: "Alternate official host." },
    ],
  },
  {
    slug: "engine-log",
    title: "Engine-room logbook",
    legal: "Company SMS and flag practice; often accepted electronically if the Administration has approved the system (see flag ERB notices; MEPC.312(74) for MARPOL e-books). Not a substitute for the Official Log Book.",
    who: "Watchkeeper or duty engineer signs the watch. Chief countersigns daily. 2nd ensures UMS/manned mode is written.",
    retention: "Follow company/flag — commonly 3 years for official logs; keep at least as long as the SMS says and long enough for the next special survey and any claim.",
    why: "SIRE 2.0 has raised observations where the log did not show machinery-space composition during the voyage. Class compares trends with operating limits. Speed claims and incident investigations start here.",
    howToWrite: [
      "Four-digit times 0001–2400. Readable ink or approved e-log.",
      "Main engine: load, rpm, scavenge, T/C, LO/FO/JW temperatures and pressures, main exhausts if required by SMS.",
      "Generators: kW, hours, FO, temperatures.",
      "ROB fuel, MGO, DO, cylinder oil, system oil, FW — figures that match the noon report and BDN math.",
      "Alarms that mattered and what you did. Manoeuvring, FWE, stand-by.",
      "Manning mode: UMS / manned / confined-water stand-by. This is now a vetting item.",
      "Wrong entry: single strike, sign, correct. Never invent a smooth watch after a blackout.",
    ],
    sampleEntry:
      "0800–1200  ME 78 rpm 62% MCR  scavenge 2.1 bar  T/C 9800  LO 4.1 bar 62°C  JW 78°C  AE1 420 kW  AE2 stand-by  FO ROB 612.4 / MGO 88.1  UMS selected 12:10 after rounds  signed: R. Cruz 3/E  countersigned C/E 1600",
    commonErrors: [
      "Copy-paste parameters that never change.",
      "UMS selected in the log while two people were still in the purifier room without dead-man.",
      "FO ROB jumps that the BDN cannot explain.",
      "Chief signature a week late.",
    ],
    resources: [
      { title: "UK MGN 690 — electronic record books (note: engine/MARPOL not in that MGN)", url: "https://www.gov.uk/government/publications/mgn-690-mf-approval-and-acceptance-of-electronic-record-books-and-recording-requirements-under-solas-chapter-vreg-28/mgn-690-mf-approval-and-acceptance-of-electronic-record-books-and-recording-requirements-under-solas-chapter-vreg-28", kind: "document", note: "Points to MIN 644 for MARPOL e-books; engine logs follow flag/SMS." },
    ],
  },
  {
    slug: "fuel-changeover",
    title: "Fuel-oil changeover and BDN file",
    legal: "MARPOL Annex VI regulation 14.6 (changeover log); regulation 18 (BDN and samples). ECA 0.10% and global 0.50% limits as applicable; Chinese DECA and EU rules as locally applied.",
    who: "2nd plans and usually runs the changeover. Chief owns the voyage fuel plan with the Master.",
    retention: "BDNs and changeover logs as required by Annex VI — keep with IAPP/SEEMP files for inspections and three-year ORB-style discipline at minimum.",
    why: "Paris/Tokyo and SIRE all ask for the calculation, not a tick. A late North Sea or Singapore changeover puts off-spec fuel in the service tank.",
    howToWrite: [
      "Written ship-specific procedure: tank sequence, settling/service, viscosity, temperature, time/volume calculation.",
      "Log: date/time start and completion, tanks, volume, position (lat/long) when entering/leaving the ECA.",
      "MARPOL sample drawn in your sight; commercial sample; company extra sample. Seal numbers in the file.",
      "ISO 8217 grade on the BDN is not a certificate that the settling tank is safe — keep the last analysis.",
    ],
    sampleEntry:
      "Changeover FO → MGO for North Sea ECA  start 04-APR-2026 18:40  51°12.1'N 001°48.4'E  ST 2 + SET 1 lined  estimated 6.2 h at 18 t/h  completed 05-APR-2026 01:10  51°40.2'N 002°10.1'E  MGO sulphur BDN 0.08%  sample seals A2291–A2293  signed 2/E / C/E",
    commonErrors: [
      "Tick-box 'changeover done' with mixed service tank.",
      "Sample accepted from the barge without witnessing.",
      "No position in the log.",
    ],
    resources: [
      { title: "IMO air pollution / Annex VI", url: "https://www.imo.org/en/OurWork/Environment/Pages/Air-Pollution.aspx", kind: "page", note: "ECA and fuel framework." },
    ],
  },
  {
    slug: "pms-defect",
    title: "PMS close-out and defect reports",
    legal: "ISM Code section 10; IACS Recommendation 74; company SMS. AMSA MN 2024/08.",
    who: "2nd closes jobs. Chief samples and escalates. Office must answer critical defects.",
    retention: "Life of the ship for class CMS; at least through the ISM audit cycle and the next special survey.",
    why: "A 'done' job on a seized damper is how AMSA writes an ISM detention. Class will not credit empty CMS files.",
    howToWrite: [
      "Same-day close: running hours, measurements against maker data, name, spare parts used.",
      "Breakdown jobs become defects — not silent overdues.",
      "Critical overdue: written reason, risk, and what the ship cannot do if it fails tonight.",
      "Photos for class credit and for the next PSCO who does not believe the tick.",
    ],
    sampleEntry:
      "PMS 14-ME-LINER-02  Unit 4 scavenge inspection  18-MAY-2026  64210 h  residue 2 mm oily sludge removed  stuffing box leak noted → DEF-044 opened  photos ER/2026/05/18-u4  done by fitter Cruz / verified 2/E",
    commonErrors: [
      "Saturday batch-closing of the whole month.",
      "Office PMS clock wrong and nobody keeps a shadow hours log.",
      "Defect in the 2nd's notebook only.",
    ],
    resources: [
      { title: "AMSA MN 2024/08", url: "https://www.amsa.gov.au/202408-planned-maintenance-ships", kind: "document", note: "What inspectors will ask about PMS." },
      { title: "IACS recommendations (Rec. 74)", url: "https://iacs.org.uk/resolutions/recommendations", kind: "page", note: "Maintenance under ISM." },
    ],
  },
  {
    slug: "rest-hours",
    title: "Hours of rest and the worklist",
    legal: "STCW A-VIII/1; MLC 2006 Standard A2.3. Flag may be stricter.",
    who: "Each seafarer; 2nd plans engine-room work so the sheet can be true; Chief samples.",
    retention: "As MLC/flag — commonly one year on board and longer ashore.",
    why: "Paris MoU still finds SEA/MLC problems. SIRE treats fatigue as a human factor. A false sheet is an ISM and MLC problem.",
    howToWrite: [
      "Record actual work, including inspection days, bunkers and surveys.",
      "Plan Singapore/Rotterdam port days: one confined space, one hot-work permit at a time unless the SMS risk assessment says otherwise.",
      "If the software forces a lie, stop the work plan — do not lie.",
    ],
    sampleEntry:
      "29-AUG-2026  2/E  work 0600–1100  1300–1800  rest 1100–1300 and 1800–0600  bunker 1400–1630 included in work  signed.",
    commonErrors: [
      "Everyone 'rested' during a 14-hour call with bunkers and class.",
      "Worklist and rest sheet written by different people who never spoke.",
    ],
    resources: [
      { title: "ILO Maritime Labour Convention", url: "https://www.ilo.org/international-labour-standards/maritime-labour-convention-2006", kind: "page", note: "Rest and employment standards." },
    ],
  },
  {
    slug: "ptw-orders",
    title: "Permits, standing orders and daily orders",
    legal: "ISM; SIRE 2.0 / CDI interview items; company SMS PTW (hot work, enclosed space, electrical, aloft).",
    who: "Chief writes orders. 2nd checks permits. All engineers sign orders before the first watch.",
    retention: "Current orders posted; superseded orders filed for the audit cycle. PTW as SMS (often 1–3 years).",
    why: "Unsigned or generic orders are a SIRE/CDI observation. A missing enclosed-space permit is the next casualty report.",
    howToWrite: [
      "Standing orders: this ship's UMS, call-out, bunkering, QCV ban, earth-fault policy, night rounds.",
      "Daily orders: tomorrow's jobs, isolations, who is on duty, inspector expected.",
      "PTW: isolation, gas test calibration date, standby man, time limit. 2nd confirms — 3rd may fill.",
    ],
    sampleEntry:
      "Daily Order 30-AUG-2026  Class surveyor 0900  AE2 cooler open  LOTO board 4  enclosed space permit ES-12  gas test 0740 O2 20.9  2/E escort  C/E meeting in ECR  all E/O to sign before 0700.",
    commonErrors: [
      "Last ship's orders still posted.",
      "Hot work on a FO line with a permit that expired two hours ago.",
    ],
    resources: [
      { title: "OCIMF SIRE 2.0 technical videos", url: "https://www.ocimf.org/programmes/sire-2-0/sire-2-0-technical-videos", kind: "video", note: "Process and observation recording." },
    ],
  },
  {
    slug: "seemp-noon",
    title: "SEEMP, noon reports and CII evidence",
    legal: "MARPOL Annex VI SEEMP / CII framework; SIRE asks whether senior officers know and have implemented SEEMP.",
    who: "Chief owns the numbers with the Master. 2nd supplies honest FO and plant data.",
    retention: "SEEMP Part I/II/III as certified; noon reports for the CII year and the charter-party claim period.",
    why: "RightShip GHG rating and charterers sit beside inspection findings. Unaccounted sludge and 'weather' used to hide a dirty hull will be found.",
    howToWrite: [
      "Align flowmeters, tank soundings and BDNs.",
      "Record SEEMP actions that were actually done (speed window, hull cleaning date, unused generator stopped).",
      "Low-load operation: note cold-corrosion risk if the office asks for a CII-driven speed cut.",
    ],
    sampleEntry:
      "Noon 29-AUG-2026  FO 28.4 t  MGO 0.6 t  distance 412 nm  AE hours 24.0 / 6.2  SEEMP: AE2 stopped 03:10 after cargo fans reduced  signed C/E.",
    commonErrors: [
      "SEEMP printed, never evidenced.",
      "Sister ship on the same loop with half the AE hours — and no explanation.",
    ],
    resources: [
      { title: "IMO energy-efficiency / CII pages", url: "https://www.imo.org/en/OurWork/Environment/Pages/Improving%20the%20energy%20efficiency%20of%20ships.aspx", kind: "page", note: "SEEMP and CII framework." },
    ],
  },
  {
    slug: "bwm-record",
    title: "Ballast water record book and BWMS log",
    legal: "BWM Convention regulation B-2; MEPC.372(80) / later guidance on electronic record books as applied by flag. USCG and AMSA arrival rules as locally applied.",
    who: "Deck usually writes the book. Engine owns the plant log: TRO/UV, filters, bypass, calibration. 2nd must be able to reconcile both.",
    retention: "Two years on board and two years under company control is the convention baseline — keep longer if flag or a CIC is active.",
    why: "Paris/Tokyo joint CIC and US/Australian arrivals treat a silent bypass as a convention failure. Impossible positions or zero TRO after a 'treatment' are false records.",
    howToWrite: [
      "Each ballast operation: tanks, volumes, start/stop, position, method (treatment / exchange / reception), BWMS mode.",
      "Engine log: TRO or UV intensity, filter differential, any alarm and the action taken.",
      "Bypass or contingency only with a written plan already sent to flag/class/office.",
      "Corrections: single line, signed, dated — same discipline as the ORB.",
    ],
    sampleEntry:
      "29-AUG-2026  BWMS UV mode  uptake 3P/3S  842 m³  start 06:10 stop 09:40  01°16.2'N 103°51.4'E  UV 85–92%  filter ΔP 0.4 bar  no bypass  plant: 3/E  book: 2/O  verified 2/E",
    commonErrors: [
      "Book says treated; plant log is blank or the unit was in bypass.",
      "Calibration overdue on the TRO kit and nobody mentioned it.",
      "Exchange claimed inside a port where it is prohibited.",
    ],
    resources: [
      { title: "IMO Ballast Water Management", url: "https://www.imo.org/en/OurWork/Environment/Pages/BallastWaterManagement.aspx", kind: "page", note: "Convention and record-keeping framework." },
      { title: "AMSA ballast water", url: "https://www.amsa.gov.au/marine-environment/ballast-water", kind: "page", note: "Australian arrival expectations." },
    ],
  },
];
