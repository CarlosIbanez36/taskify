import Icon from "../Icon/Icon";
import styles from "./IconButton.module.css";

function IconButton({ icon, label, title, variant = "default", disabled = false, className = "" }) {
  return (
    <button
      type="button"
      className={`${styles.button} ${styles[variant] ?? ""} ${className}`}
      title={title}
      aria-label={label}
      disabled={disabled}
    >
      <Icon icon={icon} />
    </button>
  );
}

export default IconButton;
