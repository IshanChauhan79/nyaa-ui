import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styles from "./SearchSubmitButton.module.css";

export const SearchSubmitButton = () => (
  <button type="submit" className={styles.button} aria-label="Search">
    <FontAwesomeIcon icon={faMagnifyingGlass} />
  </button>
);
