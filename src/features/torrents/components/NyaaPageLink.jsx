import nyaaLogo from "../../../assets/nyaa.png";
import styles from "./NyaaPageLink.module.css";

export const NyaaPageLink = ({ href }) => (
  <a className={styles.link} href={href} target="_blank" rel="noreferrer">
    <img src={nyaaLogo} alt="" width="28" height="28" />
    View on Nyaa
  </a>
);
