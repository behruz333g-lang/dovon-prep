import fs from "node:fs";
import path from "node:path";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

const PDF_PATH =
  "C:/Users/lenovo/.gemini/antigravity/brain/0be33cd6-9f93-4198-b44f-3849b2749a2d/.user_uploaded/media_1798290418151_084e9fc7.pdf";
const OUT_PATH = path.resolve("scripts/extracted-650-raw.json");

function cleanCell(str) {
  return str
    .replace(/\uFFFD/g, "-")
    .replace(/\s+/g, " ")
    .replace(/-\s+/g, "-")
    .replace(/\s+([,;:.!?])/g, "$1")
    .trim();
}

function fixBrokenRussianWords(str) {
  // Fix wrapped Cyrillic words broken by line wrap in narrow column, e.g. "индивидуалистич еский"
  return str
    .replace(/([а-яА-ЯёЁ])\s+([а-яА-ЯёЁ]{1,4})(?=[,;:\s]|$)/g, (m, a, b) => {
      // Only join short Cyrillic suffixes when preceded by long stem? Careful not to join prepositions ("в", "к", "о", "с", "и", "не")!
      if (["в", "к", "о", "с", "и", "не", "на", "по", "за", "из", "от", "до"].includes(b.toLowerCase())) {
        return `${a} ${b}`;
      }
      return `${a}${b}`;
    })
    .replace(/\s+,/g, ",")
    .trim();
}

async function main() {
  const data = new Uint8Array(fs.readFileSync(PDF_PATH));
  const pdf = await pdfjsLib.getDocument({ data }).promise;
  const rows = [];

  for (let p = 1; p <= Math.min(44, pdf.numPages); p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    const items = tc.items
      .filter((it) => typeof it.str === "string" && it.str.trim().length > 0)
      .map((it) => ({
        str: it.str,
        x: it.transform[4],
        y: it.transform[5],
      }));

    const hdrWord = items.find((it) => it.str.trim() === "SAT Word");
    const hdrDef = items.find((it) => it.str.trim() === "English Definition");
    const hdrUz = items.find((it) => it.str.trim() === "O'zbekcha");

    const xWord = (hdrWord?.x ?? 80) - 4;
    const xDef = (hdrDef?.x ?? 185) - 4;
    const xUz = (hdrUz?.x ?? 345) - 6;
    const yHeader = hdrWord?.y ?? 775;

    const anchors = items
      .filter(
        (it) =>
          it.x < xWord &&
          it.y < yHeader - 5 &&
          it.y > 50 &&
          /^\d{1,3}$/.test(it.str.trim()),
      )
      .map((it) => ({ num: Number(it.str.trim()), y: it.y }))
      .filter((a) => a.num >= 1 && a.num <= 650)
      .sort((a, b) => b.y - a.y);

    for (let i = 0; i < anchors.length; i++) {
      const cur = anchors[i];
      const next = anchors[i + 1];
      const yTop = cur.y + 8;
      const yBot = next ? next.y + 8 : 55;

      const band = items.filter((it) => {
        if (it.y > yTop || it.y <= yBot) return false;
        if (it.y < 52 && (it.str.includes("D7SAT") || it.str.startsWith("Page "))) return false;
        return true;
      });

      const sortCells = (arr) =>
        arr
          .sort((a, b) => {
            if (Math.abs(b.y - a.y) > 2) return b.y - a.y;
            return a.x - b.x;
          })
          .map((it) => it.str)
          .join(" ");

      const word = cleanCell(sortCells(band.filter((it) => it.x >= xWord && it.x < xDef)));
      const def = cleanCell(sortCells(band.filter((it) => it.x >= xDef && it.x < xUz)));

      // Separate O'zbekcha (Latin) and Русский (Cyrillic) reliably by script + X coordinate
      const rightItems = band.filter((it) => it.x >= xUz);
      const uzItems = [];
      const ruItems = [];
      for (const it of rightItems) {
        const s = it.str.trim();
        const hasCyr = /[а-яА-ЯёЁ]/.test(s);
        const hasLat = /[a-zA-Z']/.test(s);
        if (hasCyr) {
          ruItems.push(it);
        } else if (hasLat) {
          uzItems.push(it);
        } else {
          // Punctuation item (comma, semicolon, etc.)
          if (it.x >= 460) ruItems.push(it);
          else uzItems.push(it);
        }
      }

      const uz = cleanCell(sortCells(uzItems)).replace(/^[;,.\s]+|[;,.\s]+$/g, "");
      const ru = fixBrokenRussianWords(
        cleanCell(sortCells(ruItems)).replace(/^[;,.\s]+|[;,.\s]+$/g, ""),
      );

      rows.push({
        num: cur.num,
        page: p,
        word,
        definition: def,
        uzbek_translation: uz,
        russian_translation: ru,
      });
    }
  }

  // Deduplicate keeping first occurrence (650 rows -> 649 unique words)
  const deduped = [];
  const seen = new Set();
  for (const r of rows) {
    if (r.num === 278) {
      r.uzbek_translation = "sirli, jumboqli, tushunish qiyin";
      r.russian_translation = "загадочный, таинственный, непостижимый";
    }
    const key = r.word.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    deduped.push(r);
  }

  fs.writeFileSync(OUT_PATH, JSON.stringify(deduped, null, 2), "utf8");
  const badUz = deduped.filter((r) => /[а-яА-ЯёЁ]/.test(r.uzbek_translation) || !r.uzbek_translation);
  const badRu = deduped.filter((r) => !r.russian_translation || r.russian_translation.length < 2);
  console.log(`Extracted ${rows.length} raw -> ${deduped.length} unique words.`);
  console.log("Sample first 3:", deduped.slice(0, 3));
  console.log("Sample #278 & #578:", deduped.find((r) => r.num === 278), deduped.find((r) => r.num === 578));
  console.log("Broken UZ:", badUz.length, badUz.slice(0, 3));
  console.log("Broken RU:", badRu.length, badRu.slice(0, 3));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
