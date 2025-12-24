import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Calendar, TrendingUp, CheckCircle2 } from "lucide-react";
import { format } from "date-fns";

interface TestHistory {
  id: number;
  name: string;
  score: number;
  status: "excellent" | "good" | "average" | "needs improvement";
  date: Date;
  feedback?: string;
}

const testHistoryData: TestHistory[] = [
  {
    id: 1,
    name: "Grammar Test 2",
    score: 92,
    status: "excellent",
    date: new Date("2025-10-10"),
    feedback: "tumi onek valo koreco\naro valo korte hobe",
  },
  {
    id: 2,
    name: "Vocabulary Quiz",
    score: 88,
    status: "good",
    date: new Date("2025-10-08"),
  },
  {
    id: 3,
    name: "Reading Comprehension",
    score: 85,
    status: "good",
    date: new Date("2025-10-05"),
  },
];

const getStatusColor = (status: TestHistory["status"]) => {
  switch (status) {
    case "excellent":
      return "bg text-foreground border";
    case "good":
      return "bg text-foreground border";
    case "average":
      return "bg text-foreground border";
    default:
      return "bg text-foreground border";
  }
};

const getScoreBadgeVariant = (score: number) => {
  if (score >= 90) return "bg text-foreground";
  if (score >= 80) return "bg text-foreground";
  if (score >= 70) return "bg text-foreground";
  return "bg text-foreground";
};

export default function ProgressAllHistory() {
  return (
    <Card className="w-full mx-auto border ">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold flex items-center gap-2">
          Test History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-b border">
              <TableHead className="font-medium">Test Name</TableHead>
              <TableHead className="font-medium">Score</TableHead>
              <TableHead className="font-medium">Status</TableHead>
              <TableHead className="font-medium">Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {testHistoryData.map((test) => (
              <TableRow key={test.id} className="border-b border hover:bg-muted">
                <TableCell className="font-medium text-foreground">
                  {test.name}
                </TableCell>

                <TableCell>
                  <div className="flex items-center gap-2">
                    <Badge className={`${getScoreBadgeVariant(test.score)} border`}>
                      {test.score}%
                    </Badge>
                    {test.score >= 90 && (
                      <TrendingUp className="w-4 h-4 text-foreground" />
                    )}
                  </div>
                </TableCell>

                <TableCell>
                  <Badge
                    variant="outline"
                    className={`${getStatusColor(test.status)} border`}
                  >
                    <span className="capitalize flex items-center gap-1.5">
                      {test.status === "excellent" && (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      )}
                      {test.status}
                    </span>
                    {test.feedback && (
                      <span className="block text-xs mt-1 opacity-80 whitespace-pre-line">
                        {test.feedback}
                      </span>
                    )}
                  </Badge>
                </TableCell>

                <TableCell className="text-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-foreground" />
                    {format(test.date, "MMM d, yyyy")}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}