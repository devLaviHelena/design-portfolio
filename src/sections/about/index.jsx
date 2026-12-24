import './style.css'
import profile from '../../assets/img/profile.jpg'
import canva from '../../assets/tools/canva.svg'
import capcut from '../../assets/tools/capcut.svg'
import figma from '../../assets/tools/figma.svg'
import gimp from '../../assets/tools/gimp.svg'

function About(){
    return (
       <section className="about" id="about">

        <span className="about-label">about me</span>

        <div className="about-image">
            <div className="photo-placeholder">
                <img src={profile} alt="profile" />
            </div>
        </div>

        <div className="about-content">
            <h2 className="about-title">hi, I'm <br /> Lavínia! </h2>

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

            <div className="about-tools">
                <img src={canva} alt="canva" />
                <img src={capcut} alt="capcut" />
                <img src={figma} alt="figma" />
                <img src={gimp} alt="gimp" />
            </div>

        </div>


       </section>
    )
}

export default About