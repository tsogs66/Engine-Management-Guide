export type TrackId = "second" | "chief";

export type ObjectiveLevel = "know" | "do" | "lead" | "prove";

export type LearningObjective = {
  id: string;
  level: ObjectiveLevel;
  text: string;
  stcw?: string;
};

export type WorkItem = {
  title: string;
  detail: string;
};

export type VesselExample = {
  vessel: string;
  trade: string;
  region: string;
  lesson: string;
};

export type Module = {
  slug: string;
  track: TrackId;
  number: number;
  title: string;
  duration: string;
  focus: string;
  stcwFunctions: string[];
  objectives: LearningObjective[];
  theory: { heading: string; body: string }[];
  actualWork: WorkItem[];
  examples: VesselExample[];
  inspectionAngle: string;
  assessment: string[];
};

export type InspectionRegime = {
  slug: string;
  name: string;
  kind: string;
  regions: string[];
  whoBoards: string;
  whatTheyWant: string;
  engineFocus: string[];
  officerRoles: { rank: string; duty: string }[];
  detainable: string[];
  prepare: string[];
  sources: { title: string; note: string }[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  vesselType: string;
  flag: string;
  port: string;
  regime: string;
  year: string;
  situation: string;
  secondRole: string;
  chiefRole: string;
  outcome: string;
  takeaways: string[];
};

export type RankRole = {
  rank: string;
  stcw: string;
  reportsTo: string;
  typicalPlant: string[];
  dailyWork: string[];
  inspectionWork: string[];
  promotionGap: string;
};

export type Severity = "deficiency" | "detainable" | "nc" | "observation";

export type ResourceLink = {
  title: string;
  url: string;
  kind: "document" | "video" | "page";
  note: string;
};

export type Finding = {
  slug: string;
  title: string;
  regimes: string[];
  codes: string[];
  severity: Severity;
  typicalWording: string;
  why: string;
  howFound: string;
  secondAction: string;
  chiefAction: string;
  closeOut: string;
  resources: ResourceLink[];
};

export type ChecklistItem = {
  id: string;
  when: "before" | "during" | "after";
  text: string;
  owner: string;
  detainable?: boolean;
};

export type Checklist = {
  slug: string;
  title: string;
  kind: "inspection" | "engine-room" | "office" | "takeover";
  audience: string;
  regimes: string[];
  summary: string;
  items: ChecklistItem[];
};

export type RecordGuide = {
  slug: string;
  title: string;
  legal: string;
  who: string;
  retention: string;
  why: string;
  howToWrite: string[];
  sampleEntry: string;
  commonErrors: string[];
  resources: ResourceLink[];
};

export type DocumentPack = {
  slug: string;
  rank: "second" | "chief" | "both";
  title: string;
  summary: string;
  shipDocs: string[];
  officeDocs: string[];
  readyInHand: string[];
};
