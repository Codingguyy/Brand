const steps = [
  {
    n: "01",
    title: "Clip it on",
    body: "Wear the compass. Open the app. Don't type a destination — there isn't a field for one.",
  },
  {
    n: "02",
    title: "Start walking",
    body: "Offcourse feeds you turns that lead away from anywhere efficient. Left when you meant right. Straight when you meant to stop.",
  },
  {
    n: "03",
    title: "Arrive somewhere",
    body: "Eventually you&apos;ll end up somewhere. We genuinely can&apos;t tell you where. That part was never up to us.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="grid-paper bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-route">
          How it works
        </p>
        <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight font-medium text-text-paper sm:text-4xl">
          Three steps. None of them lead where you&apos;d expect.
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {steps.map((s, i) => (
            <div key={s.n} className="relative">
              <p className="font-display text-5xl font-semibold text-paper-3 sm:text-6xl">
                {s.n}
              </p>
              <h3 className="mt-3 font-display text-xl font-medium text-text-paper">
                {s.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-text-paper-dim">
                {s.body}
              </p>
              {i < steps.length - 1 && (
                <div
                  className="dashed-rule mt-8 hidden text-text-paper-dim sm:block"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
