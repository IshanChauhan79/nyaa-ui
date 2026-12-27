import styles from "./TorrentSkeleton.module.css";

export const TorrentSkeleton = () => (
  <div className={styles.card}>
    <div className={styles.badge} />
    <div className={styles.title} />
    <div className={styles.stats} />
  </div>
);
