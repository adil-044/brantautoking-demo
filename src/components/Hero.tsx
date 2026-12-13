"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { asset } from "@/lib/basePath";
import { CrownMark } from "./CrownMark";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative isolate min-h-[min(92svh,820px)] overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 -z-20">
        <Image
          src={asset("/images/hero-bumper.webp")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_62%] scale-105"
        />
      </div>
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,8,0.55) 0%, rgba(7,7,8,0.72) 42%, rgba(7,7,8,0.94) 78%, #070708 100%), linear-gradient(90deg, rgba(7,7,8,0.88) 0%, rgba(7,7,8,0.45) 55%, rgba(7,7,8,0.75) 100%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />

      <div className="container section-pad flex min-h-[min(92svh,820px)] flex-col justify-end pb-16 pt-[calc(var(--header-h)+2rem)] sm:pb-20">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <div className="mb-5 flex items-center gap-3 text-[var(--silver)]">
            <CrownMark className="h-5 w-9" />
            <p className="font-display text-sm tracking-[0.22em] text-[var(--fog)]">
              Brantford, ON
            </p>
          </div>

          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.6rem,11vw,4.6rem)] leading-[0.92] tracking-[0.01em] text-[var(--ink)]"
          >
            Brant <span className="text-[var(--red)]">Auto King</span>
          </h1>

          <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-[var(--silver)] sm:text-[1.125rem]">
            Skip the Instagram DM wait. Send photos of the damage and get a
            price for your repair.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#quote" className="btn-primary">
              Get a quote
              <span aria-hidden="true">→</span>
            </a>
            <a href="#work" className="btn-ghost">
              Recent work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
