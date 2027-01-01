import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ScoringRuleButton } from './ScoringRuleButton';
import { buildState, renderWithGame } from '../../test/renderWithGame';

const HIGHEST = 'Highest score wins';
const LOWEST = 'Lowest score wins';

function setup(lowestWins: boolean) {
  renderWithGame(
    <ScoringRuleButton />,
    buildState({ type: 'SET_LOWEST_WINS', payload: { lowestWins } })
  );
}

const rule = (name: string) => screen.getByRole('button', { name });

describe('ScoringRuleButton', () => {
  it.each([
    [false, HIGHEST],
    [true, LOWEST],
  ])('shows the current rule (lowest wins: %s)', (lowestWins, label) => {
    setup(lowestWins);
    expect(rule(label)).toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it.each([
    [false, HIGHEST, LOWEST, 'Switch to lowest score wins?'],
    [true, LOWEST, HIGHEST, 'Switch to highest score wins?'],
  ])('switches to the other rule (lowest wins: %s)', async (lowestWins, from, to, title) => {
    setup(lowestWins);
    await userEvent.click(rule(from));
    expect(screen.getByRole('dialog', { name: title })).toHaveTextContent('Scores stay the same');
    await userEvent.click(rule('Switch'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(rule(to)).toHaveFocus();
  });

  it.each<[string, () => Promise<void>]>([
    ['Cancel', () => userEvent.click(rule('Cancel'))],
    ['backdrop', () => userEvent.click(screen.getByRole('dialog').previousElementSibling!)],
    ['Escape', () => userEvent.keyboard('{Escape}')],
  ])('keeps the rule when closed without switching (%s)', async (_, close) => {
    setup(false);
    await userEvent.click(rule(HIGHEST));
    await close();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(rule(HIGHEST)).toHaveFocus();
  });
});
