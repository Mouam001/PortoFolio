export function ProjectTags({tags}) {
    return <div className="project-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>;
}

export function ProjectLinks({project}) {
    const links = [
        project.website && {url: project.website, label: "Voir le site ↗"},
        project.repository && {url: project.repository, label: "Voir le dépôt Git ↗"},
    ].filter(Boolean);

    return links.map(({url, label}) => (
        <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="project-link">
            {label}
        </a>
    ));
}

export default function ProjectCard({project, onDetails}) {
    return (
        <article className="project-card">
            <img className={`project-image project-image--${project.imageFit || "cover"}`}
                 src={project.image} alt={project.title} loading="lazy"/>
            <div className="project-card__content">
                <h4 title={project.title}>{project.title}</h4>
                <ProjectTags tags={project.tags}/>
                <div className="project-actions">
                    {project.description && (
                        <button type="button" className="project-details-button" onClick={() => onDetails(project)}
                                aria-haspopup="dialog" aria-label={`Voir les détails : ${project.title}`}>
                            Voir les détails
                        </button>
                    )}
                    {!(project.website && project.repository) && <ProjectLinks project={project}/>}
                </div>
            </div>
        </article>
    );
}
