"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StudentProgressRecord {
  id: string;
  name: string;
  class: string;
  avgScore: number;
  progress: "Excellent" | "Good" | "Needs Help";
}

interface StudentProgressProps {
  records?: StudentProgressRecord[];
}

const getProgressColor = (progress: string) => {
  switch (progress) {
    case "Excellent":
      return "bg-yellow-300 text-yellow-900";
    case "Good":
      return "bg-green-100 text-green-800";
    case "Needs Help":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function StudentProgress({ records }: StudentProgressProps) {
  const defaultRecords: StudentProgressRecord[] = [
    {
      id: "1",
      name: "Anna Novak",
      class: "Grammar",
      avgScore: 92,
      progress: "Excellent",
    },
    {
      id: "2",
      name: "Pavel Kolar",
      class: "Vocabulary",
      avgScore: 80,
      progress: "Good",
    },
    {
      id: "3",
      name: "Jana Srost",
      class: "Reading",
      avgScore: 67,
      progress: "Needs Help",
    },
    {
      id: "4",
      name: "Martin Dvorak",
      class: "Speaking",
      avgScore: 88,
      progress: "Excellent",
    },
    {
      id: "5",
      name: "Lucie Svoboda",
      class: "Grammar",
      avgScore: 75,
      progress: "Good",
    },
    {
      id: "6",
      name: "Martin Dvorak",
      class: "Speaking",
      avgScore: 88,
      progress: "Excellent",
    },
  ];

  const recordData = records || defaultRecords;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          <CardTitle>Student Progress</CardTitle>
        </div>
        <Button className="bg-primary-foreground">
            <Link href="#" className="text-sm text-foreground  py-2  hover:underline">
             View All
           </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-muted-foreground/20">
                <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
                  Student
                </th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
                  Class
                </th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
                  Avg. Score
                </th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
                  Progress
                </th>
              </tr>
            </thead>
            <tbody>
              {recordData.map((record) => (
                <tr
                  key={record.id}
                  className="border-b border-muted-foreground/10 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-3 px-4 text-sm font-medium">{record.name}</td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {record.class}
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold">
                    {record.avgScore}%
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <Badge className={getProgressColor(record.progress)}>
                      {record.progress}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
