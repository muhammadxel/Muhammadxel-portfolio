import { cn } from "./cn";

// Rings of icon tiles orbiting a centre element (CSS-only, no WebGL).
// `rings` is an array of { icons: [{ key, icon, label }], radius, duration, reverse }.
// `radius` is a percentage of the container width. Icons counter-rotate so they stay upright.
export function OrbitingIcons({ rings, children, className }) {
  return (
    <div className={cn("relative aspect-square h-full w-full [container-type:inline-size]", className)}>
      {rings.map((ring, ringIndex) => (
        <div key={ringIndex}>
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgb(var(--text-rgb)/0.1)]"
            style={{ width: `${ring.radius * 2}cqw`, height: `${ring.radius * 2}cqw` }}
          />
          <div
            className="orbit-ring absolute inset-0"
            style={{ animation: `orbit-spin ${ring.duration}s linear infinite ${ring.reverse ? "reverse" : ""}` }}
          >
            {ring.icons.map((item, i) => {
              const angle = (360 / ring.icons.length) * i;
              const Icon = item.icon;
              return (
                <div
                  key={item.key}
                  className="absolute left-1/2 top-1/2 -ml-[1.4rem] -mt-[1.4rem]"
                  style={{ transform: `rotate(${angle}deg) translateX(${ring.radius}cqw) rotate(${-angle}deg)` }}
                >
                  <span
                    title={item.label}
                    className="glass flex h-[2.8rem] w-[2.8rem] items-center justify-center rounded-2xl text-muted [&>svg]:h-5 [&>svg]:w-5"
                    style={{ animation: `orbit-spin ${ring.duration}s linear infinite ${ring.reverse ? "" : "reverse"}` }}
                  >
                    <Icon aria-hidden="true" />
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">{children}</div>
    </div>
  );
}
