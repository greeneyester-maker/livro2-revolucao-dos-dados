import type { GlossaryEntry } from "@/data/types";
import { parseRichText } from "@/lib/richText";
import { GlossaryTerm } from "./GlossaryTerm";

interface RichTextProps {
  text: string;
  glossary: GlossaryEntry[];
  onOpenGlossary?: (term: string) => void;
  /** Coloca em negrito o rótulo antes de ":" (ligado em parágrafos, listas e boxes). */
  boldLead?: boolean;
}

/** Rótulos com vírgula que também recebem negrito automático. */
const EXPLICIT_LABELS = [
  "Efeitos 3D, sombras e gradientes:",
  "Confiança é operação, não promessa:",
  "Métrica errada, conta certa:",
];

/**
 * Detecta subtítulo embutido no início do texto (ex.: "Geração 2 — BI visual e
 * self-service*:"). Retorna o rótulo (com os dois-pontos) e o restante.
 */
function splitEmbeddedLabel(
  text: string,
): { label: string; rest: string } | null {
  for (const label of EXPLICIT_LABELS) {
    if (text.startsWith(label)) {
      return { label, rest: text.slice(label.length) };
    }
  }
  const idx = text.indexOf(":");
  if (idx <= 0) return null;
  const core = text.slice(0, idx);
  if (core.length < 2 || core.length > 48) return null;
  if (/[.!?]$/.test(core)) return null; // não termina com pontuação final
  if (/^["“]/.test(core)) return null; // não começa com aspas
  if (/^http/i.test(core)) return null; // não é URL
  if (/[0-9]$/.test(core)) return null; // não termina com dígito
  return { label: text.slice(0, idx + 1), rest: text.slice(idx + 1) };
}

/** Renderiza texto com termos de glossário interativos (marcas * do livro). */
export function RichText({
  text,
  glossary,
  onOpenGlossary,
  boldLead = true,
}: RichTextProps) {
  const split = boldLead ? splitEmbeddedLabel(text) : null;

  if (split) {
    return (
      <>
        <strong className="font-bold text-foreground">
          <RichText
            text={split.label}
            glossary={glossary}
            onOpenGlossary={onOpenGlossary}
            boldLead={false}
          />
        </strong>
        <RichText
          text={split.rest}
          glossary={glossary}
          onOpenGlossary={onOpenGlossary}
          boldLead={false}
        />
      </>
    );
  }

  const parts = parseRichText(text, glossary);
  return (
    <>
      {parts.map((p, i) =>
        p.kind === "term" ? (
          <GlossaryTerm
            key={`${p.value}-${i}`}
            display={p.value}
            entry={p.entry}
            onOpenGlossary={onOpenGlossary}
          />
        ) : (
          <span key={i}>{p.value}</span>
        ),
      )}
    </>
  );
}