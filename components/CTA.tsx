import CompassMark from "./CompassMark";

export default function CTA() {
  return (
    <section id="buy" className="bg-ink contours">
      <div className="mx-auto max-w-4xl px-5 py-20 text-center sm:px-8 sm:py-28">
        <CompassMark className="mx-auto h-10 w-10 text-brass-light" spin />
        <h2 className="mt-6 font-display text-4xl leading-tight font-semibold text-text-ink italic sm:text-5xl">
          The Wander Compass
        </h2>
        <p className="mt-4 font-mono text-2xl text-brass-light sm:text-3xl">
          $89
        </p>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-text-ink-dim">
          Ships anywhere. Arrives eventually. One brass compass, one app
          pairing, and no guarantee you&apos;ll recognize where you end up.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#"
            className="rounded-full bg-route px-7 py-4 font-mono text-[13px] font-medium uppercase tracking-wide text-text-ink transition hover:bg-route-light"
          >
            Add to cart — $89
          </a>
          <span className="font-mono text-[12px] uppercase tracking-wide text-text-ink-dim">
            Free shipping, eventually
          </span>
        </div>
      </div>
    </section>
  );
}
