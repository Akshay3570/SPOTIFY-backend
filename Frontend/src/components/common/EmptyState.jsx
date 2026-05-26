import { Music2 } from "lucide-react";

export default function EmptyState({ title, message }) {
  return (
    <div className="state-box empty-state">
      <Music2 size={36} />
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  );
}
