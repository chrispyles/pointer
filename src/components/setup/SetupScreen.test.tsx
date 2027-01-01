import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SetupScreen } from './SetupScreen';
import App from '../../App';
import { renderWithGame } from '../../test/renderWithGame';

function setup() {
  renderWithGame(<SetupScreen />);
}

async function addPlayer(name: string) {
  const input = screen.getByRole('textbox', { name: /Player name/i });
  await userEvent.clear(input);
  await userEvent.type(input, name);
  await userEvent.click(screen.getByRole('button', { name: /^Add$/i }));
}

describe('SetupScreen', () => {
  describe('rendering', () => {
    it('has one main landmark', () => {
      setup();
      expect(screen.getAllByRole('main')).toHaveLength(1);
    });

    it('renders the "New Game" heading', () => {
      setup();
      expect(screen.getByRole('heading', { name: 'New Game' })).toBeInTheDocument();
    });

    it('renders the player name input', () => {
      setup();
      expect(screen.getByRole('textbox', { name: /Player name/i })).toBeInTheDocument();
    });

    it('renders the Add button', () => {
      setup();
      expect(screen.getByRole('button', { name: /^Add$/i })).toBeInTheDocument();
    });

    it('renders the Start Game button disabled initially', () => {
      setup();
      expect(screen.getByRole('button', { name: /Start Game/i })).toBeDisabled();
    });
  });

  describe('adding players', () => {
    it('shows an error when Add is clicked with empty input', async () => {
      setup();
      await userEvent.click(screen.getByRole('button', { name: /^Add$/i }));
      expect(screen.getByText(/Name cannot be empty/i)).toBeInTheDocument();
    });

    it('shows an error when a duplicate name is added', async () => {
      setup();
      await addPlayer('Alice');
      await addPlayer('Alice');
      expect(screen.getByText(/already taken/i)).toBeInTheDocument();
    });

    it('adds a player to the list', async () => {
      setup();
      await addPlayer('Alice');
      expect(screen.getByText('Alice')).toBeInTheDocument();
    });

    it('clears the input after a successful add', async () => {
      setup();
      await addPlayer('Alice');
      expect(screen.getByRole('textbox', { name: /Player name/i })).toHaveValue('');
    });

    it('accepts Enter key to add a player', async () => {
      setup();
      const input = screen.getByRole('textbox', { name: /Player name/i });
      await userEvent.type(input, 'Bob{Enter}');
      expect(screen.getByText('Bob')).toBeInTheDocument();
    });
  });

  describe('removing players', () => {
    it('removes a player when the × button is clicked', async () => {
      setup();
      await addPlayer('Alice');
      await userEvent.click(screen.getByRole('button', { name: /Remove Alice/i }));
      expect(screen.queryByText('Alice')).not.toBeInTheDocument();
    });

    it('preserves other players when one is removed', async () => {
      setup();
      await addPlayer('Alice');
      await addPlayer('Bob');
      await userEvent.click(screen.getByRole('button', { name: /Remove Alice/i }));
      expect(screen.queryByText('Alice')).not.toBeInTheDocument();
      expect(screen.getByText('Bob')).toBeInTheDocument();
    });
  });

  describe('reordering players', () => {
    it('starts the game in the changed order, with new players last', async () => {
      renderWithGame(<App />);
      await addPlayer('Alice');
      expect(screen.queryByRole('button', { name: 'Move Alice' })).not.toBeInTheDocument();
      await addPlayer('Bob');
      await addPlayer('Carol');
      screen.getByRole('button', { name: 'Move Carol' }).focus();
      await userEvent.keyboard('{ArrowUp}{ArrowUp}');
      await addPlayer('Dave');
      await userEvent.click(screen.getByRole('button', { name: 'Start Game' }));
      const cards = screen.getAllByRole('button', { name: /Tap to score$/ });
      expect(cards.map((card) => card.ariaLabel!.split(',')[0])).toEqual([
        'Carol',
        'Alice',
        'Bob',
        'Dave',
      ]);
    });
  });

  describe('scoring rule', () => {
    const ruleSwitch = () => screen.getByRole('switch', { name: 'Lowest score wins' });

    it('is off by default', () => {
      setup();
      expect(ruleSwitch()).not.toBeChecked();
    });

    it('turns on and off when its label is tapped', async () => {
      setup();
      await userEvent.click(screen.getByText('Lowest score wins'));
      expect(ruleSwitch()).toBeChecked();
      await userEvent.click(screen.getByText('Lowest score wins'));
      expect(ruleSwitch()).not.toBeChecked();
    });

    it('can be turned on with the keyboard', async () => {
      setup();
      ruleSwitch().focus();
      await userEvent.keyboard(' ');
      expect(ruleSwitch()).toBeChecked();
    });

    it('stays on when players are added and removed', async () => {
      setup();
      await userEvent.click(ruleSwitch());
      await addPlayer('Alice');
      await userEvent.click(screen.getByRole('button', { name: 'Remove Alice' }));
      expect(ruleSwitch()).toBeChecked();
    });
  });

  describe('Start Game', () => {
    it('remains disabled with only one player', async () => {
      setup();
      await addPlayer('Alice');
      expect(screen.getByRole('button', { name: /Start Game/i })).toBeDisabled();
    });

    it('becomes enabled with two players', async () => {
      setup();
      await addPlayer('Alice');
      await addPlayer('Bob');
      expect(screen.getByRole('button', { name: /Start Game/i })).not.toBeDisabled();
    });

    it('shows helper text when fewer than 2 players', async () => {
      setup();
      await addPlayer('Alice');
      expect(screen.getByText(/Add at least 2 players/i)).toBeInTheDocument();
    });

    it('renders the correct player count in the list', async () => {
      setup();
      await addPlayer('Alice');
      await addPlayer('Bob');
      const list = screen.getByRole('list', { name: /Players/i });
      expect(within(list).getAllByRole('listitem')).toHaveLength(2);
    });
  });
});
