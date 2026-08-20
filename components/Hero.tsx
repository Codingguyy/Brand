import CompassMark from "./CompassMark";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink contours">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8 lg:pt-24 lg:pb-28">
        {/* Copy column */}
        <div className="relative z-10">
          <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-brass-light">
            Offcourse Instruments Co. — Est. never on schedule
          </p>

          <h1 className="mt-5 font-display text-[13vw] leading-[0.95] font-semibold tracking-tight text-text-ink italic sm:text-6xl lg:text-[4.6rem]">
            Never know
            <br />
            where you are.
          </h1>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-text-ink-dim sm:text-base">
            Every navigation app on your phone is racing to get you there
            faster. We built the one that doesn&apos;t. Offcourse reroutes you
            toward the long way, the wrong turn, the street you&apos;ve never
            seen — on purpose, every single time.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#buy"
              className="rounded-full bg-route px-6 py-3.5 font-mono text-[13px] font-medium uppercase tracking-wide text-text-ink transition hover:bg-route-light"
            >
              Get lost — $89
            </a>
            <a
              href="#how"
              className="font-mono text-[13px] uppercase tracking-wide text-text-ink-dim underline decoration-text-ink-dim/40 underline-offset-4 transition hover:text-text-ink"
            >
              See how it works
            </a>
          </div>

          {/* Instrument readout ticket */}
          <div className="ticket-dark mt-10 grid max-w-md grid-cols-3 divide-x divide-text-ink/10 rounded-md">
            <div className="px-4 py-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wide text-text-ink-dim">
                ETA
              </p>
              <p className="mt-1 font-mono text-sm text-text-ink">— : —</p>
            </div>
            <div className="px-4 py-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wide text-text-ink-dim">
                Distance
              </p>
              <p className="mt-1 font-mono text-sm text-text-ink">scenic</p>
            </div>
            <div className="px-4 py-3.5">
              <p className="font-mono text-[10px] uppercase tracking-wide text-text-ink-dim">
                Signal
              </p>
              <p className="mt-1 font-mono text-sm text-route-light">lost</p>
            </div>
          </div>
        </div>

        {/* Route diagram column */}
        <div className="relative z-10 mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] w-full">
            <svg
              viewBox="0 0 400 500"
              className="h-full w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* dead-end offshoots */}
              <path
                d="M120 380 C 150 350, 90 320, 110 280"
                stroke="var(--text-ink-dim)"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                opacity="0.3"
              />
              <path
                d="M260 180 C 300 160, 300 110, 260 90"
                stroke="var(--text-ink-dim)"
                strokeWidth="1.5"
                strokeDasharray="4 6"
                opacity="0.3"
              />

              {/* main wandering route */}
              <path
                d="M70 430 C 140 420, 40 340, 130 320 C 220 300, 90 240, 180 210 C 260 185, 150 140, 230 100 C 280 75, 300 90, 330 60"
                stroke="var(--route-light)"
                strokeWidth="2.5"
                className="dash-draw"
                strokeLinecap="round"
              />

              {/* start pin */}
              <g transform="translate(70 430)">
                <circle r="16" fill="var(--ink-2)" stroke="var(--text-ink-dim)" strokeWidth="1" />
                <circle r="4.5" fill="var(--brass-light)" />
              </g>
              <text
                x="70"
                y="460"
                textAnchor="middle"
                className="font-mono"
                fontSize="11"
                fill="var(--text-ink-dim)"
                letterSpacing="1"
              >
                YOU
              </text>

              {/* end pin */}
              <g transform="translate(330 60)">
                <circle r="18" fill="var(--route)" opacity="0.25" />
                <circle r="10" fill="var(--ink-2)" stroke="var(--route-light)" strokeWidth="1.5" />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  className="font-display"
                  fontSize="13"
                  fill="var(--route-light)"
                >
                  ?
                </text>
              </g>
            </svg>

            <CompassMark
              className="absolute right-0 bottom-0 h-16 w-16 text-brass-light/70 sm:h-20 sm:w-20"
              spin
            />
          </div>
        </div>
      </div>
    </section>
  );
}
