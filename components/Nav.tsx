import CompassMark from "./CompassMark";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-text-paper/10 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5">
          <CompassMark className="h-6 w-6 text-route" />
          <span className="font-display text-lg font-semibold tracking-tight text-text-paper">
            Offcourse
          </span>
        </a>

        <nav className="hidden items-center gap-8 font-mono text-[13px] uppercase tracking-wide text-text-paper-dim md:flex">
          <a href="#product" className="transition hover:text-text-paper">
            Device
          </a>
          <a href="#how" className="transition hover:text-text-paper">
            How it works
          </a>
          <a href="#reviews" className="transition hover:text-text-paper">
            Reports
          </a>
          <a href="#compare" className="transition hover:text-text-paper">
            Vs. everything else
          </a>
        </nav>

        <a
          href="#buy"
          className="rounded-full bg-route px-4 py-2 font-mono text-[12px] font-medium uppercase tracking-wide text-text-ink transition hover:bg-route-light sm:px-5 sm:text-[13px]"
        >
          Get lost — $89
        </a>
      </div>
    </header>
  );
}
