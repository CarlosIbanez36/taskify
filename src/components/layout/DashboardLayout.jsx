import { useState } from "react";
import BoardHeader from "../board/BoardHeader/BoardHeader";
import Sidebar from "./Sidebar";
import styles from "./DashboardLayout.module.css";

function DashboardLayout({ children }) {
  const [proyectos] = useState([
    { id: 1, nombre: 'Primer proyecto' },
    { id: 2, nombre: 'Nombre proyecto' },
    { id: 3, nombre: 'Personal' }
  ]);

  const [activeProjectId, setActiveProjectId] = useState(2);
  // 1. Estado para el modo oscuro
  const [darkMode, setDarkMode] = useState(false);

  const activeProject = proyectos.find((p) => p.id === activeProjectId);
  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    /* 2. Añadimos la clase styles.dark cuando darkMode sea true */
    <div className={`${styles.wrapper} ${darkMode ? 'dark' : ''}`}>
      <div className={styles.appLayout}>
        <Sidebar 
          proyectos={proyectos}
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