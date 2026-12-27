import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useDispatch } from "react-redux";
import { filterRemoved } from "../filtersSlice";
import styles from "./RemoveFilterButton.module.css";

export const RemoveFilterButton = ({ filter }) => {
  const dispatch = useDispatch();

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={`Remove ${filter.name}`}
      onClick={() => dispatch(filterRemoved(filter.id))}
    >
      <FontAwesomeIcon icon={faXmark} />
    </button>
  );
};
