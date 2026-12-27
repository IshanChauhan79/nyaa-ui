import { useDispatch } from "react-redux";
import { filterSaved } from "../filtersSlice";
import { CATEGORIES } from "../options/categories";
import { CODECS } from "../options/codecs";
import { QUALITIES } from "../options/qualities";
import { RESOLUTIONS } from "../options/resolutions";
import { readFilterForm } from "../readFilterForm";
import { CheckboxGroup } from "./CheckboxGroup";
import { FormActions } from "./FormActions";
import styles from "./NewFilterForm.module.css";
import { SelectField } from "./SelectField";
import { TextField } from "./TextField";

export const NewFilterForm = ({ onCancel }) => {
  const dispatch = useDispatch();

  return (
    <form
      method="dialog"
      className={styles.form}
      onSubmit={(event) => dispatch(filterSaved(readFilterForm(event.currentTarget)))}
    >
      <TextField label="Filter name" name="name" pattern=".*\S.*" required />
      <TextField label="Contains text" name="text" placeholder="SubsPlease" />
      <TextField label="Exclude words" name="exclude" placeholder="batch dub" />
      <CheckboxGroup legend="Resolution" name="resolutions" options={RESOLUTIONS} />
      <CheckboxGroup legend="Codec" name="codecs" options={CODECS} />
      <SelectField label="Category" name="category" options={CATEGORIES} />
      <SelectField label="Uploads" name="quality" options={QUALITIES} />
      <TextField label="Minimum seeders" name="minSeeders" type="number" min="0" defaultValue="0" />
      <FormActions onCancel={onCancel} />
    </form>
  );
};
