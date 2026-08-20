const reviews = [
  {
    quote:
      "I asked it to take me to work. Four hours later I was at a lighthouse I didn't know existed. Late, but unbothered.",
    name: "M. Reyes",
    place: "Portland, OR",
    stamp: "★★★★★",
  },
  {
    quote:
      "My ETA read \"ask again later\" for six days straight. I have never trusted an app more.",
    name: "D. Okafor",
    place: "Lagos, NG",
    stamp: "★★★★★",
  },
  {
    quote:
      "Zero percent route accuracy, and I have never felt more found in my life.",
    name: "T. Lindqvist",
    place: "Malmö, SE",
    stamp: "★★★★☆",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-ink contours">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-brass-light">
          Field reports
        </p>
        <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight font-medium text-text-ink sm:text-4xl">
          Some people made it back to tell us about it.
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex flex-col justify-between rounded-md bg-paper p-6 shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
            >
              <blockquote className="font-display text-[17px] leading-snug text-text-paper italic">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-text-paper/10 pt-4">
                <div>
                  <p className="font-mono text-[12px] font-medium text-text-paper">
                    {r.name}
                  </p>
                  <p className="font-mono text-[11px] text-text-paper-dim">
                    {r.place}
                  </p>
                </div>
                <span className="font-mono text-xs text-route" aria-hidden="true">
                  {r.stamp}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
