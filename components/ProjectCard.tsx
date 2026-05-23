import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block overflow-hidden rounded-lg border border-ink/10 bg-pearl shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-ink">
          {project.category}
        </div>
      </div>
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-ink/55">{project.year}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{project.title}</h3>
          </div>
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/10 text-ink transition group-hover:bg-ink group-hover:text-paper">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <p className="line-clamp-3 text-sm leading-6 text-ink/68">{project.description}</p>
      </div>
    </Link>
  );
}
