/**
 * Parser for lesson text. Used by the reader and by scripts/seed_deep_curriculum.ts, so the
 * seed check sees exactly what students will see. Keep it free of "@/" imports for that reason.
 *
 * Supported: ## / ### headings, paragraphs, -, 1. lists, | tables |, and callouts:
 *   :::difference Title   (also: trap, example, tip)
 *   ...any of the blocks above...
 *   :::
 */
export type CalloutKind = "difference" | "trap" | "example" | "tip";

export type LessonBlock =
  | { type: "heading"; level: 2 | 3; text: string; id: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "callout"; kind: CalloutKind; title: string; blocks: LessonBlock[] };

const CALLOUT_START = /^:::(difference|trap|example|tip)(?:\s+(.*))?$/;
const TABLE_RULE = /^\|(?:\s*:?-+:?\s*\|)+$/;
const LIST_ITEM = /^(-|\d+\.)\s+(.*)$/;

export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function cells(row: string): string[] {
  return row
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function startsBlock(line: string): boolean {
  return /^#{2,3} /.test(line) || line.startsWith("|") || line.startsWith(":::") || LIST_ITEM.test(line);
}

export function parseLesson(markdown: string): LessonBlock[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n").map((line) => line.trim());
  const blocks: LessonBlock[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line) {
      i += 1;
      continue;
    }

    const callout = CALLOUT_START.exec(line);
    if (callout) {
      const end = lines.indexOf(":::", i + 1);
      const stop = end === -1 ? lines.length : end;
      blocks.push({
        type: "callout",
        kind: callout[1] as CalloutKind,
        title: callout[2]?.trim() ?? "",
        blocks: parseLesson(lines.slice(i + 1, stop).join("\n")),
      });
      i = stop + 1;
      continue;
    }

    const heading = /^(#{2,3}) (.*)$/.exec(line);
    if (heading) {
      blocks.push({
        type: "heading",
        level: heading[1].length === 2 ? 2 : 3,
        text: heading[2],
        id: headingId(heading[2]),
      });
      i += 1;
      continue;
    }

    if (line.startsWith("|") && TABLE_RULE.test(lines[i + 1] ?? "")) {
      const rows: string[][] = [];
      let j = i + 2;
      while (lines[j]?.startsWith("|")) {
        rows.push(cells(lines[j]));
        j += 1;
      }
      blocks.push({ type: "table", headers: cells(line), rows });
      i = j;
      continue;
    }

    const first = LIST_ITEM.exec(line);
    if (first) {
      const ordered = first[1] !== "-";
      const items: string[] = [];
      while (i < lines.length) {
        const item = LIST_ITEM.exec(lines[i]);
        if (!item || (item[1] !== "-") !== ordered) break;
        items.push(item[2]);
        i += 1;
      }
      blocks.push({ type: "list", ordered, items });
      continue;
    }

    const text = [line];
    i += 1;
    while (i < lines.length && lines[i] && !startsBlock(lines[i])) {
      text.push(lines[i]);
      i += 1;
    }
    blocks.push({ type: "paragraph", text: text.join(" ") });
  }

  return blocks;
}

export type InlineNode =
  | { type: "text"; text: string }
  | { type: "code"; text: string }
  | { type: "bold" | "italic"; children: InlineNode[] };

// Bold and italic may hold one another once: *She said that it **was** true.*
const INLINE = /`([^`]+)`|\*\*((?:[^*]|\*[^*]+\*)+)\*\*|\*((?:[^*]|\*\*[^*]+\*\*)+)\*/g;

/** Splits emphasis and code. Text nodes may still contain $...$ math. */
export function parseInline(source: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let last = 0;
  for (const match of source.matchAll(INLINE)) {
    if (match.index > last) nodes.push({ type: "text", text: source.slice(last, match.index) });
    if (match[1] !== undefined) nodes.push({ type: "code", text: match[1] });
    else if (match[2] !== undefined) nodes.push({ type: "bold", children: parseInline(match[2]) });
    else nodes.push({ type: "italic", children: parseInline(match[3]) });
    last = match.index + match[0].length;
  }
  if (last < source.length) nodes.push({ type: "text", text: source.slice(last) });
  return nodes;
}
