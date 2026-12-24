import ProjectCard from '../../components/projectCard'
import ProjectCarousel from '../../components/projectCarousel';
import './style.css';

const projects = [
    {
        id: 1,
        image: null,
        description: 'description of the first art',
        alt: 'first Mãos de Fada Studio art',
        size: 'landscape'
    },
    {
        id: 2,
        image: null,
        description: 'description of the second art',
        alt: 'second Mãos de Fada Studio art',
        size: 'portrait'
    },
    {
        id: 3,
        image: null,
        description: 'description of the third art',
        alt: 'third Mãos de Fada Studio art',
        size: 'landscape'
    },
    {
        id: 4,
        image: null,
        description: 'description of the fourth art',
        alt: 'fourth Mãos de Fada Studio art',
        size: 'landscape'
    },
    {
        id: 5,
        image: null,
        description: 'description of the fifth art',
        alt: 'fifth Mãos de Fada Studio art',
        size: 'portrait'
    },
    {
        id: 6,
        image: null,
        description: 'description of the sixth art',
        alt: 'sixth Mãos de Fada Studio art',
        size: 'landscape'
    }
]

function StudioProjects() {



    return (
        <section className="studio-projects" id="studio-projects">

            <span className="studio-label">projects I</span>

            <h2 className="studio-title">@maos.defadastudio</h2>

            <div className="studio-band"> </div>

            <div className="studio-gallery-container">

               <ProjectCarousel>
                {projects.map((project) => (
                    <ProjectCard 
                    key={project.id}
                    image={project.image}
                    description={project.description}
                    alt={project.alt}
                    size={project.size}
                    />
                ))}
               </ProjectCarousel>

            </div>

        </section>
    )
}

export default StudioProjects