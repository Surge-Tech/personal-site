import { useTheme } from '../context/ThemeContext'

export default function Projects() {
  const { theme } = useTheme()
  return <section id="projects">
    <div className="wrap">
      <h2>Things I’ve built</h2>
      <article className="split last">
        <div>
          <h3>The Last Stone</h3>
          <p>The game you just met, all the way down. Start with one pile, move to three rows, write a bot’s rules yourself and watch it work through every position. Then find the pattern and beat it.</p>
          <p>I built it to run live in front of an audience.</p>
          <a href="/last-stone/">Open The Last Stone</a>
        </div>
        <figure>
          <img src={theme === 'dark' ? '/projects/last-stone-dark.webp' : '/projects/last-stone.webp'} width="700" height="870" loading="lazy" alt="Winning and losing positions grouped by the number of stones left, from zero to fifteen" />
          <figcaption>All 192 positions of the three-row game. The 24 red ones are lost for whoever has to move.</figcaption>
        </figure>
      </article>
    </div>
    <article className="piano">
      <div className="wrap split">
        <div>
          <h3>Piano Waveform Visualizer</h3>
          <p>Play a note and see its wave. Play three and watch them add up to one.</p>
          <p>Made to go with a signal-processing research paper.</p>
          <a href="/fourier-tool/">Open the piano</a>
        </div>
        <figure>
          <img src="/projects/piano.webp" width="1400" height="1204" loading="lazy" alt="Three sine waves and their combined signal above the highlighted piano keys" />
          <figcaption>C, E and G together.</figcaption>
        </figure>
      </div>
    </article>
    <div className="wrap">
      <article className="split converter">
        <div>
          <h3>Unit Converter</h3>
          <p>Type on either side and the other side follows. Eleven categories, from temperature to angle.</p>
          <a href="/unit-converter/">Open the converter</a>
        </div>
        <img src="/projects/converter.webp" width="1200" height="575" loading="lazy" alt="One degree Celsius converted to 33.8 degrees Fahrenheit" />
      </article>
      <article className="quiz">
        <h3>Jeopardy</h3>
        <p>Build your own boards with text, pictures and video, then host a game night. Players buzz in from their phones, with nothing to install.</p>
        <a href="https://github.com/Surge-Tech/jeopardy">View Jeopardy on GitHub</a>
      </article>
      <a href="https://github.com/Surge-Tech">All my code on GitHub</a>
    </div>
  </section>
}
