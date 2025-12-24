"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, User, ArrowRight } from "lucide-react";

// Dummy data - replace with API calls
const continueLearningSectionData = {
  title: "Continue Learning",
  course: {
    name: "English Grammar - Advanced Topics",
    lesson: "Lesson 4: Conditional Sentences",
    progress: 66,
  },
};

const myClassesData = {
  title: "My Classes",
  classes: [
    {
      id: 1,
      name: "Advanced English Grammar",
      teacher: "Ms. Johnson",
      duration: "1:00",
    },
    {
      id: 2,
      name: "Business Communication",
      teacher: "Mr. Smith",
      duration: "2:00",
    },
  ],
};

export default function LearningDashboard() {
  // Functions for API integration
  const handleContinueLearning = () => {
    console.log("Continue learning clicked");
    // TODO: Add API call to resume course
  };

  const handleGoToClass = (classId: unknown) => {
    console.log("Go to class:", classId);
    // TODO: Add API call to navigate to class
  };

  return (
    <div className="space-y-4">
      {/* Continue Learning Section */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="px-4">
          <CardTitle className="text-lg font-semibold text-foreground">
            {continueLearningSectionData.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 border p-4 mx-4 rounded-2xl">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-foreground">
                {continueLearningSectionData.course.name}
              </h3>
              <span className="text-xs font-medium text-muted-foreground">
                {continueLearningSectionData.course.progress}%
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {continueLearningSectionData.course.lesson}
            </p>
            <Progress
              value={continueLearningSectionData.course.progress}
              className="h-2 [&>div]:rounded-full"
            />
          </div>
          <Button
            onClick={handleContinueLearning}
            className="w-full bg-primary text-foreground font-medium"
          >
            continue
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>

      {/* My Classes Section */}
      <div className="space-y-4 bg-background p-4 rounded-2xl">
        <h2 className="text-lg font-semibold text-foreground">
          {myClassesData.title}
        </h2>

        <div className="space-y-3">
          {myClassesData.classes.map((classItem) => (
            <Card key={classItem.id} className="border shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-2 flex-1">
                    <h3 className="text-sm font-medium text-foreground">
                      {classItem.name}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{classItem.teacher}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{classItem.duration}</span>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => handleGoToClass(classItem.id)}
                    variant="outline"
                    size="sm"
                    className="ml-4"
                  >
                    Go to Class
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}