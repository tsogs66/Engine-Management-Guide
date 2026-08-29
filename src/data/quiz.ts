export type QuizQuestion = {
  id: string;
  track: "second" | "chief" | "both";
  prompt: string;
  options: string[];
  answer: number;
  why: string;
};

export const quiz: QuizQuestion[] = [
  {
    id: "q1",
    track: "both",
    prompt: "STCW Table A-III/2 is written for which rank?",
    options: [
      "Only Chief Engineer",
      "Only Second Engineer",
      "Both Chief and Second Engineer — the 2nd must be able to assume the Chief at any time",
      "Third Engineer after 12 months",
    ],
    answer: 2,
    why: "Section A-III/2 and the table apply to both management-level ranks. The Code states that a second engineer shall be in a position to assume the Chief's responsibilities at any time.",
  },
  {
    id: "q2",
    track: "second",
    prompt: "Minimum approved sea service after III/1 for a Second Engineer certificate (3,000 kW+) is:",
    options: [
      "6 months as EOOW",
      "12 months as a qualified engineer officer",
      "36 months, no exceptions",
      "24 months as 3rd Engineer only",
    ],
    answer: 1,
    why: "Regulation III/2: not less than 12 months as qualified engineer officer for second engineer officer. Chief requires 36 months, or 24 if 12 were served as 2nd.",
  },
  {
    id: "q3",
    track: "chief",
    prompt: "A USCG PSCO asks to slam-test the QCV on the tank feeding the only running generator. You should:",
    options: [
      "Comply immediately to show cooperation",
      "Wire the valve open after the test so it cannot slam again",
      "Refuse that particular test, explain the blackout risk, and offer a safe tank's QCV plus a visual exam of the others",
      "Send the 4th to hide the remote handle",
    ],
    answer: 2,
    why: "USCG instructs PSCOs not to test valves that would starve running machinery. Command is offering a safe demonstration, not disabling valves and not performing a blackout.",
  },
  {
    id: "q4",
    track: "both",
    prompt: "AMSA Marine Notice 2024/08 treats planned maintenance as:",
    options: [
      "A three-month CIC only",
      "A deck-department issue",
      "A standing, data-driven focus that may include requiring class to attend critical equipment",
      "Advice that does not affect detention",
    ],
    answer: 2,
    why: "AMSA stated it is not a limited FIC/CIC. Inspectors may require classification society attendance to verify critical equipment.",
  },
  {
    id: "q5",
    track: "both",
    prompt: "Oil Record Book Part I entries that are physically impossible (tank volumes, times, incinerator hours) are primarily:",
    options: [
      "A 4th Engineer's private mistake",
      "Acceptable if the Chief signs later",
      "Evidence of a false record — a serious PSC/USCG matter the Chief owns and the 2nd must stop",
      "Corrected by rewriting the page after the inspector leaves",
    ],
    answer: 2,
    why: "Inconsistent ORB entries are treated as serious, sometimes criminal, evidence. The Chief signs; the 2nd must refuse impossible numbers.",
  },
  {
    id: "q6",
    track: "chief",
    prompt: "RightShip RISQ expects which overlap practice?",
    options: [
      "Chief and 2nd should preferably not be changed on the same day without a documented sister-ship transfer procedure",
      "Only the Master needs overlap",
      "No overlap is required if both have CoCs",
      "Overlap of ratings is enough",
    ],
    answer: 0,
    why: "RISQ text requires sufficient overlap for Master/Chief Officer and Chief Engineer/Second Engineer, and not changing both senior engineers at once unless a documented sister-ship procedure applies.",
  },
  {
    id: "q7",
    track: "second",
    prompt: "The common (not legal) machinery split on a cargo ship is:",
    options: [
      "2nd: OWS only; 3rd: main engine; 4th: generators",
      "2nd: main engine and much deck machinery; 3rd: generators; 4th: OWS/hotel — unless the SMS says otherwise",
      "Chief owns every spanner job; others only watchkeep",
      "ETO owns the main engine on all ships",
    ],
    answer: 1,
    why: "Industry custom, taught in engine-room organisation texts, assigns ME to the 2nd, generators to the 3rd, and OWS/hotel to the 4th. The SMS job description prevails.",
  },
  {
    id: "q8",
    track: "both",
    prompt: "A SIRE 2.0 inspector is mainly trying to decide:",
    options: [
      "Whether to detain the ship under SOLAS",
      "Whether hardware, process and human factors match the SMS and company expectations for a charterer",
      "Whether class annual can be postponed",
      "Whether the flag ASI is overdue",
    ],
    answer: 1,
    why: "SIRE is commercial vetting. Inspectors look at hardware, process and human elements. They do not issue PSC detentions, though serious findings can cascade.",
  },
  {
    id: "q9",
    track: "chief",
    prompt: "ISM Code section 10 requires the company and ship to:",
    options: [
      "Paint the engine room before vetting",
      "Inspect equipment at appropriate intervals, correct defects, and regularly test stand-by systems not in continuous use",
      "Replace all machinery at special survey",
      "Keep PMS software licences current only",
    ],
    answer: 1,
    why: "ISM 10 is about maintenance, inspection, defect reporting and testing of equipment that is not always running — exactly what AMSA and PSCOs sample.",
  },
  {
    id: "q10",
    track: "second",
    prompt: "During manoeuvring in the Singapore Strait the plant should normally have:",
    options: [
      "One generator and UMS selected to rest the crew",
      "Two machines on the board, starting air ready, steering tested, and the 2nd owning stand-by — not the 3rd deciding alone",
      "Emergency generator running in parallel for the whole transit",
      "Main engine on fuel that has not finished changeover, to save time",
    ],
    answer: 1,
    why: "Confined-water stand-by is management-level plant configuration. Redundancy and tested steering are the 2nd's arrival/departure job under the Chief.",
  },
];
