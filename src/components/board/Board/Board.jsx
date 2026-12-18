import { useEffect, useState } from "react";
import { monitorForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { extractClosestEdge } from "@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge/extract-closest-edge";
import { announce } from "@atlaskit/pragmatic-drag-and-drop-live-region";
import styles from "./Board.module.css";
import initialTasks from "../../../data/mocks/task.json";
import BoardColumn from "../BoardColumn/BoardColumn";
import { TASK_STATUSES, TASK_STATUS, TASK_STATUS_LABELS } from "../../../utils/constants";
import { groupTasks, moveTask, sortTasksByStatus } from "../../../utils/taskUtils";

function findTarget(location) {
  return location.current.dropTargets.find(({ data }) => data.type === "task" || data.type === "column");
}

function getDropIndicator(source, location) {
  const target = findTarget(location);

  if (!target) {
    return null;
  }

  const { data } = target;
  const { taskId, status, index, height } = source.data;
  const isSameColumn = data.status === status;

  if (data.type === "column") {
    return isSameColumn && index === data.itemsCount - 1
      ? null
      : { status: data.status, taskId: null, edge: "bottom", height };
  }

  const edge = extractClosestEdge(data);
  const isSameOrAdjacent = data.taskId === taskId || (isSameColumn && index === data.index + (edge === "top" ? -1 : 1));

  return isSameOrAdjacent ? null : { status: data.status, taskId: data.taskId, edge, height };
}

function isSameIndicator(first, second) {
  return (
    first?.status === second?.status &&
    first?.taskId === second?.taskId &&
    first?.edge === second?.edge &&
    first?.height === second?.height
  );
}

function Board() {
  const [itemsByStatus, setItemsByStatus] = useState(() => groupTasks(initialTasks));
  const [dropIndicator, setDropIndicator] = useState(null);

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

  const sortedItemsByStatus = sortTasksByStatus(itemsByStatus);

  return (
    <section className={styles.board}>
      {TASK_STATUSES.map((status) => (
        <BoardColumn
          key={status}
          title={TASK_STATUS_LABELS[status] ?? status}
          status={status}
          items={sortedItemsByStatus[status]}
          dropIndicator={dropIndicator?.status === status ? dropIndicator : null}
          clearAll={status === TASK_STATUS.COMPLETED}
        />
      ))}
    </section>
  );
}

export default Board;
