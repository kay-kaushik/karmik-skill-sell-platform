import { skills } from "@/lib/skills";
import { SkillCard } from "./SkillCard";

export function SkillsGrid() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      {/* section header */}
      <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">( 01 ) — the shop</span>
          <h2 className="mt-4 max-w-xl font-display text-4xl font-light leading-tight tracking-tight text-ink sm:text-5xl">
            Pick a skill.
            <br className="hidden sm:block" /> Run it in Claude.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
          Each one is a self-contained capability. No subscription, no lock-in —
          you own the skill the moment you buy it.
        </p>
      </div>

      {/* grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <SkillCard key={skill.slug} skill={skill} />
        ))}
      </div>

      {/* no-cart honesty note */}
      <div className="mt-10 flex items-center justify-center gap-3 rounded-2xl border border-dashed border-line bg-sand/50 px-5 py-4">
        <span className="font-mono text-sm text-terracotta">✳</span>
        <p className="text-center text-[13px] text-ink-soft">
          <span className="font-medium text-ink">Heads up — no real checkout yet.</span>{" "}
          Buy buttons open a hold-the-spot page. Payments land in v2.
        </p>
      </div>
    </section>
  );
}
