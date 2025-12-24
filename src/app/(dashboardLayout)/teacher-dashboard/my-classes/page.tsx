"use client";

import { useState } from "react";
import LessonCard from "@/components/dashboard/teacherDashboard/myClasses/LessonCard";
import CreateClassSheet from "@/components/dashboard/teacherDashboard/myClasses/CreateClassSheet";
import { Card } from "@/components/ui/card";

// Initial mock lesson data
const initialLessons = [
  {
    id: "1",
    title: "Present Perfect vs Past Simple",
    tags: ["Grammar", "Active"],
    description: "Understanding the key differences and usage patterns",
    students: 45,
    date: "2024-01-15",
  },
  {
    id: "2",
    title: "Academic Vocabulary Building",
    tags: ["Grammar", "Active"],
    description: "Understanding the key differences and usage patterns",
    students: 45,
    date: "2024-01-15",
  },
  {
    id: "3",
    title: "Essay Writing Techniques",
    tags: ["Grammar", "Draft"],
    description: "Understanding the key differences and usage patterns",
    students: 45,
    date: "2024-01-15",
  },
  {
    id: "4",
    title: "Conditional Sentences",
    tags: ["Grammar", "Draft"],
    description: "Understanding the key differences and usage patterns",
    students: 45,
    date: "2024-01-15",
  },
];

export default function MyLessonsPage() {
  const [lessons, setLessons] = useState(initialLessons);

  // Dynamic stats derived from state
  const totalLessons = lessons.length;
  const activeLessons = lessons.filter((l) => l.tags.includes("Active")).length;
  const draftLessons = lessons.filter((l) => l.tags.includes("Draft")).length;

  function handleCreate(data: {
    title: string;
    subject: string;
    description: string;
  }) {
    const id = Date.now().toString();
    const newLesson = {
      id,
      title: data.title || "Untitled",
      tags: [data.subject || "General", "Draft"],
      description: data.description || "",
      students: 0,
      date: new Date().toISOString().split("T")[0],
    };
    setLessons((s) => [newLesson, ...s]);
  }

  return (
    <section className="w-full space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">My Classes</h1>
          <p className="text-sm text-muted-foreground">
            Manage and organize your teaching content
          </p>
        </div>
        <div>
          <CreateClassSheet onCreate={handleCreate} />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-foreground/20">
          <div className="text-sm text-foreground border-foreground">
            Total Lessons
          </div>
          <div className="text-2xl font-bold">{totalLessons}</div>
        </Card>
        <Card className="p-4 border-foreground/20">
          <div className="text-sm text-foreground">Active Lessons</div>
          <div className="text-2xl font-bold">{activeLessons}</div>
        </Card>
        <Card className="p-4 border-foreground/20">
          <div className="text-sm text-foreground">Drafts</div>
          <div className="text-2xl font-bold">{draftLessons}</div>
        </Card>
      </div>

      {/* Lessons grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lessons.map((l) => (
          <LessonCard key={l.id} lesson={l} />
        ))}
      </div>
    </section>
  );
}
