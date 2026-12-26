import fs from "node:fs";
import katex from "../node_modules/katex/dist/katex.mjs";
import * as pdfjsLib from "../node_modules/pdfjs-dist/legacy/build/pdf.mjs";

const PART1_PDF =
  "C:/Users/lenovo/.gemini/antigravity/brain/0be33cd6-9f93-4198-b44f-3849b2749a2d/.user_uploaded/media_1798271621662_e870ff1c.pdf";
const PART2_PDF =
  "C:/Users/lenovo/.gemini/antigravity/brain/0be33cd6-9f93-4198-b44f-3849b2749a2d/.user_uploaded/media_1798271621665_c046e8c4.pdf";
const EXISTING_MATH_DUMP =
  "C:/Users/lenovo/.gemini/antigravity/brain/0be33cd6-9f93-4198-b44f-3849b2749a2d/.system_generated/steps/1524/output.txt";

const TOPICS = [
  // Part 1
  { book: "Part I", id: 1, name: "Expressions", qStart: 5, qEnd: 15, keyPages: [16], domain: "Advanced Math", defaultSkill: "Equivalent expressions" },
  { book: "Part I", id: 2, name: "Linear Equations", qStart: 19, qEnd: 36, keyPages: [37], domain: "Algebra", defaultSkill: "Linear equations in one variable" },
  { book: "Part I", id: 3, name: "Linear System of Equations", qStart: 40, qEnd: 56, keyPages: [57], domain: "Algebra", defaultSkill: "Systems of two linear equations" },
  { book: "Part I", id: 4, name: "Linear Functions", qStart: 61, qEnd: 93, keyPages: [94, 95], domain: "Algebra", defaultSkill: "Linear functions" },
  { book: "Part I", id: 5, name: "Linear Inequalities", qStart: 98, qEnd: 113, keyPages: [114], domain: "Algebra", defaultSkill: "Linear inequalities" },
  { book: "Part I", id: 6, name: "Polynomials", qStart: 117, qEnd: 132, keyPages: [133], domain: "Advanced Math", defaultSkill: "Equivalent expressions" },
  { book: "Part I", id: 7, name: "Exponents & Radicals", qStart: 136, qEnd: 144, keyPages: [145], domain: "Advanced Math", defaultSkill: "Equivalent expressions" },
  { book: "Part I", id: 8, name: "Functions & Function Notation", qStart: 149, qEnd: 172, keyPages: [173], domain: "Advanced Math", defaultSkill: "Nonlinear functions" },
  { book: "Part I", id: 9, name: "Exponential Functions", qStart: 178, qEnd: 207, keyPages: [208, 209], domain: "Advanced Math", defaultSkill: "Nonlinear functions" },
  { book: "Part I", id: 10, name: "Quadratics", qStart: 215, qEnd: 255, keyPages: [256, 257], domain: "Advanced Math", defaultSkill: "Nonlinear equations" },
  { book: "Part I", id: 11, name: "Percent; Ratio & Proportion", qStart: 260, qEnd: 276, keyPages: [277], domain: "Problem-Solving and Data Analysis", defaultSkill: "Percentages" },
  // Part 2
  { book: "Part II", id: 12, name: "Unit Conversion", qStart: 8, qEnd: 23, keyPages: [24], domain: "Problem-Solving and Data Analysis", defaultSkill: "Ratios, rates, proportional relationships, and units" },
  { book: "Part II", id: 13, name: "Probability", qStart: 31, qEnd: 59, keyPages: [60], domain: "Problem-Solving and Data Analysis", defaultSkill: "Probability" },
  { book: "Part II", id: 14, name: "Mean, Median, Mode, Range", qStart: 71, qEnd: 115, keyPages: [116, 117], domain: "Problem-Solving and Data Analysis", defaultSkill: "One-variable data" },
  { book: "Part II", id: 15, name: "Scatterplots", qStart: 122, qEnd: 145, keyPages: [146], domain: "Problem-Solving and Data Analysis", defaultSkill: "Two-variable data" },
  { book: "Part II", id: 16, name: "Research and Margin of Error", qStart: 154, qEnd: 190, keyPages: [191], domain: "Problem-Solving and Data Analysis", defaultSkill: "Inference from sample statistics" },
  { book: "Part II", id: 17, name: "Lines & Angles", qStart: 197, qEnd: 212, keyPages: [213], domain: "Geometry and Trigonometry", defaultSkill: "Lines, angles, and triangles" },
  { book: "Part II", id: 18, name: "Triangles", qStart: 221, qEnd: 260, keyPages: [261, 262], domain: "Geometry and Trigonometry", defaultSkill: "Lines, angles, and triangles" },
  { book: "Part II", id: 19, name: "Trigonometry", qStart: 266, qEnd: 288, keyPages: [289], domain: "Geometry and Trigonometry", defaultSkill: "Right triangles and trigonometry" },
  { book: "Part II", id: 20, name: "Circles", qStart: 301, qEnd: 329, keyPages: [330, 331], domain: "Geometry and Trigonometry", defaultSkill: "Circles" },
  { book: "Part II", id: 21, name: "Areas & Volumes", qStart: 341, qEnd: 398, keyPages: [399, 400, 401], domain: "Geometry and Trigonometry", defaultSkill: "Area and volume" },
];

function loadExistingMathFingerprints() {
  const fps = new Set();
  if (!fs.existsSync(EXISTING_MATH_DUMP)) return fps;
  const wrapper = JSON.parse(fs.readFileSync(EXISTING_MATH_DUMP, "utf8"));
  const raw = wrapper.result || "";
  const start = raw.indexOf("<untrusted-data-");
  const jsonStart = raw.indexOf("[", start);
  const jsonEnd = raw.lastIndexOf("]");
  if (jsonStart !== -1 && jsonEnd !== -1) {
    const arr = JSON.parse(raw.slice(jsonStart, jsonEnd + 1));
    for (const row of arr) {
      fps.add(normalizeFingerprint(row.q));
    }
  }
  return fps;
}

