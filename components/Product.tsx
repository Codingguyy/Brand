import CompassMark from "./CompassMark";

const features = [
  {
    code: "RR—01",
    title: "Reverse routing",
    body: "Calculates the least efficient path to anywhere on earth, guaranteed to take you somewhere you didn't plan.",
  },
  {
    code: "SD—02",
    title: "Signal drop mode",
    body: "The app loses your location every twelve minutes, so even it doesn't know where you are.",
  },
  {
    code: "BD—03",
    title: "No blue dot",
    body: "Nothing tells you where you're standing on the map. You'll have to look up and check.",
  },
  {
    code: "AF—04",
    title: "Analog fallback",
    body: "When the battery dies — and it will, we made sure — a brass needle keeps spinning, pointing at nothing useful.",
  },
];

export default function Product() {
  return (
    <section id="product" className="bg-ink contours">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          {/* Device render */}
          <div className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center rounded-full border border-brass/25">
            <div className="absolute inset-6 rounded-full border border-brass/20" />
            <div className="absolute inset-14 rounded-full border border-brass/15" />
            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-ink-2 shadow-[0_0_60px_rgba(184,134,59,0.15)] sm:h-48 sm:w-48">
              <CompassMark className="h-24 w-24 text-brass-light sm:h-28 sm:w-28" spin />
            </div>
            <span className="absolute -bottom-3 rounded-full bg-paper px-4 py-1.5 font-mono text-[11px] uppercase tracking-wide text-text-paper">
              The Wander Compass
            </span>
          </div>

          {/* Copy + features */}
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-brass-light">
              The device
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight font-medium text-text-ink sm:text-4xl">
              A compass and an app, working together to make sure you never
              quite arrive on schedule.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-text-ink-dim">
              Clip the brass housing to a bag strap or handlebar, pair it with
              the app, and stop typing in destinations. Offcourse handles the
              rest — badly, deliberately, and with real conviction.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <div
                  key={f.code}
                  className="ticket-dark flex flex-col gap-3 rounded-md p-5 pl-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-wide text-brass-light">
                      {f.code}
                    </span>
                  </div>
                  <div className="dashed-rule text-text-ink-dim" />
                  <h3 className="font-display text-lg font-medium text-text-ink">
                    {f.title}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-text-ink-dim">
                    {f.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
