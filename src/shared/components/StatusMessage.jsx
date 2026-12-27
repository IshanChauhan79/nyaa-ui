import styles from "./StatusMessage.module.css";

export const StatusMessage = ({ title, children }) => (
  <section className={styles.status}>
    <h2>{title}</h2>
    {children}
  </section>
);
