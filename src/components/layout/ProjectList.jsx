import React from "react";
import ProjectItem from "./ProjectItem";
import "./ProjectList.css";

export function ProjectList({ projects = [], onDeleteProject }) {
  if (projects.length === 0) {
    return (
      <p className="project-list__empty">
        Aún no hay proyectos. Crea el primero con + Añadir proyecto.
      </p>
    );
  }

  return (
    <section className="project-list" aria-label="Lista de proyectos">
      {projects.map((project) => (
        <ProjectItem
          key={project.id}
          project={project}
          onDeleteProject={onDeleteProject}
        />
      ))}
    </section>
  );
}

export default ProjectList;
