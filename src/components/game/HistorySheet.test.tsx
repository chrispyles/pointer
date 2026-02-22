import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HistorySheet } from './HistorySheet';

const PLAYERS = [
  { id: 'a', name: 'Alice' },
  { id: 'b', name: 'Bob' },
];

const HISTORY = [
  { playerId: 'a', delta: 13 },
  { playerId: 'b', delta: -5 },
  { playerId: 'a', delta: 7 },
];

function setup(props: Partial<Parameters<typeof HistorySheet>[0]> = {}) {
  const onClose = jest.fn();
  render(
    <HistorySheet open={true} players={PLAYERS} history={HISTORY} onClose={onClose} {...props} />
  );
  return { onClose };
}

describe('HistorySheet', () => {
  describe('visibility', () => {
    it('renders nothing when closed', () => {
      setup({ open: false });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('renders when open', () => {
      setup();
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('shows "Score History" title', () => {
      setup();
      expect(screen.getByText('Score History')).toBeInTheDocument();
    });
  });

  describe('empty state', () => {
    it('shows empty message when history is empty', () => {
      setup({ history: [] });
      expect(screen.getByText(/No scores recorded yet/i)).toBeInTheDocument();
    });

    it('does not show the history list when empty', () => {
      setup({ history: [] });
      expect(screen.queryByRole('list', { name: /Score history/i })).not.toBeInTheDocument();
    });
  });

  describe('history entries', () => {
    it('renders all player names', () => {
      setup();
      const items = screen.getAllByRole('listitem');
      // Alice appears twice, Bob once
      expect(items).toHaveLength(3);
    });

    it('shows most recent entry first', () => {
      setup();
      const items = screen.getAllByRole('listitem');
      // Last entry (Alice +7) should appear first
      expect(items[0]).toHaveTextContent('Alice');
      expect(items[0]).toHaveTextContent('+7');
    });

    it('shows positive deltas in emerald colour class', () => {
      setup();
      // +13 and +7 should be emerald
      const emerald = document.querySelectorAll('.text-emerald-400');
      expect(emerald.length).toBeGreaterThanOrEqual(2);
    });

    it('shows negative deltas with rose colour class', () => {
      setup();
      const rose = document.querySelectorAll('.text-rose-400');
      expect(rose.length).toBeGreaterThanOrEqual(1);
    });

    it('shows cumulative score for each entry', () => {
      setup();
      // Alice entries: +13 → 13, +7 → 20. Bob: −5 → −5
      // reversed order: Alice +7 (total 20), Bob −5 (total −5), Alice +13 (total 13)
      const items = screen.getAllByRole('listitem');
      expect(items[0]).toHaveTextContent('20'); // Alice cumulative after +7
      expect(items[1]).toHaveTextContent('-5'); // Bob cumulative after -5
      expect(items[2]).toHaveTextContent('13'); // Alice cumulative after +13
    });
  });

  describe('closing', () => {
    it('calls onClose when the close button is clicked', async () => {
      const { onClose } = setup();
      await userEvent.click(screen.getByRole('button', { name: /Close history/i }));
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when the backdrop is clicked', async () => {
      const { onClose } = setup();
      const backdrop = document.querySelector('.bg-black\\/50');
      await userEvent.click(backdrop!);
      expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when Escape is pressed', async () => {
      const { onClose } = setup();
      await userEvent.keyboard('{Escape}');
      expect(onClose).toHaveBeenCalledTimes(1);
    });
  });
});
