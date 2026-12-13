"use client";

import { Reveal } from "./Reveal";
import { SectionEyebrow } from "./SectionEyebrow";

const steps = [
  {
    n: "01",
    title: "Send photos",
    body: "Snap the damage from a few angles — bumper, panel, or under the hood.",
  },
  {
    n: "02",
    title: "Get a price",
    body: "Brant Auto King looks over what you sent and replies with a quote.",
  },
  {
    n: "03",
    title: "Book a drop-off",
    body: "Pick a day that works, bring the car in, and get it sorted.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how"
      className="relative border-t border-[var(--line)] py-12 sm:py-16"
      aria-labelledby="how-heading"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--red)_40%,transparent)] to-transparent" />
      <div className="container section-pad">
        <Reveal>
          <SectionEyebrow>How it works</SectionEyebrow>
          <h2
            id="how-heading"
            className="mt-1 max-w-lg font-display text-[clamp(1.85rem,5.5vw,2.55rem)] leading-none text-[var(--ink)]"
          >
            Three steps. No endless message thread.
          </h2>
        </Reveal>

        <ol className="mt-8 grid gap-4 sm:mt-9 sm:grid-cols-3 sm:gap-5">
          {steps.map((step, i) => (
            <Reveal
              key={step.n}
              as="li"
              delay={i * 0.07}
              y={18}
              className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg-panel)] p-5 sm:p-6"
            >
              <span
                className="absolute left-0 top-5 h-8 w-[2px] rounded-r bg-[var(--red)]"
                aria-hidden
              />
              <span className="font-display text-4xl leading-none text-[color-mix(in_srgb,var(--red)_50%,transparent)]">
                {step.n}
              </span>
              <h3 className="mt-3.5 text-lg font-semibold text-[var(--ink)]">
                {step.title}
              </h3>
              <p className="mt-2 text-[0.95rem] text-[var(--fog)]">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