function normalizeFingerprint(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/\$+/g, "")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/\\[a-z]+/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function cleanUnicodeSymbols(s) {
  return s
    .replace(/𝜋/g, "pi")
    .replace(/−/g, "-")
    .replace(/–/g, "-")
    .replace(/—/g, "-")
    .replace(/’/g, "'")
    .replace(/‘/g, "'")
    .replace(/“/g, '"')
    .replace(/”/g, '"')
    .replace(/×/g, " * ")
    .replace(/÷/g, " / ")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/≠/g, "!=")
    .replace(/π/g, "pi")
    .replace(/∞/g, "infinity")
    .replace(/⋅/g, "*")
    .replace(/·/g, "*")
    .replace(/[°∘]/g, "__DEG__")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/\u00a0/g, " ");
}

async function parseKeyPages(doc, keyPages) {
  const answers = new Map();
  for (const p of keyPages) {
    if (p > doc.numPages) continue;
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    const fullText = tc.items.map((i) => i.str).join(" ");
    if (p === 401 && !fullText.includes("Javoblar") && !fullText.includes("212")) {
      continue;
    }

    const items = tc.items
      .filter((i) => i.str.trim())
      .map((i) => ({
        x: i.transform[4],
        y: i.transform[5],
        s: i.str.trim(),
      }))
      .filter((it) => it.y < 775 && it.y > 48);

    // Build rows by y to filter out header banners cleanly
    const rawRows = [];
    for (const it of [...items].sort((a, b) => b.y - a.y || a.x - b.x)) {
      const last = rawRows[rawRows.length - 1];
      if (last && Math.abs(last.y - it.y) <= 4) last.items.push(it);
      else rawRows.push({ y: it.y, items: [it] });
    }
    const filteredItems = [];
    for (const r of rawRows) {
      const txt = r.items.map((i) => i.s).join(" ").replace(/\s+/g, " ");
      const compact = txt.replace(/\s+/g, "");
      if (
        txt.includes("Javoblar kaliti") ||
        txt.includes("# Javob") ||
        /savollar/i.test(compact) ||
        /^\d+\.\s+[A-Z][a-z]{3,}/.test(txt)
      ) {
        continue;
      }
      filteredItems.push(...r.items);
    }

    // Question number anchors are `1`, `1.`, `2`, `2.` etc. NOT preceded by `[` or `-` within 25pt on same y
    const qAnchors = filteredItems
      .filter((it) => {
        if (!/^\d{1,3}\.?$/.test(it.s)) return false;
        const n = Number(it.s.replace(".", ""));
        if (n < 1 || n > 230) return false;
        const hasBracketNearby = filteredItems.some(
          (o) =>
            o !== it &&
            Math.abs(o.y - it.y) <= 4 &&
            o.x >= it.x - 30 &&
            o.x <= it.x + 25 &&
            (o.s.includes("[") || o.s.includes("]") || o.s.includes("−") || o.s.includes("-")),
        );
        return !hasBracketNearby;
      })
      .map((it) => it.x)
      .sort((a, b) => a - b);

    // Cluster `#` columns (always separated by >= 100pt horizontally)
    const bands = [];
    for (const x of qAnchors) {
      if (bands.length === 0 || x - bands[bands.length - 1].center > 100) {
        bands.push({ center: x, count: 1 });
      } else {
        bands[bands.length - 1].count++;
      }
    }
    const validBands = bands.filter((b) => b.count >= 3).map((b) => b.center);
    if (validBands.length === 0) continue;

    for (let b = 0; b < validBands.length; b++) {
      const xMin = validBands[b] - 16;
      const xMax = b + 1 < validBands.length ? validBands[b + 1] - 16 : 600;
      const colItems = filteredItems.filter((it) => it.x >= xMin && it.x < xMax);
      colItems.sort((a, b) => b.y - a.y || a.x - b.x);

      const rows = [];
      for (const it of colItems) {
        const last = rows[rows.length - 1];
        if (last && Math.abs(last.y - it.y) <= 5.5) {
          last.items.push(it);
        } else {
          rows.push({ y: it.y, items: [it] });
        }
      }
      for (const r of rows) {
        r.items.sort((a, b) => a.x - b.x);
        const line = r.items.map((i) => i.s).join(" ").replace(/\s+/g, " ").trim();
        const m = line.match(/^(\d{1,3})\.?\s+(.+)$/);
        if (m) {
          answers.set(Number(m[1]), m[2].trim());
        }
      }
    }
  }
  return answers;
}

