"use client";

import type { ReactNode } from "react";
import { revealStyle, useDeferredReveal } from "@/hooks/use-deferred-reveal";

/**
 * Section fade-in for content pages and blog posts. The server HTML is always
 * visible; see hooks/use-deferred-reveal.ts for why it must never ship hidden.
 */
export default function ScrollReveal({
  id,
  className,
  children,
}: {
  id: string;
  className: string;
  children: ReactNode;
}) {
  const [ref, hidden] = useDeferredReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id={id}
      className={className}
      style={revealStyle(hidden, { y: 14 }, 0.45)}
    >
      {children}
    </section>
  );
}
