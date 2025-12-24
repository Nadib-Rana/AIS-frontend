import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, User, Video, ListTodo } from "lucide-react";
import Link from "next/link";
type ClassItem = {
  id: number;
  title: string;
  instructor: string;
  description: string;
  videosCount: number;
  tasksCount: number;
  status: string;
  icon: string;
};

export default function ClassCard({ classItem }: { classItem: ClassItem }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-foreground" />
          </div>
          <Badge variant="secondary" className="bg-primary/40">
            {classItem.status}
          </Badge>
        </div>

        <h3 className="text-lg font-semibold text-foreground mb-2">
          {classItem.title}
        </h3>

        <div className="flex items-center gap-2 mb-3">
          <User className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            {classItem.instructor}
          </span>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {classItem.description}
        </p>

        <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Video className="w-4 h-4" />
            <span>{classItem.videosCount} videos</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ListTodo className="w-4 h-4" />
            <span>{classItem.tasksCount} Tasks</span>
          </div>
        </div>

        <Link href={`/student-dashboard/my-classes/${classItem.id}`}>
          <Button className="w-full bg-primary text-foreground font-medium">
            Open Class
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
