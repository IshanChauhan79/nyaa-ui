import { FilterBar } from "../../features/filters/components/FilterBar";
import { SearchForm } from "../../features/search/SearchForm";
import { CopyRssButton } from "../../features/torrents/components/CopyRssButton";
import styles from "./Header.module.css";
import { Logo } from "./Logo";

export const Header = () => (
  <header className={styles.header}>
    <div className={styles.content}>
      <div className={styles.topRow}>
        <Logo />
        <div className={styles.search}>
          <SearchForm />
          <CopyRssButton />
        </div>
      </div>
      <FilterBar />
    </div>
  </header>
);
