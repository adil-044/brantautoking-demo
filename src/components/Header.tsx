"use client";

import Image from "next/image";
import { asset } from "@/lib/basePath";
import { CrownMark } from "./CrownMark";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-md">
      <div className="container section-pad flex h-[var(--header-h)] items-center justify-between gap-2 sm:gap-3">
        <a href="#top" className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <Image
            src={asset("/images/logo.webp")}
            alt="Brant Auto King"
            width={36}
            height={36}
            className="size-8 shrink-0 rounded-md sm:size-9"
            priority
          />
          <span className="font-display truncate text-[1.05rem] leading-none tracking-[0.04em] text-[var(--ink)] sm:text-[1.3rem]">
            Brant <span className="text-[var(--red)]">Auto King</span>
          </span>
          <CrownMark className="hidden h-4 w-7 opacity-80 md:block" />
        </a>

        <div className="flex shrink-0 items-center gap-2">
          <span className="whitespace-nowrap rounded-full border border-[var(--line-strong)] bg-black/40 px-2.5 py-1 text-[0.68rem] font-medium tracking-wide text-[var(--fog)] sm:text-[0.72rem]">
            Demo by Uptisement
          </span>
          {/* Hidden below md: sticky mobile CTA covers the action. btn-primary sets display:inline-flex, so use !hidden. */}
          <a
            href="#quote"
            className="btn-primary !hidden !min-h-9 !px-3.5 !text-sm md:!inline-flex"
          >
            Get a quote
          </a>
        </div>
      </div>
    </header>
  );
}
