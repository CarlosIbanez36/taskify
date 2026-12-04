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

export const TASK_PRIORITY = Object.freeze({
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
});

export const TASK_PRIORITY_LEVELS = Object.freeze({
  [TASK_PRIORITY.LOW]: 1,
  [TASK_PRIORITY.MEDIUM]: 2,
  [TASK_PRIORITY.HIGH]: 3,
});

export const TASK_PRIORITY_LABELS = Object.freeze({
  [TASK_PRIORITY.LOW]: "Baja",
  [TASK_PRIORITY.MEDIUM]: "Media",
  [TASK_PRIORITY.HIGH]: "Alta",
});
