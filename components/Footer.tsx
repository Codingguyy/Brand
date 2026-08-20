import CompassMark from "./CompassMark";

export default function Footer() {
  return (
    <footer className="grid-paper border-t border-text-paper/10 bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <CompassMark className="h-5 w-5 text-route" />
              <span className="font-display text-base font-semibold text-text-paper">
                Offcourse
              </span>
            </div>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-text-paper-dim">
              Navigation instruments for people who are done arriving on
              time.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-[12px] uppercase tracking-wide text-text-paper-dim">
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
              Comparison
            </a>
          </nav>
        </div>

        <div className="dashed-rule mt-10 text-text-paper-dim" />

        <p className="mt-6 max-w-2xl text-[11px] leading-relaxed text-text-paper-dim">
          Offcourse is not affiliated with, endorsed by, or aware of the
          current location of any other navigation company. This page is a
          fictional, satirical concept built as a design exercise. Battery
          life, sense of direction, and punctuality not included.
        </p>
        <p className="mt-4 font-mono text-[11px] text-text-paper-dim">
          © {new Date().getFullYear()} Offcourse Instruments Co. Coordinates
          unknown.
        </p>
      </div>
    </footer>
  );
}
