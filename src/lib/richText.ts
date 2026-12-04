import type { GlossaryEntry } from "@/data/types";

export type RichPart =
  | { kind: "text"; value: string }
  | { kind: "term"; value: string; entry: GlossaryEntry | null };

let cachedKey = "";
let cachedRegex: RegExp | null = null;
let cachedMap: Map<string, GlossaryEntry> | null = null;

function normalizeKey(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function buildGlossaryIndex(glossary: GlossaryEntry[]) {
  const key = glossary.map((g) => g.term).join("|");
  if (key === cachedKey && cachedRegex && cachedMap) {
    return { regex: cachedRegex, map: cachedMap };
  }
  const aliases = new Map<string, GlossaryEntry>();
  for (const g of glossary) {
    aliases.set(normalizeKey(g.alias), g);
    aliases.set(normalizeKey(g.term), g);
  }
  const sorted = [...aliases.keys()].sort((a, b) => b.length - a.length);
  const pattern = sorted
    .map((a) => a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  // aceita "(LLM)*", "(WMAPE)*", "sell-in)*," - fechamento opcional antes do asterisco
    // aceita "(LLM)*", "(WMAPE)*", "sell-in)*," - fechamento opcional antes do asterisco
  const regex = new RegExp(`\\b(?:${pattern})s?\\)?\\*`, "gi");
  cachedKey = key;
  cachedRegex = regex;
  cachedMap = aliases;
  return { regex, map: aliases };
}

/** Converte texto com marcas "termo*" em partes texto/termo-interativo. */
export function parseRichText(text: string, glossary: GlossaryEntry[]): RichPart[] {
  const { regex, map } = buildGlossaryIndex(glossary);
  const parts: RichPart[] = [];
  let last = 0;
  regex.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(text)) !== null) {
    if (m.index > last) {
      parts.push({ kind: "text", value: text.slice(last, m.index) });
    }
    const raw = m[0];
    const display = raw.replace(/\*$/, "");
    const lookup = normalizeKey(display.replace(/\)$/, "")).replace(/s$/, "");
    const entry = map.get(lookup) ?? map.get(normalizeKey(display)) ?? null;
    parts.push({ kind: "term", value: display, entry });
    last = m.index + raw.length;
  }
  if (last < text.length) parts.push({ kind: "text", value: text.slice(last) });
  return parts;
}

/** Remove a marca de asterisco para textos onde tooltips não se aplicam. */
export function stripTermMarks(text: string) {
  return text.replace(/\*/g, "");
}