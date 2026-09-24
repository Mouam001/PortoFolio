import {useState} from "react";
import {engagements} from "../../data/engagements";
import ProjectCard from "./ProjectCard";
import ProjectDetailsDialog from "./ProjectDetailsDialog";
import "./about.css";

export default function AboutView({about, projects}) {
    const [selectedProject, setSelectedProject] = useState(null);

    return (
        <section id="about-me" className="about">
            <div className="about__intro">
                <h2>{about.title}</h2>
                {about.paragraphs.map(p => <p key={p}>{p}</p>)}
                <div className="about__engagements" aria-labelledby="engagements-title">
                    <h3 id="engagements-title">Engagements</h3>
                    <div className="engagements-grid">
                        {engagements.map(engagement => (
                            <a className="engagement-card" key={engagement.name} href={engagement.website}
                               target="_blank" rel="noopener noreferrer">
                                <strong>{engagement.name}</strong>
                                <span className="engagement-card__role">{engagement.role}</span>
                                <span className="engagement-card__summary">{engagement.summary}</span>
                                <span className="engagement-card__link">Découvrir ↗</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
            <div className="about__projects">
                <div className="about__projects-header">
                    <span className="section-kicker">Réalisations</span>
                    <h3>Projets sélectionnés</h3>
                </div>
                <div className="projects__grid">
                    {projects.map(project => (
                        <ProjectCard key={project.title} project={project} onDetails={setSelectedProject}/>
                    ))}
                </div>
            </div>
            {selectedProject && <ProjectDetailsDialog project={selectedProject} onClose={() => setSelectedProject(null)}/>}
        </section>
    );
}
