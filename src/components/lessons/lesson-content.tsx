"use client";

import * as React from "react";
import { AlertTriangle, Compass, PencilLine, Scale } from "lucide-react";
import { LessonInline } from "@/components/lessons/lesson-inline";
import type { CalloutKind, LessonBlock } from "@/lib/lessons/markdown";
import { cn } from "@/lib/utils";

const CALLOUTS: Record<CalloutKind, { label: string; icon: typeof Scale; box: string; accent: string }> = {
  difference: { label: "Exact Difference", icon: Scale, box: "border-[#0B1B34] bg-[#EEF2F7]", accent: "text-[#0B1B34]" },
  trap: { label: "Exam Trap", icon: AlertTriangle, box: "border-[#B42318] bg-[#FEF3F2]", accent: "text-[#912018]" },
  example: { label: "Worked Example", icon: PencilLine, box: "border-[#8F7448] bg-white", accent: "text-[#735C36]" },
  tip: { label: "Strategy", icon: Compass, box: "border-[#15623B] bg-[#F0F9F4]", accent: "text-[#15623B]" },
};

export function LessonContent({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </>
  );
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "heading":
      return block.level === 2 ? (
        <h2
          id={block.id}
          className="orbis-serif scroll-mt-24 border-t border-[#E2E8F0] pt-8 text-2xl font-semibold text-[#0B1B34] first:border-t-0 first:pt-0"
        >
          <LessonInline text={block.text} />
        </h2>
      ) : (
        <h3 id={block.id} className="scroll-mt-24 pt-2 text-lg font-semibold text-[#0B1B34]">
          <LessonInline text={block.text} />
        </h3>
      );
    case "paragraph":
      return <div><LessonInline text={block.text} /></div>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List className={cn("space-y-2 pl-6", block.ordered ? "list-decimal" : "list-disc")}>
          {block.items.map((item, index) => (
            <li key={index} className="pl-1">
              <LessonInline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div className="max-w-full overflow-x-auto rounded-xl border border-[#CBD5E1] bg-white" tabIndex={0}>
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm leading-6">
            <thead>
              <tr className="bg-[#0B1B34] text-white">
                {block.headers.map((header, index) => (
                  <th key={index} scope="col" className="px-4 py-2.5 align-bottom font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-t border-[#E2E8F0] even:bg-[#F7F8FA]">
                  {row.map((cell, index) => (
                    <td key={index} className="px-4 py-2.5 align-top">
                      <LessonInline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout": {
      const style = CALLOUTS[block.kind];
      const Icon = style.icon;
      return (
        <aside className={cn("space-y-3 rounded-r-xl border-l-4 px-5 py-4 text-[15px] leading-7 shadow-xs", style.box)}>
          <div>
            <p className={cn("flex items-center gap-2 text-xs font-semibold tracking-wider uppercase", style.accent)}>
              <Icon className="size-4 shrink-0" />
              {style.label}
            </p>
            {block.title && <p className="mt-1 font-semibold text-[#0B1B34]"><LessonInline text={block.title} /></p>}
          </div>
          <LessonContent blocks={block.blocks} />
        </aside>
      );
    }
  }
}
