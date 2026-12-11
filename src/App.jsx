import { useState } from "react";
import BoardHeader from "./components/board/BoardHeader/BoardHeader";
import Sidebar from "./components/layout/Sidebar";

function App() {
  // 1. Movemos la lista de proyectos aquí para compartirla con ambos componentes
  const [proyectos] = useState([
    { id: 1, nombre: 'Primer proyecto' },
    { id: 2, nombre: 'Nombre proyecto' },
    { id: 3, nombre: 'Personal' }
  ]);

  // 2. Guardamos el ID del proyecto activo (por defecto el 2, como tenías en Sidebar)
  const [activeProjectId, setActiveProjectId] = useState(2);

  // 3. Buscamos el objeto completo del proyecto activo para pasárselo al Header
  const activeProject = proyectos.find((p) => p.id === activeProjectId);

  return (
    <>
      <style>{`
        .appLayout {
          display: flex;
          flex-direction: row;
          min-height: 100vh;
          width: 100%;
        }
        .mainContent {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
        }
        .tasksGrid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          padding: 0 1.5rem 1.5rem;
        }
        .taskCard {
          background: #f3f4f6;
          padding: 1rem;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
        }

        @media (max-width: 1024px) {
          .appLayout {
            flex-direction: column;
          }
          .tasksGrid {
            grid-template-columns: repeat(2, 1fr);
            padding: 0 1rem 1rem;
          }
        }

        @media (max-width: 768px) {
          .tasksGrid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="appLayout">
        {/* 4. Pasamos proyectos, el ID activo y la función para cambiarlo */}
        <Sidebar 
          proyectos={proyectos}
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
        />

        <main className="mainContent">
          {/* 5. Pasamos el proyecto activo al Header */}
          <BoardHeader project={activeProject} />
          
          <div className="tasksGrid">
            <div className="taskCard">Tarea de prueba 1</div>
            <div className="taskCard">Tarea de prueba 2</div>
            <div className="taskCard">Tarea de prueba 3</div>
          </div>
        </main>
      </div>
    </>
  );
}

export default App;