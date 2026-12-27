import { useSelector } from "react-redux";
import { selectActiveFilter } from "../../filters/filtersSelectors";
import { useUrlFilters } from "../../search/useUrlFilters";

export const useCurrentView = () => {
  const { category, search } = useUrlFilters();
  const filter = useSelector(selectActiveFilter);

  return { category, search, filter };
};
