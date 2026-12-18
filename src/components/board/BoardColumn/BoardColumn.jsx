import { useEffect, useState } from "react";
import { dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import styles from "./BoardColumn.module.css";
import { ICONS } from "../../common/Icon/icons";
import IconButton from "../../common/IconButton/IconButton";
import TaskCard from "../TaskCard/TaskCard";

function BoardColumn({ title, status, items = [], clearAll = false }) {
  const [taskListElement, setTaskListElement] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);

  useEffect(() => {
    if (!taskListElement) {
      return undefined;
    }

    return dropTargetForElements({
      element: taskListElement,
      canDrop: ({ source }) => source.data.type === "task",
      getData: () => ({ type: "column", status }),
      onDragEnter: () => setIsDragOver(true),
      onDragLeave: () => setIsDragOver(false),
      onDrop: () => setIsDragOver(false),
    });
  }, [status, taskListElement]);

  return (
    <section className={styles.section}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h2 className={styles.title}>{title}</h2>
          <span className={styles.badged} aria-label={`${items.length} tareas`}>
            {items.length}
          </span>
        </div>
        <div className={styles.actions}>
          {clearAll && (
            <button
              type="button"
              className={styles.clearButton}
              title={`Limpiar todas las tareas de ${title}`}
              aria-label={`Limpiar todas las tareas de ${title}`}
            >
              Limpiar todo
            </button>
          )}
          <IconButton
            icon={ICONS.PLUS}
            className={styles.addButton}
            title={`Añadir tarea a ${title}`}
            label={`Añadir tarea a ${title}`}
          />
        </div>
      </header>
      <div
        ref={setTaskListElement}
        className={`${styles.taskList} ${items.length === 0 ? styles.emptyList : ""} ${isDragOver ? styles.dragOver : ""
          }`}
        aria-label={`Lista de tareas en ${title}`}
      >
        {items.length === 0 ? (
          <span className={styles.emptyState}>No hay tareas</span>
        ) : (
          items.map(({ id, ...task }) => <TaskCard key={id} id={id} {...task} />)
        )}
      </div>
    </section>
  );
}

export default BoardColumn;
