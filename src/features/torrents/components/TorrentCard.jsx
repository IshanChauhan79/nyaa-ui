import { useState } from "react";
import { classNames } from "../../../shared/utils/classNames";
import { CategoryBadge } from "./CategoryBadge";
import { ExpandButton } from "./ExpandButton";
import { TorrentActions } from "./TorrentActions";
import styles from "./TorrentCard.module.css";
import { TorrentDetails } from "./TorrentDetails";
import { TorrentStats } from "./TorrentStats";
import { TrustedBadge } from "./TrustedBadge";

export const TorrentCard = ({ torrent }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <article className={classNames(styles.card, torrent.isTrusted && styles.trusted)}>
      <div className={styles.header}>
        <CategoryBadge id={torrent.categoryId} label={torrent.category} />
        {torrent.isTrusted && <TrustedBadge />}
      </div>
      <h2 className={styles.title}>{torrent.title}</h2>
      <div className={styles.footer}>
        <TorrentStats torrent={torrent} />
        <div className={styles.controls}>
          <TorrentActions torrent={torrent} />
          <ExpandButton isExpanded={isExpanded} onToggle={() => setIsExpanded(!isExpanded)} />
        </div>
      </div>
      {isExpanded && <TorrentDetails torrent={torrent} />}
    </article>
  );
};
