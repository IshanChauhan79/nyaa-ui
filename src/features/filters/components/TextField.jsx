import styles from "./TextField.module.css";

export const TextField = ({ label, ...props }) => (
  <label className={styles.field}>
    {label}
    <input className={styles.input} autoComplete="off" {...props} />
  </label>
);
