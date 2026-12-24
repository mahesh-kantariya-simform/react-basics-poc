import TopicLabel from "./TopicLabel";

interface StatCardProps {
  title: string;
  value: number;
  helper: string;
}

export default function StatCard({ title, value, helper }: StatCardProps) {
  return (
    <article className="stat-card">
      <TopicLabel>Components + Props</TopicLabel>
      <p className="stat-title">{title}</p>
      <strong className="stat-value">{value}</strong>
      <p className="muted small">{helper}</p>
    </article>
  );
}
