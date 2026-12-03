"use client";

import { useMemo, useState } from "react";
import { categories, projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export function WorkFilter() {
  const [active, setActive] = useState("All");
  const filtered = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => project.category === active)),
    [active]
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={active === category}
            onClick={() => setActive(category)}
            className={`h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition ${
              active === category
                ? "border-ink bg-ink text-paper"
                : "border-ink/10 bg-pearl text-ink/70 hover:border-ink/40"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
