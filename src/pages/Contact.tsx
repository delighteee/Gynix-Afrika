import { useState, type FormEvent } from "react";
import { CtaBand, PageHero } from "../components/PageHero";
import { site } from "../content/site";

export function ContactPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject") || "Message from the website"));
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <PageHero
        kicker="Contact"
        title="We would love to hear from you."
        text="Questions about programmes, volunteering, partnerships, or donations — write or call."
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl">Visit and reach us</h2>
          <p className="mt-4 leading-relaxed text-muted">{site.address}</p>
          <p className="mt-6 text-lg">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-brown">
              {site.phone}
            </a>
          </p>
          <p className="mt-2">
            <a href={`mailto:${site.email}`} className="hover:text-brown">
              {site.email}
            </a>
          </p>
          <p className="mt-2 text-sm text-muted">{site.emailAlt}</p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
            <a href={site.social.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href={site.social.facebook} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <a href={site.social.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={site.social.twitter} target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>
        <form onSubmit={onSubmit} className="rounded-3xl bg-cream p-8">
          <label className="block text-sm font-semibold">
            Name
            <input
              required
              name="name"
              className="mt-2 w-full rounded-xl border-0 bg-paper px-4 py-3 text-base outline-none ring-ink/10 ring-1 focus:ring-brown"
            />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Email
            <input
              required
              type="email"
              name="email"
              className="mt-2 w-full rounded-xl border-0 bg-paper px-4 py-3 text-base outline-none ring-ink/10 ring-1 focus:ring-brown"
            />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Subject
            <input
              name="subject"
              className="mt-2 w-full rounded-xl border-0 bg-paper px-4 py-3 text-base outline-none ring-ink/10 ring-1 focus:ring-brown"
            />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Message
            <textarea
              required
              name="message"
              rows={5}
              className="mt-2 w-full rounded-xl border-0 bg-paper px-4 py-3 text-base outline-none ring-ink/10 ring-1 focus:ring-brown"
            />
          </label>
          <button
            type="submit"
            className="mt-6 rounded-full bg-brown px-6 py-3 text-sm font-semibold text-paper"
          >
            Send message
          </button>
          {sent ? (
            <p className="mt-3 text-sm text-muted">Opening your email client…</p>
          ) : null}
        </form>
      </section>
      <CtaBand />
    </>
  );
}

export function DonatePage() {
  const [copied, setCopied] = useState(false);

  async function copyAccount() {
    await navigator.clipboard.writeText(site.bank.number);
    setCopied(true);
  }

  return (
    <>
      <PageHero
        kicker="Support us"
        title="Support women’s health and empowerment."
        text="Gynix Afrika is dedicated to improving the health and well-being of women and girls across Africa. Your gift funds education, screening, and outreach."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2">
        <div className="rounded-3xl bg-deep p-10 text-paper">
          <p className="text-xs tracking-[0.25em] uppercase text-peach">
            {site.bank.note}
          </p>
          <p className="mt-6 text-sm text-paper/70">Bank</p>
          <p className="font-serif text-3xl">{site.bank.name}</p>
          <p className="mt-6 text-sm text-paper/70">Account number</p>
          <p className="font-serif text-4xl tracking-wide">{site.bank.number}</p>
          <p className="mt-6 text-sm text-paper/70">Account name</p>
          <p className="text-xl">{site.bank.account}</p>
          <button
            type="button"
            onClick={copyAccount}
            className="mt-8 rounded-full bg-peach px-5 py-3 text-sm font-semibold text-ink"
          >
            {copied ? "Copied" : "Copy account number"}
          </button>
        </div>
        <div>
          <h2 className="font-serif text-3xl">Where support goes</h2>
          <ul className="mt-6 space-y-4 text-muted">
            <li>Wúndíá and other indigenous radio health education.</li>
            <li>Girl-child boot camps, clubs, and campus ambassadors.</li>
            <li>Antenatal outreaches, screening, and birthing kits.</li>
            <li>Market and community health promotion (Oja, Ipate Ilera, Apero).</li>
          </ul>
          <p className="mt-8 leading-relaxed text-muted">
            If you have questions about donations, programmes, or outreach, complete
            the contact form or email {site.email}. To volunteer, write to us with
            your skills and availability.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
