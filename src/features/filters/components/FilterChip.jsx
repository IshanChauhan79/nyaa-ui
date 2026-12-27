import { useDispatch, useSelector } from "react-redux";
import { classNames } from "../../../shared/utils/classNames";
import { selectSelectedFilterId } from "../filtersSelectors";
import { filterToggled } from "../filtersSlice";
import styles from "./FilterChip.module.css";
import { RemoveFilterButton } from "./RemoveFilterButton";

export const FilterChip = ({ filter, isRemovable }) => {
  const dispatch = useDispatch();
  const isSelected = useSelector(selectSelectedFilterId) === filter.id;

  return (
    <li className={classNames(styles.chip, isSelected && styles.selected)}>
      <button
        type="button"
        className={styles.name}
        aria-pressed={isSelected}
        onClick={() => dispatch(filterToggled(filter.id))}
      >
        {filter.name}
      </button>
      {isRemovable && <RemoveFilterButton filter={filter} />}
    </li>
  );
};
