import { useGetTorrentsQuery } from "../api/nyaaApi";
import { useCurrentView } from "./useCurrentView";

export const useTorrents = () => {
  const view = useCurrentView();
  const result = useGetTorrentsQuery(view);
  const minSeeders = view.filter?.minSeeders ?? 0;

  return {
    ...result,
    data: result.data?.filter((torrent) => Number(torrent.seeders) >= minSeeders),
  };
};
