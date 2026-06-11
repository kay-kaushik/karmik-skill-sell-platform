export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
      <div className="aurora" aria-hidden />
      <div className="grid-veil" aria-hidden />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* eyebrow */}
        <div
          className="rise mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-ink-2/60 py-1.5 pl-2 pr-3.5 backdrop-blur"
          style={{ animationDelay: "0ms" }}
        >
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-violet opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-violet-bright" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper-dim">
            Karmik AI · personal skill shop
          </span>
        </div>

        {/* headline */}
        <h1
          className="rise max-w-4xl font-display text-[clamp(2.6rem,8vw,6rem)] font-light leading-[0.95] tracking-[-0.02em]"
          style={{ animationDelay: "80ms" }}
        >
          Skills, built by hand.
          <br />
          <span className="italic text-paper-dim">Sold</span>{" "}
          <span className="bg-gradient-to-r from-violet-bright via-violet to-iris bg-clip-text text-transparent">
            straight to you.
          </span>
        </h1>

        <p
          className="rise mt-7 max-w-xl text-lg leading-relaxed text-paper-dim"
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
            className="group inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            Browse the shop
            <span className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
          <a
            href="#story"
            className="inline-flex items-center gap-2 rounded-full border border-line-bright px-6 py-3 text-sm text-paper transition-colors hover:bg-surface"
          >
            How I got here
          </a>
        </div>

        {/* stat strip */}
        <dl
          className="rise mt-16 grid max-w-2xl grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line"
          style={{ animationDelay: "320ms" }}
        >
          {[
            { k: "6", v: "skills, shipping" },
            { k: "$7k+", v: "in interviews won" },
            { k: "1", v: "founder, building loud" },
          ].map((s) => (
            <div key={s.v} className="bg-ink-2 px-5 py-5">
              <dt className="font-display text-3xl font-light text-paper sm:text-4xl">
                {s.k}
              </dt>
              <dd className="mt-1 text-[12px] leading-snug text-paper-faint">
                {s.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
