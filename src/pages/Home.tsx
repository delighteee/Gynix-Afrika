import { Link } from "react-router-dom";
import { useState } from "react";
import { articles } from "../content/articles";
import { pillars, programs } from "../content/programs";
import { site } from "../content/site";
import { asset } from "../lib/assets";
import { CtaBand } from "../components/PageHero";

export function HomePage() {
  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden bg-deep text-paper">
        <img
          src={asset("african-women-fkqT-c.jpeg")}
          alt="Women gathered at a Gynix Afrika community session"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep via-deep/80 to-deep/20" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-6xl items-end px-5 pb-20 pt-28">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-peach">
              Women’s health · Osogbo, Nigeria
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.05] md:text-7xl">
              Educate the woman, transform the society.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/85">
              {site.description} We are making a significant impact on the health
              outcomes of women across the continent.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/donate"
                className="rounded-full bg-peach px-6 py-3 text-sm font-semibold text-ink hover:bg-paper"
              >
                Support us
              </Link>
              <Link
                to="/programs"
                className="rounded-full border border-paper/40 px-6 py-3 text-sm font-semibold hover:bg-paper/10"
              >
                See our work
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4">
          {site.stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-4xl text-brown">{stat.value}</p>
              <p className="mt-1 text-xs tracking-[0.18em] uppercase text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-terracotta">
            The burden
          </p>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Challenging the status quo</h2>
          <p className="mt-5 leading-relaxed text-muted">
            According to the World Health Organization, sub-Saharan Africa accounts
            for 68% of global maternal mortality. In Nigeria, the lifetime risk of a
            woman dying during pregnancy, childbirth, postpartum or post-abortion is
            1 in 22, compared to 1 in 4,900 in developed countries.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Across age groups, women also face breast and cervical cancer, heart
            disease, diabetes, HIV/AIDS, tuberculosis, adolescent pregnancy,
            malnutrition, mental health challenges, and gender-based violence.
          </p>
          <Link to="/about" className="mt-6 inline-block text-sm font-semibold text-brown">
            Read more about us →
          </Link>
        </div>
        <img
          src={asset("gynix-afrika-380-h09wyd.jpg")}
          alt="Adolescent girls at a Gynix Afrika outreach"
          className="h-[460px] w-full rounded-3xl object-cover"
        />
      </section>

      <section className="bg-deep px-5 py-20 text-paper">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-peach">
            Three pillars
          </p>
          <h2 className="mt-3 max-w-2xl font-serif text-4xl">Our solutions</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar, i) => (
              <article key={pillar.title} className="rounded-3xl bg-white/5 p-7">
                <p className="font-serif text-5xl text-peach/80">0{i + 1}</p>
                <h3 className="mt-4 font-serif text-2xl">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/75">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-terracotta">
              Programmes
            </p>
            <h2 className="mt-3 font-serif text-4xl">Work that meets women where they are</h2>
          </div>
          <Link to="/programs" className="hidden text-sm font-semibold text-brown md:inline">
            All programmes →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {programs.slice(0, 4).map((program) => (
            <Link
              key={program.slug}
              to="/programs"
              className="group overflow-hidden rounded-3xl bg-cream"
            >
              <img
                src={program.image}
                alt=""
                className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="p-6">
                <p className="text-xs tracking-[0.2em] uppercase text-muted">{program.kicker}</p>
                <h3 className="mt-2 font-serif text-2xl">{program.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{program.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-cream px-5 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <img
            src={asset("wundia-2-GdkNAT.png")}
            alt="Wúndíá radio programme"
            className="rounded-3xl object-cover"
          />
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] uppercase text-terracotta">
              Flagship radio
            </p>
            <h2 className="mt-3 font-serif text-4xl">Wúndíá</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Loosely translating as “young woman,” Wúndíá is our indigenous women’s
              health radio show in Yoruba. It brings relatable health information to
              cities, towns, villages, and unreached interiors across southwestern
              Nigeria — and beyond.
            </p>
            <p className="mt-4 text-sm font-semibold text-brown">
              Currently airs 5:00 PM WAT every Tuesday.
            </p>
            <Link
              to="/wundia"
              className="mt-6 inline-flex rounded-full bg-brown px-5 py-3 text-sm font-semibold text-paper"
            >
              Listen in
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-4xl">From the field</h2>
          <Link to="/gallery" className="text-sm font-semibold text-brown">
            Gallery →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            asset("DSC0290-Wsqy_.jpg"),
            asset("gynix-afrika-406-zAqh06.JPEG"),
            asset("gynix-afrika-495-0jU3wM.JPEG"),
            asset("GynixAfrika4431-PgQgc.jpg"),
          ].map((src) => (
            <img key={src} src={src} alt="" className="h-52 w-full rounded-2xl object-cover" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-8">
        <h2 className="font-serif text-4xl">Stories and reports</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {articles.slice(0, 3).map((item) => (
            <Link key={item.slug} to={`/blog/${item.slug}`} className="group">
              <img src={item.image} alt="" className="h-52 w-full rounded-2xl object-cover" />
              <p className="mt-4 text-xs tracking-[0.18em] uppercase text-muted">{item.date}</p>
              <h3 className="mt-2 font-serif text-2xl group-hover:text-brown">{item.title}</h3>
            </Link>
          ))}
        </div>
      </section>

      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}

function Testimonials() {
  return (
    <section className="bg-cream px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold tracking-[0.28em] uppercase text-terracotta">
          Testimonials
        </p>
        <h2 className="mt-3 font-serif text-4xl">Don’t take our word for it.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {site.testimonials.map((t) => (
            <blockquote key={t.name} className="rounded-3xl bg-paper p-8">
              <p className="font-serif text-xl leading-relaxed">“{t.quote}”</p>
              <footer className="mt-6 text-sm font-semibold">
                {t.name} <span className="font-normal text-muted">· {t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-3xl px-5 py-20">
      <h2 className="text-center font-serif text-4xl">Have questions?</h2>
      <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {site.faqs.map((faq, i) => (
          <button
            key={faq.q}
            type="button"
            className="block w-full py-5 text-left"
            onClick={() => setOpen(open === i ? -1 : i)}
          >
            <span className="flex items-center justify-between gap-4 font-semibold">
              {faq.q}
              <span className="text-terracotta">{open === i ? "–" : "+"}</span>
            </span>
            {open === i ? <p className="mt-3 text-sm leading-relaxed text-muted">{faq.a}</p> : null}
          </button>
        ))}
      </div>
    </section>
  );
}
