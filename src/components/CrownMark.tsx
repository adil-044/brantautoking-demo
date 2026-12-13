"use client";

import { useId } from "react";

export function CrownMark({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const gradId = `crownGrad-${uid}`;

  return (
    <svg
      className={className}
      viewBox="0 0 48 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={`M4 22.5 9.5 8.5 17 16.5 24 4.5 31 16.5 38.5 8.5 44 22.5H4Z`}
        fill={`url(#${gradId})`}
        stroke="#E0102A"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M8 22.5h32"
        stroke="#C8CCD4"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="44" y2="24">
          <stop stopColor="#E8EBEF" />
          <stop offset="0.55" stopColor="#9AA1AB" />
          <stop offset="1" stopColor="#6C727C" />
        </linearGradient>
      </defs>
    </svg>
  );
}
