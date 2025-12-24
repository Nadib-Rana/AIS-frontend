"use client";

import { AnnouncementForm } from "../../../../components/dashboard/teacherDashboard/announcements/AnnouncementForm";
import { AnnouncementList } from "../../../../components/dashboard/teacherDashboard/announcements/AnnouncementList";

export default function AnnouncementsPage() {
  const announcements = [
    {
      title: "Upcoming Exam Schedule",
      message:
        "The midterm examination will be held next week. Please review all grammar topics covered so far.",
      date: "2024-01-20",
    },
    {
      title: "New Lesson Materials Available",
      message:
        "I've uploaded new practice exercises for conditional sentences. Check them out in the Lessons section!",
      date: "2024-01-20",
    },
    {
      title: "Office Hours This Week",
      message:
        "I'll be available for questions every Tuesday and Thursday, 3–4 PM.",
      date: "2024-01-20",
    },
  ];

  return (
    <div className=" w-full">
      <h1 className="text-2xl font-bold">Announcements</h1>
      <p className="text-sm text-muted-foreground mb-8">
        Send updates and important information to your students
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <AnnouncementForm />
        <AnnouncementList announcements={announcements} />
      </div>
    </div>
  );
}
