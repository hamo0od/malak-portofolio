import type { Metadata } from "next";
import Image from "next/image";
import { Brush, DraftingCompass, Layers, Shapes } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "About Malak Ashraf, final-year Applied Arts student."
};

const tools = ["Photoshop", "Illustrator", "AutoCAD", "3D visualization", "Model making", "Presentation boards"];
const interests = [
  { icon: Brush, title: "Visual communication", text: "Building memorable stories through color, layout, image, and composition." },
  { icon: DraftingCompass, title: "Spatial design", text: "Planning interiors, retail moments, exhibitions, and visitor journeys." },
  { icon: Layers, title: "Material thinking", text: "Connecting moodboards, surface choices, and production details." },
  { icon: Shapes, title: "Process work", text: "Moving ideas from research and sketches into complete presentations." }
];

export default function AboutPage() {
  return (
    <main className="px-4 pt-32 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-10 pb-20 lg:grid-cols-[0.8fr_1.1fr] lg:items-center">
        <Reveal>
          <div className="relative min-h-[560px] overflow-hidden rounded-lg shadow-soft">
            <Image src="/images/malak-ashraf-profile.jpeg" alt="Malak Ashraf" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_18%]" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">About</p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-ink sm:text-6xl">A visual designer working between brand, space, and story.</h1>
            <p className="mt-6 text-lg leading-8 text-ink/68">
              I am a final-year Applied Arts student interested in visual communication, branding, spatial experiences, and production design. I enjoy building visual stories from research, sketches, moodboards, and materials into complete design presentations.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-ink/10 bg-pearl p-5">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-moss">Education</p>
                <p className="mt-3 leading-7 text-ink/72">4th year Applied Arts student focused on interior, retail, visual communication, and presentation design.</p>
              </div>
              <div className="rounded-lg border border-ink/10 bg-pearl p-5">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-moss">Philosophy</p>
                <p className="mt-3 leading-7 text-ink/72">A strong concept should be understandable in the plan, felt in the material palette, and memorable in the final image.</p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl pb-20">
        <Reveal>
          <h2 className="font-display text-4xl font-semibold text-ink">Creative interests</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {interests.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <div className="h-full rounded-lg border border-ink/10 bg-pearl p-6">
                <item.icon className="text-clay" size={28} />
                <h3 className="mt-5 font-display text-2xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 leading-7 text-ink/64">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl pb-20">
        <Reveal>
          <div className="rounded-lg bg-ink p-8 text-paper sm:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-paper/55">Tools</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {tools.map((tool) => (
                <span key={tool} className="rounded-full border border-paper/15 px-4 py-2 text-paper/82">
                  {tool}
                </span>
              ))}
            </div>
            <p className="mt-8 max-w-3xl font-display text-3xl leading-snug">
              I care about the full presentation journey: the research logic, the sketch, the model, the render, and the final board must all tell the same story.
            </p>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
