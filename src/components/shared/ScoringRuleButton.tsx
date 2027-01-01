import { useState } from 'react';
import { useGame } from '../../state/GameContext';
import { ConfirmSheet } from './ConfirmSheet';

interface ScoringRuleButtonProps {
  /** Always use dark colours, for the game screen. Otherwise they follow the device. */
  alwaysDark?: boolean;
}

/** Shows which score wins, and opens a sheet for switching to the other rule. */
export function ScoringRuleButton({ alwaysDark = false }: ScoringRuleButtonProps) {
  const { state, dispatch } = useGame();
  const [open, setOpen] = useState(false);

  function handleSwitch() {
    dispatch({ type: 'SET_LOWEST_WINS', payload: { lowestWins: !state.lowestWins } });
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="flex min-h-12 items-center active:opacity-70"
      >
        {/* The visible pill is smaller than the button's touch target */}
        <span
          className={`rounded-full px-3 py-1.5 text-sm font-medium ${
            alwaysDark
              ? 'bg-zinc-800 text-zinc-300'
              : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
          }`}
        >
          {state.lowestWins ? 'Lowest score wins' : 'Highest score wins'}
          {/* Drawn, because a ⇄ character sits differently in each font. The offset centres it on
              the capitals, which are about 0.7em tall. */}
          <svg
            viewBox="0 0 16 16"
            className="ml-1.5 inline size-[1em] align-[-0.15em]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 5h12M11 2l3 3-3 3M14 11H2M5 8l-3 3 3 3" />
          </svg>
        </span>
      </button>

      <ConfirmSheet
        open={open}
        title={state.lowestWins ? 'Switch to highest score wins?' : 'Switch to lowest score wins?'}
        description="Players will be ranked by the new rule. Scores stay the same."
        confirmLabel="Switch"
        onConfirm={handleSwitch}
        onCancel={() => setOpen(false)}
      />
    </>
  );
}
