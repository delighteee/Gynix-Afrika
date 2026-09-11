import { Link } from "react-router-dom";

export function PageHero({
  kicker,
  title,
  text,
  image,
}: {
  kicker?: string;
  title: string;
  text?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-deep text-paper">
      {image ? (
        <img
          src={image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-b from-deep/55 via-deep/70 to-deep/95" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 md:py-28">
        {kicker ? (
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-peach">
            {kicker}
          </p>
        ) : null}
        <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-[1.1] md:text-6xl">
          {title}
        </h1>
        {text ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-paper/80 md:text-lg">
            {text}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-brown px-5 py-16 text-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <h2 className="max-w-2xl font-serif text-3xl md:text-4xl">
          Join us in improving women’s health, one woman at a time.
        </h2>
        <div className="flex gap-3">
          <Link
            to="/donate"
            className="rounded-full bg-peach px-5 py-3 text-sm font-semibold text-ink hover:bg-paper"
          >
            Donate
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-paper/30 px-5 py-3 text-sm font-semibold hover:bg-paper/10"
          >
            Volunteer
          </Link>
        </div>
      </div>
    </section>
  );
}
