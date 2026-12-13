"use client";

import Image from "next/image";
import { asset } from "@/lib/basePath";
import { Reveal } from "./Reveal";
import { SectionEyebrow } from "./SectionEyebrow";

const works = [
  {
    src: "/images/work-bumper-scuffs.webp",
    alt: "Front bumper with scuffs and scratches",
    caption: "Front bumper",
    note: "Scuffs & scrapes",
  },
  {
    src: "/images/work-fender-dent.webp",
    alt: "Dark Honda with a dented front fender",
    caption: "Fender",
    note: "Panel dent",
  },
  {
    src: "/images/work-front-end.webp",
    alt: "Car with collision damage to the front end",
    caption: "Front end",
    note: "Collision damage",
  },
  {
    src: "/images/work-engine-bay.webp",
    alt: "Dark Honda with the hood open in the shop",
    caption: "Engine bay",
    note: "In the shop",
  },
  {
    src: "/images/work-tire.webp",
    alt: "Worn tire held up next to shop tools",
    caption: "Tire",
    note: "Worn tread",
  },
  {
    src: "/images/work-civic.webp",
    alt: "Grey Honda Civic parked outdoors",
    caption: "Civic",
    note: "In progress",
  },
];

export function RecentWork() {
  return (
    <section
      id="work"
      className="relative border-t border-[var(--line)] py-12 sm:py-16"
      aria-labelledby="work-heading"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--red)_40%,transparent)] to-transparent" />
      <div className="container section-pad">
        <Reveal>
          <SectionEyebrow>On the rack</SectionEyebrow>
          <h2
            id="work-heading"
            className="mt-1 font-display text-[clamp(1.85rem,5.5vw,2.55rem)] leading-none text-[var(--ink)]"
          >
            Recent work
          </h2>
          <p className="mt-3.5 max-w-lg text-[var(--fog)]">
            Real jobs from customers at the shop — the kind of damage a quote
            photo should show.
          </p>
        </Reveal>

        <ul className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3.5 lg:grid-cols-3">
          {works.map((item, i) => (
            <Reveal
              key={item.src}
              as="li"
              delay={i * 0.045}
              y={14}
              className="group overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg-panel)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/6]">
                <Image
                  src={asset(item.src)}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 360px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3 pb-3 pt-12">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="font-display text-[0.95rem] tracking-[0.06em] text-[var(--ink)]">
                        {item.caption}
                      </p>
                      <p className="mt-0.5 text-[0.72rem] tracking-wide text-[var(--fog)]">
                        {item.note}
                      </p>
                    </div>
                    <span
                      className="mb-0.5 h-px w-5 shrink-0 bg-[var(--red)] opacity-80"
                      aria-hidden
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
