import type { GameState, Player } from './types';

/** Players from first to last place. Ties keep the order the players were added. */
export function rankPlayers({
  players,
  scores,
  lowestWins,
}: Pick<GameState, 'players' | 'scores' | 'lowestWins'>): Player[] {
  const direction = lowestWins ? 1 : -1;
  return [...players].sort((a, b) => direction * (scores[a.id] - scores[b.id]));
}
