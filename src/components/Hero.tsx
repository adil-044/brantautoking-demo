"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { asset } from "@/lib/basePath";
import { CrownMark } from "./CrownMark";

export function Hero() {
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMotionAllowed(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section
      id="top"
      className="relative isolate min-h-[min(88svh,760px)] overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 -z-20">
        <Image
          src={asset("/images/hero-bumper.webp")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_55%] scale-[1.03] sm:object-[72%_48%]"
        />
      </div>

      {/* Light edge vignette only — photo remains the hero */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,7,8,0.45) 0%, rgba(7,7,8,0.12) 18%, transparent 36%), linear-gradient(180deg, transparent 55%, rgba(7,7,8,0.55) 82%, #070708 100%)",
        }}
      />

      <div className="container section-pad relative flex min-h-[min(88svh,760px)] flex-col justify-end pb-14 pt-[calc(var(--header-h)+1.5rem)] sm:pb-16">
        {/* Compact AA scrim behind copy only — right side of photo stays open */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 -z-10 h-[48%] w-[min(100%,22rem)] sm:h-[46%] sm:w-[26rem]"
          style={{
            background:
              "radial-gradient(ellipse 95% 90% at 20% 80%, rgba(7,7,8,0.92) 0%, rgba(7,7,8,0.72) 45%, rgba(7,7,8,0.2) 72%, transparent 100%)",
          }}
          aria-hidden
        />

        {motionAllowed ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-xl"
          >
            <HeroCopy />
          </motion.div>
        ) : (
          <div className="relative max-w-xl">
            <HeroCopy />
          </div>
        )}
      </div>
    </section>
  );
}

function HeroCopy() {
  return (
    <>
      <div className="mb-4 flex items-center gap-3 text-[var(--silver)]">
        <CrownMark className="h-5 w-9" />
        <p className="font-display text-sm tracking-[0.22em] text-[var(--fog)]">
          Brantford, ON
        </p>
      </div>

      <h1
        id="hero-heading"
        className="font-display text-[clamp(2.55rem,10.5vw,4.4rem)] leading-[0.92] tracking-[0.01em] text-[var(--ink)]"
      >
        Brant <span className="text-[var(--red)]">Auto King</span>
      </h1>

      <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-[var(--silver)] sm:mt-5 sm:text-[1.125rem]">
        Skip the Instagram DM wait. Send photos of the damage and get a price
        for your repair.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <a href="#quote" className="btn-primary">
          Get a quote
          <span aria-hidden="true">→</span>
        </a>
        <a href="#work" className="btn-ghost">
          Recent work
        </a>
      </div>
    </>
  );
}
