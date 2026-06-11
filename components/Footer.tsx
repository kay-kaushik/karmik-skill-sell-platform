import Link from "next/link";

const social = [
  { label: "X / Twitter", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "TikTok", href: "#" },
  { label: "LinkedIn", href: "#" },
];

export function Footer() {
  return (
    <footer className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="flex flex-col gap-12 border-t border-line pt-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-md bg-violet text-ink">
              <span className="font-display text-[15px] font-semibold leading-none">
                k
              </span>
            </span>
            <span className="font-mono text-sm text-paper">
              karmik<span className="text-paper-faint">.ai</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-paper-dim">
            A one-person shop of Claude skills. Built loud, sold direct, no
            middlemen.
          </p>
          <a
            href="https://karmik.ai"
            className="mt-5 inline-flex items-center gap-1.5 text-sm text-violet-bright transition-colors hover:text-paper"
          >
            karmik.ai →
          </a>
        </div>

        <nav className="flex flex-col gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-faint">
            elsewhere
          </span>
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="text-sm text-paper-dim transition-colors hover:text-paper"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <nav className="flex flex-col gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-faint">
            shop
          </span>
          <a href="#skills" className="text-sm text-paper-dim transition-colors hover:text-paper">
            All skills
          </a>
          <a href="#story" className="text-sm text-paper-dim transition-colors hover:text-paper">
            The story
          </a>
          <a
            href="mailto:hello@karmik.ai"
            className="text-sm text-paper-dim transition-colors hover:text-paper"
          >
            hello@karmik.ai
          </a>
        </nav>
      </div>

      <div className="mt-12 flex flex-col gap-2 text-xs text-paper-faint sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Karmik AI. Built by Kartik.</span>
        <span className="font-mono">
          Skills for Claude · payments coming in v2
        </span>
      </div>
    </footer>
  );
}
