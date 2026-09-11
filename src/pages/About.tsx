import { CtaBand, PageHero } from "../components/PageHero";
import { site } from "../content/site";
import { asset, founder } from "../lib/assets";

export function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title="A non-governmental organisation focused on African women’s health."
        text="We use health education, interventions, and promotion to influence societal attitudes towards women’s health and facilitate access to quality healthcare."
        image={asset("gynix-afrika-406-zAqh06.JPEG")}
      />

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-4xl">The burden</h2>
            <p className="mt-5 leading-relaxed text-muted">
              According to the World Health Organization, sub-Saharan Africa
              accounts for 68% of global maternal mortality rates. In Nigeria,
              the lifetime risk of a woman dying during pregnancy, childbirth,
              postpartum or post-abortion is 1 in 22, compared to a lifetime
              risk of 1 in 4,900 in developed countries.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Among the challenges confronting women’s health across age groups
              are non-communicable diseases like breast and cervical cancer,
              heart disease, chronic obstructive airway disease and diabetes;
              HIV/AIDS and tuberculosis; adolescent pregnancies and substance
              abuse; malnutrition and anaemia; mental health challenges; and
              gender-based violence.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Experts attribute these problems to economic disempowerment,
              inequality in access to health services, poor quality of care in
              existing facilities, and a lack of sound health information.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img
              src={asset("adolescent-GBLAog.png")}
              alt="Adolescent health"
              className="h-56 w-full rounded-2xl object-cover"
            />
            <img
              src={asset("preg-gpXT0K.png")}
              alt="Maternal health"
              className="h-56 w-full rounded-2xl object-cover"
            />
            <img
              src={asset("repro-pCdzr1.png")}
              alt="Reproductive health"
              className="h-56 w-full rounded-2xl object-cover"
            />
            <img
              src={asset("senior-msvama.png")}
              alt="Older women’s health"
              className="h-56 w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-cream px-5 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <article className="rounded-3xl bg-paper p-8 md:p-10">
            <p className="text-xs tracking-[0.25em] uppercase text-terracotta">
              Mission
            </p>
            <p className="mt-4 font-serif text-2xl leading-snug">
              {site.mission}
            </p>
          </article>
          <article className="rounded-3xl bg-deep p-8 text-paper md:p-10">
            <p className="text-xs tracking-[0.25em] uppercase text-peach">
              Vision
            </p>
            <p className="mt-4 font-serif text-2xl leading-snug">
              {site.vision}
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[0.9fr_1.1fr]">
        <img
          src={founder}
          alt="Dr Godwin Oyewumi, founder of Gynix Afrika"
          className="rounded-3xl object-cover"
        />
        <div>
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-terracotta">
            From our founder
          </p>
          <blockquote className="mt-4 font-serif text-2xl leading-relaxed md:text-3xl">
            “{site.founderQuote}”
          </blockquote>
          <p className="mt-6 font-semibold">{site.founder}</p>
          <p className="text-sm text-muted">Founder, Gynix Afrika</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
