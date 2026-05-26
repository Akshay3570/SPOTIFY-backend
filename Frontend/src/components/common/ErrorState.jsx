import { RefreshCcw } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="state-box error-state">
      <h2>Could not load this content</h2>
      <p>{message}</p>
      {onRetry && (
        <button className="button button-primary" type="button" onClick={onRetry}>
          <RefreshCcw size={16} />
          Try again
        </button>
      )}
    </div>
  );
}
