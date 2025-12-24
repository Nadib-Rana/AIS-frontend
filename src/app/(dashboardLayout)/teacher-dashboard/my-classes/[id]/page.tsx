"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import Video from "@/components/dashboard/teacherDashboard/media/video/Video";
import Audio from "@/components/dashboard/teacherDashboard/media/audio/Audio";
import Assignment from "@/components/dashboard/teacherDashboard/assignment/Assignment";

import MaturitaExercisesPage from "../../maurita/exercises/page";
import LearningTextsPage from "../../maurita/learning-texts/page";
import StudentProgressPage from "../../progress/page";
import AnnouncementsPage from "../../announcements/AnnouncementsPage";
import Link from "next/link";


export default function Page() {
  return (
    <div className="flex w-full flex-col gap-4 ">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
        <div>
          <h1 className="text-2xl font-bold">My Classes</h1>
          <p className="text-sm text-muted-foreground">
            Manage and organize your teaching content
          </p>
        </div>
        <Button size="sm" className="w-full sm:w-auto" asChild>
          <Link href={`/teacher-dashboard/my-classes/$[id]/all-students`}>
               View all Students
          </Link>
       </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="learningTexts" className="w-full">
        <TabsList
          className="
            w-full flex flex-wrap justify-start gap-2 
            p-2 rounded-xl bg-muted h-full
          "
        >
          <TabsTrigger
            value="learningTexts"
            className="
              flex-1 sm:flex-none 
              text-center rounded-lg px-4 py-2 text-sm font-medium transition
              data-[state=active]:bg-primary data-[state=active]:text-white
            "
          >
            Learning Texts
          </TabsTrigger>

          <TabsTrigger
            value="video"
            className="
              flex-1 sm:flex-none 
              text-center rounded-lg px-4 py-2 text-sm font-medium transition
              data-[state=active]:bg-primary data-[state=active]:text-white
            "
          >
            Video
          </TabsTrigger>

          <TabsTrigger
            value="audio"
            className="
              flex-1 sm:flex-none 
              text-center rounded-lg px-4 py-2 text-sm font-medium transition
              data-[state=active]:bg-primary data-[state=active]:text-white
            "
          >
            Audio
          </TabsTrigger>

          <TabsTrigger
            value="exercises"
            className="
              flex-1 sm:flex-none 
              text-center rounded-lg px-4 py-2 text-sm font-medium transition
              data-[state=active]:bg-primary data-[state=active]:text-white
            "
          >
            Exercises
          </TabsTrigger>

          <TabsTrigger
            value="assignment"
            className="
              flex-1 sm:flex-none 
              text-center rounded-lg px-4 py-2 text-sm font-medium transition
              data-[state=active]:bg-primary data-[state=active]:text-white
            "
          >
            Assignment
          </TabsTrigger>

          <TabsTrigger
            value="progress"
            className="
              flex-1 sm:flex-none 
              text-center rounded-lg px-4 py-2 text-sm font-medium transition
              data-[state=active]:bg-primary data-[state=active]:text-white
            "
          >
            Progress
          </TabsTrigger>

          <TabsTrigger
            value="announcements"
            className="
              flex-1 sm:flex-none 
              text-center rounded-lg px-4 py-2 text-sm font-medium transition
              data-[state=active]:bg-primary data-[state=active]:text-white
            "
          >
            Announcements
          </TabsTrigger>
        </TabsList>

        {/* Tab Content */}
        <div className="mt-4 sm:mt-6">
          <TabsContent value="learningTexts">
            <div className="p-6 bg-card border rounded-xl shadow-sm">
             <LearningTextsPage/>
            </div>
          </TabsContent>

          <TabsContent value="video">
            <div className="p-6 bg-card border rounded-xl shadow-sm">
              <Video/>
            </div>
          </TabsContent>

          <TabsContent value="audio">
            <div className="p-6 bg-card border rounded-xl shadow-sm">
              <Audio/>
            </div>
          </TabsContent>

          <TabsContent value="exercises">
            <div className="p-6 bg-card border rounded-xl shadow-sm">
              <MaturitaExercisesPage />
            </div>
          </TabsContent>

          <TabsContent value="assignment">
            <div className="p-6 bg-card border rounded-xl shadow-sm">
              <Assignment/>
            </div>
          </TabsContent>

          <TabsContent value="progress">
            <div className="p-6 bg-card border rounded-xl shadow-sm">
              <StudentProgressPage />
            </div>
          </TabsContent>

          <TabsContent value="announcements">
            <div className="p-6 bg-card border rounded-xl shadow-sm">
              <AnnouncementsPage />
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
