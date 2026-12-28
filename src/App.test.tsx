import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { buildState, renderWithGame } from './test/renderWithGame';

function savedGame() {
  const game = buildState(
    { type: 'ADD_PLAYER', payload: { name: 'Alice' } },
    { type: 'ADD_PLAYER', payload: { name: 'Bob' } },
    { type: 'START_GAME' }
  );
  return {
    ...game,
    scores: { ...game.scores, [game.players[0].id]: 13 },
    history: [{ playerId: game.players[0].id, delta: 13 }],
  };
}

async function expectGameResumed() {
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(
    screen.getByRole('button', { name: 'Alice, 13, Leader. Tap to score' })
  ).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Undo last score' })).toBeEnabled();
}

describe('App', () => {
  it('opens setup without a prompt when no game was started', () => {
    renderWithGame(<App />);
    expect(screen.getByRole('heading', { name: 'New Game' })).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  describe('resume prompt', () => {
    it('states how many players are in the saved game', () => {
      renderWithGame(<App />, savedGame());
      expect(screen.getByRole('dialog', { name: 'Resume game?' })).toHaveTextContent('2 players');
    });

    it('is shown for a saved game on the summary screen', () => {
      renderWithGame(<App />, { ...savedGame(), phase: 'summary' });
      expect(screen.getByRole('dialog', { name: 'Resume game?' })).toBeInTheDocument();
    });

    it('keeps the saved game when Resume is chosen', async () => {
      renderWithGame(<App />, savedGame());
      await userEvent.click(screen.getByRole('button', { name: 'Resume' }));
      await expectGameResumed();
    });

    it('keeps the saved game when the backdrop is tapped', async () => {
      renderWithGame(<App />, savedGame());
      await userEvent.click(screen.getByRole('dialog').previousElementSibling!);
      await expectGameResumed();
    });

    it('keeps the saved game when Escape is pressed', async () => {
      renderWithGame(<App />, savedGame());
      await userEvent.keyboard('{Escape}');
      await expectGameResumed();
    });

    it('clears the saved game when Start fresh is chosen', async () => {
      renderWithGame(<App />, savedGame());
      await userEvent.click(screen.getByRole('button', { name: 'Start fresh' }));
      expect(screen.getByRole('heading', { name: 'New Game' })).toBeInTheDocument();
      expect(screen.queryByText('Alice')).not.toBeInTheDocument();
    });
  });
});
