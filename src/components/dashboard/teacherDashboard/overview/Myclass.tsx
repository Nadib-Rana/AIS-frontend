"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ClassRow {
  id: string;
  subject: string;
  class: string;
  date: string;
  time: string;
}

interface MyClassProps {
  classes?: ClassRow[];
}

export default function Myclass({ classes }: MyClassProps) {
  const defaultClasses: ClassRow[] = [
    {
      id: "1",
      subject: "Parts of Speech Exercise",
      class: "A-300",
      date: "27 Feb",
      time: "10.00AM",
    },
    {
      id: "2",
      subject: "Vocabulary Building",
      class: "B-300",
      date: "28 Feb",
      time: "11.00AM",
    },
    {
      id: "3",
      subject: "Grammar Practice Test 3",
      class: "C-300",
      date: "29 Feb",
      time: "12.00AM",
    },
  ];

  const classData = classes || defaultClasses;

  return (
    <Card>
      <CardHeader >
         <h2 className="text-2xl font-SemiBold">Myclass</h2>
      </CardHeader>
      <CardContent >
        <div className="overflow-x-auto">
          <table className="w-full .mt-\[-10px\] {margin-top: -1px;}">
            <thead>
              <tr className="border-b border-muted-foreground/20">
                <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
                  Subject
                </th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
                  Class
                </th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
                  Date
                </th>
                <th className="text-left py-3 px-4 font-semibold text-sm text-muted-foreground">
                  Time
                </th>
              </tr>
            </thead>
            <tbody>
              {classData.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-muted-foreground/10 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-3 px-4 text-sm">{row.subject}</td>
                  <td className="py-3 px-4 text-sm">{row.class}</td>
                  <td className="py-3 px-4 text-sm">{row.date}</td>
                  <td className="py-3 px-4 text-sm">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
