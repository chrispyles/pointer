import { useEffect, useRef } from 'react';
import type { Player, ScoreEntry } from '../../state/types';

interface HistorySheetProps {
  open: boolean;
  players: Player[];
  history: ScoreEntry[];
  onClose: () => void;
}

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function HistorySheet({ open, players, history, onClose }: HistorySheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<Element | null>(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement;
      const focusable = sheetRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      focusable?.[0]?.focus();
    } else {
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab') return;
      const focusable = sheetRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const playerMap = Object.fromEntries(players.map((p) => [p.id, p.name]));

  // Compute cumulative totals by walking history forward, then display reversed
  const cumulatives: number[] = [];
  const running: Record<string, number> = {};
  for (const entry of history) {
    running[entry.playerId] = (running[entry.playerId] ?? 0) + entry.delta;
    cumulatives.push(running[entry.playerId]);
  }

  const reversedHistory = [...history].reverse();
  const reversedCumulatives = [...cumulatives].reverse();

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      {/* Backdrop */}
      <div
        className="animate-fade-in absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="history-sheet-title"
        className="animate-slide-up relative w-full rounded-t-2xl bg-zinc-900 shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <h2 id="history-sheet-title" className="text-base font-semibold text-white">
            Score History
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-12 min-w-12 items-center justify-center rounded-xl text-zinc-400 active:text-white"
            aria-label="Close history"
          >
            ✕
          </button>
        </div>

        {/* Entry list */}
        <div className="max-h-72 overflow-y-auto px-5 pb-6">
          {history.length === 0 ? (
            <p className="py-6 text-center text-sm text-zinc-400">No scores recorded yet.</p>
          ) : (
            <div className="flex flex-col gap-0.5" role="list" aria-label="Score history">
              {reversedHistory.map((entry, i) => {
                const cumulative = reversedCumulatives[i];
                const name = playerMap[entry.playerId] ?? 'Unknown';
                const positive = entry.delta >= 0;
                return (
                  <div
                    key={i}
                    role="listitem"
                    className="flex items-center justify-between rounded-lg px-3 py-2.5"
                  >
                    <span className="text-sm text-zinc-300">{name}</span>
                    <div className="flex items-center gap-4">
                      <span
                        className={`text-sm font-semibold tabular-nums ${
                          positive ? 'text-emerald-400' : 'text-rose-400'
                        }`}
                      >
                        {positive ? '+' : '−'}
                        {Math.abs(entry.delta)}
                      </span>
                      <span className="w-10 text-right text-sm tabular-nums text-zinc-400">
                        {cumulative}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
