import Skills from './Skills'

export default function About() {
  return <section className="wrap split" id="about">
    <div>
      <h2>About me</h2>
      <p>I’m studying mathematics at UNC Wilmington and working toward becoming a math teacher. I want students to see why a step works, because that’s what they’ll still have when the numbers change on the test.</p>
      <p>I also have a degree in software development. I think the best technology is technology that teaches.</p>
      <p>I also spent almost five years as a game master at an escape room, watching teams get stuck and deciding when to give a hint.</p>
      <div className="links"><a href="/resume.pdf">Resume (PDF)</a></div>
    </div>
    <div>
      <h3>Education</h3>
      <p><strong>B.A. in Mathematics, in progress</strong><br/>University of North Carolina Wilmington</p>
      <p><strong>A.A.S. in Software Development</strong><br/>Coastal Carolina Community College</p>
      <Skills />
    </div>
  </section>
}
