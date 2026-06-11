import Link from "next/link";
import type { Skill } from "@/lib/skills";

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-paper p-6 paper-shadow transition-all duration-300 hover:-translate-y-1">
      {/* glyph + price row */}
      <div className="mb-6 flex items-start justify-between">
        <span
          aria-hidden
          className="grid size-11 place-items-center rounded-full border border-line bg-canvas font-display text-xl text-terracotta"
        >
          {skill.glyph}
        </span>
        <div className="text-right">
          <div className="font-display text-3xl font-light leading-none tracking-tight text-ink">
            ${skill.price}
          </div>
          <div className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
            one-time
          </div>
        </div>
      </div>

      <h3 className="font-display text-[26px] font-normal leading-tight tracking-tight text-ink">
        {skill.name}
      </h3>
      <p className="mt-1.5 text-sm font-medium text-terracotta">
        {skill.tagline}
      </p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
        {skill.description}
      </p>

      {/* tags */}
      <div className="mt-6 flex flex-wrap gap-2">
        {skill.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-line bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-faint"
          >
            {t}
          </span>
        ))}
      </div>

      {/* buy */}
      <Link
        href={`/checkout/${skill.slug}`}
        className="mt-6 flex items-center justify-between rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-terracotta"
      >
        Buy {skill.name}
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </article>
  );
}
