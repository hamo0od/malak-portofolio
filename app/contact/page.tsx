import type { Metadata } from "next";
import { Instagram, Linkedin, Mail, MessageCircle, Send } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Malak Ashraf for creative agency opportunities and design collaborations."
};

const links = [
  { label: "Email", href: "mailto:malakashra506@gmail.com", icon: Mail },
  { label: "WhatsApp", href: "https://wa.me/201022892574", icon: MessageCircle },
  { label: "Instagram", href: "https://www.instagram.com/", icon: Instagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: Linkedin }
];

export default function ContactPage() {
  return (
    <main className="min-h-screen px-4 pt-32 sm:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-10 pb-20 lg:grid-cols-[0.85fr_1fr]">
        <Reveal>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-clay">Contact</p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-ink sm:text-6xl">Available for agency portfolio reviews and creative opportunities.</h1>
            <p className="mt-6 text-lg leading-8 text-ink/68">
              For interviews, internships, portfolio reviews, or design collaborations, use the quick links or send a short message through the form.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {links.map((item) => (
                <a key={item.label} href={item.href} className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 bg-pearl px-5 font-semibold text-ink transition hover:border-ink" target={item.href.startsWith("http") ? "_blank" : undefined}>
                  <item.icon size={18} /> {item.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <form className="rounded-lg border border-ink/10 bg-pearl p-6 shadow-soft">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-ink/70">Name</span>
                <input className="mt-2 h-12 w-full rounded-lg border border-ink/10 bg-paper px-4 outline-none transition focus:border-ink" placeholder="Your name" />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-ink/70">Email</span>
                <input className="mt-2 h-12 w-full rounded-lg border border-ink/10 bg-paper px-4 outline-none transition focus:border-ink" placeholder="you@example.com" type="email" />
              </label>
            </div>
            <label className="mt-4 block">
              <span className="text-sm font-semibold text-ink/70">Subject</span>
              <input className="mt-2 h-12 w-full rounded-lg border border-ink/10 bg-paper px-4 outline-none transition focus:border-ink" placeholder="Portfolio review, internship, collaboration..." />
            </label>
            <label className="mt-4 block">
              <span className="text-sm font-semibold text-ink/70">Message</span>
              <textarea className="mt-2 min-h-40 w-full resize-y rounded-lg border border-ink/10 bg-paper px-4 py-3 outline-none transition focus:border-ink" placeholder="Write a short message" />
            </label>
            <button type="button" className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-paper transition hover:bg-clay">
              <Send size={18} /> Send message
            </button>
          </form>
        </Reveal>
      </section>
    </main>
  );
}
