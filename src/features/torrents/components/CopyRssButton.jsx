import { faCheck, faRss } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { buildPublicRssUrl } from "../api/buildRssUrl";
import { useCurrentView } from "../hooks/useCurrentView";
import styles from "./CopyRssButton.module.css";

const LABEL = "Copy RSS URL";

export const CopyRssButton = () => {
  const view = useCurrentView();
  const [feedback, setFeedback] = useState(null);
  const minSeeders = view.filter?.minSeeders ?? 0;
  const note = minSeeders > 0 ? `Min seeders (${minSeeders}) is not included.` : "";

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 4000);
    return () => clearTimeout(timer);
  }, [feedback]);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(buildPublicRssUrl(view));
      setFeedback({ isCopied: true, message: `RSS URL copied. ${note}`.trim() });
    } catch {
      setFeedback({ isCopied: false, message: "Could not copy the RSS URL." });
    }
  };

  return (
    <div className={styles.wrapper}>
      <button
        type="button"
        className={styles.button}
        aria-label={LABEL}
        title={note ? `${LABEL}. ${note}` : LABEL}
        onClick={handleClick}
      >
        <FontAwesomeIcon icon={feedback?.isCopied ? faCheck : faRss} />
      </button>
      <span role="status" className={styles.status}>
        {feedback?.message}
      </span>
    </div>
  );
};
