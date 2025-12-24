// components/dashboard/studentDashboard/overview/ExerciseTabs.tsx
"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const tabValues = ["all", "in-progress", "completed"] as const;
type TabValue = typeof tabValues[number];

export default function ExerciseTabs() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab") || "all";

  const handleTabChange = (value: string) => {
    router.push(`?tab=${value}`, { scroll: false });
  };

  return (
    <Tabs value={currentTab} onValueChange={handleTabChange} className="mb-6">
      <TabsList className="bg-muted border">
        <TabsTrigger
          value="all"
          className="data-[state=active]:bg-background"
        >
          All Exercises
        </TabsTrigger>
        <TabsTrigger
          value="in-progress"
          className="data-[state=active]:bg-background"
        >
          In Progress
        </TabsTrigger>
        <TabsTrigger
          value="completed"
          className="data-[state=active]:bg-background"
        >
          Completed
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}