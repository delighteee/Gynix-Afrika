import { Link } from "react-router-dom";
import { CtaBand, PageHero } from "../components/PageHero";
import { programs } from "../content/programs";
import { projects } from "../content/projects";
import { asset } from "../lib/assets";

export function ProgramsPage() {
  return (
    <>
      <PageHero
        kicker="Programmes"
        title="Health education, screening, and access — in language and place."
        text="Our work is organised around adolescent girls, maternal health, general women’s health, and health education."
        image={asset("gynix-afrika-406-zAqh06.JPEG")}
      />
      <section className="mx-auto max-w-6xl space-y-20 px-5 py-20">
        {programs.map((program, i) => (
          <article
            key={program.slug}
            className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? "md:[&>img]:order-first" : ""}`}
          >
            <div>
              <p className="text-xs tracking-[0.25em] uppercase text-terracotta">{program.kicker}</p>
              <h2 className="mt-3 font-serif text-4xl">{program.title}</h2>
              {program.body.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              <ul className="mt-6 space-y-2 text-sm">
                {program.projects.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-terracotta">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <img src={program.image} alt="" className="h-[420px] w-full rounded-3xl object-cover" />
          </article>
        ))}
      </section>

      <section className="bg-cream px-5 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-4xl">Recent projects</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <Link key={project.slug} to={`/blog/${project.slug}`} className="overflow-hidden rounded-3xl bg-paper">
                <img src={project.image} alt="" className="h-64 w-full object-cover" />
                <div className="p-6">
                  <p className="text-xs tracking-[0.2em] uppercase text-muted">
                    {project.category} · {project.date}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{project.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function WundiaPage() {
  return (
    <>
      <PageHero
        kicker="Wúndíá"
        title="Women’s health on the airwaves, in Yoruba."
        text="From a general women’s health programme to a radio show and short documentaries, we bring health information to homes in their own language."
        image={asset("wundia-2-GdkNAT.png")}
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <p className="leading-relaxed text-muted">
            Wúndíá — loosely translating as “young woman” — is our flagship indigenous
            women’s health radio show in Yoruba. It has become a viable medium for
            bringing relatable health information to women in cities, towns, villages,
            and unreached interiors across southwestern Nigeria and beyond.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            We intend to expand onto as many radio stations as possible, and with more
            resources, to air this programme and others in more languages across
            Nigeria’s six regions and the African continent.
          </p>
        </div>
        <div className="space-y-6">
          {[
            ["Impact", "We’ve made women’s health consciousness a trend in a society where dangerous myths still hold sway."],
            ["Reach", "Thousands of listeners follow every week and call in to ask questions about their health."],
            ["Listeners", "Listeners — male and female — have become advocates, promoting behavioural change from the Wúndíá platform."],
          ].map(([title, text]) => (
            <article key={title} className="rounded-2xl bg-cream p-6">
              <h3 className="font-serif text-2xl">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-brown px-5 py-14 text-center text-paper">
        <p className="text-xs tracking-[0.25em] uppercase text-peach">On air</p>
        <p className="mt-3 font-serif text-3xl">Tuesdays · 5:00 PM WAT</p>
        <p className="mt-3 text-sm text-paper/75">Previously live on Uniq FM and OSBC Radio.</p>
      </section>
      <CtaBand />
    </>
  );
}
