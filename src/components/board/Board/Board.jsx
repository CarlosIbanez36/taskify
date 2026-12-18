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

  const handleMoveTask = (taskId, currentStatus, direction, title) => {
    const currentIndex = TASK_STATUSES.indexOf(currentStatus);
    const targetStatus = TASK_STATUSES[currentIndex + direction];

    if (!targetStatus) {
      return;
    }

    setItemsByStatus((currentItems) =>
      moveTaskToIndex(currentItems, taskId, currentStatus, targetStatus, currentItems[targetStatus].length),
    );

    setAnnouncement(`${title} movida a ${TASK_STATUS_LABELS[targetStatus]}.`);
  };

  return (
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
            onMoveTask={handleMoveTask}
          />
        ))}
      </section>
      <p className={styles.liveRegion} role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </>
  );
}

export default Board;
