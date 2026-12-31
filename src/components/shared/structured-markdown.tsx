"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { MathText } from "@/components/math/math-text";
import { cn } from "@/lib/utils";

// Formulas come first, so * and ` inside them are not read as Markdown.
const INLINE =
  /((?<!\\)\$\$[\s\S]+?\$\$|(?<!\\)\$(?!\$)(?:\\.|[^$\\\n])+?\$|\[[^\]\n]+\]\([^)\s]+\)|\*\*[\s\S]+?\*\*|\*(?!\s)[^*\n]+\*|`[^`\n]+`)/g;

export function renderInlineRich(text: string): React.ReactNode[] {
  return text.split(INLINE).map((tok, i) => {
    if (i % 2 === 0 || tok.startsWith("$")) return tok ? <MathText key={i} text={tok} /> : null;
    if (tok.startsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-[#0B1B34]">
          {renderInlineRich(tok.slice(2, -2))}
        </strong>
      );
    }
    if (tok.startsWith("*")) {
      return (
        <em key={i} className="italic">
          {renderInlineRich(tok.slice(1, -1))}
        </em>
      );
    }
    if (tok.startsWith("`")) {
      return (
        <code
          key={i}
          className="rounded border border-[#E2E8F0] bg-[#F7F8FA] px-1.5 py-0.5 font-mono text-[0.86em] text-[#0B1B34]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    const [, label, href] = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(tok) ?? [];
    // Only pages of this site: a model must not be able to send students elsewhere.
    return /^\/(?![/\\])/.test(href ?? "") ? (
      <Link
        key={i}
        href={href}
        className="font-medium text-[#0B1B34] underline decoration-[#8F7448] underline-offset-2 hover:text-[#8F7448]"
      >
        {label}
      </Link>
    ) : (
      <React.Fragment key={i}>{label}</React.Fragment>
    );
  });
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="max-w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#0B1B34] text-xs text-[#FFFFFF]">
      <div className="flex items-center justify-between border-b border-white/15 px-4 py-1.5 text-[11px] text-[#CBD5E1]">
        <span>{language === "desmos" ? "Type this into Desmos" : language || "Code"}</span>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 hover:bg-white/10"
        >
          {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono whitespace-pre">{code}</pre>
    </div>
  );
}

type Block =
  | { type: "code"; code: string; language: string }
  | { type: "heading"; level: number; text: string }
  | { type: "rule" }
  | { type: "table"; rows: string[][] }
  | { type: "quote"; text: string }
  | { type: "list"; ordered: boolean; start: number; items: { text: string; depth: number }[] }
  | { type: "text"; text: string };

const BULLET = /^(\s*)[-*•]\s+(.*)$/;
const NUMBER = /^(\s*)(\d+)[.)]\s+(.*)$/;
const cells = (row: string) =>
  row.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());

/** Line by line, because models often leave out the blank line before a list or heading. */
function parseBlocks(content: string): Block[] {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  const flush = () => {
    if (paragraph.length > 0) blocks.push({ type: "text", text: paragraph.join("\n") });
    paragraph = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      flush();
      const code: string[] = [];
      const indent = line.length - line.trimStart().length;
      while (++i < lines.length && !lines[i].trim().startsWith("```")) {
        code.push(lines[i].slice(0, indent).trim() ? lines[i] : lines[i].slice(indent));
      }
      blocks.push({ type: "code", code: code.join("\n"), language: trimmed.slice(3).trim().toLowerCase() });
      continue;
    }
    // A display formula may span several lines.
    if (trimmed.startsWith("$$") && !trimmed.slice(2).includes("$$")) {
      flush();
      const formula = [trimmed];
      while (++i < lines.length) {
        formula.push(lines[i]);
        if (lines[i].includes("$$")) break;
      }
      blocks.push({ type: "text", text: formula.join("\n") });
      continue;
    }
    if (!trimmed) {
      flush();
      continue;
    }
    const heading = /^(#{1,6})\s+(.*)$/.exec(trimmed);
    if (heading) {
      flush();
      blocks.push({ type: "heading", level: heading[1].length, text: heading[2] });
      continue;
    }
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      flush();
      blocks.push({ type: "rule" });
      continue;
    }
    if (trimmed.includes("|") && /^\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?$/.test(lines[i + 1]?.trim() ?? "") && lines[i + 1].includes("|")) {
      flush();
      const rows = [cells(line)];
      i += 1;
      while (lines[i + 1]?.includes("|")) rows.push(cells(lines[++i]));
      blocks.push({ type: "table", rows });
      continue;
    }
    if (trimmed.startsWith(">")) {
      flush();
      const quote = [trimmed.replace(/^>\s?/, "")];
      while (lines[i + 1]?.trim().startsWith(">")) quote.push(lines[++i].trim().replace(/^>\s?/, ""));
      blocks.push({ type: "quote", text: quote.join("\n") });
      continue;
    }

    const bullet = BULLET.exec(line);
    const number = bullet ? null : NUMBER.exec(line);
    if (bullet || number) {
      flush();
      const depth = Math.min(2, Math.floor((bullet ?? number)![1].length / 2));
      const item = { text: bullet ? bullet[2] : number![3], depth };
      const last = blocks[blocks.length - 1];
      if (last?.type === "list" && (depth > 0 || last.ordered === Boolean(number))) {
        last.items.push(item);
      } else {
        blocks.push({
          type: "list",
          ordered: Boolean(number),
          start: number ? Number(number[2]) : 1,
          items: [item],
        });
      }
      continue;
    }
    // An indented line right after a list item continues that item.
    const last = blocks[blocks.length - 1];
    if (/^\s{2,}/.test(line) && last?.type === "list" && paragraph.length === 0) {
      last.items[last.items.length - 1].text += `\n${trimmed}`;
      continue;
    }
    paragraph.push(line.trimEnd());
  }
  flush();
  return blocks;
}

