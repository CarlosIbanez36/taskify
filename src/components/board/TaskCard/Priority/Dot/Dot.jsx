import styles from "./Dot.module.css";

function Dot({ active }) {
  return <span className={`${styles.dot} ${active ? styles.active : ""}`} />;
}

export default Dot;
