// app/(dashboardLayout)/student-dashboard/learning-texts/[id]/page.tsx
import { notFound } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { learningTextData, learningTopics } from "@/data/learningJsonData";

interface Props {
  params: { id: string };
}

export default async function LearningContentDetails({ params }: Props) {
  const { id } = await params;
  const courseId = Number(id);
  const data = learningTextData; // call to fetch data from learningJsonData
  const course = data.find((c) => c.id === courseId);
  if (!course) return notFound();

  const topics = learningTopics.filter((t) => t.foreignKey === courseId);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Course Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">
          {course.title}
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground">
          Maturita Topic
        </p>
      </div>

      {/* Course Description */}
      <Card className="shadow-md">
        <div className="p-4 sm:p-6 md:py-0.5 md:px-8">
          <p className="text-sm sm:text-base md:text-base leading-relaxed text-foreground">
            {course.description}
          </p>
        </div>

        {/* Topics List */}
        <CardContent className="space-y-6 p-4 sm:p-6 md:py-0.5 md:px-8">
          {topics.length === 0 ? (
            <p className="text-muted-foreground">No topics available yet.</p>
          ) : (
            topics.map((topic) => (
              <div
                key={topic.id}
                className="border-b border-muted/20 pb-6 last:border-b-0 last:pb-0"
              >
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-foreground mb-2">
                  {topic.title}
                </h3>
                <p className="text-sm sm:text-base md:text-base leading-relaxed text-muted-foreground">
                  {topic.content}
                </p>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
