import { generateKeyBetween } from "fractional-indexing";
import { TASK_STATUSES } from "./constants";

export function groupTasks(tasks) {
  return TASK_STATUSES.reduce((collection, status) => {
    collection[status] = tasks.filter((task) => task.status === status);
    return collection;
  }, {});
}

export function moveTaskToIndex(itemsByStatus, taskId, sourceStatus, targetStatus, targetIndex) {
  const sourceItems = itemsByStatus[sourceStatus] ?? [];
  const task = sourceItems.find((item) => item.id === taskId);

  if (!task) return itemsByStatus;

  const isSameColumn = sourceStatus === targetStatus;
  const updatedSource = sourceItems.filter((item) => item.id !== taskId);
  const targetItems = isSameColumn ? updatedSource : [...(itemsByStatus[targetStatus] ?? [])];
  const insertionIndex = Math.max(0, Math.min(targetIndex, targetItems.length));

  const order = generateKeyBetween(
    targetItems[insertionIndex - 1]?.order ?? null,
    targetItems[insertionIndex]?.order ?? null,
  );

  targetItems.splice(insertionIndex, 0, {
    ...task,
    status: targetStatus,
    order,
  });

  const result = {
    ...itemsByStatus,
    [targetStatus]: targetItems,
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
