"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/** Minimal editorial table of contents: a hairline rail with the active entry marked. */
export default function BlogToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id);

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
      { rootMargin: "-15% 0px -70% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="In this article">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-stone-500">
        In this article
      </p>
      <ol className="mt-4 max-h-[calc(100vh-12rem)] space-y-0.5 overflow-y-auto border-l border-stone-300">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`-ml-px block border-l-2 py-1.5 pl-4 text-[13px] leading-5 transition-colors ${
                  isActive
                    ? "border-amber-600 font-semibold text-stone-900"
                    : "border-transparent text-stone-500 hover:border-stone-400 hover:text-stone-800"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
