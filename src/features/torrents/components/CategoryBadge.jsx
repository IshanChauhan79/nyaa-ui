import { useUrlFilters } from "../../search/useUrlFilters";
import styles from "./CategoryBadge.module.css";

export const CategoryBadge = ({ id, label }) => {
  const { setFilter } = useUrlFilters();

  return (
    <button type="button" className={styles.badge} title={label} onClick={() => setFilter("cat", id)}>
      <img src={`${import.meta.env.BASE_URL}category/${id}.png`} alt={label} width="60" height="21" />
    </button>
  );
};
