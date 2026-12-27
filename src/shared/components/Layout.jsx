import { Header } from "./Header";
import styles from "./Layout.module.css";

export const Layout = ({ children }) => (
  <>
    <Header />
    <main className={styles.main}>{children}</main>
  </>
);
