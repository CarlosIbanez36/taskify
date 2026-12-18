import { useEffect, useState } from "react";
import Sortable from "sortablejs";
import styles from "./BoardColumn.module.css";
import { ICONS } from "../../common/Icon/icons";
import IconButton from "../../common/IconButton/IconButton";
import TaskCard from "../TaskCard/TaskCard";

<<<<<<< HEAD
function BoardColumn({
  title,
  status,
  items = [],
  isDragOver = false,
  onDragStart,
  onDragOver,
  onDragEnd,
  onDrop,
  clearAll = false,
  onClear,
}) {
=======
function BoardColumn({ title, status, items = [], dropIndicator = null, clearAll = false, onClear, onMoveTask }) {
>>>>>>> 83da819 (feat(board): add functionality to move tasks between adjacent columns)
  const [taskListElement, setTaskListElement] = useState(null);

  useEffect(() => {
    if (!taskListElement) {
      return undefined;
    }

    const sortable = Sortable.create(taskListElement, {
      group: "tasks",
      animation: 150,
      draggable: "[data-task-id]",
      ghostClass: styles.sortableGhost,
      chosenClass: styles.sortableChosen,
      onStart: ({ item }) => {
        onDragStart(item.dataset.taskId, status);
        onDragOver(status);
      },
      onMove: ({ to }) => {
        onDragOver(to.dataset.status);
      },
      onEnd: ({ item, from, to, oldIndex, oldDraggableIndex, newDraggableIndex }) => {
        const targetIndex = newDraggableIndex ?? Array.from(to.querySelectorAll("[data-task-id]")).indexOf(item);

        item.remove();
        from.insertBefore(item, from.children[oldIndex] ?? null);
        onDragEnd(false);

        if (targetIndex === -1) {
          onDragOver(null);
          console.error("No se pudo determinar la posición de la tarea.");
          return;
        }

        onDrop(item.dataset.taskId, status, to.dataset.status, oldDraggableIndex, targetIndex);
      },
    });

    return () => sortable.destroy();
  }, [status, taskListElement, onDragStart, onDragOver, onDragEnd, onDrop]);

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
              disabled={items.length === 0}
              onClick={onClear}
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
        data-status={status}
        aria-label={`Lista de tareas en ${title}`}
      >
<<<<<<< HEAD
        {items.length === 0 && <span className={styles.emptyState}>No hay tareas</span>}
        {items.map(({ id, ...task }) => (
          <TaskCard key={id} id={id} {...task} />
=======
        {items.length === 0 && !hasEndPlaceholder && <span className={styles.emptyState}>No hay tareas</span>}
        {items.map(({ id, ...task }, index) => (
          <TaskCard
            key={id}
            id={id}
            index={index}
            dropEdge={dropIndicator?.taskId === id ? dropIndicator.edge : null}
            placeholderHeight={dropIndicator?.height}
            onMoveTask={onMoveTask}
            {...task}
          />
>>>>>>> 83da819 (feat(board): add functionality to move tasks between adjacent columns)
        ))}
      </div>
    </section>
  );
}

export default BoardColumn;
