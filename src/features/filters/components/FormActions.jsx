import { Button } from "../../../shared/components/Button";
import styles from "./FormActions.module.css";

export const FormActions = ({ onCancel }) => (
  <div className={styles.actions}>
    <Button variant="secondary" onClick={onCancel}>
      Cancel
    </Button>
    <Button type="submit">Save filter</Button>
  </div>
);
