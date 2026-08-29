import type { DocumentPack } from "@/lib/types";

export const documentPacks: DocumentPack[] = [
  {
    slug: "second-pack",
    rank: "second",
    title: "2nd Engineer — ship and office document pack",
    summary:
      "You will be asked for these on takeover day, on PMS day, and when you escort AMSA, USCG or a SIRE inspector. If it is not in this pack, you do not own the plant yet.",
    shipDocs: [
      "Engine logbook (last 30 days) and UMS/manned entries",
      "Oil Record Book Part I + sounding book + last three reception receipts",
      "PMS overdue / critical list and last 14 days of closed jobs with measurements",
      "Open permits and LOTO board photo",
      "Emergency-equipment test file: EDG, emergency fire pump, steering, QCV, ventilation stops, dampers",
      "OWS IOPP piping diagram vs actual; 15 ppm records",
      "Bunker BDNs, sample seals, last two FO/LO analyses, changeover logs",
      "Maker manuals for ME, AE, OWS, steering — tabs on operating limits",
      "Last scavenge / unit overhaul measurement sheets",
      "Rest-hour export that matches the worklist",
      "SOPEP inventory and spill-gear location list",
    ],
    officeDocs: [
      "Your CoC, flag endorsement, tanker/gas book if required, medical, STCW refresher dates",
      "Sea-service letters toward III/2 (12 months as qualified EOOW minimum)",
      "Company job description and familiarisation checklist for this ship",
      "Open requisitions you inherited — especially critical spares",
      "Last superintendent visit remarks that name the 2nd",
      "Copies of last internal ISM audit engine items and last class/CMS survey status",
      "Last PSC / ASI / SIRE / RISQ engine close-out file (even if the Chief holds the originals)",
    ],
    readyInHand: [
      "One ring-binder or tablet folder: critical tests, overdue PMS, defects, ORB last month, certificates list",
      "Keys/permits you will not lose: overboard, isolations, steering flat",
      "A written night call-out list agreed with the Chief",
    ],
  },
  {
    slug: "chief-pack",
    rank: "chief",
    title: "Chief Engineer — ship and office document pack",
    summary:
      "You meet the inspector with the Master. The pack is how you prove the SMS is lived. It is also how you brief the superintendent without a diary of jobs.",
    shipDocs: [
      "All of the 2nd's pack, plus you have sampled it",
      "Standing Orders and signature sheet; last week's Daily Orders",
      "Class status, conditions, CMS remaining, statutory certificate matrix (IOPP, IAPP, IEE, SEEMP, BWM, IAPP, SMC, ISSC as applicable)",
      "Last three PSC / ASI / SIRE / RISQ / CDI reports with close-out evidence",
      "Internal ISM audit, Chief's review, open NCs",
      "Officer matrix as uploaded (Chief and 2nd columns)",
      "Bunker strategy and ROB that match SEEMP/CII noon reports",
      "Drydock specification extract and spare-part critical list with open POs",
      "Emergency and damage-control plans — ER section",
      "Flag marine notices that apply to this registry this year",
    ],
    officeDocs: [
      "III/2 Chief CoC and endorsements; company promotion letter / matrix match",
      "Last two Superintendents' reports and your reply",
      "Budget / stores authority and the last decision you requested in writing",
      "TMSA/DryBMS evidence the office claims exists on board (near-miss, incident, engineering audit)",
      "Contact tree: DPA, technical, class local, flag duty, P&I",
    ],
    readyInHand: [
      "Opening-meeting sheet: known defects, last inspection, operational limitations",
      "Safe-test list: which QCV you will offer, which you will refuse today",
      "One-page residual risk for the Master",
    ],
  },
  {
    slug: "shared-statutory",
    rank: "both",
    title: "Statutory and class documents both ranks must be able to find",
    summary:
      "A 2nd who cannot find the IOPP Supplement will fail the OWS walk. A Chief who cannot name the next annual window is not in command.",
    shipDocs: [
      "Class certificate and survey status print",
      "IOPP Certificate + Supplement Form A/B (OWS type, tank list)",
      "IAPP, IEE, SEEMP, EEDI/EEXI as applicable",
      "International Sewage and Garbage certificates; GRB",
      "BWM certificate and ballast record book",
      "Safety Equipment / Safety Construction / Safety Radio as split by flag",
      "SMC and DOC copies; last internal/external audit",
      "SOPEP/SMPEP approved plan",
      "Fire-control plan — ER copy matches the deck copy",
      "Minimum Safe Manning vs actual watch bill and UMS notation",
    ],
    officeDocs: [
      "Flag Administration portal logins are an office job — but you must know who updates the matrix",
      "RO contact for occasional survey after voyage damage",
    ],
    readyInHand: [
      "A contents list on the certificate box so you are not rummaging while the PSCO waits",
    ],
  },
];
