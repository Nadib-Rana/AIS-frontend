import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Brain, FileText, PenTool } from "lucide-react";

interface SectionProgress {
  title: string;
  completed: number;
  total: number;
  icon: React.ReactNode;
}

export default function AllProgress() {
  const sections: SectionProgress[] = [
    {
      title: "Grammar",
      completed: 18,
      total: 20,
      icon: <BookOpen className="w-4 h-4" />,
    },
    {
      title: "Vocabulary",
      completed: 12,
      total: 15,
      icon: <Brain className="w-4 h-4" />,
    },
    {
      title: "Reading",
      completed: 8,
      total: 12,
      icon: <FileText className="w-4 h-4" />,
    },
    {
      title: "Writing",
      completed: 6,
      total: 10,
      icon: <PenTool className="w-4 h-4" />,
    },
  ];

  const calculatePercentage = (completed: number, total: number) =>
    Math.round((completed / total) * 100);

  return (
    <Card className="w-full  mx-auto border ">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-foreground">
          Grammar Practice Test 3
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {sections.map((section) => {
          const percentage = calculatePercentage(section.completed, section.total);

          return (
            <div key={section.title} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 font-medium text-foreground">
                  {section.icon}
                  <span>{section.title}</span>
                </div>
                <span className="text-xs font-medium text-foreground">
                  {section.completed}/{section.total} completed
                </span>
              </div>

              <Progress value={percentage} className="h-2">
                <div
                  className="h-full bg rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </Progress>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}