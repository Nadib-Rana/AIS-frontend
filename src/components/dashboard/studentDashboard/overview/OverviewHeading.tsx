import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, ClipboardList, Target } from "lucide-react";

export default function OverviewHeading({
  data = {
    userName: "Eva",
    topics: 24,
    tests: 18,
    score: 87,
  },
}: {
  data?: {
    userName: string;
    topics: number;
    tests: number;
    score: number;
  };
}) {
  return (
    <div className="w-full">
      {/* Welcome Banner */}
      <Card className="mb-4 bg-linear-to-r from-primary to-chart-5 border-none">
        <CardContent>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">👋</span>
            <span className="text-sm font-medium">WELCOME BACK</span>
          </div>
          <h2 className="text-xl font-bold mb-2">
            Hi {data.userName}, ready to continue your English Practice?
          </h2>
          <p className="text-sm">
            Success is the sum of small efforts repeated day in and day out.
          </p>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Topics Covered"
          number={data.topics}
          icon={<BookOpen />}
        />
        <StatCard
          title="Tests Attempted"
          number={data.tests}
          icon={<ClipboardList />}
        />
        <StatCard
          title="Average Score"
          number={`${data.score}%`}
          icon={<Target />}
        />
      </div>
    </div>
  );
}

function StatCard({
  title,
  number,
  icon,
}: {
  title: string;
  number: string | number;
  icon: React.ReactNode;
}) {
  return (
    <Card className="border border-background">
      <CardContent>
        <div className="flex items-start justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">
            {title}
          </span>
          <div className="bg-primary/40 p-2 rounded-lg">{icon}</div>
        </div>
        <div className="text-4xl font-bold">{number}</div>
      </CardContent>
    </Card>
  );
}
