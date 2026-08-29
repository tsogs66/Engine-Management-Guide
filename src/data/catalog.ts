import { chiefModules } from "@/data/modules-chief";
import { secondModules } from "@/data/modules-second";
import type { TrackId } from "@/lib/types";

export function modulesFor(track: TrackId) {
  return track === "second" ? secondModules : chiefModules;
}

export function findModule(track: TrackId, slug: string) {
  return modulesFor(track).find((m) => m.slug === slug);
}
