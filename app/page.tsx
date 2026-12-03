import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";

const lead = projects[0];
const selected = projects.filter((project) => project.featured && project !== lead);

export default function Home() {
  return (
    <main className="portfolio-shell">
      <section className="home-intro" aria-labelledby="home-title">
        <div>
          <h1 id="home-title">Malak Ashraf</h1>
          <p className="home-discipline">Visual communication &amp; spatial design</p>
        </div>
        <div className="home-intro-aside">
          <p>I’m a final-year Applied Arts student working across retail interiors, spatial concepts, and visual presentation.</p>
          <a className="text-link" href="/docs/Malak-Ashraf-CV.pdf" download>
            Download CV <ArrowDownToLine size={17} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section aria-label="Featured project">
        <Link href={`/work/${lead.slug}`} className="group block">
          <div className="hero-caption">
            <h2>{lead.title}</h2>
            <p>{lead.category} <span aria-hidden="true">/</span> 3D visualization</p>
          </div>
          <div className="hero-image relative overflow-hidden bg-ink/5">
            <Image src={lead.coverImage} alt={lead.captions?.[lead.coverImage] ?? lead.title} fill priority
              sizes="(min-width: 1380px) 1280px, 94vw" className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.025]" />
            <span className="hero-arrow" aria-hidden="true"><ArrowUpRight size={24} /></span>
          </div>
        </Link>
      </section>

      <section className="home-section" aria-labelledby="selected-work">
        <div className="section-heading">
          <h2 id="selected-work">Selected work</h2>
          <Link href="/work" className="text-link">All projects <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="selected-grid">
          {selected.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="home-section home-about" aria-labelledby="about-title">
        <div className="relative min-h-[300px] overflow-hidden bg-ink/5">
          <Image src="/images/malak-ashraf-profile.jpeg" alt="Malak Ashraf" fill
            sizes="(min-width: 768px) 28vw, 90vw" className="object-cover object-[50%_22%]" />
        </div>
        <div>
          <h2 id="about-title">From research to atmosphere.</h2>
          <p>I develop spatial ideas through materials, drawings, and physical models, then use renders and presentation boards to bring the experience into focus.</p>
          <Link href="/about" className="text-link">About Malak <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>

      <footer className="home-footer">
        <h2>Let’s talk design.</h2>
        <Link href="/contact" className="text-link">Get in touch <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </footer>
    </main>
  );
}
