import Link from "next/link";
import { ArrowDownToLine } from "lucide-react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="font-display text-xl font-semibold text-ink">
          Malak Ashraf
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-ink/10 bg-pearl/80 p-1 text-sm font-medium text-ink/70 shadow-sm sm:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-4 py-2 transition hover:bg-ink hover:text-paper">
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href="/docs/Malak-Ashraf-CV.pdf"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-paper transition hover:bg-clay"
        >
          <ArrowDownToLine size={16} />
          CV
        </a>
      </div>
    </header>
  );
}
