import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const disciplines = [
  "Visual communication",
  "Retail experience",
  "Spatial storytelling",
  "Material boards",
  "Technical drawing",
  "Physical models"
];

export default function Home() {
  const featured = projects.filter((project) => project.featured);
  const mosaic = [
    "/images/pandora-render-02.jpeg",
    "/images/stable-model-wide.jpeg",
    "/images/residential-render-01.jpeg",
    "/images/apartment-plan-sections.jpeg"
  ];

  return (
    <main className="overflow-hidden pt-20">
      <section className="grain relative min-h-[calc(100vh-5rem)] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.95fr]">
          <Reveal>
            <div className="max-w-3xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-pearl px-4 py-2 text-sm font-semibold text-ink/70">
                <Sparkles size={16} />
                4th Year Applied Arts Student
              </div>
              <h1 className="text-balance font-display text-6xl font-semibold leading-[0.95] text-ink sm:text-7xl lg:text-8xl">
                Malak Ashraf
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-8 text-ink/70">
                Applied Arts Graduate | Visual Communication & Experience Design
              </p>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-ink/62">
                I turn concepts, spaces, and visuals into memorable brand experiences.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/work" className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-paper transition hover:bg-clay">
                  View Work <ArrowRight size={18} />
                </Link>
                <a href="/docs/Malak-Ashraf-CV.pdf" className="inline-flex h-12 items-center rounded-full border border-ink/15 bg-pearl px-6 font-semibold text-ink transition hover:border-ink">
                  Download CV
                </a>
                <Link href="/contact" className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 px-6 font-semibold text-ink transition hover:border-ink">
                  <Mail size={18} /> Contact Me
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="grid grid-cols-2 gap-3">
              {mosaic.map((src, index) => (
                <div key={src} className={`relative overflow-hidden rounded-lg shadow-soft ${index === 1 ? "mt-10 aspect-[4/3]" : "aspect-[3/4]"}`}>
                  <Image src={src} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" priority={index < 2} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink px-4 py-6 text-paper sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto">
          {disciplines.map((item) => (
            <span key={item} className="shrink-0 rounded-full border border-paper/15 px-4 py-2 text-sm text-paper/82">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">Featured Work</p>
                <h2 className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl">Selected projects</h2>
              </div>
              <Link href="/work" className="inline-flex items-center gap-2 font-semibold text-ink">
                Full archive <ArrowRight size={18} />
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto grid max-w-7xl overflow-hidden rounded-lg border border-ink/10 bg-pearl shadow-soft md:grid-cols-[0.8fr_1fr]">
            <div className="relative min-h-[420px]">
              <Image src="/images/malak-ashraf-profile.jpeg" alt="Malak Ashraf" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-[50%_20%]" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-moss">About Malak</p>
              <h2 className="mt-3 font-display text-4xl font-semibold text-ink">Designing from research to atmosphere.</h2>
              <p className="mt-5 text-lg leading-8 text-ink/68">
                I am a final-year Applied Arts student interested in visual communication, branding, spatial experiences, and production design. I enjoy building visual stories from research, sketches, moodboards, and materials into complete design presentations.
              </p>
              <Link href="/about" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-clay">
                More about Malak <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
