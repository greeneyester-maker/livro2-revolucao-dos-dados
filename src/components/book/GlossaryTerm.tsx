import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BookOpen } from "lucide-react";
import type { GlossaryEntry } from "@/data/types";
import { cn } from "@/lib/utils";

interface GlossaryTermProps {
  display: string;
  entry: GlossaryEntry | null;
  onOpenGlossary?: (term: string) => void;
}

const HOVER_DELAY = 140;
const CLOSE_DELAY = 220;

export function GlossaryTerm({ display, entry, onOpenGlossary }: GlossaryTermProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);
  const spanRef = useRef<HTMLSpanElement>(null);
  const openTimer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);

  const updatePosition = useCallback(() => {
    const el = spanRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cardWidth = Math.min(320, window.innerWidth - 24);
    const cardHeight = 190;
    let left = r.left + r.width / 2 - cardWidth / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - cardWidth - 12));
    let top = r.bottom + 8;
    if (top + cardHeight > window.innerHeight - 8) {
      top = Math.max(8, r.top - cardHeight - 8);
    }
    setCoords({ top, left });
  }, []);

  const clearOpenTimer = useCallback(() => {
    if (openTimer.current) window.clearTimeout(openTimer.current);
    openTimer.current = null;
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      setOpen(false);
      closeTimer.current = null;
    }, CLOSE_DELAY);
  }, [cancelClose]);

  const show = useCallback(() => {
    cancelClose();
    clearOpenTimer();
    openTimer.current = window.setTimeout(() => {
      updatePosition();
      setOpen(true);
    }, HOVER_DELAY);
  }, [cancelClose, clearOpenTimer, updatePosition]);

  const hideNow = useCallback(() => {
    clearOpenTimer();
    cancelClose();
    setOpen(false);
  }, [clearOpenTimer, cancelClose]);

  useEffect(
    () => () => {
      if (openTimer.current) window.clearTimeout(openTimer.current);
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (!open) return;
    const onScroll = () => hideNow();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open, hideNow]);

  if (!entry) {
    return <span>{display}</span>;
  }

  return (
    <>
      <span
        ref={spanRef}
        role="button"
        tabIndex={0}
        data-open={open}
        className="glossary-term"
        onMouseEnter={show}
        onMouseLeave={scheduleClose}
        onClick={(e) => {
          e.stopPropagation();
          if (open) hideNow();
          else {
            cancelClose();
            updatePosition();
            setOpen(true);
          }
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            updatePosition();
            setOpen((v) => !v);
          }
          if (e.key === "Escape") hideNow();
        }}
      >
        {display}
        <sup className="ml-0.5 text-[0.7em]">*</sup>
      </span>
      {open &&
        coords &&
        createPortal(
          <div
            className="glossary-pop fixed z-50"
            style={{ top: coords.top, left: coords.left, width: Math.min(320, window.innerWidth - 24) }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div className="rounded-lg border border-border bg-popover p-3.5 text-popover-foreground shadow-[0_10px_25px_-5px_rgba(15,23,42,0.18)]">
              <div className="mb-1 flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-primary" />
                <span className="text-sm font-bold">{entry.term}</span>
              </div>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {entry.definition}
              </p>
              {onOpenGlossary && (
                <button
                  type="button"
                  onClick={() => {
                    cancelClose();
                    clearOpenTimer();
                    onOpenGlossary(entry.term);
                    setOpen(false);
                  }}
                  className="mt-2 text-xs font-semibold text-primary hover:underline"
                >
                  Ver no glossário completo →
                </button>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}