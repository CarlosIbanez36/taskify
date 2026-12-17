import React, { useState } from "react";
import Button from "../components/common/Button";
import ProjectList from "../components/layout/ProjectList";
import ProjectModal from "../components/layout/ProjectModal";
import "./BoardPage.css";

export function BoardPage() {
  const [projects, setProjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSaveProject = (newProject) => {
    setProjects((prev) => [...prev, newProject]);
  };

  const handleDeleteProject = (projectId) => {
    setProjects((prev) => prev.filter((project) => project.id !== projectId));
  };

  return (
    <main className="board-page">
      <header className="board-page__header">
        <h1>Tablero</h1>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          + Añadir proyecto
        </Button>
      </header>

      <ProjectList projects={projects} onDeleteProject={handleDeleteProject} />

      <ProjectModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveProject}
      />
    </main>
  );
}

export default BoardPage;
