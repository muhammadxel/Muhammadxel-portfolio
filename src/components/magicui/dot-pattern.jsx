"use client";

import { useEffect, useId, useState } from "react";
import { cn } from "./cn";

/**
 * Subtle SVG dot-grid background, styled after Magic UI's Dot Pattern.
 * Purely decorative (aria-hidden) and pointer-events-none so it never
 * interferes with the content stacked above it.
 */
export function DotPattern({
  width = 16,
  height = 16,
  x = 0,
  y = 0,
  cx = 1,
  cy = 1,
  cr = 1,
  glow = false,
  glowCount = 10,
  className,
  ...props
}) {
  const id = useId();
  const [glowDots, setGlowDots] = useState([]);

  useEffect(() => {
    if (!glow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Generated client-side only (after mount) so the randomized positions
    // never cause an SSR/client hydration mismatch.
    setGlowDots(
      Array.from({ length: glowCount }, () => ({
        cx: `${Math.random() * 100}%`,
        cy: `${Math.random() * 100}%`,
        duration: 2 + Math.random() * 3,
        delay: Math.random() * 3,
      }))
    );
  }, [glow, glowCount]);

  return (
    <svg
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          patternContentUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <circle cx={cx} cy={cy} r={cr} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      {glow &&
        glowDots.map((dot, i) => (
          <circle key={i} cx={dot.cx} cy={dot.cy} r={cr * 1.6} fill="currentColor" opacity="0.2">
            <animate attributeName="opacity" values="0.2;0.9;0.2" dur={`${dot.duration}s`} begin={`${dot.delay}s`} repeatCount="indefinite" />
          </circle>
        ))}
    </svg>
  );
}

export default DotPattern;
