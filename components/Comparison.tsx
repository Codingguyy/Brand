const rows = [
  { label: "Optimizes for", them: "Speed", us: "Wonder" },
  { label: "ETA accuracy", them: "99.9%", us: "0%, by design" },
  {
    label: "Reroutes when…",
    them: "you make a wrong turn",
    us: "you&apos;re about to arrive on time",
  },
  { label: "Blue dot", them: "always visible", us: "never existed" },
  {
    label: "Battery life",
    them: "matters a great deal",
    us: "irrelevant — you weren't in a hurry",
  },
];

export default function Comparison() {
  return (
    <section id="compare" className="grid-paper bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-route">
          Vs. everything else in your pocket
        </p>
        <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight font-medium text-text-paper sm:text-4xl">
          Google Maps, Apple Maps, and Waze all agree on one thing. We don&apos;t.
        </h2>

        <div className="mt-12 overflow-hidden rounded-md border border-text-paper/15">
          <div className="grid grid-cols-3 bg-paper-2 font-mono text-[11px] uppercase tracking-wide text-text-paper-dim sm:text-[12px]">
            <div className="px-4 py-3 sm:px-6" />
            <div className="px-3 py-3 text-text-paper-dim sm:px-6">
              Everyone else
            </div>
            <div className="bg-route/10 px-3 py-3 font-medium text-route sm:px-6">
              Offcourse
            </div>
          </div>

          {rows.map((row, i) => (
            <div
              key={row.label}
              className={`grid grid-cols-3 items-center text-[13px] sm:text-sm ${
                i % 2 === 0 ? "bg-paper" : "bg-paper-2/60"
              }`}
            >
              <div className="px-4 py-4 font-medium text-text-paper sm:px-6">
                {row.label}
              </div>
              <div className="px-3 py-4 text-text-paper-dim sm:px-6">
                {row.them}
              </div>
              <div className="bg-route/5 px-3 py-4 font-medium text-text-paper sm:px-6">
                {row.us}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
