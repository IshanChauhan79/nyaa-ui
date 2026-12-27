import { useTorrents } from "../hooks/useTorrents";
import { EmptyState } from "./EmptyState";
import { ErrorState } from "./ErrorState";
import { TorrentList } from "./TorrentList";
import { TorrentSkeletonList } from "./TorrentSkeletonList";

export const TorrentFeed = () => {
  const { data, isError, isFetching, refetch } = useTorrents();

  if (isFetching) return <TorrentSkeletonList />;
  if (isError) return <ErrorState onRetry={refetch} />;
  if (!data.length) return <EmptyState />;

  return <TorrentList torrents={data} />;
};
