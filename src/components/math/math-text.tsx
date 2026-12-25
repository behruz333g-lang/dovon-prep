"use client";

import "katex/dist/katex.min.css";
import * as React from "react";
import { BlockMath, InlineMath } from "react-katex";

interface Segment {
  type: "text" | "inline" | "block";
  value: string;
}

function parseMathSegments(input: string): Segment[] {
  const segments: Segment[] = [];
  // Match $$...$$ first, then $...$ (avoiding escaped \$)
  const regex = /(\$\$[\s\S]+?\$\$|\$(?!\$)(?:\\.|[^$\\\n])+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: "text", value: input.slice(lastIndex, match.index) });
    }
    const token = match[0];
    if (token.startsWith("$$") && token.endsWith("$$")) {
      segments.push({ type: "block", value: token.slice(2, -2).trim() });
    } else {
      segments.push({ type: "inline", value: token.slice(1, -1).trim() });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ type: "text", value: input.slice(lastIndex) });
  }
  return segments;
}

export function MathText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const segments = React.useMemo(() => parseMathSegments(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === "block") {
          return (
            <span key={idx} className="my-2 block overflow-x-auto">
              <BlockMath math={seg.value} errorColor="#b91c1c" />
            </span>
          );
        }
        if (seg.type === "inline") {
          return (
            <InlineMath key={idx} math={seg.value} errorColor="#b91c1c" />
          );
        }
        return (
          <React.Fragment key={idx}>
            {seg.value.split("\n").map((line, lineIdx, arr) => (
              <React.Fragment key={lineIdx}>
                {line}
                {lineIdx < arr.length - 1 ? <br /> : null}
              </React.Fragment>
            ))}
          </React.Fragment>
        );
      })}
    </span>
  );
}
