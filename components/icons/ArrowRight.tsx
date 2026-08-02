import type { SVGProps } from "react";

/** Canonical text-link arrow from Figma Button System (node 1:35). */
export function ArrowRight({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 7.82031 11"
      width="7.82"
      height="11"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M1.62923 5.5H6.19108"
        stroke="currentColor"
        strokeWidth="0.488769"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.91016 3.21908L6.19108 5.5L3.91016 7.78092"
        stroke="currentColor"
        strokeWidth="0.488769"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
