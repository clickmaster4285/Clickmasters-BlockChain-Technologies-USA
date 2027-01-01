"use client";

/**
 * Scroll-reveal wrappers for the homepage (Reveal, StaggerContainer,
 * StaggerItem, RevealText).
 *
 * Dec 2026 remediation (unused-JS item): these used framer-motion, which put a
 * 42 KB chunk on the homepage only for these fade-ins. They now use CSS
 * transitions with the same start states, durations, easing and stagger
 * timings, driven by one shared IntersectionObserver.
 *
 * 31 Dec 2026: the server-rendered HTML is now always visible. Only sections
 * that start below the fold are hidden, and only after this code has run in
 * the browser (hooks/use-deferred-reveal.ts explains the deploy-day ranking
 * drops the old hidden-by-default HTML caused). Reduced-motion users get the
 * content without animation.
 */

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  isOnScreen,
  prefersReducedMotion,
  useDeferredReveal,
} from "@/hooks/use-deferred-reveal";

const EASE_OUT = "cubic-bezier(0, 0, 0.58, 1)"; // framer-motion "easeOut"

/* ── Reveal (single section fade-in) ── */

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, className, delay = 0, y = 40 }: Props) {
  const [ref, hidden] = useDeferredReveal<HTMLDivElement>("-80px");
  const style: CSSProperties = hidden
    ? { opacity: 0, transform: `translateY(${y}px)` }
    : {
        transition: `opacity 0.6s ${EASE_OUT} ${delay}s, transform 0.6s ${EASE_OUT} ${delay}s`,
      };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

/* ── Stagger (container + items) ── */

export function StaggerContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [ref, hidden] = useDeferredReveal<HTMLDivElement>("-50px");

  return (
    <div
      ref={ref}
      data-stagger=""
      data-in={hidden ? undefined : ""}
      className={className}
      style={
        hidden ? { opacity: 0 } : { transition: `opacity 0.3s ${EASE_OUT}` }
      }
    >
      {children}
    </div>
  );
}

/** Items animate in order once their StaggerContainer is in view:
 *  0.15 s initial delay, then 0.1 s between items (as before). */
export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Visible in the server HTML. Hidden only when, after mount, its container
  // starts below the fold (the container makes the same check and removes
  // data-in); shown again when the container scrolls in and sets data-in.
  const [visible, setVisible] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const container = el?.closest("[data-stagger]");
    if (!el || !container) return;
    setIndex(
      Array.from(container.querySelectorAll("[data-stagger-item]")).indexOf(el),
    );
    if (
      typeof IntersectionObserver === "undefined" ||
      prefersReducedMotion() ||
      isOnScreen(container)
    )
      return;
    setVisible(false);
    const mo = new MutationObserver(() => {
      if (container.hasAttribute("data-in")) {
        setVisible(true);
        mo.disconnect();
      }
    });
    mo.observe(container, { attributes: true, attributeFilter: ["data-in"] });
    return () => mo.disconnect();
  }, []);

  const delay = 0.15 + Math.max(0, index) * 0.1;
  return (
    <div
      ref={ref}
      data-stagger-item=""
      className={className}
      style={
        visible
          ? {
              transition: `opacity 0.5s ${EASE_OUT} ${delay}s, filter 0.5s ${EASE_OUT} ${delay}s, transform 0.5s ${EASE_OUT} ${delay}s`,
            }
          : { opacity: 0, filter: "blur(8px)", transform: "translateY(20px)" }
      }
    >
      {children}
    </div>
  );
}

/* ── RevealText (clip-path reveal) ── */

export function RevealText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [ref, hidden] = useDeferredReveal<HTMLDivElement>("-80px");
  const ease = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

  return (
    <div
      ref={ref}
      className={className}
      style={
        hidden
          ? { clipPath: "inset(0 0 100% 0)", opacity: 0 }
          : {
              clipPath: "inset(0 0 0% 0)",
              transition: `clip-path 1s ${ease}, opacity 1s ${ease}`,
            }
      }
    >
      {children}
    </div>
  );
}
