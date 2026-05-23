import type { Metadata } from "next";
import { WorkFilter } from "@/components/WorkFilter";

export const metadata: Metadata = {
  title: "Work",
  description: "Filterable gallery of Malak Ashraf's applied arts, interior, retail, and spatial design projects."
};

export default function WorkPage() {
  return (
    <main className="min-h-screen px-4 pt-32 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl pb-20">
        <div className="mb-12 max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">Portfolio Archive</p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-ink sm:text-6xl">Work shaped through models, boards, and spatial concepts.</h1>
          <p className="mt-5 text-lg leading-8 text-ink/65">
            A focused collection of academic and concept projects across retail interiors, physical models, visual presentation, and technical planning.
          </p>
        </div>
        <WorkFilter />
      </section>
    </main>
  );
}
