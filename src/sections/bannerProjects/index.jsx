import './style.css'
import ProjectCard from '../../components/projectCard'
import ProjectCarousel from '../../components/projectCarousel'

const banners = [
    {
        id: 1,
        image: null,
        alt: 'first banner church',
        size: 'square'
    },
    {
        id: 2,
        image: null,
        alt: 'second banner church',
        size: 'square'
    },
    {
        id: 3,
        image: null,
        alt: 'third banner church',
        size: 'square'
    },
    {
        id: 4,
        image: null,
        alt: 'fourth banner church',
        size: 'square'
    },
    {
        id: 5,
        image: null,
        alt: 'fifth banner church',
        size: 'square'
    },
    {
        id: 5,
        image: null,
        alt: 'sixth banner church',
        size: 'square'
    }
]

function BannerProjects() {
    return (
        <section className="banner-projects" id="banner-projects">
            <span className="banner-label">projects II</span>

            <div className="banner-heading">
                <h2>banners culto</h2>

                <p>SOMETIMES I MAKE SOME BANNERS FOR THE
                    LOCALS CHURCH, MOST FOR MY MINISTRY.</p>
            </div>

            <div className="banner-band"></div>

            <ProjectCarousel>
                {banners.map((banner) => (
                    <ProjectCard
                    key={banner.id}
                    image={banner.image}
                    alt={banner.alt}
                    size={banner.size}
                    showDescription={false}
                    hoverEffect={true}
                    />
                ))}
            </ProjectCarousel>
        </section>
    )
}

export default BannerProjects