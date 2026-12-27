import { TorrentCard } from "./TorrentCard";
import styles from "./TorrentList.module.css";

export const TorrentList = ({ torrents }) => (
  <ul className={styles.list}>
    {torrents.map((torrent) => (
      <li key={torrent.id}>
        <TorrentCard torrent={torrent} />
      </li>
    ))}
  </ul>
);
