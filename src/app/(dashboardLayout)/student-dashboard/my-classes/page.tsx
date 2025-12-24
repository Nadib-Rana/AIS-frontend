import React from "react";
import ClassCard from "@/components/dashboard/studentDashboard/overview/ClassCard";

// API-ready data structure
const classesData = [
  {
    id: 1,
    title: "Advanced English Grammar",
    instructor: "Ms. Johnson",
    description:
      "Master advanced grammar concepts and improve your writing skills",
    videosCount: 8,
    tasksCount: 5,
    status: "Active",
    icon: "book",
  },
  {
    id: 2,
    title: "Business Communication",
    instructor: "Mr. Smith",
    description: "Learn professional communication skills for the workplace",
    videosCount: 8,
    tasksCount: 5,
    status: "Active",
    icon: "book",
  },
  {
    id: 3,
    title: "Creative Writing Workshop",
    instructor: "Dr. Williams",
    description:
      "Develop your creative writing techniques and storytelling skills",
    videosCount: 8,
    tasksCount: 5,
    status: "Active",
    icon: "book",
  },
  {
    id: 4,
    title: "Advanced English Grammar",
    instructor: "Ms. Johnson",
    description:
      "Master advanced grammar concepts and improve your writing skills",
    videosCount: 8,
    tasksCount: 5,
    status: "Active",
    icon: "book",
  },
  {
    id: 5,
    title: "Business Communication",
    instructor: "Mr. Smith",
    description: "Learn professional communication skills for the workplace",
    videosCount: 8,
    tasksCount: 5,
    status: "Active",
    icon: "book",
  },
  {
    id: 6,
    title: "Creative Writing Workshop",
    instructor: "Dr. Williams",
    description:
      "Develop your creative writing techniques and storytelling skills",
    videosCount: 8,
    tasksCount: 5,
    status: "Active",
    icon: "book",
  },
];

export default function MyClassesDashboard() {
  // This function will be used when integrating with API
  const handleOpenClass = (classId: number) => {
    console.log("Opening class:", classId);
    // API call will go here
  };

  return (
    <div className="">
      <div className="mb-3">
        <h1 className="text-3xl font-bold text-foreground mb-4">My Classes</h1>
        <p className="text-muted-foreground">
          Access your enrolled courses and materials
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {classesData.map((classItem) => (
          <ClassCard key={classItem.id} classItem={classItem} />
        ))}
      </div>
    </div>
  );
}
