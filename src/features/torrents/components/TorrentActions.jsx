import { faFileArrowDown, faMagnet } from "@fortawesome/free-solid-svg-icons";
import { buildMagnetLink } from "../utils/buildMagnetLink";
import { ActionLink } from "./ActionLink";

export const TorrentActions = ({ torrent }) => (
  <>
    <ActionLink href={torrent.torrentUrl} icon={faFileArrowDown} label="Download torrent file" />
    <ActionLink
      href={buildMagnetLink(torrent.infoHash)}
      icon={faMagnet}
      label="Open magnet link"
      isPrimary
    />
  </>
);
