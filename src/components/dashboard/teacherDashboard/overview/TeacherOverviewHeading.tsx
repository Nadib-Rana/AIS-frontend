"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  BookOpen,
  ClipboardList,
  Video,
} from "lucide-react";

export default function TeacherOverviewHeading({
  data = {
    userName: "Eva",
    students: 200,
    lessons: 18,
    tests: 120,
    videos: 20,
  },
}: {
  data?: {
    userName: string;
    students: number;
    lessons: number;
    tests: number;
    videos: number;
  };
}) {
  const stats = [
    {
      title: "Total Students",
      value: data.students,
      icon: <Users />,
    },
    {
      title: "Active Lessons",
      value: data.lessons,
      icon: <BookOpen />,
    },
    {
      title: "Completed Tests",
      value: data.tests,
      icon: <ClipboardList />,
    },
    {
      title: "Video Lessons",
      value: data.videos,
      icon: <Video />,
    },
  ];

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
            Hi {data.userName},  ready to create and share your next lesson?
          </h2>
          <p className="text-sm">
            Success is the sum of small efforts repeated day in and day out.
          </p>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, idx) => (
          <StatCard key={idx} title={s.title} number={s.value} icon={s.icon} />
        ))}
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
    <Card className="border border-muted-foreground/20 ">
      <CardContent>
        <div className="flex items-start justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
          <div className="bg-yellow-300 text-yellow-900 p-2 rounded-lg">{icon}</div>
        </div>
        <div className="text-4xl font-bold">{number}</div>
      </CardContent>
    </Card>
  );
}
