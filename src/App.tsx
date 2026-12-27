import { useState } from 'react';
import { useGame } from './state/GameContext';
import { SetupScreen } from './components/setup/SetupScreen';
import { GameScreen } from './components/game/GameScreen';
import { SummaryScreen } from './components/summary/SummaryScreen';
import { ConfirmSheet } from './components/shared/ConfirmSheet';

function App() {
  const { state, dispatch } = useGame();

  // Show resume prompt when a non-setup game was loaded from localStorage
  const [showResume] = useState(() => state.phase !== 'setup');
  const [resumeOpen, setResumeOpen] = useState(showResume);

  function handleResume() {
    setResumeOpen(false);
  }

  function handleDiscard() {
    dispatch({ type: 'NEW_GAME' });
    setResumeOpen(false);
  }

  const playerCount = state.players.length;

  return (
    <>
      {state.phase === 'setup' && <SetupScreen />}
      {state.phase === 'game' && <GameScreen />}
      {state.phase === 'summary' && <SummaryScreen />}

      <ConfirmSheet
        open={resumeOpen}
        title="Resume game?"
        description={`You have an in-progress game with ${playerCount} player${playerCount !== 1 ? 's' : ''}.`}
        confirmLabel="Resume"
        cancelLabel="Start fresh"
        onConfirm={handleResume}
        onCancel={handleDiscard}
        onDismiss={handleResume}
      />
    </>
  );
}

export default App;
