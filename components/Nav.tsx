import Link from "next/link";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-full border border-ink/15 bg-ink text-paper transition-colors group-hover:bg-terracotta">
            <span className="font-display text-[15px] font-medium leading-none">
              k
            </span>
          </span>
          <span className="font-display text-[17px] tracking-tight text-ink">
            karmik<span className="text-ink-faint">.ai</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 rounded-full border border-line bg-paper/80 p-1 shadow-[0_8px_24px_-18px_rgba(33,27,19,0.5)] backdrop-blur-md">
          <a
            href="#skills"
            className="rounded-full px-3.5 py-1.5 text-[13px] text-ink-soft transition-colors hover:text-ink sm:px-4"
          >
            Skills
          </a>
          <a
            href="#story"
            className="hidden rounded-full px-3.5 py-1.5 text-[13px] text-ink-soft transition-colors hover:text-ink sm:block sm:px-4"
          >
            Story
          </a>
          <a
            href="#skills"
            className="rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-medium text-paper transition-colors hover:bg-terracotta sm:px-4"
          >
            Browse skills
          </a>
        </nav>
      </div>
    </header>
  );
}