async function extractPageGeometry(page) {
  const ops = await page.getOperatorList();
  const OPS = pdfjsLib.OPS;
  let hasImage = false;
  const diagLines = [];
  const curves = [];
  const hLines = [];

  const ctmStack = [[1, 0, 0, 1, 0, 0]];
  const mul = (m1, m2) => [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ];
  const applyPt = (ctm, x, y) => [
    ctm[0] * x + ctm[2] * y + ctm[4],
    ctm[1] * x + ctm[3] * y + ctm[5],
  ];

  for (let i = 0; i < ops.fnArray.length; i++) {
    const fn = ops.fnArray[i];
    const args = ops.argsArray[i];
    if (fn === OPS.save) {
      ctmStack.push([...ctmStack[ctmStack.length - 1]]);
    } else if (fn === OPS.restore) {
      if (ctmStack.length > 1) ctmStack.pop();
    } else if (fn === OPS.transform) {
      ctmStack[ctmStack.length - 1] = mul(ctmStack[ctmStack.length - 1], args);
    } else if (
      fn === OPS.paintImageXObject ||
      fn === OPS.paintInlineImageXObject ||
      fn === OPS.paintImageMaskXObject
    ) {
      const y = ctmStack[ctmStack.length - 1][5];
      if (y < 780 && y > 40) hasImage = true;
    } else if (fn === OPS.constructPath) {
      const ctm = ctmStack[ctmStack.length - 1];
      const pathOps = args[1];
      if (Array.isArray(pathOps) && pathOps[0] && typeof pathOps[0] === "object") {
        const arr = pathOps[0];
        let idx = 0;
        let cx = 0,
          cy = 0;
        while (idx < arr.length) {
          const cmd = arr[idx++];
          if (cmd === 0 && idx + 1 < arr.length) {
            [cx, cy] = applyPt(ctm, arr[idx], arr[idx + 1]);
            idx += 2;
          } else if (cmd === 1 && idx + 1 < arr.length) {
            const [px, py] = applyPt(ctm, arr[idx], arr[idx + 1]);
            const dx = Math.abs(px - cx);
            const dy = Math.abs(py - cy);
            const midY = (cy + py) / 2;
            const midX = (cx + px) / 2;
            if (midY > 45 && midY < 780) {
              if (dx > 5 && dy > 5) {
                diagLines.push({ x1: cx, y1: cy, x2: px, y2: py, midX, midY });
              } else if (dy <= 1.5 && dx >= 3 && dx <= 160) {
                hLines.push({ x1: Math.min(cx, px), x2: Math.max(cx, px), y: midY });
              }
            }
            cx = px;
            cy = py;
            idx += 2;
          } else if (cmd === 2 && idx + 5 < arr.length) {
            const [px, py] = applyPt(ctm, arr[idx + 4], arr[idx + 5]);
            if (py > 45 && py < 780 && (Math.abs(px - cx) > 6 || Math.abs(py - cy) > 6)) {
              curves.push({ x: (cx + px) / 2, y: (cy + py) / 2 });
            }
            cx = px;
            cy = py;
            idx += 6;
          } else if (cmd === 3 && idx + 3 < arr.length) {
            const [px, py] = applyPt(ctm, arr[idx + 2], arr[idx + 3]);
            if (py > 45 && py < 780) curves.push({ x: px, y: py });
            cx = px;
            cy = py;
            idx += 4;
          } else if (cmd === 4) {
            // closePath
          } else if (cmd === 5 && idx + 3 < arr.length) {
            const [rx1, ry1] = applyPt(ctm, arr[idx], arr[idx + 1]);
            const [rx2, ry2] = applyPt(ctm, arr[idx] + arr[idx + 2], arr[idx + 1] + arr[idx + 3]);
            const rh = Math.abs(ry2 - ry1);
            const rw = Math.abs(rx2 - rx1);
            const midY = (ry1 + ry2) / 2;
            if (midY > 45 && midY < 780 && rh <= 2.5 && rw >= 3 && rw <= 160) {
              hLines.push({ x1: Math.min(rx1, rx2), x2: Math.max(rx1, rx2), y: midY });
            }
            idx += 4;
          } else {
            break;
          }
        }
      }
    }
  }
  return { hasImage, diagLines, curves, hLines };
}

/**
 * Reconstruct clean mathematical lines from positioned tokens in ONE zone (either prompt OR a single option box).
 */
