import { Suspense } from "react";
import type { Metadata } from "next";
import { HomeContent } from "@/components/home-content";

export const metadata: Metadata = {
  title: "Theme test | Dave's Barber Shop",
  robots: { index: false, follow: false },
};

/**
 * Accepts any CSS color syntax (named, hex, rgb(), hsl(), oklch(), ...) while
 * rejecting anything that could break out of the CSS declaration it is
 * interpolated into. Whether it is actually a valid color is left to the
 * browser: --theme-color is registered as <color>, so an invalid value falls
 * back to the brown initial value instead of breaking the page.
 */
function sanitizeColor(value: string | string[] | undefined): string | null {
  const color = (Array.isArray(value) ? value[0] : value)?.trim();
  if (!color || color.length > 64) return null;
  if (!/^[a-zA-Z0-9#(),.%\s/+-]+$/.test(color)) return null;
  let depth = 0;
  for (const ch of color) {
    if (ch === "(") depth++;
    else if (ch === ")" && --depth < 0) return null;
  }
  return depth === 0 ? color : null;
}

/** Derives the whole brand palette from a single color, mirroring the brown ramp in globals.css. */
function themeCss(color: string): string {
  const mix = (pct: number, other: string) =>
    `color-mix(in oklab, var(--theme-color) ${pct}%, ${other})`;
  return `
@property --theme-color {
  syntax: "<color>";
  inherits: true;
  initial-value: #8b5a2b;
}
:root {
  --theme-color: ${color};
  --brand-50: ${mix(8, "white")};
  --brand-100: ${mix(18, "white")};
  --brand-200: ${mix(35, "white")};
  --brand-300: ${mix(60, "white")};
  --brand-400: ${mix(82, "white")};
  --brand-500: var(--theme-color);
  --brand-600: ${mix(80, "black")};
  --brand-700: ${mix(62, "black")};
  --brand-800: ${mix(44, "black")};
  --brand-900: ${mix(27, "black")};
  --background: ${mix(10, "white")};
  --foreground: ${mix(30, "black")};
  --surface: ${mix(22, "white")};
  --muted: ${mix(70, "#555")};
}
@media (prefers-color-scheme: dark) {
  :root {
    --background: ${mix(12, "black")};
    --foreground: ${mix(12, "white")};
    --surface: ${mix(22, "black")};
    --muted: ${mix(45, "white")};
  }
}`;
}

async function ThemedHome({ searchParams }: PageProps<"/theme-test">) {
  const color = sanitizeColor((await searchParams).color);
  return (
    <>
      {color && <style dangerouslySetInnerHTML={{ __html: themeCss(color) }} />}
      <HomeContent />
    </>
  );
}

// Reading searchParams makes this route render at request time. The Suspense
// boundary keeps the theme and content together so there's no flash of brown.
export default function ThemeTestPage(props: PageProps<"/theme-test">) {
  return (
    <Suspense>
      <ThemedHome {...props} />
    </Suspense>
  );
}
