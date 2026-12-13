import assert from 'node:assert/strict'
import { start, move, botMove, finishedRows, total } from '../src/lib/nim.ts'

for (const first of ['you', 'bot']) {
  let games = 0, wins = 0
  function visit(game, perfect) {
    const left = total - game.taken.length
    if (!left) {
      games++
      const won = game.taken.at(-1) === 'you'
      if (won) wins++
      assert.equal(won, first === 'bot' && perfect)
      assert.equal(finishedRows(game, 'you'), won)
      if (first === 'you') assert.ok(finishedRows(game, 'bot'))
      assert.equal(move(game, game.turn, 1), game)
      return
    }
    if (game.turn === 'bot') {
      assert.equal(move(game, 'you', 1), game)
      const next = botMove(game)
      assert.equal(next.last, left % 4 || 1)
      visit(next, perfect)
    } else {
      for (let n = 1; n <= Math.min(3, left); n++) {
        visit(move(game, 'you', n), perfect && n + game.last === 4)
      }
    }
  }
  visit(start(first), true)
  assert.equal(wins, first === 'bot' ? 1 : 0)
  console.log(first, 'first:', games, 'games,', wins, 'visitor wins')
}
