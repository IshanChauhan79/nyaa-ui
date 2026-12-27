import styles from "./CheckboxGroup.module.css";
import { CheckboxOption } from "./CheckboxOption";

export const CheckboxGroup = ({ legend, name, options }) => (
  <fieldset className={styles.group}>
    <legend className={styles.legend}>{legend}</legend>
    <div className={styles.options}>
      {options.map((option) => (
        <CheckboxOption key={option.value} name={name} option={option} />
      ))}
    </div>
  </fieldset>
);
