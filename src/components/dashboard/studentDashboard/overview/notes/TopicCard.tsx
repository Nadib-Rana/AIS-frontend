import { Topic } from "@/type";

interface TopicCardProps {
  topic: Topic;
  className?: string;
}

export default function TopicCard({ topic, className = "" }: TopicCardProps) {
  return (
    <div className={`bg rounded-lg border  p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-foreground mb-3">
        {topic.title}
      </h3>
      <div className="space-y-2">
        {topic.items.map((item, index) => (
          <div
            key={index}
            className="text-sm text-foreground hover:bg rounded px-2 py-1 cursor-pointer transition-colors"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}