function reconstructTokenZone(tokens, hLines = []) {
  if (tokens.length === 0) return "";
  const sortedY = [...tokens].sort((a, b) => b.y - a.y || a.x - b.x);

  // Build initial fine rows to detect superscripts attached to a baseline token on the left
  const rows2 = [];
  for (const tk of sortedY) {
    const last = rows2[rows2.length - 1];
    if (last && Math.abs(last.y - tk.y) <= 1.6) {
      last.items.push(tk);
    } else {
      rows2.push({ y: tk.y, items: [tk] });
    }
  }
  for (const r of rows2) r.items.sort((a, b) => a.x - b.x);

  // Mark any token that is clearly a superscript of a left-neighbor baseline token on a lower y (`dy` +2.2..+6.5, right beside it)
  const STOPWORDS = new Set(["to", "if", "of", "in", "on", "at", "by", "as", "is", "or", "an", "and", "the", "for", "with"]);
  const isSuperscriptToken = new Set();
  for (const tk of sortedY) {
    const trimmed = tk.s.trim();
    if (trimmed.length > 5 || !/^[0-9a-zA-Z+\-−/()°∘]+$/.test(trimmed)) continue;
    const baseNeighbor = sortedY.find(
      (b) => {
        const bs = b.s.trim();
        if (b === tk || b.h < 8.5 || STOPWORDS.has(bs.toLowerCase())) return false;
        const bw = Math.max(b.w || 6, bs.length * 5.8);
        return (
          tk.h <= b.h - 0.4 &&
          tk.y - b.y >= 2.2 &&
          tk.y - b.y <= 6.2 &&
          tk.x >= b.x + bw - 4 &&
          tk.x <= b.x + bw + 6 &&
          /[a-zA-Z0-9)]$/.test(bs)
        );
      },
    );
    if (baseNeighbor) {
      isSuperscriptToken.add(tk);
    }
  }

  const isProseRow = (r) => {
    const str = r.items.map((i) => i.s).join(" ");
    const words = str.match(/[a-z]{3,}/g) || [];
    return words.length >= 2 || (words.length >= 1 && str.includes(" ") && str.length > 16);
  };

  const used = new Set();
  const syntheticTokens = [];

  for (let i = 0; i < rows2.length; i++) {
    const rTop = rows2[i];
    if (isProseRow(rTop)) continue;
    for (let j = i + 1; j < rows2.length; j++) {
      const rBot = rows2[j];
      const dy = rTop.y - rBot.y;
      if (dy > 15.0) break;
      if (dy < 5.0) continue;
      if (isProseRow(rBot)) continue;

      const clusterRow = (r) => {
        const cls = [];
        for (const tk of r.items) {
          if (used.has(tk) || isSuperscriptToken.has(tk)) continue;
          const s = tk.s.trim();
          if (!s || /^[ABCD]\)$/.test(s) || /^[=+\-−,.;:?]$/.test(s)) continue;
          const last = cls[cls.length - 1];
          const prevEnd = last ? last.x2 : -999;
          if (last && tk.x - prevEnd <= 9) {
            last.items.push(tk);
            last.x2 = Math.max(last.x2, tk.x + Math.max(tk.w || 4, s.length * 4));
          } else {
            cls.push({ items: [tk], x1: tk.x, x2: tk.x + Math.max(tk.w || 4, s.length * 4), y: tk.y });
          }
        }
        return cls;
      };

      const topCls = clusterRow(rTop);
      const botCls = clusterRow(rBot);
      for (const tc of topCls) {
        const topText = tc.items.map((x) => x.s).join("").trim();
        if (!topText || topText.length > 22) continue;
        if (/^[ABCD]\)/.test(topText) || /\b(the|and|for|with|what|which)\b/i.test(topText)) continue;
        const tMid = (tc.x1 + tc.x2) / 2;

        const match = botCls.find((bc) => {
          const bText = bc.items.map((x) => x.s).join("").trim();
          if (!bText || bText.length > 22) return false;
          if (/^[ABCD]\)/.test(bText) || /\b(the|and|for|with|what|which)\b/i.test(bText)) return false;
          const bMid = (bc.x1 + bc.x2) / 2;
          const overlap = Math.min(tc.x2, bc.x2) - Math.max(tc.x1, bc.x1);
          return Math.abs(tMid - bMid) <= 12 || overlap > 0;
        });

        if (match) {
          const botText = match.items.map((x) => x.s).join("").trim();
          const mathLike = (s) => /^[\d\sa-zA-Zπ𝜋()+\-−.*^/]+$/.test(s) && !/^[a-z]{4,}$/i.test(s);
          if (!mathLike(topText) || !mathLike(botText)) continue;

          // CRITICAL: Only pair as a vertical fraction if an ACTUAL drawn fraction bar (`hLine`) sits between numerator and denominator!
          const fx1 = Math.min(tc.x1, match.x1) - 5;
          const fx2 = Math.max(tc.x2, match.x2) + 5;
          const hasBar = hLines.some(
            (bar) => bar.y >= match.y + 1.0 && bar.y <= tc.y - 1.0 && bar.x1 <= fx2 && bar.x2 >= fx1,
          );
          if (!hasBar) continue;

          for (const tk of tc.items) used.add(tk);
          for (const tk of match.items) used.add(tk);
          syntheticTokens.push({
            x: Math.min(tc.x1, match.x1),
            y: (tc.y + match.y) / 2,
            w: Math.max(tc.x2, match.x2) - Math.min(tc.x1, match.x1),
            h: 10,
            f: "FRAC",
            s: `((${topText})/(${botText}))`,
            isFrac: true,
          });
        }
      }
    }
  }

  const finalTokens = [...tokens.filter((t) => !used.has(t)), ...syntheticTokens];
  finalTokens.sort((a, b) => b.y - a.y || a.x - b.x);

  const lines = [];
  for (const tk of finalTokens) {
    const last = lines[lines.length - 1];
    // Cluster baseline within 5.4pt ONLY if tk is superscript/subscript/fraction or close to line baseline
    if (last && Math.abs(last.baseY - tk.y) <= 5.4) {
      last.items.push(tk);
    } else {
      lines.push({ baseY: tk.y, items: [tk] });
    }
  }

  const lineStrings = [];
  for (const ln of lines) {
    ln.items.sort((a, b) => a.x - b.x);
    const bigY = ln.items.filter((i) => !i.isFrac && i.h >= 8.5 && !isSuperscriptToken.has(i)).map((i) => i.y);
    const refY = bigY.length > 0 ? bigY.reduce((a, b) => a + b, 0) / bigY.length : ln.baseY;

    let out = "";
    let prevTk = null;
    let prevEnd = null;

    for (const tk of ln.items) {
      const str = tk.s;
      const dy = tk.y - refY;
      const isSup = isSuperscriptToken.has(tk);
      const isSub = !isSup && !tk.isFrac && dy <= -2.2 && tk.h <= 8.5 && /^[0-9a-zA-Z]+$/.test(str.trim()) && str.trim().length <= 3 && out.length > 0 && !/\b(to|if|of|in|on|at|by|is|or|the|and|for)\s*$/i.test(out);

      if (isSup) {
        const cleanSup = cleanUnicodeSymbols(str.trim());
        if (cleanSup === "__DEG__") {
          out += "__DEG__";
        } else if (out.endsWith("}")) {
          const lastBrace = out.lastIndexOf("^{");
          if (lastBrace !== -1 && lastBrace >= out.length - 10) {
            out = out.slice(0, -1) + cleanSup + "}";
          } else {
            out += cleanSup.length > 1 ? `^{${cleanSup}}` : `^${cleanSup}`;
          }
        } else if (/\^[a-zA-Z0-9]$/.test(out)) {
          const baseExp = out.slice(-1);
          out = out.slice(0, -1) + `{${baseExp}${cleanSup}}`;
        } else {
          out += cleanSup.length > 1 ? `^{${cleanSup}}` : `^${cleanSup}`;
        }
      } else if (isSub) {
        out += `_{${str.trim()}}`;
      } else {
        const gap = prevEnd !== null ? tk.x - prevEnd : 0;
        const currTrim = str.trim();
        const prevEndsAlphaNum = prevTk && /[a-zA-Z0-9)]$/.test(prevTk.s.trim());
        const currStartsAlphaNum = /^[a-zA-Z0-9]/.test(currTrim);
        const fontSwitched = prevTk && prevTk.f !== tk.f && prevTk.f !== "FRAC" && tk.f !== "FRAC";
        const isFunctionCall = prevTk && /^[fghpqk]$/i.test(prevTk.s.trim()) && currTrim.startsWith("(");
        const isAttachedSuffix = /^[,.;:?!)%'\-]|^s\b/.test(currTrim);

        const TWO_LETTER_WORDS = new Set(["if", "is", "in", "of", "to", "on", "at", "by", "or", "an", "as", "do", "so", "no", "up", "it"]);
        const isTwoLetterWordSwitch = prevTk && TWO_LETTER_WORDS.has(prevTk.s.trim().toLowerCase());
        const needsSpace =
          prevEnd !== null &&
          !out.endsWith(" ") &&
          !str.startsWith(" ") &&
          !isAttachedSuffix &&
          !isFunctionCall &&
          (gap > 1.8 || (fontSwitched && prevEndsAlphaNum && currStartsAlphaNum && (isTwoLetterWordSwitch || !(prevTk.s.trim().length <= 2 && currTrim.length <= 2 && gap < 1.2))));

        if (needsSpace) {
          out += " ";
        }
        out += str;
      }
      prevTk = tk;
      prevEnd = tk.x + Math.max(tk.w || 0, str.length * (tk.h * 0.48));
    }

    const cleaned = out.replace(/\s+/g, " ").trim();
    if (cleaned) lineStrings.push(cleaned);
  }

  return lineStrings.join("\n");
}

/**
 * Partition question tokens spatially into prompt + 4 isolated option zones (`A`, `B`, `C`, `D`).
 */
