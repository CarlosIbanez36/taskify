import Icon from "../../../common/Icon/Icon";
import { ICONS } from "../../../common/Icon/icons";
import { formatDate } from "../../../../utils/dateUtils";
import styles from "./DueDate.module.css";

function DueDate({ dueDate, isOverdue }) {
  return (
    <span className={`${styles.date} ${isOverdue ? styles.overdue : ""}`}>
      <Icon icon={ICONS.BELL} />
      {formatDate(dueDate)}
    </span>
  );
}

export default DueDate;
