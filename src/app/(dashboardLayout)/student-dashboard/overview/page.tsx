import ExerciseDashboard from "@/components/dashboard/studentDashboard/overview/ExerciseDashboard";
import LearningDashboard from "@/components/dashboard/studentDashboard/overview/LearningDashboard";
import OverviewHeading from "@/components/dashboard/studentDashboard/overview/OverviewHeading";

export default function Overview() {
  return (
    <section className="space-y-4">
      {/* Heading */}
      <OverviewHeading />

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ExerciseDashboard />
        <LearningDashboard />
      </div>
    </section>
  );
}
