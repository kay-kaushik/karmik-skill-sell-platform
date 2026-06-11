export function About() {
  return (
    <section id="story" className="relative overflow-hidden border-y border-line bg-ink-2">
      <div
        className="absolute -right-32 top-0 h-full w-[40rem] opacity-40"
        aria-hidden
        style={{
          background:
            "radial-gradient(45% 60% at 70% 30%, color-mix(in oklab, var(--color-violet) 35%, transparent), transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-bright">
            / who's behind this
          </span>
          <h2 className="mt-3 font-display text-4xl font-light leading-tight tracking-tight sm:text-5xl">
            From the shop floor
            <br />
            to shipping AI.
          </h2>

          <div className="mt-8 flex items-center gap-4">
            <div className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-violet to-iris font-display text-2xl text-ink">
              K
            </div>
            <div>
              <div className="font-medium text-paper">Kartik</div>
              <div className="font-mono text-xs text-paper-faint">
                founder · karmik.ai
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 text-[15px] leading-relaxed text-paper-dim">
          <p>
            I started at{" "}
            <span className="text-paper">Woolworths</span>, stacking shelves and
            wondering how people broke into the rooms I wanted to be in. No
            network, no degree from the right place — just the night shift and a
            laptop.
          </p>
          <p>
            So I built my way in. I used AI to rewrite my resume against every
            role, to rehearse interviews until they stopped being scary, and to
            find the jobs actually worth applying to. That stack of tools became
            a{" "}
            <span className="text-paper">
              stepping-stone role
            </span>{" "}
            — the one that proved the whole thing worked.
          </p>
          <p>
            Then it compounded. Those same skills turned into{" "}
            <span className="text-violet-bright">$7k+ in interviews won</span>{" "}
            and a process I trust more than luck. Karmik AI is me packaging that
            process up — the exact skills, sharpened — so you don't have to
            build them from scratch.
          </p>
          <blockquote className="mt-8 border-l-2 border-violet pl-5 font-display text-xl font-light italic text-paper">
            “Don't grind harder. Build the thing that does the grinding for
            you.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
