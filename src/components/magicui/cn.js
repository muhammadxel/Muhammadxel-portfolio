// Minimal clsx-style class combiner. The project doesn't have
// clsx/tailwind-merge installed, and these components don't produce
// conflicting utility classes that would need tailwind-merge's dedup, so a
// small local helper is enough - supports strings, arrays, and conditional
// `{ "class-name": bool }` objects, same calling convention as clsx.
export function cn(...inputs) {
  return inputs
    .flatMap((input) => {
      if (!input) return [];
      if (typeof input === "string") return [input];
      if (Array.isArray(input)) return input.map((v) => cn(v)).filter(Boolean);
      if (typeof input === "object") {
        return Object.entries(input)
          .filter(([, value]) => Boolean(value))
          .map(([key]) => key);
      }
      return [];
    })
    .filter(Boolean)
    .join(" ");
}
