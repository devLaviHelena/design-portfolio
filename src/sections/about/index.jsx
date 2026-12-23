import './style.css'

function About(){
    return (
       <section className="about" id="about">

        <div className="about-image">
            <div className="photo-placeholder">
                <img src="/images/profile.jpg" alt="profile" />
            </div>
        </div>

        <div className="about-content">
            <h2 className="about-title">Hi, I'm <br /> Lavínia! </h2>

            <div className="about-description">
                <p>I'm a creative designer passionate about
            visual communication, digital experiences
            and storytelling. </p>
                <p>I enjoy exploring different forms of
            expression, combining creativity,
            aesthetics and technology to bring
            ideas to life.</p>
            <p>My journey started with curiosity and
            the desire to create. Since then, I've
            been developing my skills in graphic
            design, image editing and digital media.</p>
            </div>

            <span className="about-skills">LOGOS CANVA, GIMP, CAPCUT, FIGMA.</span>

        </div>


       </section>
    )
}

export default About