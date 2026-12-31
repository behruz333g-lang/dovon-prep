import * as React from "react";
import { MathText } from "@/components/math/math-text";

const isRow = (line: string) => /^\s*\|.*\|\s*$/.test(line);
const isSeparator = (line: string) => /^[\s|:-]+$/.test(line) && line.includes("--");
const cells = (line: string) => line.trim().slice(1, -1).split("|").map((c) => c.trim());

/** Question text that may hold a data table written as "| a | b |" lines, header first. */
export function PassageText({ text }: { text: string }) {
  const parts: { table: boolean; lines: string[] }[] = [];
  for (const line of text.split("\n")) {
    const table = isRow(line);
    const last = parts[parts.length - 1];
    if (last && last.table === table) last.lines.push(line);
    else parts.push({ table, lines: [line] });
  }
  if (!parts.some((p) => p.table && p.lines.length > 1)) return <MathText text={text} />;

  return (
    <>
      {parts.map((part, i) => {
        if (!part.table) {
          const body = part.lines.join("\n").trim();
          return body ? <div key={i}><MathText text={body} /></div> : null;
        }
        const [head, ...rows] = part.lines.filter((l) => !isSeparator(l)).map(cells);
        return (
          <div key={i} className="my-3 overflow-x-auto whitespace-normal">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  {head.map((c, j) => (
                    <th key={j} scope="col" className="border border-[#CBD5E1] bg-[#EEF2F7] px-3 py-1.5 text-left font-semibold">
                      <MathText text={c} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, r) => (
                  <tr key={r}>
                    {row.map((c, j) => (
                      <td key={j} className="border border-[#CBD5E1] px-3 py-1.5 tabular-nums">
                        <MathText text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </>
  );
}
