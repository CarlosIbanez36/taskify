import { TASK_PRIORITY_LABELS, TASK_PRIORITY_LEVELS } from "../../../../utils/constants";
import Dot from "./Dot/Dot";
import styles from "./Priority.module.css";

function Priority({ priority }) {
  const label = TASK_PRIORITY_LABELS[priority] ?? priority;

  return (
    <span className={styles.priority} aria-label={`Prioridad ${label}`}>
      {[1, 2, 3].map((level) => (
        <Dot key={level} active={level <= TASK_PRIORITY_LEVELS[priority]} />
      ))}
    </span>
  );
}

export default Priority;
