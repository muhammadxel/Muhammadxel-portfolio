"use client";

import { useEffect, useState } from "react";
import { cn } from "./cn";

/**
 * Infinite scrolling row/column, styled after Magic UI's Marquee. Renders
 * `repeat` copies of its children back-to-back so the CSS loop is seamless.
 */
export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 2,
  ...props
}) {
  // Loop copies are added after mount, so the server HTML lists each item once.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div
      {...props}
      className={cn(
        "group flex overflow-hidden p-2 [--duration:32s] [--gap:2rem] [gap:var(--gap)]",
        vertical ? "flex-col" : "flex-row",
        className
      )}
    >
      {Array.from({ length: mounted ? repeat : 1 }).map((_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            "flex shrink-0 justify-around [gap:var(--gap)]",
            vertical
              ? "mu-animate-marquee-vertical flex-col"
              : "mu-animate-marquee flex-row",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]"
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

export default Marquee;
