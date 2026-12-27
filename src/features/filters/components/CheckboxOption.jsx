import styles from "./CheckboxOption.module.css";

export const CheckboxOption = ({ name, option }) => (
  <label className={styles.option}>
    <input className="visually-hidden" type="checkbox" name={name} value={option.value} />
    {option.label}
  </label>
);
