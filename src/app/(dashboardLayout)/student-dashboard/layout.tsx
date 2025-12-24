import React from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import SideBar from "@/components/dashboard/studentDashboard/overview/SideBar";
import DashboardHeader from "@/components/dashboard/studentDashboard/overview/DashboardHeader";

const StudentDashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <div>
        <SidebarProvider className="flex flex-col">
          <DashboardHeader />
          <div className="flex flex-1 bg-background2">
            <SideBar />
            <SidebarInset>
              <main className="flex flex-1 flex-col gap-4 p-4 bg-background2 pt-15 lg:pt-4">
                {children}
              </main>
            </SidebarInset>
          </div>
        </SidebarProvider>
      </div>
    </div>
  );
};

export default StudentDashboardLayout;
