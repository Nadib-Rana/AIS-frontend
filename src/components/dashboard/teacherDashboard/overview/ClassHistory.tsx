"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, ExternalLink } from "lucide-react";
import Link from "next/link";

interface HistoryRecord {
  id: string;
  title: string;
  date: string;
  students: number;
  avgScore: number;
}

interface ClassHistoryProps {
  records?: HistoryRecord[];
}

export default function ClassHistory({ records }: ClassHistoryProps) {
  const defaultRecords: HistoryRecord[] = [
    {
      id: "1",
      title: "Advanced Grammar Review",
      date: "Oct 15, 2024",
      students: 23,
      avgScore: 88,
    },
    {
      id: "2",
      title: "Vocabulary Building",
      date: "Oct 14, 2024",
      students: 20,
      avgScore: 82,
    },
    {
      id: "3",
      title: "Pronunciation Practice",
      date: "Oct 13, 2024",
      students: 25,
      avgScore: 90,
    },
  ];

  const recordData = records || defaultRecords;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5" />
          <CardTitle>Class History</CardTitle>
        </div>
        <Button className="bg-primary-foreground">
            <Link href="#" className="text-sm text-foreground  py-2  hover:underline">
             View All
           </Link>
        </Button>
        
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recordData.map((record) => (
            <div
              key={record.id}
              className="flex items-start justify-between pb-4 border-b border-muted-foreground/10 last:border-b-0 last:pb-0"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">
                  {record.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span>{record.date}</span>
                  <span>•</span>
                  <span>{record.students} students</span>
                  <span>•</span>
                  <span>Avg: {record.avgScore}%</span>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1 text-foreground hover:bg-primary/10"
                asChild
              >
                <Link href="#">
                  View Report <ExternalLink className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
