import Link from "next/link";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-md bg-violet text-ink shadow-[0_0_22px_-4px_var(--color-violet)] transition-transform group-hover:rotate-12">
            <span className="font-display text-[15px] font-semibold leading-none">
              k
            </span>
          </span>
          <span className="font-mono text-sm tracking-tight text-paper">
            karmik<span className="text-paper-faint">.ai</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 rounded-full border border-line bg-ink-2/70 p-1 backdrop-blur-md">
          <a
            href="#skills"
            className="rounded-full px-3.5 py-1.5 text-[13px] text-paper-dim transition-colors hover:text-paper sm:px-4"
          >
            Skills
          </a>
          <a
            href="#story"
            className="hidden rounded-full px-3.5 py-1.5 text-[13px] text-paper-dim transition-colors hover:text-paper sm:block sm:px-4"
          >
            Story
          </a>
          <a
            href="#skills"
            className="rounded-full bg-paper px-3.5 py-1.5 text-[13px] font-medium text-ink transition-opacity hover:opacity-90 sm:px-4"
          >
            Browse skills
          </a>
        </nav>
      </div>
    </header>
  );
}
