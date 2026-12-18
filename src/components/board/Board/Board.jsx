import { useCallback, useState } from "react";
import styles from "./Board.module.css";
import initialTasks from "../../../data/mocks/task.json";
import BoardColumn from "../BoardColumn/BoardColumn";
import { TASK_STATUSES, TASK_STATUS, TASK_STATUS_LABELS } from "../../../utils/constants";
import { groupTasks, moveTaskToIndex, sortTasksByStatus } from "../../../utils/taskUtils";

function Board() {
  const [itemsByStatus, setItemsByStatus] = useState(() => groupTasks(initialTasks));
  const [dragOverStatus, setDragOverStatus] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const clearCompletedTasks = () => {
    const completedCount = itemsByStatus[TASK_STATUS.COMPLETED].length;

    if (completedCount === 0) {
      return;
    }

    setItemsByStatus((currentItems) => ({
      ...currentItems,
      [TASK_STATUS.COMPLETED]: [],
    }));
  };

<<<<<<< HEAD
=======
  const moveTaskToAdjacentColumn = (taskId, sourceStatus, direction, title) => {
    const targetStatus = TASK_STATUSES[TASK_STATUSES.indexOf(sourceStatus) + direction];

    if (!targetStatus) {
      return;
    }

    setItemsByStatus((currentItems) =>
      moveTask(currentItems, taskId, sourceStatus, {
        type: "column",
        status: targetStatus,
      }),
    );

    announce(`${title} movida a ${TASK_STATUS_LABELS[targetStatus]}.`);
  };

  useEffect(
    () =>
      monitorForElements({
        canMonitor: ({ source }) => source.data.type === "task",
        onDragStart: ({ source }) => {
          announce(`Moviendo la tarea ${source.data.title}.`);
        },
        onDrag: ({ source, location }) => {
          const next = getDropIndicator(source, location);

          setDropIndicator((current) => (isSameIndicator(current, next) ? current : next));
        },
        onDrop: ({ source, location }) => {
          const target = findTarget(location);

          setDropIndicator(null);

          if (!target || target.data.taskId === source.data.taskId) {
            announce(`Movimiento de ${source.data.title} cancelado.`);
            return;
          }

          setItemsByStatus((currentItems) =>
            moveTask(currentItems, source.data.taskId, source.data.status, target.data),
          );

          announce(`${source.data.title} movida a ${TASK_STATUS_LABELS[target.data.status]}.`);
        },
      }),
    [],
  );

>>>>>>> 83da819 (feat(board): add functionality to move tasks between adjacent columns)
  const sortedItemsByStatus = sortTasksByStatus(itemsByStatus);

  const handleDragStart = useCallback(
    (taskId, status) => {
      const task = itemsByStatus[status].find((item) => item.id === taskId);
      setIsDragging(true);
      setAnnouncement(`Moviendo la tarea ${task.title}.`);
    },
    [itemsByStatus],
  );

  const handleDrop = useCallback(
    (taskId, sourceStatus, targetStatus, sourceIndex, targetIndex) => {
      setDragOverStatus(null);

      const task = itemsByStatus[sourceStatus].find((item) => item.id === taskId);
      if (sourceStatus === targetStatus && sourceIndex === targetIndex) {
        setAnnouncement(`Movimiento de ${task.title} cancelado.`);
        return;
      }

      setItemsByStatus((currentItems) =>
        moveTaskToIndex(currentItems, taskId, sourceStatus, targetStatus, targetIndex),
      );

      setAnnouncement(`${task.title} movida a ${TASK_STATUS_LABELS[targetStatus]}.`);
    },
    [itemsByStatus],
  );

  return (
<<<<<<< HEAD
    <>
      <section className={styles.board} data-dragging={isDragging}>
        {TASK_STATUSES.map((status) => (
          <BoardColumn
            key={status}
            title={TASK_STATUS_LABELS[status] ?? status}
            status={status}
            items={sortedItemsByStatus[status]}
            isDragOver={dragOverStatus === status}
            onDragStart={handleDragStart}
            onDragOver={setDragOverStatus}
            onDragEnd={setIsDragging}
            onDrop={handleDrop}
            clearAll={status === TASK_STATUS.COMPLETED}
            onClear={clearCompletedTasks}
          />
        ))}
      </section>
      <p className={styles.liveRegion} role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </>
=======
    <section className={styles.board}>
      {TASK_STATUSES.map((status) => (
        <BoardColumn
          key={status}
          title={TASK_STATUS_LABELS[status] ?? status}
          status={status}
          items={sortedItemsByStatus[status]}
          dropIndicator={dropIndicator?.status === status ? dropIndicator : null}
          clearAll={status === TASK_STATUS.COMPLETED}
          onClear={clearCompletedTasks}
          onMoveTask={moveTaskToAdjacentColumn}
        />
      ))}
    </section>
>>>>>>> 83da819 (feat(board): add functionality to move tasks between adjacent columns)
  );
}

export default Board;
