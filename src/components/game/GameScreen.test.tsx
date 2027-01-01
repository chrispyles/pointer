import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { GameScreen } from './GameScreen';
import { renderWithGame, buildState } from '../../test/renderWithGame';

function twoPlayerGameState() {
  return buildState(
    { type: 'ADD_PLAYER', payload: { name: 'Alice' } },
    { type: 'ADD_PLAYER', payload: { name: 'Bob' } },
    { type: 'START_GAME' }
  );
}

function setup() {
  renderWithGame(<GameScreen />, twoPlayerGameState());
}

describe('GameScreen', () => {
  describe('rendering', () => {
    it('renders all player cards', () => {
      setup();
      expect(screen.getByText('Alice')).toBeInTheDocument();
      expect(screen.getByText('Bob')).toBeInTheDocument();
    });

    it('renders the End Game button', () => {
      setup();
      expect(screen.getByRole('button', { name: /End Game/i })).toBeInTheDocument();
    });

    it('renders initial scores of 0', () => {
      setup();
      const zeros = screen.getAllByText('0');
      expect(zeros.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('layout by player count', () => {
    function setupPlayers(names: string[]) {
      renderWithGame(
        <GameScreen />,
        buildState(...names.map((name) => ({ type: 'ADD_PLAYER' as const, payload: { name } })), {
          type: 'START_GAME',
        })
      );
    }

    it('uses full cards with a hint for 4 players', () => {
      setupPlayers(['A', 'B', 'C', 'D']);
      expect(screen.getAllByText('tap to score')).toHaveLength(4);
    });

    it('uses compact cards for 5 players', () => {
      setupPlayers(['A', 'B', 'C', 'D', 'E']);
      expect(screen.queryByText('tap to score')).not.toBeInTheDocument();
    });

    it('shows all 10 players in the order they were added', () => {
      const names = ['Jo', 'Al', 'Cy', 'Di', 'Ed', 'Bo', 'Gus', 'Hal', 'Ivy', 'Fay'];
      setupPlayers(names);
      const cards = screen.getAllByRole('button', { name: /Tap to score$/ });
      expect(cards.map((card) => card.getAttribute('aria-label'))).toEqual(
        names.map((name) => `${name}, 0. Tap to score`)
      );
    });
  });

  describe('leader', () => {
    function setupScores(alice: number, bob: number, lowestWins: boolean) {
      const game = twoPlayerGameState();
      const [a, b] = game.players;
      renderWithGame(<GameScreen />, {
        ...game,
        lowestWins,
        scores: { [a.id]: alice, [b.id]: bob },
        history: [
          { playerId: a.id, delta: alice },
          { playerId: b.id, delta: bob },
        ],
      });
    }
    const cardNames = () =>
      screen.getAllByRole('button', { name: /Tap to score$/ }).map((c) => c.ariaLabel);

    it.each([
      ['the highest total', 20, 5, false, 'Alice'],
      ['the lowest total when the lowest wins', 20, 5, true, 'Bob'],
      ['a negative total when the lowest wins', 0, -5, true, 'Bob'],
    ])('is %s', (_, alice, bob, lowestWins, leader) => {
      setupScores(alice, bob, lowestWins);
      expect(screen.getAllByText('Leader')).toHaveLength(1);
      expect(
        screen.getByRole('button', { name: new RegExp(`^${leader}, .*Leader`) })
      ).toBeInTheDocument();
    });

    it.each([true, false])('is everyone tied for the lead (lowest wins: %s)', (lowestWins) => {
      setupScores(7, 7, lowestWins);
      expect(cardNames()).toEqual([
        'Alice, 7, Leader. Tap to score',
        'Bob, 7, Leader. Tap to score',
      ]);
    });

    it('marks each tied leader with a star on compact cards', () => {
      const game = buildState(
        ...['A', 'B', 'C', 'D', 'E'].map((name) => ({
          type: 'ADD_PLAYER' as const,
          payload: { name },
        })),
        { type: 'START_GAME' }
      );
      const totals = [9, 3, 9, 0, 0];
      renderWithGame(<GameScreen />, {
        ...game,
        scores: Object.fromEntries(game.players.map((p, i) => [p.id, totals[i]])),
        history: [{ playerId: game.players[0].id, delta: 9 }],
      });
      expect(screen.getAllByText('★')).toHaveLength(2);
      expect(cardNames()).toEqual([
        'A, 9, Leader. Tap to score',
        'B, 3. Tap to score',
        'C, 9, Leader. Tap to score',
        'D, 0. Tap to score',
        'E, 0. Tap to score',
      ]);
    });

    it('is nobody until a score is entered, and again once it is undone', async () => {
      setup();
      expect(screen.queryByText('Leader')).not.toBeInTheDocument();
      await userEvent.click(screen.getByRole('button', { name: /^Alice,/ }));
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      expect(cardNames()).toEqual(['Alice, 5, Leader. Tap to score', 'Bob, 0. Tap to score']);
      await userEvent.click(screen.getByRole('button', { name: 'Undo last score' }));
      expect(screen.queryByText('Leader')).not.toBeInTheDocument();
    });

    it('moves when the rule is switched, leaving totals and history alone', async () => {
      setupScores(20, 5, false);
      await userEvent.click(screen.getByRole('button', { name: 'Highest score wins' }));
      await userEvent.click(screen.getByRole('button', { name: 'Switch' }));
      expect(screen.getByRole('button', { name: 'Lowest score wins' })).toBeInTheDocument();
      expect(cardNames()).toEqual(['Alice, 20. Tap to score', 'Bob, 5, Leader. Tap to score']);
      await userEvent.click(screen.getByRole('button', { name: 'View score history' }));
      expect(screen.getByText('+20')).toBeInTheDocument();
      expect(screen.getByText('+5')).toBeInTheDocument();
    });
  });

  describe('score input flow', () => {
    it('opens the score input sheet when a player card is tapped', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /^Alice,/ }));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText(/Enter score for Alice/i)).toBeInTheDocument();
    });

    it('updates the score after submitting a positive delta', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /^Alice,/ }));
      await userEvent.click(screen.getByRole('button', { name: '1' }));
      await userEvent.click(screen.getByRole('button', { name: '3' }));
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      await waitFor(() => {
        expect(screen.getByText('13')).toBeInTheDocument();
      });
    });

    it('closes the sheet after submitting a score', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /^Alice,/ }));
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });

    it('does not update the score after cancelling', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /^Alice,/ }));
      await userEvent.click(screen.getByRole('button', { name: '9' }));
      await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
      const zeros = screen.getAllByText('0');
      expect(zeros.length).toBeGreaterThanOrEqual(2);
    });

    it('shows the correct player name in the sheet', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /^Bob,/ }));
      expect(screen.getByText(/Enter score for Bob/i)).toBeInTheDocument();
    });
  });

  describe('after the score sheet closes', () => {
    const card = (name: string) => screen.getByRole('button', { name: new RegExp(`^${name},`) });

    async function typeNegativeFive() {
      await userEvent.click(card('Alice'));
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      await userEvent.click(screen.getByRole('button', { name: 'Toggle sign' }));
    }

    const closings: [string, () => Promise<void>][] = [
      ['Done', () => userEvent.click(screen.getByRole('button', { name: 'Done' }))],
      ['Cancel', () => userEvent.click(screen.getByRole('button', { name: 'Cancel' }))],
      ['Escape', () => userEvent.keyboard('{Escape}')],
    ];

    it.each(closings)('returns focus to the player card (%s)', async (_, close) => {
      setup();
      await typeNegativeFive();
      await close();
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(card('Alice')).toHaveFocus();
    });

    it('announces the new total and leader', async () => {
      setup();
      await typeNegativeFive();
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      expect(card('Alice')).toHaveAccessibleName('Alice, -5. Tap to score');
      expect(card('Bob')).toHaveAccessibleName('Bob, 0, Leader. Tap to score');
    });

    it.each(closings)('starts empty and positive for the next player (%s)', async (_, close) => {
      setup();
      await typeNegativeFive();
      await close();
      await userEvent.click(card('Bob'));
      await userEvent.click(screen.getByRole('button', { name: '7' }));
      expect(screen.getByText('+7')).toBeInTheDocument();
    });
  });

  describe('undo', () => {
    it('Undo button is disabled when no scores have been entered', () => {
      setup();
      expect(screen.getByRole('button', { name: /Undo last score/i })).toBeDisabled();
    });

    it('Undo button is enabled after a score is submitted', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /^Alice,/ }));
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      await waitFor(() => {
        expect(screen.getByRole('button', { name: /Undo last score/i })).not.toBeDisabled();
      });
    });

    it('reverts the score when Undo is clicked', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /^Alice,/ }));
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      await waitFor(() => expect(screen.getByText('5')).toBeInTheDocument());
      await userEvent.click(screen.getByRole('button', { name: /Undo last score/i }));
      await waitFor(() => {
        const zeros = screen.getAllByText('0');
        expect(zeros.length).toBeGreaterThanOrEqual(2);
      });
    });

    it('shows a toast message after undoing', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /^Alice,/ }));
      await userEvent.click(screen.getByRole('button', { name: '5' }));
      await userEvent.click(screen.getByRole('button', { name: 'Done' }));
      await waitFor(() =>
        expect(screen.getByRole('button', { name: /Undo last score/i })).not.toBeDisabled()
      );
      await userEvent.click(screen.getByRole('button', { name: /Undo last score/i }));
      await waitFor(() => {
        expect(screen.getByRole('status')).toBeInTheDocument();
      });
    });
  });

  describe('reordering players', () => {
    it.each<[string, () => Promise<void>]>([
      ['Done', () => userEvent.click(screen.getByRole('button', { name: 'Done' }))],
      ['backdrop', () => userEvent.click(screen.getByRole('dialog').previousElementSibling!)],
      ['Escape', () => userEvent.keyboard('{Escape}')],
    ])('moves the cards, keeping totals, leader and history (%s)', async (_, close) => {
      const game = twoPlayerGameState();
      const [alice, bob] = game.players;
      renderWithGame(<GameScreen />, {
        ...game,
        scores: { [alice.id]: 20, [bob.id]: 5 },
        history: [
          { playerId: alice.id, delta: 20 },
          { playerId: bob.id, delta: 5 },
        ],
      });
      const cards = () =>
        screen.getAllByRole('button', { name: /Tap to score$/ }).map((c) => c.ariaLabel);

      await userEvent.click(screen.getByRole('button', { name: 'Reorder players' }));
      screen.getByRole('button', { name: 'Move Bob' }).focus();
      await userEvent.keyboard('{ArrowUp}');
      await close();
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Reorder players' })).toHaveFocus();
      expect(cards()).toEqual(['Bob, 5. Tap to score', 'Alice, 20, Leader. Tap to score']);

      // Undo still reverses the latest score, which was Bob's
      await userEvent.click(screen.getByRole('button', { name: 'Undo last score' }));
      expect(cards()).toEqual(['Bob, 0. Tap to score', 'Alice, 20, Leader. Tap to score']);
    });
  });

  describe('history', () => {
    it('History button opens the history sheet', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /View score history/i }));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText('Score History')).toBeInTheDocument();
    });

    it('History sheet closes when the close button is clicked', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /View score history/i }));
      await userEvent.click(screen.getByRole('button', { name: /Close history/i }));
      await waitFor(() => {
        expect(screen.queryByText('Score History')).not.toBeInTheDocument();
      });
    });
  });

  describe('End Game flow', () => {
    it('opens a confirmation sheet when End Game is clicked', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /End Game/i }));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(screen.getByText(/End the game\?/i)).toBeInTheDocument();
    });

    it('closes the confirmation sheet when Cancel is clicked', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /End Game/i }));
      await userEvent.click(screen.getByRole('button', { name: /Cancel/i }));
      await waitFor(() => {
        expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      });
    });
  });
});
