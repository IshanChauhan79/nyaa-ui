import styles from "./NewFilterDialog.module.css";
import { NewFilterForm } from "./NewFilterForm";

const openAsModal = (dialog) => {
  dialog?.showModal();
};

export const NewFilterDialog = ({ onClose }) => (
  <dialog
    ref={openAsModal}
    className={styles.dialog}
    aria-label="New filter"
    onClose={onClose}
    onClick={(event) => event.target === event.currentTarget && onClose()}
  >
    <NewFilterForm onCancel={onClose} />
  </dialog>
);
