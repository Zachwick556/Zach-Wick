"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { skills } from "@/data/portfolio";
import { iconMap } from "@/components/icons";

export function SkillsAccordion() {
  const [openGroup, setOpenGroup] = useState(skills[0]?.group ?? "");

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {skills.map((skillGroup) => {
        const Icon = iconMap[skillGroup.icon];
        const isOpen = openGroup === skillGroup.group;

        return (
          <div key={skillGroup.group} className="machine-card rounded-lg">
            <button
              type="button"
              className="relative flex w-full items-center justify-between gap-4 rounded-lg px-4 py-4 text-left transition hover:bg-white/5"
              aria-expanded={isOpen}
              onClick={() => setOpenGroup(isOpen ? "" : skillGroup.group)}
            >
              <span className="flex items-center gap-3">
                <span className="mechanical-icon grid size-10 place-items-center rounded-lg">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="font-semibold text-white">{skillGroup.group}</span>
              </span>
              <ChevronDown
                size={18}
                className={`shrink-0 text-slate-400 transition ${isOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {isOpen ? (
              <div className="relative grid gap-2 border-t border-white/10 px-4 py-4 sm:grid-cols-2">
                {skillGroup.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm font-medium text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
