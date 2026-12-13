"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { asset } from "@/lib/basePath";

const works = [
  {
    src: "/images/work-bumper-scuffs.webp",
    alt: "Front bumper with scuffs and scratches",
    caption: "Front bumper",
  },
  {
    src: "/images/work-fender-dent.webp",
    alt: "Dark Honda with a dented front fender",
    caption: "Fender dent",
  },
  {
    src: "/images/work-front-end.webp",
    alt: "Car with collision damage to the front end",
    caption: "Front-end damage",
  },
  {
    src: "/images/work-engine-bay.webp",
    alt: "Dark Honda with the hood open in the shop",
    caption: "Engine bay",
  },
  {
    src: "/images/work-tire.webp",
    alt: "Worn tire held up next to shop tools",
    caption: "Worn tire",
  },
  {
    src: "/images/work-civic.webp",
    alt: "Grey Honda Civic parked outdoors",
    caption: "Honda Civic",
  },
];

export function RecentWork() {
  const reduce = useReducedMotion();

  return (
    <section
      id="work"
      className="relative border-t border-[var(--line)] py-16 sm:py-20"
      aria-labelledby="work-heading"
    >
      <div className="container section-pad">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-display text-sm tracking-[0.2em] text-[var(--red)]">
            On the rack
          </p>
          <h2
            id="work-heading"
            className="mt-2 font-display text-[clamp(1.9rem,6vw,2.75rem)] leading-none text-[var(--ink)]"
          >
            Recent work
          </h2>
          <p className="mt-4 max-w-lg text-[var(--fog)]">
            Real jobs from customers at the shop — the kind of damage a quote
            photo should show.
          </p>
        </motion.div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {works.map((item, i) => (
            <motion.li
              key={item.src}
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: reduce ? 0 : i * 0.05 }}
              className="group overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg-panel)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/6]">
                <Image
                  src={asset(item.src)}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 360px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 pt-10">
                  <p className="text-sm font-medium text-[var(--ink)]">
                    {item.caption}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
