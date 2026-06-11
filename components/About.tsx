export function About() {
  return (
    <section id="story" className="relative overflow-hidden border-y border-line bg-sand">
      <div className="relative z-10 mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="eyebrow">( 02 ) — who&apos;s behind this</span>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight tracking-tight text-ink sm:text-5xl">
            From the shop floor
            <br />
            to shipping AI.
          </h2>

          <div className="mt-8 flex items-center gap-4">
            <div className="grid size-14 place-items-center rounded-full border border-ink/10 bg-ink font-display text-2xl font-light text-paper">
              K
            </div>
            <div>
              <div className="font-medium text-ink">Kartik</div>
              <div className="font-mono text-xs text-ink-faint">
                founder · karmik.ai
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-5 text-[15px] leading-relaxed text-ink-soft">
          <p>
            I started at{" "}
            <span className="text-ink">Woolworths</span>, stacking shelves and
            wondering how people broke into the rooms I wanted to be in. No
            network, no degree from the right place — just the night shift and a
            laptop.
          </p>
          <p>
            So I built my way in. I used AI to rewrite my resume against every
            role, to rehearse interviews until they stopped being scary, and to
            find the jobs actually worth applying to. That stack of tools became
            a <span className="text-ink">stepping-stone role</span> — the one
            that proved the whole thing worked.
          </p>
          <p>
            Then it compounded. Those same skills turned into{" "}
            <span className="font-medium text-terracotta">
              $7k+ in interviews won
            </span>{" "}
            and a process I trust more than luck. Karmik AI is me packaging that
            process up — the exact skills, sharpened — so you don&apos;t have to
            build them from scratch.
          </p>
          <blockquote className="mt-8 border-l-2 border-terracotta pl-5 font-display text-2xl font-light italic leading-snug text-ink">
            “Don&apos;t grind harder. Build the thing that does the grinding for
            you.”
          </blockquote>
        </div>
      </div>
    </section>
  );
}
