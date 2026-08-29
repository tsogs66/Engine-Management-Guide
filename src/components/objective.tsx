import { Badge } from "@/components/ui/badge";
import type { LearningObjective, ObjectiveLevel } from "@/lib/types";
import { cn } from "@/lib/utils";

const labels: Record<ObjectiveLevel, string> = {
  know: "Know",
  do: "Do",
  lead: "Lead",
  prove: "Prove",
};

export function ObjectiveList({ objectives }: { objectives: LearningObjective[] }) {
  return (
    <ol className="space-y-3">
      {objectives.map((obj) => (
        <li
          key={obj.id}
          className="flex flex-col gap-2 rounded-lg border border-white/10 bg-navy-900/60 p-3 sm:flex-row sm:items-start"
        >
          <Badge className={cn("w-fit shrink-0", `level-${obj.level}`)}>
            {labels[obj.level]}
          </Badge>
          <div>
            <p className="text-sm leading-relaxed text-foam">{obj.text}</p>
            {obj.stcw ? (
              <p className="mt-1 font-mono text-xs text-brass/80">{obj.stcw}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
