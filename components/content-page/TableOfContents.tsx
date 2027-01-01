"use client";

import { useEffect, useRef, useState } from "react";

type Item = { id: string; label: string };

export default function TableOfContents({
  items,
  fill = false,
}: {
  items: Item[];
  // fill: shrink to the space a flex-column parent leaves (the list scrolls
  // inside), so cards stacked under it in a sticky sidebar stay on screen.
  fill?: boolean;
}) {
  const [active, setActive] = useState(items[0]?.id);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  // Keep the active item in view. Scrolls the list only: scrollIntoView could
  // also move the page.
  useEffect(() => {
    const list = listRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!list || !link || list.scrollHeight <= list.clientHeight) return;
    const listBox = list.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    const offset =
      linkBox.top - listBox.top - (list.clientHeight - linkBox.height) / 2;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    list.scrollTo({
      top: list.scrollTop + offset,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [active]);

  return (
    <nav
      aria-label="On this page"
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${
        fill ? "flex min-h-0 flex-col" : ""
      }`}
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700">
        On this page
      </p>
      <ol
        ref={listRef}
        className={`mt-4 space-y-0.5 overflow-y-auto pr-1 ${
          fill ? "min-h-0 flex-1" : "max-h-[calc(100vh-15rem)]"
        }`}
      >
        {items.map((item, i) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`flex gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] leading-5 transition-colors ${
                  isActive
                    ? "bg-amber-base/10 font-semibold text-amber-800"
                    : "text-text-secondary hover:bg-slate-50 hover:text-text-primary"
                }`}
              >
                <span
                  className={`font-mono text-[11px] leading-5 ${isActive ? "text-amber-600" : "text-silver-mid"}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{item.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
