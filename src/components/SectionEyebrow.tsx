import { CrownMark } from "./CrownMark";

export function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-2.5 flex items-center gap-2.5">
      <span
        className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--red)_45%,transparent)] bg-[rgba(224,16,42,0.12)]"
        aria-hidden
      >
        <CrownMark className="h-2.5 w-4" />
      </span>
      <p className="font-display text-sm tracking-[0.2em] text-[var(--red)]">
        {children}
      </p>
      <span
        className="hidden h-px flex-1 max-w-[4.5rem] bg-gradient-to-r from-[color-mix(in_srgb,var(--red)_55%,transparent)] to-transparent sm:block"
        aria-hidden
      />
    </div>
  );
}
