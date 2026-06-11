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
    <main className="relative grid min-h-screen place-items-center px-5 py-24">
      <div className="relative z-10 w-full max-w-lg">
        <Link
          href="/#skills"
          className="eyebrow mb-8 inline-flex items-center gap-1.5 transition-colors hover:text-ink"
        >
          ← back to the shop
        </Link>

        <div className="rounded-2xl border border-line bg-paper p-8 paper-shadow sm:p-10">
          <span className="eyebrow">reserve your copy</span>

          <div className="mt-5 flex items-start justify-between gap-4">
            <h1 className="font-display text-4xl font-light tracking-tight text-ink">
              {skill.name}
            </h1>
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center rounded-full border border-line bg-canvas font-display text-2xl text-terracotta"
            >
              {skill.glyph}
            </span>
          </div>

          <p className="mt-2 font-medium text-terracotta">{skill.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            {skill.description}
          </p>

          <div className="my-8 flex items-baseline gap-2.5 border-y border-line py-5">
            <span className="font-display text-5xl font-light text-ink">
              ${skill.price}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
              one-time · yours forever
            </span>
          </div>

          {/* no-cart honesty */}
          <div className="mb-6 rounded-xl border border-dashed border-line bg-sand/50 px-4 py-3.5">
            <p className="text-[13px] leading-relaxed text-ink-soft">
              <span className="font-medium text-ink">
                No automated checkout yet.
              </span>{" "}
              Hit the button below and it opens an email to me — I&apos;ll get
              you set up by hand while I wire up real payments.
            </p>
          </div>

          <a
            href={mailto}
            className="flex items-center justify-between rounded-full bg-ink px-6 py-4 font-medium text-paper transition-colors hover:bg-terracotta"
          >
            Email me to grab {skill.name}
            <span>→</span>
          </a>
        </div>
      </div>
    </main>
  );
}
