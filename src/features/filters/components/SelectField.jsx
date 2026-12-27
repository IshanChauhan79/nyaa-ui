import styles from "./TextField.module.css";

export const SelectField = ({ label, name, options }) => (
  <label className={styles.field}>
    {label}
    <select className={styles.input} name={name}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  </label>
);
