import type { Player } from '../../state/types';
import { ReorderablePlayerList } from '../shared/ReorderablePlayerList';
import { useSheetFocus } from '../shared/useSheetFocus';

interface ReorderSheetProps {
  open: boolean;
  players: Player[];
  /** Called for each move, which applies at once. */
  onMove: (id: string, toIndex: number) => void;
  onClose: () => void;
}

export function ReorderSheet({ open, players, onMove, onClose }: ReorderSheetProps) {
  const sheetRef = useSheetFocus(open, onClose);

  if (!open) return null;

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
        aria-labelledby="reorder-sheet-title"
        className="animate-slide-up relative w-full rounded-t-2xl bg-zinc-900 shadow-xl"
      >
        <div className="flex items-center justify-between px-5 pt-3 pb-2">
          <h2 id="reorder-sheet-title" className="text-base font-semibold text-white">
            Reorder players
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="min-h-12 min-w-12 text-base font-semibold text-indigo-300 active:text-white"
          >
            Done
          </button>
        </div>

        <div className="max-h-[60dvh] overflow-y-auto px-4 pb-6">
          <ReorderablePlayerList players={players} onMove={onMove} inSheet />
        </div>
      </div>
    </div>
  );
}
