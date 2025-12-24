import TeacherOverviewHeading from "@/components/dashboard/teacherDashboard/overview/TeacherOverviewHeading";
import TodaysClass from "@/components/dashboard/teacherDashboard/overview/TodaysClass";
import ClassHistory from "@/components/dashboard/teacherDashboard/overview/ClassHistory";
import StudentProgress from "@/components/dashboard/teacherDashboard/overview/StudentProgress";

export default function Overview() {
  return (
    <section className="w-full space-y-4">
      <TeacherOverviewHeading />
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex flex-col gap-6 w-full lg:w-1/2">
          <TodaysClass />
          <ClassHistory />
        </div>
        <div className="flex flex-col gap-4 w-full lg:w-1/2">
          {/* <Myclass /> */}
          <StudentProgress />
        </div>
      </div>
    </section>
  );
}