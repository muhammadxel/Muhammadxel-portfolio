"use client";

import { forwardRef } from "react";
import { cn } from "./cn";

/**
 * A button (or link, via `as="a"`) with a light shimmer that travels around
 * its perimeter - styled after Magic UI's Shimmer Button. Used sparingly on
 * the marketplace's two primary calls to action (hero + CTA section) rather
 * than every button on the site.
 */
export const ShimmerButton = forwardRef(
  (
    {
      as: Comp = "button",
      shimmerColor = "#ffffff",
      shimmerSize = "0.08em",
      shimmerDuration = "2.5s",
      borderRadius = "0.75rem",
      background = "rgb(var(--accent-rgb))",
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <Comp
        ref={ref}
        style={{
          "--spread": "90deg",
          "--shimmer-color": shimmerColor,
          "--radius": borderRadius,
          "--speed": shimmerDuration,
          "--cut": shimmerSize,
          "--bg": background,
        }}
        className={cn(
          "group relative z-0 flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap border border-white/10 px-5 py-2.5 text-sm font-medium text-white [background:var(--bg)] [border-radius:var(--radius)]",
          "transform-gpu transition-transform duration-300 ease-in-out hover:-translate-y-0.5 active:translate-y-px",
          className
        )}
        {...props}
      >
        {/* spark container */}
        <div className="absolute inset-0 -z-30 overflow-visible blur-[2px] [container-type:size]">
          <div className="mu-animate-shimmer-slide absolute inset-0 h-[100cqh] [aspect-ratio:1] [border-radius:0]">
            <div className="mu-animate-spin-around absolute -inset-full w-auto rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
          </div>
        </div>

        {children}

        {/* highlight */}
        <div
          className={cn(
            "absolute inset-0 size-full [border-radius:var(--radius)]",
            "shadow-[inset_0_-8px_10px_#ffffff1f]",
            "transform-gpu transition-all duration-300 ease-in-out",
            "group-hover:shadow-[inset_0_-6px_10px_#ffffff3f]",
            "group-active:shadow-[inset_0_-10px_10px_#ffffff3f]"
          )}
        />

        {/* backdrop */}
        <div className="absolute -z-20 [background:var(--bg)] [border-radius:var(--radius)] [inset:var(--cut)]" />
      </Comp>
    );
  }
);

ShimmerButton.displayName = "ShimmerButton";

export default ShimmerButton;
