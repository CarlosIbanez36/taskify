export const TASK_STATUS = Object.freeze({
  PENDING: "pending",
  IN_PROGRESS: "in_progress",
  REVIEW: "review",
  COMPLETED: "completed",
});

export const TASK_STATUSES = Object.freeze(Object.values(TASK_STATUS));

export const TASK_STATUS_LABELS = Object.freeze({
  [TASK_STATUS.PENDING]: "Pendiente",
  [TASK_STATUS.IN_PROGRESS]: "En progreso",
  [TASK_STATUS.REVIEW]: "En revisión",
  [TASK_STATUS.COMPLETED]: "Completado",
});