function extractPromptAndOptionsSpatial(tokens, hLines = []) {
  // Check coordinate plane / chart ticks BEFORE splitting
  const smallNums = tokens.filter((t) => t.h <= 8.2 && /^-?\d{1,3}$/.test(t.s.trim()));
  const hasOriginO = tokens.some((t) => t.h <= 8.2 && t.s.trim() === "O");
  if (hasOriginO && smallNums.length >= 4) {
    return { skipReason: "Embedded coordinate plane / chart axis ticks detected" };
  }
  if (tokens.some((t) => t.s.includes("√"))) {
    return { skipReason: "Contains square-root radical overbar (skipped to guarantee unambiguous radicand grouping)" };
  }

  // Locate cutoff at "Asosiy terminlar" or "Input your answer"
  const sortedY = [...tokens].sort((a, b) => b.y - a.y || a.x - b.x);
  const yRows = [];
  for (const tk of sortedY) {
    const last = yRows[yRows.length - 1];
    if (last && Math.abs(last.y - tk.y) <= 2.2) {
      last.items.push(tk);
      last.y = last.items.reduce((acc, i) => acc + i.y, 0) / last.items.length;
    } else {
      yRows.push({ y: tk.y, items: [tk] });
    }
  }

  let cutoffY = -Infinity;
  for (const row of yRows) {
    row.items.sort((a, b) => a.x - b.x);
    const joined = row.items.map((i) => i.s).join("").replace(/\s+/g, "").toLowerCase();
    if (joined.includes("asosiyterminlar") || joined.includes("inputyouranswer")) {
      cutoffY = Math.max(cutoffY, row.y - 2);
    }
  }

  const bodyTokens = cutoffY > -Infinity ? tokens.filter((t) => t.y > cutoffY + 3) : tokens;
  if (bodyTokens.length === 0) return { skipReason: "Incomplete text or replacement character" };

  // Find option label anchors A), B), C), D)
  const findOptAnchor = (letter) => {
    const matches = bodyTokens.filter((t) => t.s.trim().startsWith(`${letter})`));
    if (matches.length === 0) return null;
    // Choose lowest/most prominent option label matching typical option font size (h >= 8.5)
    return matches[matches.length - 1];
  };

  const tA = findOptAnchor("A");
  const tB = findOptAnchor("B");
  const tC = findOptAnchor("C");
  const tD = findOptAnchor("D");

  if (!tA || !tB || !tC || !tD) {
    return { skipReason: "Could not cleanly separate A/B/C/D options" };
  }

  // Prompt tokens sit strictly above options (above max(tA.y, tB.y) + 7pt tolerance for fraction numerators on A/B line)
  // Actually check bottommost prompt line vs topmost option numerator!
  const optTopY = Math.max(tA.y, tB.y) + 8.5;
  const promptTokens = bodyTokens.filter((t) => t.y > optTopY);
  const optionTokens = bodyTokens.filter((t) => t.y <= optTopY);

  // Strip the literal "A)" / "B)" / "C)" / "D)" label prefix tokens
  const stripLabel = (tks, letter) =>
    tks
      .map((t) => {
        if (t.s.trim() === `${letter})`) return null;
        if (t.s.trim().startsWith(`${letter})`)) {
          return { ...t, s: t.s.replace(new RegExp(`^\\s*${letter}\\)\\s*`), "") };
        }
        return t;
      })
      .filter(Boolean);

  let zoneA = [],
    zoneB = [],
    zoneC = [],
    zoneD = [];

  const twoByTwo = Math.abs(tA.y - tB.y) <= 7 && Math.abs(tC.y - tD.y) <= 7 && tA.y > tC.y + 8;
  if (twoByTwo) {
    const xSplit = Math.min(tB.x, tD.x) - 6;
    const ySplit = (Math.min(tA.y, tB.y) + Math.max(tC.y, tD.y)) / 2;
    zoneA = stripLabel(optionTokens.filter((t) => t.x < xSplit && t.y > ySplit), "A");
    zoneB = stripLabel(optionTokens.filter((t) => t.x >= xSplit && t.y > ySplit), "B");
    zoneC = stripLabel(optionTokens.filter((t) => t.x < xSplit && t.y <= ySplit), "C");
    zoneD = stripLabel(optionTokens.filter((t) => t.x >= xSplit && t.y <= ySplit), "D");
  } else if (tA.y > tB.y + 7 && tB.y > tC.y + 7 && tC.y > tD.y + 7) {
    // Stacked vertically: cut right above each option anchor (+5.5pt above baseline) so multi-line options never leak
    const yAB = tB.y + 5.5;
    const yBC = tC.y + 5.5;
    const yCD = tD.y + 5.5;
    zoneA = stripLabel(optionTokens.filter((t) => t.y > yAB), "A");
    zoneB = stripLabel(optionTokens.filter((t) => t.y <= yAB && t.y > yBC), "B");
    zoneC = stripLabel(optionTokens.filter((t) => t.y <= yBC && t.y > yCD), "C");
    zoneD = stripLabel(optionTokens.filter((t) => t.y <= yCD), "D");
  } else {
    return { skipReason: "Could not cleanly separate A/B/C/D options" };
  }

  return {
    questionRaw: reconstructTokenZone(promptTokens, hLines),
    optionsRaw: {
      A: reconstructTokenZone(zoneA, hLines).replace(/\n+/g, " ").trim(),
      B: reconstructTokenZone(zoneB, hLines).replace(/\n+/g, " ").trim(),
      C: reconstructTokenZone(zoneC, hLines).replace(/\n+/g, " ").trim(),
      D: reconstructTokenZone(zoneD, hLines).replace(/\n+/g, " ").trim(),
    },
  };
}

