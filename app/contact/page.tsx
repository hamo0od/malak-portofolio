import type { Metadata } from "next";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Malak Ashraf for design interviews and collaborations."
};

export default function ContactPage() {
  return (
    <main className="portfolio-shell min-h-[65vh] py-12 sm:py-20">
      <section className="grid gap-10 border-b border-ink/15 pb-12 md:grid-cols-[1.1fr_1fr] md:items-end">
        <div>
          <h1 className="font-display text-5xl font-medium leading-tight sm:text-7xl">Let’s talk design.</h1>
          <p className="mt-4 max-w-lg text-lg leading-8 text-ink/75">
            Get in touch for design interviews, internships, portfolio reviews, and collaborations.
          </p>
        </div>
        <div className="grid gap-4 md:justify-self-end">
          <a href="mailto:malakashra506@gmail.com" className="text-link">
            <Mail size={18} aria-hidden="true" /> malakashra506@gmail.com
          </a>
          <a href="https://wa.me/201022892574" className="text-link">
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
