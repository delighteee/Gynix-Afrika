import { useMemo, useState } from "react";
import { CtaBand, PageHero } from "../components/PageHero";
import { gallery } from "../content/projects";
import { asset } from "../lib/assets";

export function GalleryPage() {
  const [active, setActive] = useState<string | null>(null);
  const current = useMemo(
    () => gallery.find((item) => item.src === active),
    [active],
  );

  return (
    <>
      <PageHero
        kicker="Gallery"
        title="From boot camps, outreaches, and community sessions."
        text="Photographs from Gynix Afrika programmes across Osun, Oyo, and beyond."
        image={asset("gynix-afrika-495-0jU3wM.JPEG")}
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((item) => (
            <button
              key={item.src}
              type="button"
              className="mb-4 block w-full overflow-hidden rounded-2xl"
              onClick={() => setActive(item.src)}
            >
              <img src={item.src} alt={item.alt} className="w-full object-cover" />
            </button>
          ))}
        </div>
      </section>
      {current ? (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-deep/90 p-5"
          onClick={() => setActive(null)}
        >
          <img src={current.src} alt={current.alt} className="max-h-[88vh] rounded-2xl object-contain" />
        </div>
      ) : null}
      <CtaBand />
    </>
  );
}
