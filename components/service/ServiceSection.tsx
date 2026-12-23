"use client";

import { Fragment } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Blocks,
  ShieldCheck,
  LayoutGrid,
  Globe,
  Wallet,
  Image,
  Coins,
} from "lucide-react";

import type { ServiceBlock } from "@/data/services";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Blocks,
  ShieldCheck,
  LayoutGrid,
  Globe,
  Wallet,
  Image,
  Coins,
};

interface Props {
  section: {
    heading: string;
    content: string;
    bullets: string[];
    blocks?: ServiceBlock[];
  };
  index: number;
}

/** Inline markup used in service data: **bold**, `code` and [label](href). */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (/^\*\*[^*]+\*\*$/.test(part)) {
          return (
            <strong key={i} className="cp-b">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (/^`[^`]+`$/.test(part)) {
          return (
            <code key={i} className="cp-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            <Link
              key={i}
              href={href}
              className="font-semibold text-foreground underline decoration-amber-border underline-offset-2 hover:text-amber-base"
            >
              {label}
            </Link>
          ) : (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline decoration-amber-border underline-offset-2 hover:text-amber-base"
            >
              {label}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

function Block({ block }: { block: ServiceBlock }) {
  switch (block.kind) {
    case "p":
      return (
        <p className="text-sm text-silver-base leading-relaxed">
          <Inline text={block.text} />
        </p>
      );
    case "h3":
      return (
        <h3 className="pt-2 text-base font-semibold text-foreground">
          <Inline text={block.text} />
        </h3>
      );
    case "ul":
    case "ol": {
      const List = block.kind === "ul" ? "ul" : "ol";
      return (
        <List
          start={
            block.kind === "ol" && block.start && block.start > 1
              ? block.start
              : undefined
          }
          className={`space-y-2 pl-5 text-sm text-silver-base leading-relaxed ${
            block.kind === "ul" ? "list-disc" : "list-decimal"
          } marker:text-amber-base`}
        >
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "code":
      return (
        <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1220]">
          {block.language && (
            <div className="border-b border-white/10 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-amber-light">
              {block.language}
            </div>
          )}
          <pre
            className="overflow-x-auto p-5 text-[13px] leading-6 text-slate-200 [font-variant-ligatures:none]"
            tabIndex={0}
          >
            <code>{block.code}</code>
          </pre>
        </div>
      );
    case "table":
      return (
        <div className="cp-tbl !my-0" tabIndex={0}>
          <table
            className={`w-full border-collapse text-left text-sm ${block.columns.length > 4 ? "min-w-230 md:min-w-160" : "min-w-160"}`}
          >
            <thead>
              <tr className="bg-slate-900 text-white">
                {block.columns.map((c) => (
                  <th key={c} scope="col" className="cp-th">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="cp-tr">
                  {row.map((cell, c) =>
                    c === 0 ? (
                      <th key={c} scope="row" className="cp-rh">
                        <Inline text={cell} />
                      </th>
                    ) : (
                      <td key={c} className="cp-td">
                        <Inline text={cell} />
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default function ServiceSection({ section, index }: Props) {
  const reduce = useReducedMotion();
  const Icon = iconMap[section.heading.split(" ")[0]] || Blocks;
  const isEven = index % 2 === 0;
  const blocks = section.blocks ?? [];

  return (
    <motion.div
      initial={reduce ? {} : { opacity: 0, y: 16 }}
      whileInView={reduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min(index, 5) * 0.08 }}
      className={`group rounded-2xl border border-border bg-surface p-6 md:p-8 card hover:border-amber-border transition-colors`}
    >
      <div
        className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-6 items-start`}
      >
        {/* Icon block */}
        <div className="flex-shrink-0">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-amber-glow text-amber-base border border-amber-border">
            <Icon className="h-6 w-6" />
          </div>
        </div>

        {/* Content */}
        <div className="w-full min-w-0 flex-1">
          <h2 className="text-xl font-semibold">{section.heading}</h2>
          {blocks.length > 0 ? (
            <div className="mt-3 space-y-4">
              {blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>
          ) : (
            <p className="mt-2 text-sm text-silver-base leading-relaxed">
              {section.content}
            </p>
          )}
          {section.bullets.length > 0 && (
            <ul className="mt-4 space-y-2">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2 text-sm text-silver-base"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-base flex-shrink-0" />
                  {bullet}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
}
