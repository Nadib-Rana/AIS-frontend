import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, CheckSquare, Flame } from "lucide-react";

export default function ProgressStatus() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Average Score */}
      <Card className="border ">
        <CardContent className="p-6 flex items-center justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Average Score</p>
            <p className="text-4xl font-semibold text-foreground">87%</p>
            <p className="text-sm text-foreground font-medium flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              +5% from last month
            </p>
          </div>
          <div className="p-3 bg rounded-xl">
            <TrendingUp className="w-6 h-6 text-foreground" />
          </div>
        </CardContent>
      </Card>

      {/* Tests Completed */}
      <Card className="border ">
        <CardContent className="p-6 flex items-center justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Tests Completed</p>
            <p className="text-4xl font-semibold text-foreground">18</p>
            <p className="text-sm text-foreground font-medium">This month</p>
          </div>
          <div className="p-3 bg rounded-xl">
            <CheckSquare className="w-6 h-6 text-foreground" />
          </div>
        </CardContent>
      </Card>

      {/* Current Streak */}
      <Card className="border ">
        <CardContent className="p-6 flex items-center justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">Current Streak</p>
            <p className="text-4xl font-semibold text-foreground">12 days</p>
            <p className="text-sm text-foreground font-medium flex items-center gap-1">
              <Flame className="w-5 h-5" />
              Keep it up!
            </p>
          </div>
          <div className="p-3 bg rounded-xl">
            <Flame className="w-6 h-6 text-foreground" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}