"use client";

import { motion, useReducedMotion } from "framer-motion";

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
  const reduce = useReducedMotion();

  return (
    <section
      id="how"
      className="relative border-t border-[var(--line)] py-16 sm:py-20"
      aria-labelledby="how-heading"
    >
      <div className="container section-pad">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-display text-sm tracking-[0.2em] text-[var(--red)]">
            How it works
          </p>
          <h2
            id="how-heading"
            className="mt-2 max-w-lg font-display text-[clamp(1.9rem,6vw,2.75rem)] leading-none text-[var(--ink)]"
          >
            Three steps. No endless message thread.
          </h2>
        </motion.div>

        <ol className="mt-10 grid gap-5 sm:grid-cols-3">
          {steps.map((step, i) => (
            <motion.li
              key={step.n}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: reduce ? 0 : i * 0.08 }}
              className="relative overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--bg-panel)] p-5 sm:p-6"
            >
              <span className="font-display text-4xl leading-none text-[color-mix(in_srgb,var(--red)_55%,transparent)]">
                {step.n}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-[var(--ink)]">
                {step.title}
              </h3>
              <p className="mt-2 text-[0.95rem] text-[var(--fog)]">{step.body}</p>
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(224,16,42,0.18),transparent_70%)]"
                aria-hidden
              />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
