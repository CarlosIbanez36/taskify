import { useId } from "react";
import styles from "./TaskCard.module.css";
import { TASK_STATUS, TASK_STATUSES, TASK_STATUS_LABELS } from "../../../utils/constants";
import IconButton from "../../common/IconButton/IconButton";
import { isDateOverdue } from "../../../utils/dateUtils";
import { ICONS } from "../../common/Icon/icons";
import Icon from "../../common/Icon/Icon";
import DueDate from "./DueDate/DueDate";
import Priority from "./Priority/Priority";

function getAdjacentColumns(status) {
  const index = TASK_STATUSES.indexOf(status);

  return {
    previous: TASK_STATUS_LABELS[TASK_STATUSES[index - 1]],
    next: TASK_STATUS_LABELS[TASK_STATUSES[index + 1]],
  };
}

function TaskCard({ id, title, status, priority, dueDate, onMoveTask }) {
  const titleId = useId();
  const { previous, next } = getAdjacentColumns(status);
  const isOverdue = status !== TASK_STATUS.COMPLETED && isDateOverdue(dueDate);

  return (
    <div className={styles.slot} data-task-id={id}>
      <article
        className={`${styles.card} ${isOverdue ? styles.overdueCard : ""}`}
        aria-labelledby={titleId}
        aria-roledescription="tarea desplazable"
      >
        <div className={styles.header}>
          <div className={styles.meta}>
            <DueDate dueDate={dueDate} isOverdue={isOverdue} />
            <Priority priority={priority} />
          </div>

          <div className={styles.actions} aria-label={`Acciones de ${title}`}>
            <IconButton
              icon={ICONS.ARROW_LEFT}
              title={previous ? `Mover a ${previous}` : undefined}
              label={previous ? `Mover ${title} a ${previous}` : `${title} está en la primera columna`}
              disabled={!previous}
              onClick={() => onMoveTask(id, status, -1, title)}
            />
            <IconButton
              icon={ICONS.ARROW_RIGHT}
              title={next ? `Mover a ${next}` : undefined}
              label={next ? `Mover ${title} a ${next}` : `${title} está en la última columna`}
              disabled={!next}
              onClick={() => onMoveTask(id, status, 1, title)}
            />
            <IconButton icon={ICONS.TRASH} variant="danger" title="Eliminar tarea" label={`Eliminar ${title}`} />
          </div>
        </div>

        {isOverdue && (
          <p className={styles.overdue}>
            <Icon icon={ICONS.CIRCLE_EXCLAMATION} />
            Vencida
          </p>
        )}

        <h3 id={titleId} className={styles.title}>
          {title}
        </h3>
      </article>
    </div>
  );
}

export default TaskCard;
