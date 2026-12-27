import styles from "./FilterBar.module.css";
import { FilterList } from "./FilterList";
import { NewFilterButton } from "./NewFilterButton";

export const FilterBar = () => (
  <nav className={styles.bar} aria-label="Filters">
    <FilterList />
    <NewFilterButton />
  </nav>
);
