import styles from "./DetailRow.module.css";

export const DetailRow = ({ label, value }) => (
  <div className={styles.row}>
    <dt className={styles.label}>{label}</dt>
    <dd className={styles.value}>{value}</dd>
  </div>
);
