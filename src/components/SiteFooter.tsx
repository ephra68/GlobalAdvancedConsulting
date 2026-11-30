import Link from "next/link";
import { Logo } from "@/components/Logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--line)] bg-[#eef2fb] py-10 text-[var(--ink)]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr] lg:px-8">
        <div>
          <Link href="/" aria-label="Accueil GLOBAL AC">
            <Logo />
          </Link>
          <p className="mt-4 max-w-md text-sm text-[var(--muted)]">
            Cabinet de conseil et d’accompagnement stratégique, engagé pour l’innovation, la performance et le développement durable.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold">Navigation</h3>
          <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/projets">Projets</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold">Réseaux</h3>
          <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
            <li>LinkedIn</li>
            <li>Facebook</li>
            <li>YouTube</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-[var(--muted)]">
            <li>+235 66 10 28 28</li>
            <li>+235 98 76 99 82</li>
            <li>gaconsulting235@gmail.com</li>
            <li>Quartier SABANGALI, N’Djamena-Tchad</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
