"use client";

import { cn } from "./cn";

/**
 * A thin beam of light that continuously travels around the border of its
 * (relatively-positioned, overflow-hidden) parent. Styled after Magic UI's
 * Border Beam. Meant for a single hero/CTA surface, not repeated per-card.
 */
export function BorderBeam({
  className,
  size = 200,
  delay = 0,
  duration = 10,
  colorFrom = "rgb(var(--accent-rgb))",
  colorTo = "rgb(var(--violet-rgb))",
  ...props
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
      {...props}
    >
      <div
        className={cn(
          "mu-animate-border-beam absolute aspect-square bg-gradient-to-l from-[var(--color-from)] via-[var(--color-to)] to-transparent",
          className
        )}
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          "--color-from": colorFrom,
          "--color-to": colorTo,
          "--beam-duration": `${duration}s`,
          "--beam-delay": `${-delay}s`,
        }}
      />
    </div>
  );
}

export default BorderBeam;