function normalizeFracsAndSymbols(raw) {
  let s = cleanUnicodeSymbols(raw)
    .replace(/\r/g, "")
    .replace(/([a-zA-Z]{2,})-\s*\n\s*([a-zA-Z]{2,})/g, "$1$2")
    .replace(/\s+\n/g, "\n")
    .trim();

  s = s.replace(/\(\(([^()\n]+)\)\/\(([^()\n]+)\)\)/g, (_, a, b) => `\\frac{${a.trim()}}{${b.trim()}}`);
  s = s.replace(/\(([^()\n]+)\)\/\(([^()\n]+)\)/g, (_, a, b) => `\\frac{${a.trim()}}{${b.trim()}}`);
  s = s.replace(/\(\s*\\frac\{([^}]+)\}\{([^}]+)\}\s*\)/g, "\\frac{$1}{$2}");
  s = s.replace(/\^\(([^)]+)\)/g, "^{$1}");
  s = s.replace(/<=/g, "\\le ").replace(/>=/g, "\\ge ").replace(/!=/g, "\\neq ").replace(/\bpi\b/g, "\\pi ");
  s = s.replace(/\s*__DEG__/g, "^\\circ");
  s = s.replace(/\b(to|if|of|in|on|at|by|as|is|or|an|and|the|for|with)\^\\circ/gi, "$1 degrees");
  return s;
}

function toInlineKaTeXOption(optText) {
  const s = normalizeFracsAndSymbols(optText).trim();
  const hasDollarPrice = /\$\d/.test(optText);

  // Check if option is mostly English prose
  const words =
    s.replace(/\\frac|\\le|\\ge|\\neq|\\pi|\\circ|\^\{\\circ\}/g, "").match(/\b[a-zA-Z]{3,}\b/g) || [];
  const mathWords = new Set(["sin", "cos", "tan", "sec", "csc", "cot", "log", "and", "or", "all", "real", "infinity"]);
  const nonMathWords = words.filter((w) => !mathWords.has(w.toLowerCase()));

  if (nonMathWords.length >= 2) {
    // Prose option: wrap inline math fragments cleanly and keep $\$79$ safe
    let res = s.replace(/\$(\d[\d,]*(\.\d+)?)/g, "$\\\\$$1$");
    res = res.replace(
      /(?<!\$)(\\frac\{[^}]+\}\{[^}]+\}|[0-9.]+\^\{\\circ\}|[0-9.]+\^\\circ|[a-zA-Z0-9]+\^[a-zA-Z0-9{}]+)(?!\$)/g,
      (m) => `$${m.trim()}$`,
    );
    return res.replace(/\s+/g, " ").trim();
  }

  if (hasDollarPrice && !/[=<>\\^/]/.test(s)) {
    return optText.trim().replace(/\$(\d[\d,]*(\.\d+)?)/g, "$\\\\$$1$");
  }

  if (/[=<>^\\]/.test(s)) {
    return `$${s.replace(/\$(\d[\d,]*(\.\d+)?)/g, "\\$$1").replace(/\s+/g, " ").trim()}$`;
  }
  return optText.trim().replace(/−/g, "-").replace(/𝜋/g, "\\pi").replace(/\s+/g, " ");
}

function wrapInlineEquationsInPrompt(prompt) {
  // Replace dollar currency with placeholder, format math, then restore $\$...$
  const currencies = [];
  let s = prompt.replace(/\$(\d[\d,]*(\.\d+)?)/g, (_, num) => {
    const idx = currencies.length;
    currencies.push(num);
    return `__CURR_${idx}__`;
  });

  s = normalizeFracsAndSymbols(s);

  const lines = s.split("\n").map((line) => {
    const t = line.trim();
    if (!t) return "";
    const englishStop =
      t
        .replace(/\\frac|\\le|\\ge|\\neq|\\pi|\\circ|__CURR_\d+__|\b(sin|cos|tan)\b/g, "")
        .match(/\b(of|in|on|at|to|is|as|by|or|if|for|the|and|[a-zA-Z]{3,})\b/gi) || [];

    // Standalone display equation line only when NO English stop words exist
    if (englishStop.length === 0 && /[0-9a-zA-Z]/.test(t) && /[=<>^\\+\-*/()]/.test(t)) {
      const inner = t.replace(/__CURR_(\d+)__/g, (_, i) => `\\$${currencies[Number(i)]}`);
      return `$$${inner}$$`;
    }

    // Wrap explicit math fragments inside prose without ever nesting $
    let res = t.replace(
      /(\\frac\{[^}]+\}\{[^}]+\}(?:\s*[+\-*/=<>]\s*(?:\\frac\{[^}]+\}\{[^}]+\}|[0-9a-zA-Z^{}()+\-.*]+))*|[a-zA-Z]\([^)\n]+\)\s*=\s*[^\s,;?.]+(?:\s*[+\-*/]\s*[^\s,;?.]+)*|\b[a-zA-Z]\s*(?:=|\\le|\\ge|\\neq|<|>)\s*-?[0-9a-zA-Z\\^{}()+\-*/.]+|[0-9a-zA-Z()]+\^[0-9a-zA-Z{}+\-*\\]+(?:\s*[+\-*/]\s*[0-9a-zA-Z()^{}]+)*|[0-9,.]+\s*\\pi\b|[0-9.]+\^\{\\circ\}|[0-9.]+\^\\circ)/g,
      (m) => `$${m.trim()}$`,
    );

    res = res.replace(/__CURR_(\d+)__/g, (_, i) => `$\\$${currencies[Number(i)]}$`);
    return res;
  });

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

const DIAGRAM_KEYWORDS = [
  /\bscatterplot\b/i,
  /\bhistogram\b/i,
  /\bbox\s*plot\b/i,
  /\bdot\s*plot\b/i,
  /\bbar\s*graph\b/i,
  /\bline\s*graph\b/i,
  /\bcircle\s*graph\b/i,
  /\bpie\s*chart\b/i,
  /\bstem[-\s]and[-\s]leaf\b/i,
  /\bshaded\s+region\b/i,
  /\bfigure\s+(above|below|shown|is|not)\b/i,
  /\bin\s+the\s+figure\b/i,
  /\bnot\s+drawn\s+to\s+scale\b/i,
  /\bgraph\s+(above|below|shown|models|shows|of)\b/i,
  /\bthe\s+graph\b/i,
  /\bline\s+shown\b/i,
  /\bshown\s+(above|below|is|in\s+the\s+xy-plane)\b/i,
  /\bpoints?\s+shown\b/i,
  /\btriangle\s+shown\b/i,
  /\bcircle\s+shown\b/i,
  /\bpolygon\s+shown\b/i,
  /\btable\b/i,
];

