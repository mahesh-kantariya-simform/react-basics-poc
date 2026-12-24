interface TopicLabelProps {
  children: string;
}

export default function TopicLabel({ children }: TopicLabelProps) {
  return <span className="topic-label">React concept: {children}</span>;
}
