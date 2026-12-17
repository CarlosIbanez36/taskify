import React from "react";
import Button from "../common/Button";
import "./ProjectItem.css";

export function ProjectItem({ project, onDeleteProject }) {
  if (!project) return null;

  return (
    <article className="project-item">
      <div className="project-item__info">
        <h2 className="project-item__title">{project.title}</h2>
        {project.description && (
          <p className="project-item__description">{project.description}</p>
        )}
      </div>

      {onDeleteProject && (
        <Button
          variant="danger"
          size="sm"
          onClick={() => onDeleteProject(project.id)}
        >
          Eliminar
        </Button>
      )}
    </article>
  );
}

export default ProjectItem;
