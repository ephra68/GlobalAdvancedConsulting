"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Logo } from "@/components/Logo";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Secteurs", href: "/secteurs" },
  { label: "Projets", href: "/projets" },
  { label: "Formations", href: "/formations" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
];

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const desktopNavigation = navigation.filter((item) => item.href !== "/contact");

  return (
    <header className="site-header sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="GLOBAL Advanced Consulting — accueil"
          className="shrink-0"
          onClick={() => setIsMenuOpen(false)}
        >
          <Logo compact />
        </Link>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-1 text-sm font-semibold text-slate-700 lg:flex xl:gap-2"
        >
          {desktopNavigation.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-2 transition-colors ${
                  active
                    ? "bg-blue-50 text-[var(--brand-900)]"
                    : "hover:bg-slate-100 hover:text-[var(--brand-900)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/contact"
            className="header-contact-button hidden sm:inline-flex"
            onClick={() => setIsMenuOpen(false)}
          >
            Nous contacter
            <span className="header-contact-icon" aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            className="mobile-menu-toggle inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[var(--brand-900)] shadow-sm transition hover:bg-slate-50 lg:hidden"
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              aria-hidden="true"
            >
              {isMenuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Navigation mobile"
        className={
          isMenuOpen
            ? "mobile-navigation border-t border-slate-100 bg-white lg:hidden"
            : "hidden"
        }
      >
        <div className="mx-auto grid max-w-7xl gap-1 px-4 py-3 sm:px-6">
          {navigation.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-blue-50 text-[var(--brand-900)]"
                    : "text-slate-700 hover:bg-slate-50 hover:text-[var(--brand-900)]"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
