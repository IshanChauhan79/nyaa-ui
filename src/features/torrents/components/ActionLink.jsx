import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { classNames } from "../../../shared/utils/classNames";
import styles from "./ActionLink.module.css";

export const ActionLink = ({ href, icon, label, isPrimary }) => (
  <a
    className={classNames(styles.link, isPrimary && styles.primary)}
    href={href}
    title={label}
    aria-label={label}
  >
    <FontAwesomeIcon icon={icon} />
  </a>
);
