export type Player = 'you' | 'bot'
export type Game = { taken: Player[], turn: Player, last: number }
export const total = 16

export function start(turn: Player): Game {
  return { taken: [], turn, last: 0 }
}

export function move(game: Game, player: Player, count: number): Game {
  const left = total - game.taken.length
  if (player !== game.turn || !Number.isInteger(count) || count < 1 || count > Math.min(left, 3)) return game
  return {
    taken: game.taken.concat(Array<Player>(count).fill(player)),
    turn: player === 'bot' ? 'you' : 'bot',
    last: count,
  }
}

export function botMove(game: Game) {
  return move(game, 'bot', (total - game.taken.length) % 4 || 1)
}

export function finishedRows(game: Game, player: Player) {
  return [3, 7, 11, 15].every(i => game.taken[i] === player)
}
