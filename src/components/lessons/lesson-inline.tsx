"use client";

import { MathText } from "@/components/math/math-text";
import { parseInline, type InlineNode } from "@/lib/lessons/markdown";

export function LessonInline({ text }: { text: string }) {
  return <Nodes nodes={parseInline(text)} />;
}

function Nodes({ nodes }: { nodes: InlineNode[] }) {
  return (
    <>
      {nodes.map((node, index) => {
        switch (node.type) {
          case "text":
            return <MathText key={index} text={node.text} />;
          case "code":
            return (
              <code
                key={index}
                className="rounded border border-[#CBD5E1] bg-[#F7F8FA] px-1.5 py-0.5 font-mono text-[0.86em] text-[#0B1B34]"
              >
                {node.text}
              </code>
            );
          case "bold":
            return (
              <strong key={index} className="font-semibold text-[#0B1B34]">
                <Nodes nodes={node.children} />
              </strong>
            );
          case "italic":
            return (
              <em key={index}>
                <Nodes nodes={node.children} />
              </em>
            );
        }
      })}
    </>
  );
}
