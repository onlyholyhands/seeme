import type { PortfolioProfile } from "@/lib/portfolio-data";

export function Footer({ profile }: { profile: PortfolioProfile }) {
  return (
    <footer className="border-t border-hairline bg-surface/60 py-7">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-muted sm:flex-row sm:items-center lg:px-8">
        <p>
          2026 {profile.name}, {profile.location}
        </p>
        <div className="flex items-center gap-6">
          <a href="#about" className="hover:text-ink">
            About
          </a>
          <a href="#projects" className="hover:text-ink">
            Projects
          </a>
          <a href="#resume" className="hover:text-ink">
            Resume
          </a>
          <a href="#top" className="hover:text-ink">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
