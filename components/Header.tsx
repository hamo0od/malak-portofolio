"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="portfolio-shell header-inner">
        <Link href="/" className="wordmark" aria-current={pathname === "/" ? "page" : undefined}>Malak Ashraf</Link>
        <nav aria-label="Main navigation">
          {nav.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} data-active={active}>
                {label}
              </Link>
            );
          })}
        </nav>
        <a href="/docs/Malak-Ashraf-CV.pdf" download className="header-cv" aria-label="Download CV">
          CV <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
