import styles from "./SearchForm.module.css";
import { SearchInput } from "./SearchInput";
import { SearchSubmitButton } from "./SearchSubmitButton";
import { useUrlFilters } from "./useUrlFilters";

export const SearchForm = () => {
  const { search, setFilter } = useUrlFilters();

  const handleSubmit = (event) => {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("search").trim();
    if (value) setFilter("search", value);
  };

  return (
    <form role="search" className={styles.form} onSubmit={handleSubmit}>
      <SearchInput key={search} defaultValue={search} />
      <SearchSubmitButton />
    </form>
  );
};
