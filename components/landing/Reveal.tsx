"use client";

/**
 * Scroll-reveal wrappers for the homepage (Reveal, StaggerContainer,
 * StaggerItem, RevealText).
 *
 * Dec 2026 remediation (unused-JS item): these used framer-motion, which put a
 * 42 KB chunk on the homepage only for these fade-ins. They now use CSS
 * transitions with the same start states, durations, easing and stagger
 * timings, driven by one shared IntersectionObserver. The server-rendered HTML
 * starts in the same hidden state as before, and reduced-motion users get the
 * content without animation.
 */

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

/* ── Shared IntersectionObserver singleton ── */

const observers = new Map<string, IntersectionObserver>();
const observedCallbacks = new Map<Element, () => void>();

function getObserver(rootMargin: string): IntersectionObserver {
  let observer = observers.get(rootMargin);
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const cb = observedCallbacks.get(entry.target);
          if (cb) {
            cb();
            observer!.unobserve(entry.target);
            observedCallbacks.delete(entry.target);
          }
        });
      },
      { rootMargin, threshold: 0 },
    );
    observers.set(rootMargin, observer);
  }
  return observer;
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function useSharedInView(
  ref: React.RefObject<Element | null>,
  margin: string,
): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setInView(true);
      return;
    }
    const observer = getObserver(margin);
    observedCallbacks.set(el, () => setInView(true));
    observer.observe(el);
    return () => {
      observer.unobserve(el);
      observedCallbacks.delete(el);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return inView;
}

const EASE_OUT = "cubic-bezier(0, 0, 0.58, 1)"; // framer-motion "easeOut"

/* ── Reveal (single section fade-in) ── */

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({ children, className, delay = 0, y = 40 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useSharedInView(ref, "-80px");
  const style: CSSProperties = inView
    ? {
        opacity: 1,
        transform: "none",
        transition: `opacity 0.6s ${EASE_OUT} ${delay}s, transform 0.6s ${EASE_OUT} ${delay}s`,
      }
    : { opacity: 0, transform: `translateY(${y}px)` };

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
  const ref = useRef<HTMLDivElement>(null);
  const inView = useSharedInView(ref, "-50px");

  return (
    <div
      ref={ref}
      data-stagger=""
      data-in={inView ? "" : undefined}
      className={className}
      style={
        inView
          ? { opacity: 1, transition: `opacity 0.3s ${EASE_OUT}` }
          : { opacity: 0 }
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
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = ref.current;
    const container = el?.closest("[data-stagger]");
    if (!el || !container) {
      setVisible(true);
      return;
    }
    setIndex(
      Array.from(container.querySelectorAll("[data-stagger-item]")).indexOf(el),
    );
    if (container.hasAttribute("data-in") || prefersReducedMotion()) {
      setVisible(true);
      return;
    }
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
              opacity: 1,
              filter: "none",
              transform: "none",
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
  const ref = useRef<HTMLDivElement>(null);
  const inView = useSharedInView(ref, "-80px");
  const ease = "cubic-bezier(0.25, 0.46, 0.45, 0.94)";

  return (
    <div
      ref={ref}
      className={className}
      style={
        inView
          ? {
              clipPath: "inset(0 0 0% 0)",
              opacity: 1,
              transition: `clip-path 1s ${ease}, opacity 1s ${ease}`,
            }
          : { clipPath: "inset(0 0 100% 0)", opacity: 0 }
      }
    >
      {children}
    </div>
  );
}
