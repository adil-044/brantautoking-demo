import Image from "next/image";
import { asset } from "@/lib/basePath";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] pb-[calc(var(--sticky-h)+1.5rem)] pt-12 sm:pb-12">
      <div className="container section-pad">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <Image
                src={asset("/images/logo.webp")}
                alt=""
                width={32}
                height={32}
                className="rounded-md"
              />
              <p className="font-display text-xl tracking-[0.04em] text-[var(--ink)]">
                Brant <span className="text-[var(--red)]">Auto King</span>
              </p>
            </div>
            <p className="mt-3 text-sm text-[var(--muted)]">Brantford, ON</p>
            <a
              href="https://www.instagram.com/brantautoking/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm text-[var(--fog)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
            >
              @brantautoking
            </a>
          </div>

          <div className="text-sm text-[var(--muted)] sm:text-right">
            <p>
              Demo preview built by{" "}
              <a
                href="https://uptisement.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--silver)] underline-offset-4 hover:underline"
              >
                Uptisement
              </a>{" "}
              — uptisement.com
            </p>
            <p className="mt-2 text-xs">
              Not a live booking system. No phone or email listed on this demo.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
