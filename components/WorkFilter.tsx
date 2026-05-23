"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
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
      <div className="flex gap-2 overflow-x-auto pb-3">
        {categories.map((category) => (
          <button
            key={category}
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
      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <motion.div key={project.slug} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
