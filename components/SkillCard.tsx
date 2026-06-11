import Link from "next/link";
import type { Skill } from "@/lib/skills";

export function SkillCard({ skill }: { skill: Skill }) {
  return (
    <article
      className={`card-glow group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-line-bright ${
        skill.featured ? "sm:col-span-1" : ""
      }`}
    >
      {/* glyph + price row */}
      <div className="mb-6 flex items-start justify-between">
        <span
          aria-hidden
          className="grid size-11 place-items-center rounded-xl border border-line bg-ink-2 font-display text-xl text-violet-bright transition-colors group-hover:text-paper"
        >
          {skill.glyph}
        </span>
        <div className="text-right">
          <div className="font-mono text-2xl font-medium tracking-tight text-paper">
            ${skill.price}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper-faint">
            one-time
          </div>
        </div>
      </div>

      <h3 className="font-display text-2xl font-normal tracking-tight text-paper">
        {skill.name}
      </h3>
      <p className="mt-1.5 text-sm font-medium text-violet-bright">
        {skill.tagline}
      </p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-paper-dim">
        {skill.description}
      </p>

      {/* tags */}
      <div className="mt-6 flex flex-wrap gap-2">
        {skill.tags.map((t) => (
          <span
            key={t}
            className="rounded-full border border-line bg-ink-2 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-paper-faint"
          >
            {t}
          </span>
        ))}
      </div>

      {/* buy */}
      <Link
        href={`/checkout/${skill.slug}`}
        className="mt-6 flex items-center justify-between rounded-xl bg-paper px-5 py-3 text-sm font-medium text-ink transition-all hover:bg-violet-bright hover:text-ink"
      >
        Buy {skill.name}
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </article>
  );
}