const HEADING_CLASS: Record<number, string> = {
  1: "pt-2 text-2xl font-bold text-[#0B1B34] sm:text-3xl",
  2: "pt-3 text-2xl font-semibold text-[#0B1B34]",
  3: "pt-3 text-xl font-semibold text-[#0B1B34]",
  4: "pt-2 text-base font-semibold text-[#0B1B34]",
};

export function StructuredMarkdown({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  const blocks = React.useMemo(() => parseBlocks(content), [content]);

  return (
    <article className={cn("space-y-4 text-[15px] leading-7 text-[#0A1220]", className)}>
      {blocks.map((block, key) => {
        switch (block.type) {
          case "code":
            return <CodeBlock key={key} code={block.code} language={block.language} />;
          case "rule":
            return <hr key={key} className="my-5 border-[#E2E8F0]" />;
          case "heading": {
            const level = Math.min(4, block.level);
            const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4";
            return (
              <Tag key={key} className={HEADING_CLASS[level]}>
                {renderInlineRich(block.text)}
              </Tag>
            );
          }
          case "table": {
            const [headers, ...rows] = block.rows;
            return (
              <div key={key} className="max-w-full overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] bg-[#F7F8FA]">
                      {headers.map((h, i) => (
                        <th key={i} className="px-3.5 py-2.5 font-semibold text-[#0B1B34]">
                          {renderInlineRich(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, ri) => (
                      <tr key={ri} className="border-b border-[#E2E8F0]/60 last:border-b-0">
                        {row.map((cell, ci) => (
                          <td key={ci} className="px-3.5 py-2 text-[#0A1220]">
                            {renderInlineRich(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
          case "quote":
            return (
              <blockquote
                key={key}
                className="rounded-r-xl border-l-4 border-[#8F7448] bg-[#EEF2F7]/60 px-4 py-3 text-sm leading-relaxed text-[#0B1B34]"
              >
                {renderInlineRich(block.text)}
              </blockquote>
            );
          case "list": {
            const Tag = block.ordered ? "ol" : "ul";
            return (
              <Tag
                key={key}
                start={block.ordered ? block.start : undefined}
                className={cn(
                  "space-y-1.5 pl-6 text-[#0A1220]",
                  block.ordered ? "list-decimal" : "list-disc",
                )}
              >
                {block.items.map((item, i) => (
                  <li
                    key={i}
                    className={cn(
                      item.depth === 1 && "ml-5 list-[circle]",
                      item.depth === 2 && "ml-10 list-[square]",
                    )}
                    style={item.depth > 0 && block.ordered ? { counterIncrement: "list-item 0" } : undefined}
                  >
                    {renderInlineRich(item.text)}
                  </li>
                ))}
              </Tag>
            );
          }
          default:
            return (
              <div key={key} className="text-[#0A1220]">
                {renderInlineRich(block.text)}
              </div>
            );
        }
      })}
    </article>
  );
}
