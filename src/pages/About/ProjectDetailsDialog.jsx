import {useEffect, useRef} from "react";
import {X} from "lucide-react";
import {ProjectLinks, ProjectTags} from "./ProjectCard";

export default function ProjectDetailsDialog({project, onClose}) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        const trigger = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        dialog.showModal();
        document.body.style.overflow = "hidden";
        return () => {
            dialog.close();
            document.body.style.overflow = previousOverflow;
            trigger?.focus();
        };
    }, []);

    const closeOutside = event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) onClose();
    };

    const keepFocusInside = event => {
        if (event.key !== "Tab") return;
        const controls = event.currentTarget.querySelectorAll("button, a[href]");
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    };

    return (
        <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title"
                onCancel={event => { event.preventDefault(); onClose(); }}
                onClick={closeOutside} onKeyDown={keepFocusInside}>
            <div className="project-dialog__header">
                <h2 id="project-dialog-title">{project.title}</h2>
                <button type="button" className="project-dialog__close" onClick={onClose}
                        aria-label="Fermer les détails du projet">
                    <X size={22} aria-hidden="true"/>
                </button>
            </div>
            <img className={`project-image project-image--${project.imageFit || "cover"}`}
                 src={project.image} alt={project.title}/>
            <div className="project-dialog__content">
                {project.context && <span className="section-kicker">{project.context}</span>}
                <p>{project.description}</p>
                <ProjectTags tags={project.tags}/>
                <div className="project-actions"><ProjectLinks project={project}/></div>
            </div>
        </dialog>
    );
}
