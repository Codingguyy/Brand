const industry = [
  { value: "0.3s", label: "average recalculation time" },
  { value: "99.9%", label: "route accuracy, door to door" },
  { value: "14M", label: "turns predicted every day" },
];

const offcourse = [
  { value: "0%", label: "ETA accuracy, and proud of it" },
  { value: "100%", label: "wrong turns, guaranteed" },
  { value: "1", label: "destination reached on time, ever (disputed)" },
];

export default function Problem() {
  return (
    <section className="grid-paper border-y border-text-paper/10 bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-route">
          The industry standard
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight font-medium text-text-paper sm:text-4xl">
          Every app you own has spent twenty years shaving seconds off your
          commute.
        </h2>

        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-text-paper/15 bg-text-paper/10 sm:grid-cols-3">
          {industry.map((stat) => (
            <div key={stat.label} className="bg-paper-2 px-6 py-8">
              <p className="font-mono text-3xl font-semibold text-text-paper sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-text-paper-dim">{stat.label}</p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-12 max-w-xl text-center font-display text-xl italic text-text-paper sm:text-2xl">
          We think that was the whole problem.
        </p>

        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-route/25 bg-route/15 sm:grid-cols-3">
          {offcourse.map((stat) => (
            <div key={stat.label} className="bg-ink px-6 py-8">
              <p className="font-mono text-3xl font-semibold text-route-light sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-text-ink-dim">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
