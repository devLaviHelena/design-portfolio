import './style.css'

function Summary() {
  return (
    <section className="summary" id="summary">

      <div className="summary-title">
        <h2>SUM <br /> MARY</h2>
      </div>

      <nav className="summary-nav">
        <a href="#about">about me</a>
        <a href="#studio-projects">projects I</a>
        <a href="#projects-two">projects II</a>
        <a href="#beginning">the beginning</a>
        <a href="#contacts">contacts</a>
      </nav>
    </section>
  )
}

export default Summary