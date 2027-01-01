import { rankPlayers } from './rankPlayers';

const PLAYERS = ['Alice', 'Bob', 'Carol'].map((name) => ({ id: name, name }));

function rank(totals: [number, number, number], lowestWins: boolean) {
  const scores = { Alice: totals[0], Bob: totals[1], Carol: totals[2] };
  return rankPlayers({ players: PLAYERS, scores, lowestWins }).map(
    ({ player, rank }) => `${rank} ${player.name}`
  );
}

describe('rankPlayers', () => {
  it('puts the highest total first by default', () => {
    expect(rank([20, 35, 10], false)).toEqual(['1 Bob', '2 Alice', '3 Carol']);
  });

  it('puts the lowest total first when the lowest wins', () => {
    expect(rank([20, 35, 10], true)).toEqual(['1 Carol', '2 Alice', '3 Bob']);
  });

  it('ranks negative totals', () => {
    expect(rank([0, -5, 3], false)).toEqual(['1 Carol', '2 Alice', '3 Bob']);
    expect(rank([0, -5, 3], true)).toEqual(['1 Bob', '2 Alice', '3 Carol']);
  });

  it('shares first place and skips the next rank', () => {
    expect(rank([35, 20, 35], false)).toEqual(['1 Alice', '1 Carol', '3 Bob']);
    expect(rank([5, 20, 5], true)).toEqual(['1 Alice', '1 Carol', '3 Bob']);
  });

  it('shares a lower place', () => {
    expect(rank([20, 35, 20], false)).toEqual(['1 Bob', '2 Alice', '2 Carol']);
    expect(rank([20, 5, 20], true)).toEqual(['1 Bob', '2 Alice', '2 Carol']);
  });

  it.each([true, false])('ranks everyone first when all are level (lowest wins: %s)', (lowest) => {
    expect(rank([7, 7, 7], lowest)).toEqual(['1 Alice', '1 Bob', '1 Carol']);
  });

  it('returns no players when there are none', () => {
    expect(rankPlayers({ players: [], scores: {}, lowestWins: false })).toEqual([]);
  });

  it('does not change its input', () => {
    const players = [...PLAYERS];
    rankPlayers({ players, scores: { Alice: 1, Bob: 2, Carol: 3 }, lowestWins: false });
    expect(players).toEqual(PLAYERS);
  });
});
