import NimBoard from './NimBoard'

export default function Hero() {
  return <section id="hero">
    <div className="wrap">
      <div className="intro">
        <h1>Hi, I’m Mr. B.</h1>
        <p>I’m Nata’ani Bitselley-Romo. I’m studying math at UNC Wilmington to become a teacher, and I build things you can play with.</p>
        <div className="links"><a className="action" href="/tutoring/">Math tutoring</a>
          <a href="#projects">See my projects</a></div>
      </div>
      <NimBoard />
    </div>
  </section>
}
