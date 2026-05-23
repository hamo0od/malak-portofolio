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

  return (
    <main className="pt-20">
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Link href="/work" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-ink/70 transition hover:text-ink">
            <ArrowLeft size={16} /> Back to work
          </Link>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <Reveal>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">{project.category}</p>
                <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-ink sm:text-7xl">{project.title}</h1>
                <p className="mt-5 text-lg leading-8 text-ink/65">{project.description}</p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="grid grid-cols-2 gap-3 rounded-lg border border-ink/10 bg-pearl p-4">
                <Info label="Year" value={project.year} />
                <Info label="Role" value={project.role} />
                <Info label="Tools" value={project.tools.join(", ")} wide />
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.18}>
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-lg bg-ink/5 shadow-soft">
              <Image src={project.coverImage} alt={project.title} fill priority sizes="100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1fr]">
          <Reveal>
            <div className="sticky top-28">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-moss">Concept Statement</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink">{project.concept}</h2>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="space-y-10">
              <TextBlock title="Problem / brief" body={project.brief} />
              <div>
                <h3 className="font-display text-3xl font-semibold text-ink">Design process</h3>
                <div className="mt-5 space-y-4">
                  {project.process.map((step, index) => (
                    <div key={step} className="flex gap-4 rounded-lg border border-ink/10 bg-pearl p-5">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink text-sm font-bold text-paper">{index + 1}</span>
                      <p className="leading-7 text-ink/68">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
              <TextBlock title="Final outcome" body={project.outcome} />
              <TextBlock title="What I learned" body={project.learned} />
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

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-bold uppercase tracking-[0.18em] text-clay">Moodboards, sketches, final outcomes</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {project.images.map((src, index) => (
              <Reveal key={src} delay={index * 0.05}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-ink/10 bg-pearl">
                  <Image src={src} alt={`${project.title} image ${index + 1}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 px-4 py-10 sm:px-6 lg:px-8">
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
