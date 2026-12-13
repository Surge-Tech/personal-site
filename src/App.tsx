import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return <ThemeProvider>
    <a className="skip" href="#main">Skip to main content</a>
    <Navbar />
    <main id="main">
      <Hero />
      <Projects />
      <section id="tutoring">
        <div className="wrap split">
          <div>
            <h2>Stuck on a math problem?</h2>
            <p>I tutor Algebra 1, Geometry, Algebra 2 and Trigonometry, one on one. Online, or in person in Wilmington.</p>
            <p><strong>$25 for a 60-minute session.</strong></p>
            <div className="links">
              <a className="action" href="/tutoring/">See how tutoring works</a>
              <a href="/tutoring/linear-equations-practice-pack.pdf">Get the free practice pack (PDF)</a>
            </div>
          </div>
          <div className="pages">
            <img src="/tutoring/pack-skill.webp" width="720" height="932" loading="lazy" alt="Worked example distributing a negative number" />
            <img src="/tutoring/pack-mistakes.webp" width="720" height="932" loading="lazy" alt="Practice sheet asking students to find mistakes in four equations" />
          </div>
        </div>
      </section>
      <About />
      <Contact />
    </main>
    <Footer />
  </ThemeProvider>
}
