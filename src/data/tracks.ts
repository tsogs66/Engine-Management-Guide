import type { TrackId } from "@/lib/types";

export const courseMeta = {
  title: "Engine Room Command School",
  subtitle: "Objective-based promotion from 3rd Engineer to 2nd, and from 2nd Engineer to Chief",
  audience:
    "Serving marine engineers on merchant ships of 3,000 kW and above who already hold, or are preparing for, STCW III/2 management-level certification.",
  method:
    "Each module states what you must know, what you must do on the ship, what you must lead, and what evidence would convince a Chief, a class surveyor, or a port State inspector.",
  disclaimer:
    "This course is instructional. Flag Administrations, company SMS, class rules, and the text of SOLAS, MARPOL, STCW and the ISM Code prevail. Composite case studies are drawn from published PSC, AMSA, USCG, Paris MoU, Tokyo MoU, OCIMF and RightShip patterns — they are teaching scenarios, not named-ship reports.",
};

export const tracks: {
  id: TrackId;
  from: string;
  to: string;
  stcw: string;
  seaTime: string;
  weeks: string;
  promise: string;
  who: string;
}[] = [
  {
    id: "second",
    from: "3rd Engineer",
    to: "2nd Engineer",
    stcw: "STCW Regulation III/2 — not less than 12 months as a qualified engineer officer after III/1",
    seaTime: "Minimum 12 months approved service as EOOW; most companies expect 18–24 months and a completed management-level CoC.",
    weeks: "12 modules · voyage-paced or 12-week shore block",
    promise:
      "Leave the watchkeeping mindset. Take ownership of the main engine, the daily worklist, and the people who will get hurt if your isolation is wrong.",
    who: "Third and second-assistant engineers preparing for a first management-level contract.",
  },
  {
    id: "chief",
    from: "2nd Engineer",
    to: "Chief Engineer",
    stcw: "STCW Regulation III/2 — 36 months as engineer officer, or 24 months if 12 of those months were as 2nd Engineer",
    seaTime: "Most tanker and dry-bulk operators also require an officer matrix match: time in rank, time with the company, and time on type.",
    weeks: "10 modules · first-command focus",
    promise:
      "Stop being the best mechanic on board. Become the officer who can sit with AMSA, USCG, class, flag and a SIRE inspector and still run a safe plant the next morning.",
    who: "Serving 2nd Engineers and 1st Assistants approaching command of the department.",
  },
];

export const stcwFunctions = [
  {
    code: "F1",
    name: "Marine engineering at the management level",
    items: [
      "Manage operation of propulsion plant machinery",
      "Plan and schedule operations",
      "Operation, surveillance, performance assessment and maintaining safety of plant",
      "Manage fuel, lubrication and ballast operations",
    ],
  },
  {
    code: "F2",
    name: "Electrical, electronic and control engineering at the management level",
    items: [
      "Manage operation of electrical and electronic control equipment",
      "Manage troubleshooting and restoration of electrical and electronic control equipment",
    ],
  },
  {
    code: "F3",
    name: "Maintenance and repair at the management level",
    items: [
      "Manage safe and effective maintenance and repair procedures",
      "Detect and identify the cause of machinery malfunctions and correct faults",
      "Ensure safe working practices",
    ],
  },
  {
    code: "F4",
    name: "Controlling the operation of the ship and care for persons on board",
    items: [
      "Control trim, stability and stress",
      "Monitor and control compliance with legislative requirements",
      "Maintain safety and security of the vessel and operational condition of LSA and FFA",
      "Develop emergency and damage-control plans and handle emergency situations",
      "Use leadership and managerial skills",
    ],
  },
];

export const levelLegend = [
  { level: "know" as const, label: "Know", meaning: "State the rule, the limit, or the reason without the manual open." },
  { level: "do" as const, label: "Do", meaning: "Perform the job on the plant, on the form, or on the radio to the bridge." },
  { level: "lead" as const, label: "Lead", meaning: "Direct other people, set the standard, and stop unsafe work." },
  { level: "prove" as const, label: "Prove", meaning: "Show an inspector, surveyor or superintendent evidence that the job is real." },
];
