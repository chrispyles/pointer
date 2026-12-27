import { useEffect, useRef, useState } from 'react';
import type { ScoreInputProps } from './ScoreInputProps';

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function ScoreInputSheet({ open, playerName, onSubmit, onCancel }: ScoreInputProps) {
  const [digits, setDigits] = useState('');
  const [positive, setPositive] = useState(true);
  const [wasOpen, setWasOpen] = useState(open);

  // Start empty on every open. Resetting here rather than with a `key` keeps the
  // component mounted, so it can return focus to the player card on close.
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setDigits('');
      setPositive(true);
    }
  }

  const sheetRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<Element | null>(null);

  // Focus management: trap focus inside sheet, restore on close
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
        onCancel();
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
  }, [open, onCancel]);

  function handleDigit(d: string) {
    // No leading zeros
    if (digits === '' && d === '0') return;
    // Max 4 digits
    if (digits.length >= 4) return;
    setDigits((prev) => prev + d);
  }

  function handleBackspace() {
    setDigits((prev) => prev.slice(0, -1));
  }

  function handleToggleSign() {
    setPositive((prev) => !prev);
  }

  function handleSubmit() {
    if (!canSubmit) return;
    const value = parseInt(digits, 10);
    onSubmit(positive ? value : -value);
  }

  const canSubmit = digits !== '' && parseInt(digits, 10) !== 0;

  const displayValue = digits === '' ? null : (positive ? '+' : '−') + digits;

  if (!open) return null;

  const numpadKeys = ['7', '8', '9', '4', '5', '6', '1', '2', '3'];

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      {/* Backdrop */}
      <div
        className="animate-fade-in absolute inset-0 bg-black/50"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="score-input-title"
        className="animate-slide-up relative w-full rounded-t-2xl bg-zinc-900 p-5 shadow-xl"
      >
        <h2 id="score-input-title" className="mb-4 text-base font-semibold text-zinc-300">
          Enter score for {playerName}
        </h2>

        {/* Score display */}
        <div className="mb-5 flex h-16 items-center justify-center">
          {displayValue !== null ? (
            <span
              className={`text-6xl font-bold tabular-nums ${
                positive ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {displayValue}
            </span>
          ) : (
            <span className="text-6xl font-bold tabular-nums text-zinc-600">0</span>
          )}
        </div>

        {/* Numpad grid */}
        <div className="mb-5 grid grid-cols-3 gap-2">
          {numpadKeys.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleDigit(key)}
              className="flex min-h-14 items-center justify-center rounded-xl bg-zinc-800 text-2xl font-semibold text-white active:bg-zinc-700"
            >
              {key}
            </button>
          ))}
          {/* Bottom row: +/−, 0, ⌫ */}
          <button
            type="button"
            onClick={handleToggleSign}
            className={`flex min-h-14 items-center justify-center rounded-xl text-xl font-bold active:opacity-70 ${
              positive ? 'bg-zinc-800 text-white' : 'bg-rose-900/60 text-rose-300'
            }`}
            aria-label="Toggle sign"
          >
            +/−
          </button>
          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="flex min-h-14 items-center justify-center rounded-xl bg-zinc-800 text-2xl font-semibold text-white active:bg-zinc-700"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleBackspace}
            className="flex min-h-14 items-center justify-center rounded-xl bg-zinc-800 text-2xl font-semibold text-zinc-300 active:bg-zinc-700"
            aria-label="Backspace"
          >
            ⌫
          </button>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-12 flex-1 rounded-xl bg-zinc-800 px-4 py-3 text-base font-semibold text-white active:bg-zinc-700"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className={`min-h-12 flex-1 rounded-xl bg-indigo-600 px-4 py-3 text-base font-semibold text-white ${
              canSubmit ? 'active:bg-indigo-700' : 'pointer-events-none opacity-40'
            }`}
            aria-disabled={!canSubmit}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
