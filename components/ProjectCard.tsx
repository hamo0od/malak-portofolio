import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const technicalCover = project.technicalImages?.includes(project.coverImage);
  return (
    <Link href={`/work/${project.slug}`} className="project-card group block">
      <div className={`relative aspect-[4/3] overflow-hidden ${technicalCover ? "bg-white" : "bg-ink/5"}`}>
        <Image src={project.coverImage} alt="" fill
          sizes="(min-width: 1280px) 620px, (min-width: 640px) 46vw, 94vw"
          className={`motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035] ${technicalCover ? "object-contain" : "object-cover"}`} />
      </div>
      <div className="project-card-caption">
        <p>{project.category}{project.year && ` / ${project.year}`}</p>
        <div className="flex items-start justify-between gap-3">
          <h3>{project.title}</h3>
          <ArrowUpRight size={21} className="shrink-0 text-clay" aria-hidden="true" />
        </div>
        <p>{project.description}</p>
      </div>
    </Link>
  );
}
