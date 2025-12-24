"use client";

import React, { useState, useEffect } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import VideoCard from "@/components/dashboard/studentDashboard/myClasses/VideoCard";
import TaskCards from "@/components/dashboard/studentDashboard/myClasses/TaskCards";

// Dummy data - replace with API call later

const COURSE_DATA = {
  teacher: "Ms. Johnson",
  title: "Advanced English Grammar",
  videos: [
    {
      id: 1,
      title: "Introduction to Grammar",
      duration: "12:30",
      thumbnail:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=250&fit=crop",
      category: "Grammar",
    },
    {
      id: 2,
      title: "Parts of Speech",
      duration: "15:20",
      thumbnail:
        "https://images.unsplash.com/photo-1522661067900-ab829854a57f?w=400&h=250&fit=crop",
      category: "Grammar",
    },
    {
      id: 3,
      title: "Sentence Structure",
      duration: "18:45",
      thumbnail:
        "https://images.unsplash.com/photo-1517842264405-0348c61e2cc3?w=400&h=250&fit=crop",
      category: "Grammar",
    },
    {
      id: 4,
      title: "Sentence Structure",
      duration: "12:15",
      thumbnail:
        "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=400&h=250&fit=crop",
      category: "Grammar",
    },
    {
      id: 5,
      title: "Verb Tenses",
      duration: "12:30",
      thumbnail:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop",
      category: "Grammar",
    },
    {
      id: 6,
      title: "Introduction to Present Perfect",
      duration: "12:30",
      thumbnail:
        "https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=400&h=250&fit=crop",
      category: "Grammar",
    },
    {
      id: 7,
      title: "Introduction to Present Perfect",
      duration: "9:20",
      thumbnail:
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&h=250&fit=crop",
      category: "Grammar",
    },
    {
      id: 8,
      title: "Introduction to Present Perfect",
      duration: "12:30",
      thumbnail:
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=250&fit=crop",
      category: "Grammar",
    },
  ],
};


export default function CourseContent() {
  const [activeTab, setActiveTab] = useState("videos");
  const [courseId, setCourseId] = useState<string | null>(null);
  const [courseData, setCourseData] = useState(COURSE_DATA);
  const [loading, setLoading] = useState(false);

  // Simulate reading search params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    setCourseId(id);

    // This is where you'll add your API call
    // fetchCourseData(id);
  }, []);

  // API integration placeholder
  const fetchCourseData = async (id: string | null) => {
    setLoading(true);
    try {
      // Replace with actual API call
      if (id) {
        // const response = await fetch(`/api/courses/${id}`);
        // const data = await response.json();
        // setCourseData(data);
      }
      // For now, using dummy data
      setCourseData(COURSE_DATA);
    } catch (error) {
      console.error("Error fetching course data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleVideoClick = (videoId: number) => {
    console.log("Video clicked:", videoId);
    // Navigate to video player or open modal
    // You can update search params here: ?id=courseId&video=videoId
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <div className="text-foreground">Loading course content...</div>
      </div>
    );
  }

  return (
      <div className="">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {courseData.title}
          </h1>
          <p className="text-foreground">Teacher: {courseData.teacher}</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="bg-muted border">
            <TabsTrigger
              value="videos"
              className="data-[state=active]:bg-background"
            >
              Videos
            </TabsTrigger>
            <TabsTrigger
              value="tasks"
              className="data-[state=active]:bg-background"
            >
              Tasks
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {activeTab === "videos" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {courseData.videos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                onClick={() => handleVideoClick(video.id)}
              />
            ))}
          </div>
        )}

        {activeTab === "tasks" && (
          <div className="rounded-lg text-center">
            <TaskCards />
          </div>
        )}
      </div>
  );
}
