"use client";

/**
 * Scroll reveal that never hides server-rendered content.
 *
 * The HTML always ships visible. Only after this code has run in the browser
 * does an element that starts below the fold switch to its hidden start state,
 * then fade in once it scrolls into view. Elements already on screen at mount
 * (and everything for reduced-motion users) are never hidden.
 *
 * Why (31 Dec 2026): reveals used to render `opacity:0` in the HTML and relied
 * on JavaScript to show the text. Each deploy deletes the previous build's JS
 * chunks, so when Google rendered HTML it had fetched before a deploy, the old
 * chunks returned 404, nothing faded in, and the page's text stayed invisible.
 * Search Console impressions dropped after every deploy.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

const observers = new Map<string, IntersectionObserver>();
const callbacks = new Map<Element, () => void>();

function getObserver(rootMargin: string): IntersectionObserver {
  let observer = observers.get(rootMargin);
  if (!observer) {
    const created = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const cb = callbacks.get(entry.target);
          if (!cb) continue;
          cb();
          created.unobserve(entry.target);
          callbacks.delete(entry.target);
        }
      },
      { rootMargin, threshold: 0 },
    );
    observers.set(rootMargin, created);
    observer = created;
  }
  return observer;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** True when any part of the element is inside the viewport right now. */
export function isOnScreen(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

/**
 * Returns a ref for the element and whether it is currently hidden. `hidden`
 * is false during server rendering and hydration, so the HTML is visible.
 */
export function useDeferredReveal<T extends Element>(
  rootMargin = "0px 0px -80px 0px",
) {
  const ref = useRef<T>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (prefersReducedMotion() || isOnScreen(el)) return;
    setHidden(true);
    const observer = getObserver(rootMargin);
    callbacks.set(el, () => setHidden(false));
    observer.observe(el);
    return () => {
      observer.unobserve(el);
      callbacks.delete(el);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, hidden] as const;
}

type Offset = { x?: number; y?: number; scale?: number };

/** Inline style for a reveal: the start state while hidden, else visible with a transition. */
export function revealStyle(
  hidden: boolean,
  { x = 0, y = 0, scale = 1 }: Offset,
  duration = 0.5,
  delay = 0,
): CSSProperties {
  if (hidden) {
    return {
      opacity: 0,
      transform: `translate(${x}px, ${y}px) scale(${scale})`,
    };
  }
  const ease = "cubic-bezier(0, 0, 0.58, 1)";
  return {
    transition: `opacity ${duration}s ${ease} ${delay}s, transform ${duration}s ${ease} ${delay}s`,
  };
}
