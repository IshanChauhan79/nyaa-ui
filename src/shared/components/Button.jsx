import { classNames } from "../utils/classNames";
import styles from "./Button.module.css";

export const Button = ({ variant = "primary", ...props }) => (
  <button type="button" className={classNames(styles.button, styles[variant])} {...props} />
);
