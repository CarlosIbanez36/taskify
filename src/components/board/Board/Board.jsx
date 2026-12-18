import { useEffect, useState } from "react";
import { monitorForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { announce } from "@atlaskit/pragmatic-drag-and-drop-live-region";
import styles from "./Board.module.css";
import initialTasks from "../../../data/mocks/task.json";
import BoardColumn from "../BoardColumn/BoardColumn";
import { TASK_STATUSES, TASK_STATUS, TASK_STATUS_LABELS } from "../../../utils/constants";
import { groupTasks, moveTask, sortTasksByStatus } from "../../../utils/taskUtils";

function Board() {
  const [itemsByStatus, setItemsByStatus] = useState(() => groupTasks(initialTasks));

  useEffect(
    () =>
      monitorForElements({
        canMonitor: ({ source }) => source.data.type === "task",
        onDragStart: ({ source }) => {
          announce(`Moviendo la tarea ${source.data.title}.`);
        },
        onDrop: ({ source, location }) => {
          const target = location.current.dropTargets.find(
            ({ data }) => data.type === "task" || data.type === "column",
          );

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

  const sortedItemsByStatus = sortTasksByStatus(itemsByStatus);

  return (
    <section className={styles.board}>
      {TASK_STATUSES.map((status) => (
        <BoardColumn
          key={status}
          title={TASK_STATUS_LABELS[status] ?? status}
          status={status}
          items={sortedItemsByStatus[status]}
          clearAll={status === TASK_STATUS.COMPLETED}
        />
      ))}
    </section>
  );
}

export default Board;
