import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { logo } from "../lib/assets";
import { nav, site } from "../content/site";

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
    const titles: Record<string, string> = {
      "/": "Gynix Afrika",
      "/about": "About us · Gynix Afrika",
      "/programs": "Programmes · Gynix Afrika",
      "/wundia": "Wúndíá · Gynix Afrika",
      "/gallery": "Gallery · Gynix Afrika",
      "/blog": "Stories · Gynix Afrika",
      "/contact": "Contact · Gynix Afrika",
      "/donate": "Donate · Gynix Afrika",
    };
    document.title = titles[location.pathname] ?? "Gynix Afrika";
    if (location.pathname.startsWith("/blog/") && location.pathname !== "/blog") {
      document.title = "Story · Gynix Afrika";
    }
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Gynix Afrika" className="h-12 w-12 rounded-xl" />
          <span className="font-serif text-lg tracking-tight text-brown">Gynix Afrika</span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium text-brown md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? "text-ink" : "text-muted hover:text-ink"
              }
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/donate"
            className="rounded-full bg-brown px-4 py-2 text-sm font-semibold text-paper hover:bg-ink"
          >
            Donate
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <div className="space-y-1.5">
              <span className="block h-0.5 w-4 bg-ink" />
              <span className="block h-0.5 w-4 bg-ink" />
            </div>
          </button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-ink/10 bg-paper px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} className="py-1 text-brown">
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-deep text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-3xl">Gynix Afrika</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/70">
            Making a difference, one woman at a time. Health education, screening,
            and access to care for women and girls across Africa.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-peach">
            Visit
          </p>
          <ul className="mt-4 space-y-2 text-sm text-paper/80">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/wundia" className="hover:text-paper">
                Wúndíá
              </Link>
            </li>
            <li>
              <Link to="/donate" className="hover:text-paper">
                Donate
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-peach">
            Contact
          </p>
          <p className="mt-4 text-sm leading-relaxed text-paper/80">{site.address}</p>
          <p className="mt-3 text-sm">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-peach">
              {site.phone}
            </a>
          </p>
          <p className="mt-1 text-sm">
            <a href={`mailto:${site.email}`} className="hover:text-peach">
              {site.email}
            </a>
          </p>
          <div className="mt-5 flex gap-4 text-sm">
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
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-paper/50">
        Copyright © {new Date().getFullYear()} Gynix Afrika. All rights reserved.
      </div>
    </footer>
  );
}

export function Layout() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
