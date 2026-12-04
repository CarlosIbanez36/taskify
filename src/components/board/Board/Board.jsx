import styles from "./Board.module.css";
import tasks from "../../../data/mocks/task.json";
import BoardColumn from "../BoardColumn/BoardColumn";
import {
  TASK_STATUSES,
  TASK_STATUS,
  TASK_STATUS_LABELS,
} from "../../../utils/constants";

function Board() {
  const itemsByStatus = TASK_STATUSES.reduce((collection, status) => {
    collection[status] = tasks.filter((task) => task.status === status);
    return collection;
  }, {});

  return (
    <section className={styles.board}>
      {TASK_STATUSES.map((status) => (
        <BoardColumn
          key={status}
          title={TASK_STATUS_LABELS[status] ?? status}
          items={itemsByStatus[status]}
          clearAll={status === TASK_STATUS.COMPLETED}
        />
      ))}
    </section>
  );
}

export default Board;
