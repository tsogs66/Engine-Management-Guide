import { inspections } from "@/data/inspections";

const names = Object.fromEntries(inspections.map((i) => [i.slug, i.name]));

export function regimeName(slug: string) {
  return names[slug] ?? slug;
}

export const imoDetainableEngine = [
  "Failure of proper operation of propulsion and other essential machinery, as well as electrical installations.",
  "Insufficient cleanliness of engine-room, excess oily-water mixture in bilges, oil-contaminated insulation (including exhaust pipes), improper bilge pumping.",
  "Failure of proper operation of the main and auxiliary steering gear.",
  "Inoperative emergency fire pump, emergency generator, or emergency source of power.",
  "Fire-fighting systems that cannot be shown to work — including dampers, remote FO shut-off, ventilation stops.",
  "MARPOL equipment that presents an unreasonable threat of harm (OWS, monitor, illegal piping).",
  "ISM systematic failure evidenced by the condition of the plant and the records.",
  "Expired statutory certificates or overdue surveys discovered at PSC.",
];
