import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./ExpandButton.module.css";

export const ExpandButton = ({ isExpanded, onToggle }) => (
  <button
    type="button"
    className={styles.button}
    aria-expanded={isExpanded}
    aria-label="Toggle details"
    title="Toggle details"
    onClick={onToggle}
  >
    <FontAwesomeIcon icon={faChevronDown} />
  </button>
);
