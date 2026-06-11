export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* eyebrow */}
        <div
          className="rise mb-8 flex items-center gap-3"
          style={{ animationDelay: "0ms" }}
        >
          <span className="h-px w-8 bg-terracotta" />
          <span className="eyebrow">Karmik AI — a personal skill shop</span>
        </div>

        {/* headline */}
        <h1
          className="rise max-w-4xl font-display text-[clamp(2.7rem,8.2vw,6.2rem)] font-light leading-[0.98] tracking-[-0.015em] text-ink"
          style={{ animationDelay: "80ms" }}
        >
          Skills, built by hand.
          <br />
          <span className="italic text-terracotta">Sold</span> straight to you.
        </h1>

        <p
          className="rise mt-7 max-w-xl text-lg leading-relaxed text-ink-soft"
          style={{ animationDelay: "160ms" }}
        >
          I build Claude skills — small, sharp AI capabilities that do one real
          job extremely well. The same ones I used to turn a supermarket shift
          into a career. Buy one, drop it into Claude, run it forever.
        </p>

        {/* CTAs */}
        <div
          className="rise mt-10 flex flex-wrap items-center gap-4"
          style={{ animationDelay: "240ms" }}
        >
          <a
            href="#skills"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-terracotta"
          >
            Browse the shop
            <span className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
          <a
            href="#story"
            className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3 text-sm text-ink transition-colors hover:bg-sand"
          >
            How I got here
          </a>
        </div>

        {/* stat strip */}
        <dl
          className="rise mt-16 grid max-w-2xl grid-cols-3 overflow-hidden rounded-2xl border border-line bg-paper paper-shadow"
          style={{ animationDelay: "320ms" }}
        >
          {[
            { k: "6", v: "skills, shipping" },
            { k: "$7k+", v: "in interviews won" },
            { k: "1", v: "founder, building loud" },
          ].map((s, i) => (
            <div
              key={s.v}
              className={`px-5 py-5 ${i > 0 ? "border-l border-line-soft" : ""}`}
            >
              <dt className="font-display text-3xl font-light text-ink sm:text-4xl">
                {s.k}
              </dt>
              <dd className="mt-1 text-[12px] leading-snug text-ink-faint">
                {s.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
