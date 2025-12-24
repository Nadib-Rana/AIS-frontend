import AllProgress from "@/components/dashboard/studentDashboard/overview/progress/Progress";
import ProgressAllHistory from "@/components/dashboard/studentDashboard/overview/progress/ProgressAllHistory";
import ProgressStatus from "@/components/dashboard/studentDashboard/overview/progress/ProgressStatus";

export default function Progress() {
    return (
        <div>
            <div className="mb-3">
                <h1 className="text-3xl font-bold text-foreground mb-4">Progress & Results</h1>
                <p className="text-muted-foreground">
                    Track your learning journey
                </p>
            </div>
            <div className="space-y-6">
                <ProgressStatus />
                <AllProgress />
                <ProgressAllHistory />
            </div>
        </div>)
}