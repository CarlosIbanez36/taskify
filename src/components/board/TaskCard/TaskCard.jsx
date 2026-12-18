import { useEffect, useId, useState } from "react";
import { draggable, dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { disableNativeDragPreview } from "@atlaskit/pragmatic-drag-and-drop/element/disable-native-drag-preview";
import { createDragPreview } from "../../../utils/dragPreview";
import { attachClosestEdge } from "@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge/attach-closest-edge";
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

function TaskCard({ id, index, dropEdge, placeholderHeight, title, status, priority, dueDate }) {
  const [cardElement, setCardElement] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [slotElement, setSlotElement] = useState(null);
  const titleId = useId();
  const { previous, next } = getAdjacentColumns(status);
  const isOverdue = status !== TASK_STATUS.COMPLETED && isDateOverdue(dueDate);

  useEffect(() => {
    if (!cardElement || !slotElement) {
      return undefined;
    }

    let preview = null;
    const removePreview = () => {
      preview?.remove();
      preview = null;
    };

    const cleanupDraggable = draggable({
      element: cardElement,
      getInitialData: () => ({
        type: "task",
        taskId: id,
        title,
        status,
        index,
        height: cardElement.offsetHeight,
      }),
      onGenerateDragPreview: ({ nativeSetDragImage }) => disableNativeDragPreview({ nativeSetDragImage }),
      onDragStart: ({ location }) => {
        preview = createDragPreview(cardElement, location.initial.input);
        setIsDragging(true);
      },
      onDrag: ({ location }) => {
        const { clientX, clientY } = location.current.input;
        preview.move(clientX, clientY);
      },
      onDrop: () => {
        removePreview();
        setIsDragging(false);
      },
    });

    const cleanupDropTarget = dropTargetForElements({
      element: slotElement,
      canDrop: ({ source }) => source.data.type === "task",
      getData: ({ input }) =>
        attachClosestEdge(
          { type: "task", taskId: id, status, index },
          { element: cardElement, input, allowedEdges: ["top", "bottom"] },
        ),
    });

    return () => {
      removePreview();
      cleanupDraggable();
      cleanupDropTarget();
    };
  }, [cardElement, slotElement, id, index, status, title]);

  const placeholder = <div className={styles.placeholder} style={{ height: placeholderHeight }} aria-hidden="true" />;

  return (
    <div ref={setSlotElement} className={styles.slot}>
      {dropEdge === "top" && placeholder}
      <article
        ref={setCardElement}
        className={`${styles.card} ${isOverdue ? styles.overdueCard : ""} ${isDragging ? styles.dragging : ""}`}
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
            />
            <IconButton
              icon={ICONS.ARROW_RIGHT}
              title={next ? `Mover a ${next}` : undefined}
              label={next ? `Mover ${title} a ${next}` : `${title} está en la última columna`}
              disabled={!next}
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
      {dropEdge === "bottom" && placeholder}
    </div>
  );
}

export default TaskCard;
