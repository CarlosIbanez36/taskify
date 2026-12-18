import { useEffect, useState } from "react";
import { dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import styles from "./BoardColumn.module.css";
import { ICONS } from "../../common/Icon/icons";
import IconButton from "../../common/IconButton/IconButton";
import TaskCard from "../TaskCard/TaskCard";

function BoardColumn({ title, status, items = [], clearAll = false }) {
  const [taskListElement, setTaskListElement] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [placeholderHeight, setPlaceholderHeight] = useState(null);

  const itemsCount = items.length;

  useEffect(() => {
    if (!taskListElement) {
      return undefined;
    }

    return dropTargetForElements({
      element: taskListElement,
      canDrop: ({ source }) => source.data.type === "task",
      getData: () => ({ type: "column", status }),
      onDrag: ({ self, source, location }) => {
        const lastCard = taskListElement.children[itemsCount - 1];
        const isBelowLastCard =
          itemsCount === 0 || location.current.input.clientY > lastCard.getBoundingClientRect().bottom;
        const isOverColumnOnly = location.current.dropTargets[0].element === self.element && isBelowLastCard;
        const isLastOfSameColumn = source.data.status === status && source.data.index === itemsCount - 1;

        setIsDragOver(true);
        setPlaceholderHeight(isOverColumnOnly && !isLastOfSameColumn ? source.data.height : null);
      },
      onDragLeave: () => {
        setIsDragOver(false);
        setPlaceholderHeight(null);
      },
      onDrop: () => {
        setIsDragOver(false);
        setPlaceholderHeight(null);
      },
    });
  }, [status, itemsCount, taskListElement]);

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
        className={`${styles.taskList} ${items.length === 0 && placeholderHeight === null ? styles.emptyList : ""} ${isDragOver ? styles.dragOver : ""
          }`}
        aria-label={`Lista de tareas en ${title}`}
      >
        {items.length === 0 && placeholderHeight === null && <span className={styles.emptyState}>No hay tareas</span>}
        {items.map(({ id, ...task }, index) => (
          <TaskCard key={id} id={id} index={index} {...task} />
        ))}
        {placeholderHeight !== null && (
          <div className={styles.placeholder} style={{ height: placeholderHeight }} aria-hidden="true" />
        )}
      </div>
    </section>
  );
}

export default BoardColumn;
