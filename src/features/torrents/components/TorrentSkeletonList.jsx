import { TorrentSkeleton } from "./TorrentSkeleton";
import styles from "./TorrentList.module.css";

const PLACEHOLDERS = [1, 2, 3, 4, 5, 6];

export const TorrentSkeletonList = () => (
  <div className={styles.list} role="status" aria-label="Loading torrents">
    {PLACEHOLDERS.map((placeholder) => (
      <TorrentSkeleton key={placeholder} />
    ))}
  </div>
);
