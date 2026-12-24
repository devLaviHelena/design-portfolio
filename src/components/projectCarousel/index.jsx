import { useRef } from "react";
import './style.css'

function ProjectCarousel({ children }) {
    const galleryRef = useRef(null);

    function moveGallery(direction) {
        if (!galleryRef.current) return
        galleryRef.current.scrollBy({
            left: direction * 350,
            behavior: 'smooth'
        })
    }

    return (
        <div className="project-carousel">
            <button
                className="carousel-arrow carousel-arrow-left"
                type="button"
                onClick={() => moveGallery(-1)}
                aria-label="previous projects"
            >
                ‹
            </button>

            <div className="carousel-gallery" ref={galleryRef}>
                {children}
            </div>

            <button
                className="carousel-arrow carousel-arrow-right"
                type="button"
                onClick={() => moveGallery(1)}
                aria-label="next projects"
            >
                ›
            </button>
        </div>

    )
}

export default ProjectCarousel