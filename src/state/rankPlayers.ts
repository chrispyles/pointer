import type { GameState, Player } from './types';

export interface RankedPlayer {
  player: Player;
  /** Tied players share a rank, and the ranks they take up are skipped: 1, 1, 3. */
  rank: number;
}

/** Players from first to last place. Everyone ranked 1 is winning. */
export function rankPlayers({
  players,
  scores,
  lowestWins,
}: Pick<GameState, 'players' | 'scores' | 'lowestWins'>): RankedPlayer[] {
  const direction = lowestWins ? 1 : -1;
  const sorted = [...players].sort((a, b) => direction * (scores[a.id] - scores[b.id]));
  return sorted.map((player) => ({
    player,
    rank: sorted.findIndex((other) => scores[other.id] === scores[player.id]) + 1,
  }));
}
