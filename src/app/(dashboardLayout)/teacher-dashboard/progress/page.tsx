"use client";

import { StudentProgressItem } from "@/components/dashboard/teacherDashboard/studentProgress/StudentProgressItem";

export default function StudentProgressPage() {
  const students = [
    {
      name: "Eva Svobodová",
      email: "eva.s@example.com",
      progress: 93,
      score: 92,
      performance: "Improving",
    },
    {
      name: "Anna Kowalska",
      email: "anna@example.com",
      progress: 93,
      score: 88,
      performance: "Improving",
    },
    {
      name: "Eva Svobodová",
      email: "eva.s@example.com",
      progress: 93,
      score: 81,
      performance: "Improving",
    },
    {
      name: "Eva Svobodová",
      email: "eva.s@example.com",
      progress: 93,
      score: 90,
      performance: "Improving",
    },
  ];

  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold">Student Progress</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Track and analyze student performance
      </p>

      {/* Search */}
      <input
        type="text"
        placeholder="Search students by name or email..."
        className="w-full border px-4 py-2 rounded-lg mb-6"
      />

      {/* Student List */}
      <div className="flex flex-col divide-y">
        {students.map((s, i) => (
          <StudentProgressItem key={i} student={s} />
        ))}
      </div>
    </div>
  );
}
