import { useNavigate, useSearchParams } from "react-router";

export const useUrlFilters = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const setFilter = (name, value) => {
    const next = new URLSearchParams(params);
    next.set(name, value);
    navigate({ pathname: "/", search: next.toString() });
  };

  return {
    category: params.get("cat") ?? "",
    search: params.get("search") ?? "",
    setFilter,
  };
};
