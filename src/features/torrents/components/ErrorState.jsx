import { Button } from "../../../shared/components/Button";
import { StatusMessage } from "../../../shared/components/StatusMessage";

export const ErrorState = ({ onRetry }) => (
  <StatusMessage title="Something went wrong">
    <Button onClick={onRetry}>Try again</Button>
  </StatusMessage>
);
