"use client";

import type { Checklist } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function LiveChecklist({ list }: { list: Checklist }) {
  const key = `erc-check-${list.slug}`;
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setDone(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      /* ignore */
    }
  }, [key]);

  function toggle(id: string) {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      localStorage.setItem(key, JSON.stringify(next));
      return next;
    });
  }

  const groups = ["before", "during", "after"] as const;
  const labels = { before: "Before", during: "During", after: "After" };

  return (
    <div className="space-y-8">
      {groups.map((when) => {
        const items = list.items.filter((i) => i.when === when);
        if (!items.length) return null;
        return (
          <section key={when}>
            <h3 className="font-serif text-xl text-brass">{labels[when]}</h3>
            <ul className="mt-3 space-y-2">
              {items.map((item) => (
                <li key={item.id}>
                  <label className="flex cursor-pointer gap-3 rounded-lg border border-white/10 p-3 hover:border-brass/30">
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={Boolean(done[item.id])}
                      onChange={() => toggle(item.id)}
                    />
                    <span>
                      <span className="block text-sm text-foam">{item.text}</span>
                      <span className="mt-1 block text-xs text-mist">
                        Owner: {item.owner}
                        {item.detainable ? (
                          <span className="ml-2 text-alert"> · detainable focus</span>
                        ) : null}
                      </span>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <button
        type="button"
        className={cn(
          "rounded-md border border-white/15 px-3 py-2 text-sm text-mist",
        )}
        onClick={() => {
          setDone({});
          localStorage.removeItem(key);
        }}
      >
        Reset ticks on this device
      </button>
    </div>
  );
}