function classifyDifficulty(topic, qNum, totalInTopic, text) {
  const ratio = qNum / Math.max(totalInTopic, 1);
  let score = 0;
  if (ratio > 0.68) score += 2;
  else if (ratio > 0.35) score += 1;

  if (/\b(no\s+solution|infinitely\s+many|for\s+what\s+value\s+of\s+[a-z]|constant[s]?\b|discriminant|vertex|standard\s+deviation|margin\s+of\s+error)\b/i.test(text)) {
    score += 1;
  }
  if (text.length > 260) score += 1;
  if (text.length < 95 && ratio < 0.3) score -= 1;

  if (score <= 0) return "easy";
  if (score <= 1) return "medium";
  return "hard";
}

function classifySkill(topic, text) {
  if (topic.id === 2) {
    return /\by\b/.test(text) && /\bx\b/.test(text)
      ? "Linear equations in two variables"
      : "Linear equations in one variable";
  }
  if (topic.id === 10) {
    return /\bf\(x\)|vertex|parabola|minimum|maximum\b/i.test(text)
      ? "Nonlinear functions"
      : "Nonlinear equations";
  }
  if (topic.id === 11) {
    return /%|percent/i.test(text)
      ? "Percentages"
      : "Ratios, rates, proportional relationships, and units";
  }
  if (topic.id === 18) {
    return /\b(right\s+triangle|hypotenuse|pythagorean|sin|cos|tan)\b/i.test(text)
      ? "Right triangles and trigonometry"
      : "Lines, angles, and triangles";
  }
  return topic.defaultSkill;
}

function buildExplanation(domain, skill, options, correctOption) {
  const ansText = options[correctOption];
  const otherKeys = ["A", "B", "C", "D"].filter((k) => k !== correctOption);
  const distractor = `${otherKeys[0]}) ${options[otherKeys[0]]}`;
  return `Choice ${correctOption} (${ansText}) is correct. Applying Digital SAT ${domain} (${skill}) principles directly to the given conditions produces ${ansText}, whereas distractors like ${distractor} arise from a sign, rate, or algebraic manipulation error.`;
}

