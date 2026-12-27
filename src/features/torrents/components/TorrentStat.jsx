import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { classNames } from "../../../shared/utils/classNames";
import styles from "./TorrentStat.module.css";

export const TorrentStat = ({ icon, label, value, tone, title = label }) => (
  <div className={classNames(styles.stat, styles[tone])} title={title}>
    <dt className="visually-hidden">{label}</dt>
    {icon && <FontAwesomeIcon icon={icon} />}
    <dd>{value}</dd>
  </div>
);
