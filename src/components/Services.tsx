"use client";

import { motion, useReducedMotion } from "framer-motion";

const services = [
  "Body work and bumper repair",
  "Paint blending",
  "Dent repair",
  "Engine diagnostics and repair",
  "Steering and suspension",
  "Tires",
];

export function Services() {
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      className="relative border-t border-[var(--line)] py-16 sm:py-20"
      aria-labelledby="services-heading"
    >
      <div className="absolute inset-0 steel-mesh opacity-40 pointer-events-none" />
      <div className="container section-pad relative">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="max-w-xl"
        >
          <p className="font-display text-sm tracking-[0.2em] text-[var(--red)]">
            Shop floor
          </p>
          <h2
            id="services-heading"
            className="mt-2 font-display text-[clamp(1.9rem,6vw,2.75rem)] leading-none text-[var(--ink)]"
          >
            What we work on
          </h2>
          <p className="mt-4 text-[var(--fog)]">
            Body, paint, and mechanical work for drivers in Brantford.
          </p>
        </motion.div>

        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {services.map((label, i) => (
            <motion.li
              key={label}
              initial={reduce ? false : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.35, delay: reduce ? 0 : i * 0.04 }}
              className="flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[color-mix(in_srgb,var(--bg-panel)_88%,black)] px-4 py-3.5"
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full bg-[var(--red)] shadow-[0_0_12px_rgba(224,16,42,0.7)]"
                aria-hidden
              />
              <span className="text-[0.98rem] font-medium text-[var(--silver)]">
                {label}
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
