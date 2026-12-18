import { extractClosestEdge } from "@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge/extract-closest-edge";
import { generateKeyBetween } from "fractional-indexing";
import { TASK_STATUSES } from "./constants";

export function groupTasks(tasks) {
  return TASK_STATUSES.reduce((collection, status) => {
    collection[status] = tasks.filter((task) => task.status === status);
    return collection;
  }, {});
}

export function moveTask(itemsByStatus, taskId, sourceStatus, target) {
  const sourceItems = itemsByStatus[sourceStatus] ?? [];
  const task = sourceItems.find((item) => item.id === taskId);

  if (!task || (target.type === "task" && target.taskId === taskId)) return itemsByStatus;

  const isSameColumn = sourceStatus === target.status;
  const updatedSource = sourceItems.filter((item) => item.id !== taskId);
  const targetItems = isSameColumn ? updatedSource : [...(itemsByStatus[target.status] ?? [])];

  const targetIndex =
    target.type === "task" ? targetItems.findIndex((item) => item.id === target.taskId) : targetItems.length;

  if (targetIndex === -1) return itemsByStatus;

  const insertionIndex =
    target.type === "task" ? targetIndex + (extractClosestEdge(target) === "bottom" ? 1 : 0) : targetIndex;

  const order = generateKeyBetween(
    targetItems[insertionIndex - 1]?.order ?? null,
    targetItems[insertionIndex]?.order ?? null,
  );

  targetItems.splice(insertionIndex, 0, {
    ...task,
    status: target.status,
    order,
  });

  const result = {
    ...itemsByStatus,
    [target.status]: targetItems,
  };

  if (!isSameColumn) {
    result[sourceStatus] = updatedSource;
  }

  return result;
}

export function sortTasksByStatus(itemsByStatus) {
  return TASK_STATUSES.reduce((collection, status) => {
    collection[status] = [...itemsByStatus[status]].sort((first, second) =>
      first.order < second.order ? -1 : first.order > second.order ? 1 : 0,
    );
    return collection;
  }, {});
}
