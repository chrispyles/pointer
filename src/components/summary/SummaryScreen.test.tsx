import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SummaryScreen } from './SummaryScreen';
import App from '../../App';
import { renderWithGame, buildState } from '../../test/renderWithGame';
import { gameReducer } from '../../state/gameReducer';

function summaryState() {
  // Build state in one pass so player IDs remain consistent across all actions.
  const withPlayers = buildState(
    { type: 'ADD_PLAYER', payload: { name: 'Alice' } },
    { type: 'ADD_PLAYER', payload: { name: 'Bob' } },
    { type: 'ADD_PLAYER', payload: { name: 'Carol' } },
    { type: 'START_GAME' }
  );
  const aliceId = withPlayers.players[0].id;
  const bobId = withPlayers.players[1].id;
  const carolId = withPlayers.players[2].id;
  // Alice: 30, Carol: 20, Bob: 10
  return [
    { type: 'UPDATE_SCORE' as const, payload: { id: aliceId, delta: 30 } },
    { type: 'UPDATE_SCORE' as const, payload: { id: bobId, delta: 10 } },
    { type: 'UPDATE_SCORE' as const, payload: { id: carolId, delta: 20 } },
    { type: 'END_GAME' as const },
  ].reduce(gameReducer, withPlayers);
}

function setup() {
  renderWithGame(<SummaryScreen />, summaryState());
}

describe('SummaryScreen', () => {
  describe('rendering', () => {
    it('has one main landmark', () => {
      setup();
      expect(screen.getAllByRole('main')).toHaveLength(1);
    });

    it('renders the "Game Over" heading', () => {
      setup();
      expect(screen.getByRole('heading', { name: /Game Over/i })).toBeInTheDocument();
    });

    it('renders all player names', () => {
      setup();
      expect(screen.getByText('Alice')).toBeInTheDocument();
      expect(screen.getByText('Bob')).toBeInTheDocument();
      expect(screen.getByText('Carol')).toBeInTheDocument();
    });

    it('renders all scores', () => {
      setup();
      expect(screen.getByText('30')).toBeInTheDocument();
      expect(screen.getByText('20')).toBeInTheDocument();
      expect(screen.getByText('10')).toBeInTheDocument();
    });

    it('shows "Winner" badge next to the highest-scoring player', () => {
      setup();
      const winnerBadge = screen.getByText(/Winner/i);
      expect(winnerBadge).toBeInTheDocument();
      expect(winnerBadge.closest('div')).toHaveTextContent('Alice');
    });

    it('renders Play Again and New Game buttons', () => {
      setup();
      expect(screen.getByRole('button', { name: /Play Again/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /New Game/i })).toBeInTheDocument();
    });
  });

  describe('ranking order', () => {
    it('lists the highest scorer first (rank 1)', () => {
      setup();
      const rankOne = screen.getByText('1');
      expect(rankOne.closest('div')).toHaveTextContent('Alice');
    });

    it('lists the lowest scorer last', () => {
      setup();
      const rankThree = screen.getByText('3');
      expect(rankThree.closest('div')).toHaveTextContent('Bob');
    });
  });

  describe('ties', () => {
    function setupTotals(totals: [number, number, number], lowestWins = false) {
      const game = summaryState();
      const scores = Object.fromEntries(game.players.map((p, i) => [p.id, totals[i]]));
      renderWithGame(<SummaryScreen />, { ...game, scores, lowestWins });
    }
    /** Each row's text in order, such as "1AliceWinner35". */
    const rows = () =>
      ['Alice', 'Bob', 'Carol']
        .map((name) => screen.getByText(name).closest('div')!)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        .map((row) => row.textContent);

    it('marks everyone tied for first as a winner', () => {
      setupTotals([35, 35, 20]);
      expect(rows()).toEqual(['1AliceWinner35', '1BobWinner35', '3Carol20']);
    });

    it('shares a lower rank without adding a winner', () => {
      setupTotals([35, 20, 20]);
      expect(rows()).toEqual(['1AliceWinner35', '2Bob20', '2Carol20']);
    });

    it('marks everyone as a winner when all are level', () => {
      setupTotals([7, 7, 7]);
      expect(rows()).toEqual(['1AliceWinner7', '1BobWinner7', '1CarolWinner7']);
    });

    it('updates when the rule is switched into and out of a tie', async () => {
      setupTotals([5, 20, 5]);
      expect(rows()).toEqual(['1BobWinner20', '2Alice5', '2Carol5']);
      await userEvent.click(screen.getByRole('button', { name: 'Highest score wins' }));
      await userEvent.click(screen.getByRole('button', { name: 'Switch' }));
      expect(rows()).toEqual(['1AliceWinner5', '1CarolWinner5', '3Bob20']);
      await userEvent.click(screen.getByRole('button', { name: 'Lowest score wins' }));
      await userEvent.click(screen.getByRole('button', { name: 'Switch' }));
      expect(rows()).toEqual(['1BobWinner20', '2Alice5', '2Carol5']);
    });
  });

  describe('scoring rule', () => {
    const lowestState = () => ({ ...summaryState(), lowestWins: true });
    const row = (rank: string) => screen.getByText(rank).closest('div');

    it('ranks the lowest total first when the lowest wins', () => {
      renderWithGame(<SummaryScreen />, lowestState());
      expect(row('1')).toHaveTextContent(/Bob.*Winner.*10/);
      expect(row('2')).toHaveTextContent(/Carol.*20/);
      expect(row('3')).toHaveTextContent(/Alice.*30/);
      expect(screen.getAllByText('Winner')).toHaveLength(1);
    });

    it('changes the winner when the rule is switched, leaving totals alone', async () => {
      setup();
      expect(row('1')).toHaveTextContent(/Alice.*Winner.*30/);
      await userEvent.click(screen.getByRole('button', { name: 'Highest score wins' }));
      await userEvent.click(screen.getByRole('button', { name: 'Switch' }));
      expect(screen.getByRole('button', { name: 'Lowest score wins' })).toBeInTheDocument();
      expect(row('1')).toHaveTextContent(/Bob.*Winner.*10/);
      expect(row('3')).toHaveTextContent(/Alice.*30/);
    });

    it('is kept by Play Again and reset by New Game', async () => {
      const { unmount } = renderWithGame(<App />, lowestState());
      await userEvent.click(screen.getByRole('button', { name: 'Resume' }));
      await userEvent.click(screen.getByRole('button', { name: 'Play Again' }));
      expect(screen.getByRole('button', { name: 'End Game' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Lowest score wins' })).toBeInTheDocument();
      unmount();

      renderWithGame(<App />, lowestState());
      await userEvent.click(screen.getByRole('button', { name: 'Resume' }));
      await userEvent.click(screen.getByRole('button', { name: 'New Game' }));
      expect(screen.getByRole('switch', { name: 'Lowest score wins' })).not.toBeChecked();
    });
  });

  describe('actions', () => {
    it('Play Again button is clickable without error', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /Play Again/i }));
    });

    it('New Game button is clickable without error', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /New Game/i }));
    });
  });
});
