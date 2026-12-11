import { useState } from "react";
import BoardHeader from "../board/BoardHeader/BoardHeader";
import Sidebar from "./Sidebar";
import styles from "./DashboardLayout.module.css";

// 1. Recibimos { children } en los parámetros
function DashboardLayout({ children }) {
  const [proyectos] = useState([
    { id: 1, nombre: 'Primer proyecto' },
    { id: 2, nombre: 'Nombre proyecto' },
    { id: 3, nombre: 'Personal' }
  ]);

  const [activeProjectId, setActiveProjectId] = useState(2);
  const activeProject = proyectos.find((p) => p.id === activeProjectId);

  return (
    <div className={styles.wrapper}>
      <div className={styles.appLayout}>
        <Sidebar 
          proyectos={proyectos}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
        />

        <main className={styles.mainContent}>
          <BoardHeader project={activeProject} />
          
          {/* 2. Aquí aparecerá lo que tu compañero meta dentro de <DashboardLayout> */}
          {children}
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;