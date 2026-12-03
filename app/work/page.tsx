import type { Metadata } from "next";
import { WorkFilter } from "@/components/WorkFilter";

export const metadata: Metadata = {
  title: "Work",
  description: "Filterable gallery of Malak Ashraf's applied arts, interior, retail, and spatial design projects."
};

export default function WorkPage() {
  return (
    <main className="portfolio-shell min-h-screen pt-12 sm:pt-16">
      <section className="mx-auto max-w-7xl pb-20">
        <div className="mb-12 max-w-3xl">
          <h1 className="font-display text-5xl font-medium leading-tight text-ink sm:text-6xl">Design portfolio</h1>
          <p className="mt-5 text-lg leading-8 text-ink/65">
            Outdoor spaces, retail interiors, physical models, and technical drawings.
          </p>
        </div>
        <WorkFilter />
      </section>
    </main>
  );
}
