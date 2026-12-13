"use client";

import { Reveal } from "./Reveal";
import { SectionEyebrow } from "./SectionEyebrow";

const hours = [
  { day: "Monday – Saturday", time: "9 a.m. – 7 p.m." },
  { day: "Sunday", time: "Closed" },
];

export function HoursLocation() {
  return (
    <section
      id="hours"
      className="relative border-t border-[var(--line)] py-12 sm:py-16"
      aria-labelledby="hours-heading"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-[color-mix(in_srgb,var(--red)_40%,transparent)] to-transparent" />
      <div className="container section-pad">
        <Reveal className="grid gap-7 overflow-hidden rounded-[calc(var(--radius)+4px)] border border-[var(--line)] bg-[var(--bg-panel)] p-5 sm:grid-cols-2 sm:gap-8 sm:p-7">
          <div>
            <SectionEyebrow>Find us</SectionEyebrow>
            <h2
              id="hours-heading"
              className="mt-1 font-display text-[clamp(1.75rem,5vw,2.3rem)] leading-none text-[var(--ink)]"
            >
              Hours & location
            </h2>
            <p className="mt-4 text-lg font-medium text-[var(--silver)]">
              Brantford, ON
            </p>
            <a
              href="https://www.instagram.com/brantautoking/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-[var(--fog)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
            >
              Instagram @brantautoking
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
              Hours
            </h3>
            <ul className="mt-3.5 space-y-3">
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
        </Reveal>
      </div>
    </section>
  );
}
