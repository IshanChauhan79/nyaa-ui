import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import styles from "./NewFilterButton.module.css";
import { NewFilterDialog } from "./NewFilterDialog";

export const NewFilterButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button type="button" className={styles.button} onClick={() => setIsOpen(true)}>
        <FontAwesomeIcon icon={faPlus} />
        New filter
      </button>
      {isOpen && <NewFilterDialog onClose={() => setIsOpen(false)} />}
    </>
  );
};
