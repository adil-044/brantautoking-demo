"use client";

import { Reveal } from "./Reveal";
import { SectionEyebrow } from "./SectionEyebrow";

const services = [
  "Body work and bumper repair",
  "Paint blending",
  "Dent repair",
  "Engine diagnostics and repair",
  "Steering and suspension",
  "Tires",
];

export function Services() {
  return (
    <section
      id="services"
      className="relative border-t border-[var(--line)] py-12 sm:py-16"
      aria-labelledby="services-heading"
    >
      <div className="pointer-events-none absolute inset-0 steel-mesh opacity-35" />
      <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--red)_40%,transparent)] to-transparent" />
      <div className="container section-pad relative">
        <Reveal className="max-w-xl">
          <SectionEyebrow>Shop floor</SectionEyebrow>
          <h2
            id="services-heading"
            className="mt-1 font-display text-[clamp(1.85rem,5.5vw,2.55rem)] leading-none text-[var(--ink)]"
          >
            What we work on
          </h2>
          <p className="mt-3.5 text-[var(--fog)]">
            Body, paint, and mechanical work for drivers in Brantford.
          </p>
        </Reveal>

        <ul className="mt-7 grid gap-2.5 sm:mt-8 sm:grid-cols-2 sm:gap-3">
          {services.map((label, i) => (
            <Reveal
              key={label}
              as="li"
              delay={i * 0.04}
              x={-8}
              y={0}
              className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-panel)_88%,black)] px-4 py-3.5"
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--red)] shadow-[0_0_10px_rgba(224,16,42,0.65)]"
                aria-hidden
              />
              <span className="text-[0.98rem] font-medium text-[var(--silver)]">
                {label}
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
