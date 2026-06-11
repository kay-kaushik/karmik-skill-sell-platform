import Link from "next/link";
import { notFound } from "next/navigation";
import { skills } from "@/lib/skills";

export function generateStaticParams() {
  return skills.map((s) => ({ skill: s.slug }));
}

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ skill: string }>;
}) {
  const { skill: slug } = await params;
  const skill = skills.find((s) => s.slug === slug);
  if (!skill) notFound();

  const mailto = `mailto:hello@karmik.ai?subject=${encodeURIComponent(
    `I want ${skill.name} ($${skill.price})`
  )}&body=${encodeURIComponent(
    `Hi Kartik,\n\nI'd like to buy the ${skill.name} skill. Send me the details on how to pay and get set up.\n\nThanks!`
  )}`;

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-5 py-24">
      <div className="aurora" aria-hidden />
      <div className="grid-veil" aria-hidden />

      <div className="relative z-10 w-full max-w-lg">
        <Link
          href="/#skills"
          className="mb-8 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-paper-faint transition-colors hover:text-paper"
        >
          ← back to the shop
        </Link>

        <div className="card-glow rounded-2xl border border-line bg-surface p-8 sm:p-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
            / reserve your copy
          </span>

          <div className="mt-5 flex items-start justify-between gap-4">
            <h1 className="font-display text-4xl font-light tracking-tight">
              {skill.name}
            </h1>
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-ink-2 font-display text-2xl text-violet-bright"
            >
              {skill.glyph}
            </span>
          </div>

          <p className="mt-2 text-violet-bright">{skill.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-paper-dim">
            {skill.description}
          </p>

          <div className="my-8 flex items-baseline gap-2 border-y border-line py-5">
            <span className="font-mono text-4xl font-medium text-paper">
              ${skill.price}
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-paper-faint">
              one-time · yours forever
            </span>
          </div>

          {/* no-cart honesty */}
          <div className="mb-6 rounded-xl border border-dashed border-line-bright bg-ink-2/60 px-4 py-3.5">
            <p className="text-[13px] leading-relaxed text-paper-dim">
              <span className="font-medium text-paper">
                No automated checkout yet.
              </span>{" "}
              Hit the button below and it opens an email to me — I&apos;ll get
              you set up by hand while I wire up real payments.
            </p>
          </div>

          <a
            href={mailto}
            className="flex items-center justify-between rounded-xl bg-paper px-6 py-4 font-medium text-ink transition-colors hover:bg-violet-bright"
          >
            Email me to grab {skill.name}
            <span>→</span>
          </a>
        </div>
      </div>
    </main>
  );
}
