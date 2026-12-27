import { formatDate } from "../utils/formatDate";
import { DetailRow } from "./DetailRow";
import { NyaaPageLink } from "./NyaaPageLink";
import styles from "./TorrentDetails.module.css";

export const TorrentDetails = ({ torrent }) => (
  <div className={styles.details}>
    <dl className={styles.rows}>
      <DetailRow label="Category" value={torrent.category} />
      <DetailRow label="Published" value={formatDate(torrent.publishedAt)} />
      <DetailRow label="Info hash" value={torrent.infoHash} />
    </dl>
    <NyaaPageLink href={torrent.pageUrl} />
  </div>
);
