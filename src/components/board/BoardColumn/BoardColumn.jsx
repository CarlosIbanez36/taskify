import styles from "./BoardColumn.module.css";

function BoardColumn({ title, items = [], clearAll = false, onClearAll }) {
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
              onClick={onClearAll}
              title={`Limpiar todas las tareas de ${title}`}
              aria-label={`Limpiar todas las tareas de ${title}`}
            >
              Limpiar todo
            </button>
          )}
          <button
            type="button"
            className={styles.addButton}
            title={`Añadir tarea a ${title}`}
            aria-label={`Añadir tarea a ${title}`}
          >
            +
          </button>
        </div>
      </header>
      <div
        className={`${styles.taskList} ${items.length > 0 ? styles.emptyList : ""}`}
        aria-label={`Lista de tareas en ${title}`}
      >
        {items.length > 0 && <span className={styles.emptyState}>No hay tareas</span>}
      </div>
    </section>
  );
}

export default BoardColumn;
