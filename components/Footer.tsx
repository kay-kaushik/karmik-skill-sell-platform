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
      <div className="flex flex-col gap-12 rule pt-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-full border border-ink/15 bg-ink text-paper">
              <span className="font-display text-[15px] font-medium leading-none">
                k
              </span>
            </span>
            <span className="font-display text-[17px] text-ink">
              karmik<span className="text-ink-faint">.ai</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            A one-person shop of Claude skills. Built loud, sold direct, no
            middlemen.
          </p>
          <a
            href="https://karmik.ai"
            className="mt-5 inline-flex items-center gap-1.5 text-sm text-terracotta transition-colors hover:text-ink"
          >
            karmik.ai →
          </a>
        </div>

        <nav className="flex flex-col gap-3">
          <span className="eyebrow">elsewhere</span>
          {social.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="text-sm text-ink-soft transition-colors hover:text-ink"
            >
              {s.label}
            </a>
          ))}
        </nav>

        <nav className="flex flex-col gap-3">
          <span className="eyebrow">shop</span>
          <a href="#skills" className="text-sm text-ink-soft transition-colors hover:text-ink">
            All skills
          </a>
          <a href="#story" className="text-sm text-ink-soft transition-colors hover:text-ink">
            The story
          </a>
          <a
            href="mailto:hello@karmik.ai"
            className="text-sm text-ink-soft transition-colors hover:text-ink"
          >
            hello@karmik.ai
          </a>
        </nav>
      </div>

      <div className="mt-12 flex flex-col gap-2 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Karmik AI. Built by Kartik.</span>
        <span className="font-mono">
          Skills for Claude · payments coming in v2
        </span>
      </div>
    </footer>
  );
}
