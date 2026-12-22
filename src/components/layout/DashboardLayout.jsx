import { useEffect, useState } from "react";
import BoardHeader from "../board/BoardHeader/BoardHeader";
import Sidebar from "./Sidebar";
import styles from "./DashboardLayout.module.css";
import initialProjects from "../../data/mocks/project.json"

function DashboardLayout({ children }) {
  // const [proyectos] = useState([
  //   { id: 1, nombre: 'Primer proyecto' },
  //   { id: 2, nombre: 'Nombre proyecto' },
  //   { id: 3, nombre: 'Personal' }
  // ]);

  const [activeProjectId, setActiveProjectId] = useState("project2");
  const [darkMode, setDarkMode] = useState(false);
  const [projects, setProjects] = useState(initialProjects);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    return () => document.documentElement.classList.remove("dark");
  }, [darkMode]);

  // const activeProject = proyectos.find((p) => p.id === activeProjectId);
  const activeProject = projects.find((p) => p.id === activeProjectId);
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  function onDeleteProject(projectId){

  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.appLayout}>
        <Sidebar 
          // proyectos={proyectos}
          onDeleteProject={onDeleteProject}
          proyectos={projects}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />

        <main className={styles.mainContent}>
          <BoardHeader project={activeProject} />
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;