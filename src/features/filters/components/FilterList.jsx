import { useSelector } from "react-redux";
import { PRESET_FILTERS } from "../../../config/filters";
import { selectSavedFilters } from "../filtersSelectors";
import { FilterChip } from "./FilterChip";
import styles from "./FilterList.module.css";

export const FilterList = () => {
  const savedFilters = useSelector(selectSavedFilters);

  return (
    <ul className={styles.list}>
      {PRESET_FILTERS.map((filter) => (
        <FilterChip key={filter.id} filter={filter} />
      ))}
      {savedFilters.map((filter) => (
        <FilterChip key={filter.id} filter={filter} isRemovable />
      ))}
    </ul>
  );
};
