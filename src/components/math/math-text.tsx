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
  const regex = /((?<!\\)\$\$[\s\S]+?\$\$|(?<!\\)\$(?!\$)(?:\\.|[^$\\\n])+?\$)/g;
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

function withBreaks(value: string): React.ReactNode[] {
  return value.split("\n").map((line, i, all) => (
    <React.Fragment key={i}>
      {line}
      {i < all.length - 1 ? <br /> : null}
    </React.Fragment>
  ));
}

/** Bank texts mark an underlined sentence as <u>…</u> and a bold label as **…**. */
function formatInline(value: string): React.ReactNode[] {
  return value.split(/(<u>[\s\S]+?<\/u>|\*\*[^*\n]+\*\*)/).map((part, i) => {
    if (i % 2 === 0) return <React.Fragment key={i}>{withBreaks(part)}</React.Fragment>;
    return part.startsWith("<u>") ? (
      <u key={i} className="underline-offset-2">{withBreaks(part.slice(3, -4))}</u>
    ) : (
      <strong key={i}>{part.slice(2, -2)}</strong>
    );
  });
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
            {formatInline(seg.value.replaceAll("\\$", "$"))}
          </React.Fragment>
        );
      })}
    </span>
  );
}
