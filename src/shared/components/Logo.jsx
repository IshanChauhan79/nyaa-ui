import { useDispatch } from "react-redux";
import { Link } from "react-router";
import { filterCleared } from "../../features/filters/filtersSlice";
import styles from "./Logo.module.css";

export const Logo = () => {
  const dispatch = useDispatch();

  return (
    <Link to="/" className={styles.logo} onClick={() => dispatch(filterCleared())}>
      Nyaa<span className={styles.accent}>Ui</span>
    </Link>
  );
};