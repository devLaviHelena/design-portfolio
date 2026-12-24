import { useState } from 'react';
import './style.css';

function ProjectCard({
    image,
    description,
    alt = 'Project art',
    size = 'landscape',
    showDescription = true,
    hoverEffect = false
}) {

    const [isOpen, setIsOpen] = useState(false);
    const hasDescription = showDescription && Boolean(description)

    return (
        <article className={`project-card ${size} ${hoverEffect ? 'hover-effect' : ''}`}>

            <div className="project-card-image">
                {image ? (
                    <img src={image} alt={alt} />
                ) : (
                    <span>Project image not available.</span>
                )}
            </div>

            {hasDescription && (
                <>
                    <button
                        className="project-card-button"
                        onClick={() => setIsOpen(!isOpen)}
                        aria-expanded={isOpen}
                        aria-label={isOpen ? 'hide description' : 'show description'}
                    >
                        {isOpen ? '^' : '⌄'}
                    </button>

                    {isOpen && (
                        <p className="project-card-description">
                            {description}
                        </p>
                    )}
                </>
            )}

        </article>
    )
}

export default ProjectCard