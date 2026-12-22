import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { existsSync } from "node:fs";
import path from "node:path";
import { Fragment, type ReactNode } from "react";
import type { Block, Inline, ListBlock } from "@/data/content-pages";
import { splitAlt } from "@/lib/alt-text";

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

export function SmartLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (isExternal(href)) {
    return (
      <a
        href={href}
        className={className}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noopener" }
          : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function Inlines({ nodes }: { nodes: Inline[] }) {
  return (
    <>
      {nodes.map((n, i) => {
        switch (n.t) {
          case "text":
            // A bare string: no key or wrapper needed, and none in the RSC payload.
            return n.v;
          case "code":
            return (
              <code key={i} className="cp-code">
                {n.v}
              </code>
            );
          case "b":
            return (
              <strong key={i} className="cp-b">
                <Inlines nodes={n.c} />
              </strong>
            );
          case "i":
            return (
              <em key={i}>
                <Inlines nodes={n.c} />
              </em>
            );
          case "a":
            return (
              <SmartLink key={i} href={n.href} className="cp-a">
                <Inlines nodes={n.c} />
              </SmartLink>
            );
        }
      })}
    </>
  );
}

function List({ list, nested = false }: { list: ListBlock; nested?: boolean }) {
  if (list.t === "ol") {
    return (
      <ol className={`${nested ? "mt-3" : "my-6"} space-y-3`}>
        {list.items.map((it, i) => (
          // Number drawn by CSS (::before from data-n) so it is not glued to
          // the item text in snippets and copy-paste; the <ol> already
          // conveys order. No wrapper elements: see .cp-oli in styles.css.
          <li key={i} data-n={i + 1} className="cp-oli">
            <Inlines nodes={it.c} />
            {it.children && <List list={it.children} nested />}
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className={`${nested ? "mt-3" : "my-6"} space-y-2.5`}>
      {list.items.map((it, i) => (
        <li key={i} className={nested ? "cp-uli cp-uli-n" : "cp-uli"}>
          <Inlines nodes={it.c} />
          {it.children && <List list={it.children} nested />}
        </li>
      ))}
    </ul>
  );
}

export function CtaButtons({
  links,
  dark = false,
}: {
  links: { label: string; href: string }[];
  dark?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {links.map((l, i) =>
        i === 0 ? (
          <SmartLink
            key={l.href + l.label}
            href={l.href}
            className="group inline-flex items-center gap-2 rounded-full bg-amber-base px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(217,119,6,0.7)] transition-all hover:-translate-y-0.5 hover:bg-amber-600"
          >
            {l.label.replace(/\s*→$/, "")}
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </SmartLink>
        ) : (
          <SmartLink
            key={l.href + l.label}
            href={l.href}
            className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors ${
              dark
                ? "border-white/20 text-white hover:border-amber-light hover:text-amber-light"
                : "border-slate-300 text-text-primary hover:border-amber-base hover:text-amber-700"
            }`}
          >
            {l.label.replace(/\s*→$/, "")}
          </SmartLink>
        ),
      )}
    </div>
  );
}

/**
 * AVIF copies written by scripts/content-images/avif.mjs (<base>-1280.avif,
 * <base>-1920.avif). Only offered when both files exist: a <source> whose file
 * is missing shows a broken image instead of falling back to the <img>.
 * Blocks only renders in server components, so the check runs at build/ISR
 * time and is cached per image.
 */
/** <base>-1280.webp (near-lossless, written next to the AVIF copies): the
 * <img> src for browsers without AVIF, under 100 KB instead of ~140 KB. */
const fallbackCache = new Map<string, boolean>();
function hasWebpFallback(src: string) {
  let ok = fallbackCache.get(src);
  if (ok === undefined) {
    ok =
      src.startsWith("/") &&
      src.endsWith(".webp") &&
      existsSync(
        path.join(
          /* turbopackIgnore: true */ process.cwd(),
          "public",
          src.replace(/\.webp$/, "-1280.webp"),
        ),
      );
    fallbackCache.set(src, ok);
  }
  return ok;
}

const avifCache = new Map<string, boolean>();
function hasAvif(src: string) {
  let ok = avifCache.get(src);
  if (ok === undefined) {
    const base = path.join(
      /* turbopackIgnore: true */ process.cwd(),
      "public",
      src.replace(/\.webp$/, ""),
    );
    ok =
      src.startsWith("/") &&
      src.endsWith(".webp") &&
      existsSync(`${base}-1280.avif`) &&
      existsSync(`${base}-1920.avif`);
    avifCache.set(src, ok);
  }
  return ok;
}

export function Figure({
  block,
  priority = false,
}: {
  block: Extract<Block, { t: "img" }>;
  priority?: boolean;
}) {
  const base = block.src.replace(/\.webp$/, "");
  const { alt, description } = splitAlt(block.alt);
  const sizes = "(min-width: 1024px) 1024px, 100vw";
  return (
    <figure className="group cp-fig">
      {/* Diagrams are served directly, not through next/image, whose lossy
          4:2:0 re-encode blurs fine colored text. Browsers with AVIF support
          get 4:4:4 AVIF copies at 1280/1920px (about a third of the bytes,
          same sharpness); others get the 1280px near-lossless WebP. The
          lossless 1920px WebP and 3840px master (often over 100 KB) are only
          offered when no AVIF/1280px copies exist, so every file a page
          references stays under 100 KB (Dec 2026 audit, BCT-03). No hover
          zoom either: scaling resamples the image and softens text. */}
      <picture>
        {hasAvif(block.src) && (
          <source
            type="image/avif"
            srcSet={`${base}-1280.avif 1280w, ${base}-1920.avif 1920w`}
            sizes={sizes}
          />
        )}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={
            hasWebpFallback(block.src)
              ? `${base}-1280.webp`
              : `${base}-1920.webp`
          }
          srcSet={
            hasAvif(block.src) && hasWebpFallback(block.src)
              ? undefined
              : `${hasWebpFallback(block.src) ? `${base}-1280.webp 1280w, ` : ""}${base}-1920.webp 1920w, ${block.src} 3840w`
          }
          sizes={
            hasAvif(block.src) && hasWebpFallback(block.src) ? undefined : sizes
          }
          alt={alt}
          width={block.w}
          height={block.h}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className="h-auto w-full"
        />
      </picture>
      {description && (
        <figcaption className="sr-only">{description}</figcaption>
      )}
    </figure>
  );
}

export function Blocks({
  blocks,
  slots,
}: {
  blocks: Block[];
  /** Live components for { t: "slot" } blocks, keyed by slot name. */
  slots?: Record<string, ReactNode>;
}) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h": {
            const Tag = (b.level <= 3 ? "h3" : "h4") as "h3" | "h4";
            return (
              <Tag
                key={i}
                id={b.id}
                className={b.level <= 3 ? "cp-h3" : "cp-h4"}
              >
                <Inlines nodes={b.c} />
              </Tag>
            );
          }
          case "p":
            return (
              <p key={i} className="cp-p">
                <Inlines nodes={b.c} />
              </p>
            );
          case "ul":
          case "ol":
            return <List key={i} list={b} />;
          case "table":
            return (
              <div key={i} className="cp-tbl">
                {/* Below md, tables with 5+ columns get more room so cells do not wrap into
                    very tall rows; the card scrolls sideways instead. */}
                <table
                  className={`w-full border-collapse text-left text-sm ${b.head.length > 4 ? "min-w-230 md:min-w-160" : "min-w-160"}`}
                >
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      {b.head.map((h, j) => (
                        <th key={j} scope="col" className="cp-th">
                          <Inlines nodes={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j} className="cp-tr">
                        {r.map((c, k) =>
                          k === 0 ? (
                            <th key={k} scope="row" className="cp-rh">
                              <Inlines nodes={c} />
                            </th>
                          ) : (
                            <td key={k} className="cp-td">
                              <Inlines nodes={c} />
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "code":
            return (
              <div
                key={i}
                className="my-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1220]"
              >
                {b.lang && (
                  <div className="border-b border-white/10 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-amber-light">
                    {b.lang}
                  </div>
                )}
                <pre className="overflow-x-auto p-5 text-[13px] leading-6 text-slate-200 [font-variant-ligatures:none]">
                  <code>{b.v}</code>
                </pre>
              </div>
            );
          case "quote":
            return (
              <aside
                key={i}
                className="my-8 rounded-2xl border border-amber-base/25 bg-gradient-to-br from-amber-50 to-white p-6 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
              >
                <Info
                  className="mb-3 h-5 w-5 text-amber-600"
                  aria-hidden="true"
                />
                <Blocks blocks={b.blocks} />
              </aside>
            );
          case "cta":
            return (
              <div
                key={i}
                className="my-8 flex flex-wrap items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <CtaButtons links={b.links} />
                {b.rest.length > 0 && (
                  <p className="text-sm text-text-secondary">
                    <Inlines nodes={b.rest} />
                  </p>
                )}
              </div>
            );
          case "img":
            return <Figure key={i} block={b} />;
          case "slot":
            return <Fragment key={i}>{slots?.[b.name] ?? null}</Fragment>;
        }
      })}
    </>
  );
}
