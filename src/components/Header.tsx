"use client";

import Image from "next/image";
import { asset } from "@/lib/basePath";
import { CrownMark } from "./CrownMark";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-md">
      <div className="container section-pad flex h-[var(--header-h)] items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2.5 min-w-0">
          <Image
            src={asset("/images/logo.webp")}
            alt="Brant Auto King"
            width={36}
            height={36}
            className="rounded-md shrink-0"
            priority
          />
          <span className="font-display text-[1.15rem] leading-none tracking-[0.04em] text-[var(--ink)] sm:text-[1.3rem]">
            Brant <span className="text-[var(--red)]">Auto King</span>
          </span>
          <CrownMark className="hidden h-4 w-7 opacity-80 sm:block" />
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="rounded-full border border-[var(--line-strong)] bg-black/40 px-2.5 py-1 text-[0.68rem] font-medium tracking-wide text-[var(--fog)] sm:text-[0.72rem]">
            Demo by Uptisement
          </span>
          <a href="#quote" className="btn-primary hidden !min-h-10 !px-4 !text-sm sm:inline-flex">
            Get a quote
          </a>
        </div>
      </div>
    </header>
  );
}
