import { useEffect, useRef, useState } from 'react'
import { botMove, finishedRows, move, start, total, type Player } from '../lib/nim'

export default function NimBoard() {
  const [game, setGame] = useState(() => start('you'))
  const controls = useRef<HTMLDivElement>(null)
  const restore = useRef(false)
  const left = total - game.taken.length
  const waiting = game.turn === 'bot' && left > 0
  const won = game.taken[total - 1] === 'you'

  useEffect(() => {
    if (!waiting) return
    const instant = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = window.setTimeout(() => setGame(botMove), instant ? 0 : 600)
    return () => clearTimeout(timer)
  }, [waiting, game])

  useEffect(() => {
    if (waiting || !restore.current) return
    restore.current = false
    if (document.activeElement === document.body) controls.current?.querySelector('button')?.focus()
  }, [waiting, game])

  function reset(first: Player) {
    restore.current = true
    setGame(start(first))
  }

  function take(n: number) {
    restore.current = controls.current?.contains(document.activeElement) ?? false
    setGame(current => move(current, 'you', n))
  }

  const status = left ? waiting ? 'Bot’s turn.' : 'Your turn.' : won ? 'You won!' : 'Bot wins.'
  const botFinished = finishedRows(game, 'bot')
  return <div className="game" role="group" aria-label="Play Nim">
    <div className="scene">
      <img className="portrait" src="/headshot.webp" width="800" height="1062"
        alt="Nata’ani Bitselley-Romo smiling in a teal and black checkered haori" />
      <div className="board" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => {
          const n = i + 1 - game.taken.length
          const available = !waiting && n > 0 && n <= 3
          return <div key={i} className={available ? 'available' : ''}
            onClick={available ? () => take(n) : undefined}>
            <span className={game.taken[i] || 'stone'} />
          </div>
        })}
      </div>
    </div>
    <div className="controls" ref={controls}>
      {!!left && <><h2>Play my Nim bot</h2>
        <p>Take 1, 2 or 3 stones. Whoever takes the last one wins.</p></>}
      <div role="status" aria-live="polite" aria-atomic="true">
        {game.turn === 'you' && game.last > 0 && <>Bot took {game.last}. </>}
        {status} {left} {left === 1 ? 'stone' : 'stones'} left.
      </div>
      {left ? <div className="moves">{[1,2,3].map(n =>
        <button key={n} disabled={waiting || n > left} onClick={() => take(n)}>Take {n}</button>)}</div>
        : <>
          <p className="note">{won ? 'You finished every row. That’s the whole trick.' :
            botFinished ? 'Notice who finished every row?' : 'You had it for a while. Try to finish every row of four.'}</p>
          {won ? <p>Leave a multiple of four and the other player can’t catch up.</p> :
            botFinished && <p>However many you take, the bot takes enough to finish the four. Going second wins from 16.</p>}
          <div className="moves">
            <button onClick={() => reset('bot')}>Bot goes first</button>
            <button onClick={() => reset('you')}>I’ll go first</button>
          </div>
        </>}
      <div className="key"><span className="you" /> You <span className="bot" /> Bot
        {left > 0 && left < total && <button onClick={() => reset('you')}>Start over</button>}
      </div>
      <a href="/last-stone/">Play the full version, The Last Stone</a>
    </div>
  </div>
}
