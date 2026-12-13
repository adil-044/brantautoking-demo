"use client";

import { motion, useReducedMotion } from "framer-motion";

const hours = [
  { day: "Monday – Saturday", time: "9 a.m. – 7 p.m." },
  { day: "Sunday", time: "Closed" },
];

export function HoursLocation() {
  const reduce = useReducedMotion();

  return (
    <section
      id="hours"
      className="relative border-t border-[var(--line)] py-16 sm:py-20"
      aria-labelledby="hours-heading"
    >
      <div className="container section-pad">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="grid gap-8 overflow-hidden rounded-[calc(var(--radius)+4px)] border border-[var(--line)] bg-[var(--bg-panel)] p-6 sm:grid-cols-2 sm:p-8"
        >
          <div>
            <p className="font-display text-sm tracking-[0.2em] text-[var(--red)]">
              Find us
            </p>
            <h2
              id="hours-heading"
              className="mt-2 font-display text-[clamp(1.8rem,5vw,2.4rem)] leading-none text-[var(--ink)]"
            >
              Hours & location
            </h2>
            <p className="mt-5 text-lg font-medium text-[var(--silver)]">
              Brantford, ON
            </p>
            <a
              href="https://www.instagram.com/brantautoking/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[var(--fog)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
            >
              Instagram @brantautoking
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              Hours
            </h3>
            <ul className="mt-4 space-y-3">
              {hours.map((row) => (
                <li
                  key={row.day}
                  className="flex items-baseline justify-between gap-4 border-b border-[var(--line)] pb-3 text-[0.98rem]"
                >
                  <span className="text-[var(--silver)]">{row.day}</span>
                  <span className="font-medium text-[var(--ink)]">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
