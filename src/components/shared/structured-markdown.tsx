"use client";

import * as React from "react";
import { MathText } from "@/components/math/math-text";
import { cn } from "@/lib/utils";

export function renderInlineRich(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("**") && tok.endsWith("**") && tok.length > 4) {
      return (
        <strong key={i} className="font-semibold text-[#0F213B]">
          <MathText text={tok.slice(2, -2)} />
        </strong>
      );
    }
    if (tok.startsWith("*") && tok.endsWith("*") && tok.length > 2) {
      return (
        <em key={i} className="italic">
          <MathText text={tok.slice(1, -1)} />
        </em>
      );
    }
    if (tok.startsWith("`") && tok.endsWith("`") && tok.length > 2) {
      return (
        <code
          key={i}
          className="rounded border border-[#E5DEC9] bg-[#F5F1E8] px-1.5 py-0.5 font-mono text-[0.86em] text-[#0F213B]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return <MathText key={i} text={tok} />;
  });
}

function isTableBlock(lines: string[]): boolean {
  if (lines.length < 2) return false;
  return lines[0].includes("|") && /^\|?[\s:-]+\|/.test(lines[1].trim());
}

export function StructuredMarkdown({
  content,
  className,
}: {
  content: string;
  className?: string;
}) {
  // Split fenced code blocks first so internal blank lines stay together
  const sections = content.split(/(```[\s\S]*?```)/g);

  return (
    <article className={cn("space-y-4 text-[15px] leading-7 text-[#141D2B]", className)}>
      {sections.map((sec, sIdx) => {
        if (sec.startsWith("```") && sec.endsWith("```")) {
          const code = sec.replace(/^```[a-zA-Z0-9_-]*\n?/, "").replace(/\n?```$/, "");
          return (
            <div key={`code-${sIdx}`} className="max-w-full overflow-x-auto rounded-xl border border-[#E5DEC9] bg-[#0F213B] p-4 text-xs text-[#FAF6EE]">
              <pre className="font-mono whitespace-pre">{code}</pre>
            </div>
          );
        }

        const blocks = sec.split(/\n{2,}/);
        return blocks.map((rawBlock, bIdx) => {
          const block = rawBlock.trim();
          if (!block) return null;
          const key = `${sIdx}-${bIdx}`;

          if (block === "---" || block === "***") {
            return <hr key={key} className="my-5 border-[#E5DEC9]" />;
          }

          if (block.startsWith("#### ")) {
            return (
              <h4 key={key} className="pt-2 text-base font-semibold text-[#0F213B]">
                {renderInlineRich(block.slice(5))}
              </h4>
            );
          }
          if (block.startsWith("### ")) {
            return (
              <h3 key={key} className="orbis-serif pt-3 text-xl font-semibold text-[#0F213B]">
                {renderInlineRich(block.slice(4))}
              </h3>
            );
          }
          if (block.startsWith("## ")) {
            return (
              <h2 key={key} className="orbis-serif pt-3 text-2xl font-semibold text-[#0F213B]">
                {renderInlineRich(block.slice(3))}
              </h2>
            );
          }
          if (block.startsWith("# ")) {
            return (
              <h1 key={key} className="orbis-serif pt-2 text-2xl font-bold text-[#0F213B] sm:text-3xl">
                {renderInlineRich(block.slice(2))}
              </h1>
            );
          }

          const lines = block.split("\n").map((l) => l.trimEnd());

          if (isTableBlock(lines)) {
            const parseCells = (row: string) =>
              row
                .replace(/^\|/, "")
                .replace(/\|$/, "")
                .split("|")
                .map((c) => c.trim());
            const headers = parseCells(lines[0]);
            const bodyRows = lines.slice(2).map(parseCells);
            return (
              <div key={key} className="max-w-full overflow-x-auto rounded-xl border border-[#E5DEC9] bg-white">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#E5DEC9] bg-[#F5F1E8]">
                      {headers.map((h, hi) => (
                        <th key={hi} className="px-3.5 py-2.5 font-semibold text-[#0F213B]">
                          {renderInlineRich(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {bodyRows.map((row, ri) => (
                      <tr key={ri} className="border-b border-[#E5DEC9]/60 last:border-b-0">
                        {row.map((cell, ci) => (
                          <td key={ci} className="px-3.5 py-2 text-[#141D2B]">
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

          if (lines.every((l) => l.trim().startsWith(">"))) {
            const quoteText = lines.map((l) => l.trim().replace(/^>\s?/, "")).join("\n");
            return (
              <blockquote
                key={key}
                className="rounded-r-xl border-l-4 border-[#B89352] bg-[#F6EFE0]/60 px-4 py-3 text-sm leading-relaxed text-[#0F213B]"
              >
                {renderInlineRich(quoteText)}
              </blockquote>
            );
          }

          if (lines.every((l) => /^[-*•]\s+/.test(l.trim()))) {
            return (
              <ul key={key} className="list-disc space-y-1.5 pl-6 text-[#141D2B]">
                {lines.map((l, li) => (
                  <li key={li}>{renderInlineRich(l.trim().replace(/^[-*•]\s+/, ""))}</li>
                ))}
              </ul>
            );
          }

          if (lines.every((l) => /^\d+\.\s+/.test(l.trim()))) {
            return (
              <ol key={key} className="list-decimal space-y-1.5 pl-6 text-[#141D2B]">
                {lines.map((l, li) => (
                  <li key={li}>{renderInlineRich(l.trim().replace(/^\d+\.\s+/, ""))}</li>
                ))}
              </ol>
            );
          }

          return (
            <p key={key} className="text-[#141D2B]">
              {renderInlineRich(block)}
            </p>
          );
        });
      })}
    </article>
  );
}
