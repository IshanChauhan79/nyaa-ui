import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./TrustedBadge.module.css";

export const TrustedBadge = () => (
  <span className={styles.badge}>
    <FontAwesomeIcon icon={faCircleCheck} />
    Trusted
  </span>
);
