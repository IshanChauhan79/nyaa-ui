import {
  faArrowDown,
  faArrowUp,
  faDownload,
} from "@fortawesome/free-solid-svg-icons";
import { formatDate, formatShortDate } from "../utils/formatDate";
import { TorrentStat } from "./TorrentStat";
import styles from "./TorrentStats.module.css";

export const TorrentStats = ({ torrent }) => (
  <dl className={styles.stats}>
    <TorrentStat
      label="Published"
      title={`Published ${formatDate(torrent.publishedAt)}`}
      value={formatShortDate(torrent.publishedAt)}
    />
    <TorrentStat label="Size" value={torrent.size} />
    <TorrentStat icon={faDownload} label="Downloads" value={torrent.downloads} />
    <TorrentStat icon={faArrowUp} label="Seeders" value={torrent.seeders} tone="success" />
    <TorrentStat icon={faArrowDown} label="Leechers" value={torrent.leechers} tone="danger" />
  </dl>
);