async function run() {
  const existingFps = loadExistingMathFingerprints();
  console.log("Loaded existing Math fingerprints:", existingFps.size);

  const doc1 = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(PART1_PDF)), verbosity: 0 }).promise;
  const doc2 = await pdfjsLib.getDocument({ data: new Uint8Array(fs.readFileSync(PART2_PDF)), verbosity: 0 }).promise;

  const extracted = [];
  const skipped = [];
  const seenFps = new Set(existingFps);

  for (const topic of TOPICS) {
    const doc = topic.book === "Part I" ? doc1 : doc2;
    const keys = await parseKeyPages(doc, topic.keyPages);
    const maxKeyNum = Math.max(...keys.keys(), 0);
    let topicExtracted = 0;

    for (let p = topic.qStart; p <= topic.qEnd; p++) {
      const page = await doc.getPage(p);
      const tc = await page.getTextContent();
      const geom = await extractPageGeometry(page);

      const items = tc.items
        .filter((it) => it.str.length > 0)
        .map((it) => ({
          x: it.transform[4],
          y: it.transform[5],
          w: it.width || 0,
          h: Math.abs(it.transform[0]) || 9,
          f: it.fontName,
          s: it.str,
        }))
        .filter((it) => it.y > 50 && it.y < 782 && it.s.trim().length > 0);

      const candidates = items.filter((it) => {
        const s = it.s.trim();
        if (!/^\d{1,3}$/.test(s)) return false;
        const n = Number(s);
        if (n < 1 || n > Math.max(maxKeyNum, 220)) return false;
        const isLeft = it.x >= 35 && it.x <= 58;
        const isRight = it.x >= 304 && it.x <= 334;
        if (!isLeft && !isRight) return false;
        if (it.h < 7.3 || it.h > 11.5) return false;
        const colMin = isLeft ? 0 : 295;
        const colMax = isLeft ? 295 : 595;
        const sameLineSameCol = items.filter(
          (o) => o !== it && o.x >= colMin && o.x < colMax && Math.abs(o.y - it.y) <= 2.5,
        );
        return sameLineSameCol.length === 0;
      });

      if (candidates.length === 0) continue;

      const leftBadges = candidates.filter((c) => c.x < 295).sort((a, b) => b.y - a.y);
      const rightBadges = candidates.filter((c) => c.x >= 295).sort((a, b) => b.y - a.y);

      const processColumn = (badges, xMin, xMax, colLabel) => {
        for (let idx = 0; idx < badges.length; idx++) {
          const b = badges[idx];
          const qNum = Number(b.s.trim());
          // Allow slight top equation above badge center up to b.y + 2 only if badge sits slightly beside first line
          const yTop = b.y - 3;
          const yBottom = idx + 1 < badges.length ? badges[idx + 1].y + 8 : 50;

          let effXMax = xMax;
          if (colLabel === "left" && topic.book === "Part II") {
            const conflictingRightBadge = rightBadges.some(
              (rb) => rb.y <= yTop + 15 && rb.y >= yBottom - 5,
            );
            const hasWideTokens = items.some(
              (it) => it.x > 305 && it.y < yTop && it.y > yBottom && /[a-zA-Z]{4,}/.test(it.s),
            );
            if (!conflictingRightBadge && hasWideTokens) {
              effXMax = 595;
            }
          }

          const regionTokens = items.filter(
            (it) => it.x >= xMin && it.x < effXMax && it.y < yTop && it.y > yBottom,
          );

          const keyAns = keys.get(qNum);
          if (!keyAns) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: "Missing entry in Javoblar kaliti" });
            continue;
          }
          if (!/^[ABCD]$/.test(keyAns)) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: `Student-Produced Response (SPR key: ${keyAns}) skipped` });
            continue;
          }

          const regionJoined = regionTokens.map((t) => t.s).join(" ");
          if (/Example\s*\/\s*Misol|Yechim\b|mavzu/i.test(regionJoined)) continue;

          if (geom.hasImage) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: "Page contains embedded raster image" });
            continue;
          }

          const regionDiags = geom.diagLines.filter(
            (d) => d.midX >= xMin && d.midX < effXMax && d.midY <= yTop && d.midY >= yBottom,
          );
          const regionCurves = geom.curves.filter(
            (c) => c.x >= xMin && c.x < effXMax && c.y <= yTop && c.y >= yBottom,
          );
          if (regionDiags.length >= 2 || regionCurves.length >= 2) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: `Vector diagram/plot detected (${regionDiags.length} diag, ${regionCurves.length} curves)` });
            continue;
          }

          const parsed = extractPromptAndOptionsSpatial(regionTokens, geom.hLines);
          if (parsed.skipReason) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: parsed.skipReason });
            continue;
          }

          const combinedRaw = parsed.questionRaw + " " + Object.values(parsed.optionsRaw).join(" ");
          if (DIAGRAM_KEYWORDS.some((rx) => rx.test(combinedRaw))) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: "References figure, graph, plot, or visual table" });
            continue;
          }

          const qText = wrapInlineEquationsInPrompt(parsed.questionRaw);
          const opts = {
            A: toInlineKaTeXOption(parsed.optionsRaw.A),
            B: toInlineKaTeXOption(parsed.optionsRaw.B),
            C: toInlineKaTeXOption(parsed.optionsRaw.C),
            D: toInlineKaTeXOption(parsed.optionsRaw.D),
          };

          const allValues = [qText, opts.A, opts.B, opts.C, opts.D];
          if (qText.length < 20 || allValues.some((v) => !v || /\uFFFD/.test(v))) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: "Incomplete text or replacement character" });
            continue;
          }

          if (new Set([opts.A, opts.B, opts.C, opts.D]).size !== 4) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: "Duplicate option values" });
            continue;
          }

          // Check balanced $ (ignoring escaped \$)
          const hasBalancedDollars = (text) => {
            let count = 0;
            for (let i = 0; i < text.length; i++) {
              if (text[i] === "$" && text[i - 1] !== "\\") {
                if (text[i + 1] === "$") { count += 2; i++; }
                else count += 1;
              }
            }
            return count % 2 === 0;
          };
          if (!allValues.every(hasBalancedDollars)) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: "Unbalanced KaTeX $ delimiters" });
            continue;
          }

          const validateStrictKaTeX = (val) => {
            if (/[^\x00-\x7F\u2013\u2014\u2018\u2019\u201C\u201D]/.test(val)) return "Non-ASCII math glyph remained";
            const rx = /(\$\$[\s\S]+?\$\$|\$(?!\$)(?:\\.|[^$\\\n])+?\$)/g;
            let m;
            while ((m = rx.exec(val)) !== null) {
              const tok = m[0];
              const isBlock = tok.startsWith("$$");
              const inner = isBlock ? tok.slice(2, -2).trim() : tok.slice(1, -1).trim();
              if (!inner) return "Empty KaTeX expression";
              try {
                katex.renderToString(inner, { displayMode: isBlock, throwOnError: true, strict: "error" });
              } catch (err) {
                return err.message;
              }
            }
            return null;
          };

          const katexFail = allValues.map(validateStrictKaTeX).find(Boolean);
          if (katexFail) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: `KaTeX/glyph check failed: ${katexFail}` });
            continue;
          }

          if (
            /^[=),+\-*]|^(\([a-z0-9+\- ]+\),\s*where)/i.test(qText) ||
            /(?:-\$\$|-\$$|\$\$[0-9]+\s+[0-9]+\$\$|\^[><=)]|\$\$\^[0-9]+\$\$|\b(to|if|of|in|on|at|by|is|or|the|and|for)\^)/i.test(qText) ||
            /\b(0\s+20\s+40\s+60|0\s+10\s+20\s+30|-5\s+-4\s+-3|1\s+2\s+3\s+4\s+5)\b/.test(qText) ||
            allValues.some((v) => /\+\s*\+|-\s*-|\^\d+\s+\^\d+|\}\s*[+\-]\s*\}|\(\(\)\)/.test(v))
          ) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: "Ambiguous split equation or chart axis ticks" });
            continue;
          }

          if (/\b(bo‘lsa|yoki|uchun|tenglama|yechim|qiymat|jadval)\b/i.test(qText)) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: "Contains Uzbek prose" });
            continue;
          }

          const fp = normalizeFingerprint(qText);
          if (seenFps.has(fp)) {
            skipped.push({ book: topic.book, topic: `${topic.id}. ${topic.name}`, qNum, page: p, reason: "Duplicate question" });
            continue;
          }
          seenFps.add(fp);

          const skill = classifySkill(topic, qText);
          const difficulty = classifyDifficulty(topic, qNum, maxKeyNum, qText);
          const explanation = buildExplanation(topic.domain, skill, opts, keyAns);

          extracted.push({
            source: `${topic.book} | T${topic.id} #${qNum} (p.${p})`,
            section: "math",
            domain: topic.domain,
            skill,
            difficulty,
            passage: null,
            question_text: qText,
            options_json: opts,
            correct_option: keyAns,
            explanation,
            is_math: true,
          });
          topicExtracted++;
        }
      };

      processColumn(leftBadges, 0, 290, "left");
      processColumn(rightBadges, 300, 595, "right");
    }

    console.log(
      `${topic.book.padEnd(7)} T${String(topic.id).padStart(2)} ${topic.name.padEnd(30)} -> extracted ${String(topicExtracted).padStart(3)} (keys=${keys.size})`,
    );
  }

  fs.writeFileSync("scripts/extracted-books.json", JSON.stringify(extracted, null, 2), "utf8");
  const logLines = skipped.map(
    (s) => `[${s.book}] ${s.topic} Q#${s.qNum} (p.${s.page}) — SKIPPED: ${s.reason}`,
  );
  fs.writeFileSync("scripts/skipped-diagram-questions.log", logLines.join("\n") + "\n", "utf8");

  console.log("\n=== SUMMARY ===");
  console.log("Total clean extracted:", extracted.length);
  console.log("Total skipped & logged:", skipped.length);
  const byDomain = {};
  const byDiff = {};
  for (const q of extracted) {
    byDomain[q.domain] = (byDomain[q.domain] || 0) + 1;
    byDiff[q.difficulty] = (byDiff[q.difficulty] || 0) + 1;
  }
  console.log("By Domain:", byDomain);
  console.log("By Difficulty:", byDiff);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
