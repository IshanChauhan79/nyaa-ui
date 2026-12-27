import styles from "./SearchInput.module.css";

export const SearchInput = ({ defaultValue }) => (
  <input
    className={styles.input}
    type="search"
    name="search"
    placeholder="Search torrents"
    aria-label="Search torrents"
    defaultValue={defaultValue}
    required
  />
);
