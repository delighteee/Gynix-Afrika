import { Link, useParams } from "react-router-dom";
import { CtaBand, PageHero } from "../components/PageHero";
import { articles, getArticle } from "../content/articles";

export function BlogPage() {
  const groups = [
    { key: "story", label: "Stories" },
    { key: "article", label: "Articles" },
    { key: "interview", label: "Interviews" },
  ] as const;

  return (
    <>
      <PageHero
        kicker="Stories"
        title="Health writing, field reports, and conversations."
        text="From cryptic pregnancy to cervical cancer, malaria, and the girl child — our team writes for women in plain language."
      />
      <section className="mx-auto max-w-6xl space-y-16 px-5 py-20">
        {groups.map((group) => (
          <div key={group.key}>
            <h2 className="font-serif text-3xl">{group.label}</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {articles
                .filter((a) => a.type === group.key)
                .map((article) => (
                  <Link key={article.slug} to={`/blog/${article.slug}`} className="group">
                    <img
                      src={article.image}
                      alt=""
                      className="h-52 w-full rounded-2xl object-cover"
                    />
                    <p className="mt-4 text-xs tracking-[0.18em] uppercase text-muted">
                      {article.date}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl leading-snug group-hover:text-brown">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted">By {article.authors}</p>
                  </Link>
                ))}
            </div>
          </div>
        ))}
      </section>
      <CtaBand />
    </>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const article = slug ? getArticle(slug) : undefined;

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="font-serif text-4xl">Story not found</h1>
        <Link to="/blog" className="mt-6 inline-block text-brown">
          Back to stories
        </Link>
      </section>
    );
  }

  return (
    <>
      <article>
        <div className="relative overflow-hidden bg-deep text-paper">
          <img src={article.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-b from-deep/50 to-deep" />
          <div className="relative mx-auto max-w-3xl px-5 py-24">
            <p className="text-xs tracking-[0.25em] uppercase text-peach">
              {article.type} · {article.date}
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{article.title}</h1>
            <p className="mt-4 text-sm text-paper/75">By {article.authors}</p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl px-5 py-16">
          {article.body.map((p) => (
            <p key={p.slice(0, 40)} className="mt-5 text-lg leading-8 text-muted">
              {p}
            </p>
          ))}
          <Link to="/blog" className="mt-12 inline-block text-sm font-semibold text-brown">
            ← All stories
          </Link>
        </div>
      </article>
      <CtaBand />
    </>
  );
}
