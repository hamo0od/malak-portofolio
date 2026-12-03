import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { Reveal } from "@/components/Reveal";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.coverImage]
    }
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const previous = projects[(currentIndex - 1 + projects.length) % projects.length];
  const next = projects[(currentIndex + 1) % projects.length];
  const pair = project.processPair;
  const gallery = project.images.filter((src) => src !== pair?.drawing && src !== pair?.render);
  const technicalCover = project.technicalImages?.includes(project.coverImage);

  return (
    <main className="portfolio-shell">
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-7xl">
          <Link href="/work" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink/70 transition hover:text-ink">
            <ArrowLeft size={16} /> Back to work
          </Link>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <Reveal>
              <div>
                <h1 className="font-display text-5xl font-medium leading-tight text-ink sm:text-7xl">{project.title}</h1>
                <p className="mt-3 text-sm font-semibold text-clay">{project.category}</p>
                <p className="mt-4 text-lg leading-8 text-ink/70">{project.description}</p>
              </div>
            </Reveal>
            {(project.year || project.role || project.tools?.length) && <Reveal delay={0.12}>
              <div className="grid grid-cols-2 gap-3 rounded-lg border border-ink/10 bg-pearl p-4">
                {project.year && <Info label="Year" value={project.year} />}
                {project.role && <Info label="Role" value={project.role} />}
                {project.tools?.length && <Info label="Tools" value={project.tools.join(", ")} wide />}
              </div>
            </Reveal>}
          </div>
          <Reveal delay={0.18}>
            <div className={`relative mt-10 aspect-video overflow-hidden ${technicalCover ? "bg-white" : "bg-ink/5"}`}>
              <Image src={project.coverImage} alt={project.captions?.[project.coverImage] ?? project.title} fill priority sizes="94vw" className={technicalCover ? "object-contain" : "object-cover"} />
            </div>
          </Reveal>
        </div>
      </section>

      {pair && (
        <section aria-labelledby="process-pair" className="border-t border-ink/15 py-8 sm:py-12">
          <h2 id="process-pair" className="font-display text-4xl">From drawing to render</h2>
          <p className="mt-3 max-w-prose text-lg leading-8 text-ink/75">{pair.explanation}</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <ProjectFigure src={pair.drawing} label="Floor plans and sections" caption="Floor plans and sections" technical />
            <ProjectFigure src={pair.render} label="Kitchen and dining area in the interior render" caption="Interior perspective" />
          </div>
        </section>
      )}

      <section className="py-8 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1fr]">
          <Reveal>
            <div className="sticky top-28">
              <h2 className="font-display text-3xl text-ink">Design concept</h2>
              <p className="mt-3 max-w-prose text-lg leading-8 text-ink/75">{project.concept}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-10">
              {project.brief && <TextBlock title="Project brief" body={project.brief} />}
              {project.contribution && <TextBlock title="Portfolio contribution" body={project.contribution} />}
              {project.designDecision && <TextBlock title="Design decision" body={project.designDecision} />}
              {project.process && <div>
                <h3 className="font-display text-3xl font-semibold text-ink">Design process</h3>
                <div className="mt-5 space-y-4">
                  {project.process.map((step, index) => (
                    <div key={step} className="flex gap-4 rounded-lg border border-ink/10 bg-pearl p-5">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-paper">{index + 1}</span>
                      <p className="leading-7 text-ink/68">{step}</p>
                    </div>
                  ))}
                </div>
              </div>}
              {project.outcome && <TextBlock title="Final outcome" body={project.outcome} />}
              {project.learned && <TextBlock title="What I learned" body={project.learned} />}
              {project.documents && (
                <div>
                  <h3 className="font-display text-3xl font-semibold text-ink">Project documents</h3>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {project.documents.map((doc) => (
                      <a key={doc.href} href={doc.href} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-pearl px-5 py-3 font-semibold text-ink transition hover:border-ink">
                        <FileText size={18} /> {doc.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 font-display text-4xl">Project gallery</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {gallery.map((src, index) => (
              <Reveal key={src} delay={index * 0.05}>
                <ProjectFigure src={src}
                  label={project.captions?.[src] ?? `${project.title}, view ${index + 1}`}
                  caption={project.captions?.[src]} technical={project.technicalImages?.includes(src)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link href={`/work/${previous.slug}`} className="inline-flex items-center gap-2 font-semibold text-ink/70 transition hover:text-ink">
            <ArrowLeft size={18} /> {previous.title}
          </Link>
          <Link href={`/work/${next.slug}`} className="inline-flex items-center gap-2 text-right font-semibold text-ink/70 transition hover:text-ink">
            {next.title} <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}

function ProjectFigure({ src, label, caption, technical }: {
  src: string;
  label: string;
  caption?: string;
  technical?: boolean;
}) {
  return (
    <figure>
      <a href={src} aria-label={`View full-size image: ${label}`}
        className={`relative block aspect-[4/3] overflow-hidden ${technical ? "bg-white" : "bg-ink/5"}`}>
        <Image src={src} alt={label} fill sizes="(min-width: 768px) 46vw, 94vw" className="object-contain" />
      </a>
      {caption && <figcaption className="py-2 text-sm text-ink/70">{caption}</figcaption>}
    </figure>
  );
}

function Info({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "col-span-2" : ""}>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink/45">{label}</p>
      <p className="mt-2 leading-6 text-ink/78">{value}</p>
    </div>
  );
}

function TextBlock({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h3 className="font-display text-3xl font-semibold text-ink">{title}</h3>
      <p className="mt-3 text-lg leading-8 text-ink/68">{body}</p>
    </div>
  );
}
