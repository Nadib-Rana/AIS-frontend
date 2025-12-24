import React from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import SideBar from "@/components/dashboard/teacherDashboard/overview/teacherSideBar";
import DashboardHeader from "@/components/dashboard/studentDashboard/overview/DashboardHeader";

const TeacherDashboardLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div>
      <DashboardHeader />
      <SidebarProvider>
        <SidebarInset>
          <SideBar />
        </SidebarInset>
        <main className="p-4 bg-background2 pt-15 lg:pt-4 w-full">
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
};

export default TeacherDashboardLayout;
