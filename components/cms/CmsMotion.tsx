"use client";
// components/cms/CmsMotion.tsx
// settings.motion for CMS sections: fade-up | fade-in | slide-in | slide-left |
// slide-right | zoom | none. Plays once when scrolled into view. The server
// HTML is always visible (hooks/use-deferred-reveal.ts); reduced-motion users
// get no animation.
import type { ReactNode } from "react";
import { revealStyle, useDeferredReveal } from "@/hooks/use-deferred-reveal";

const VARIANTS: Record<string, { x?: number; y?: number; scale?: number }> = {
  "fade-up": { y: 28 },
  "fade-in": {},
  fade: {},
  "slide-in": { x: -40 },
  "slide-left": { x: -40 },
  "slide-right": { x: 40 },
  "slide-up": { y: 48 },
  zoom: { scale: 0.94 },
  "zoom-in": { scale: 0.94 },
};

export default function CmsMotion({
  motion: kind,
  children,
}: {
  motion: string;
  children: ReactNode;
}) {
  const from = VARIANTS[kind];
  const [ref, hidden] = useDeferredReveal<HTMLDivElement>("0px 0px -60px 0px");
  if (!from) return <>{children}</>;
  return (
    <div ref={ref} style={revealStyle(hidden, from, 0.6)}>
      {children}
    </div>
  );
}
