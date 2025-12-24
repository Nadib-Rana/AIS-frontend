"use client";

import {
  BookOpen,
  LayoutDashboard,
  ClipboardList,
  CheckSquare,
  BookText,
  ListChecks,
  LineChart,
  Video,
  Bell,
  User,
  ChevronDown,
  LogOut,
  Menu,
  MoveHorizontal,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const SideBar = () => {
  const [openMaurita, setOpenMaurita] = useState(false);
  const [openGrammar, setOpenGrammar] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const user = {
    name: "Nayan",
    email: "nayan@gmail.com",
    avatar: "/icons/commonLayout/banner/banner_girl.png",
  };

  const handleLogout = () => {
    console.log("Logout clicked");
    window.location.href = "/login";
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-16 left-4 z-50 lg:hidden"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        <Menu className="h-6 w-6" />
      </Button>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "border-r bg-background flex flex-col justify-between h-[calc(100vh-56px)] transition-all duration-300 fixed left-0 top-14 lg:sticky z-50 pt-2",
          isCollapsed ? "w-16" : "w-64",
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Top Section */}
        <div className="hidden lg:flex justify-end items-end p-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="h-8 w-8"
          >
            <MoveHorizontal className="h-4 w-4" />
          </Button>
        </div>

        <div
          className={cn(
            "flex flex-col h-full overflow-hidden",
            isCollapsed
              ? "lg:justify-center lg:items-center"
              : "lg:justify-start lg:items-start"
          )}
        >
          {/* Toggle Button for Desktop */}

          {/* Nav Items */}
          <nav
            className={cn(
              "px-3 space-y-2 text-sm font-medium text-foreground overflow-y-auto flex-1",
              isCollapsed ? "" : "w-full"
            )}
          >
            <div className="flex justify-end items-end mb-5 lg:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setIsMobileOpen(!isMobileOpen)}
              >
                X
              </Button>
            </div>
            <Link
              href="/student-dashboard"
              className={cn(
                "flex items-center space-x-2 w-full px-3 py-2 rounded-md transition",
                isActive("/student-dashboard/overview")
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "hover:bg-muted"
              )}
              title="Dashboard"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              <LayoutDashboard className="w-6 h-6 shrink-0" />
              {!isCollapsed && <span>Dashboard</span>}
            </Link>

            <Link
              href="/student-dashboard/my-classes"
              className={cn(
                "flex items-center space-x-2 w-full px-3 py-2 rounded-md transition",
                (isActive("/student-dashboard/my-classes") ||
                  pathname?.startsWith("/student-dashboard/my-classes/"))
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "hover:bg-muted"
              )}
              title="My Classes"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              <BookOpen className="w-6 h-6 shrink-0" />
              {!isCollapsed && <span>My Classes</span>}
            </Link>

            {/* Maurita Topics */}
            {!isCollapsed ? (
              <Collapsible open={openMaurita} onOpenChange={setOpenMaurita}>
                <CollapsibleTrigger asChild>
                  <div className="flex items-center justify-between w-full px-3 py-2 rounded-md hover:bg-muted transition">
                    <span className="flex items-center space-x-2">
                      <ClipboardList className="w-6 h-6 shrink-0" />
                      <span>Maurita Topics</span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform shrink-0",
                        openMaurita && "rotate-180"
                      )}
                    />
                  </div>
                </CollapsibleTrigger>
                <CollapsibleContent className="ml-8 mt-1 space-y-1">
                  <Link
                    href="/student-dashboard/maurita/learning-texts"
                    className={cn(
                      "flex items-center space-x-2 w-full px-3 py-1.5 rounded-md transition",
                      isActive("/student-dashboard/maurita/learning-texts")
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "hover:bg-muted"
                    )}
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                  >
                    <BookText className="w-6 h-6 shrink-0" />
                    <span>Learning Texts</span>
                  </Link>
                  <Link
                    href="/student-dashboard/maurita/exercises"
                    className={cn(
                      "flex items-center space-x-2 w-full px-3 py-1.5 rounded-md transition",
                      isActive("/student-dashboard/maurita/exercises")
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "hover:bg-muted"
                    )}
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                  >
                    <CheckSquare className="w-6 h-6 shrink-0" />
                    <span>Exercises</span>
                  </Link>
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <div
                className="flex items-center justify-center w-full px-3 py-2 rounded-md hover:bg-muted transition"
                title="Maurita Topics"
              >
                <ClipboardList className="w-6 h-6" />
              </div>
            )}

            {/* Grammar */}
            {!isCollapsed ? (
              <Collapsible open={openGrammar} onOpenChange={setOpenGrammar}>
                <CollapsibleTrigger asChild>
                  <div className="flex items-center justify-between w-full px-3 py-2 rounded-md hover:bg-muted transition">
                    <span className="flex items-center space-x-2">
                      <BookText className="w-6 h-6 shrink-0" />
                      <span>Grammar</span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform shrink-0",
                        openGrammar && "rotate-180"
                      )}
                    />
                  </div>
                </CollapsibleTrigger>
                <CollapsibleContent className="ml-8 mt-1 space-y-1">
                  <Link
                    href="/student-dashboard/grammer/notes"
                    className={cn(
                      "flex items-center space-x-2 w-full px-3 py-1.5 rounded-md transition",
                      isActive("/student-dashboard/grammer/notes")
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "hover:bg-muted"
                    )}
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                  >
                    <BookText className="w-6 h-6 shrink-0" />
                    <span>Explanation & Notes</span>
                  </Link>
                  <Link
                    href="/student-dashboard/grammer/exercises"
                    className={cn(
                      "flex items-center space-x-2 w-full px-3 py-1.5 rounded-md transition",
                      isActive("/student-dashboard/grammer/exercises")
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "hover:bg-muted"
                    )}
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                  >
                    <ListChecks className="w-6 h-6 shrink-0" />
                    <span>Grammar Exercises</span>
                  </Link>
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <div
                className="flex items-center justify-center w-full px-3 py-2 rounded-md hover:bg-muted transition"
                title="Grammar"
              >
                <BookText className="w-6 h-6" />
              </div>
            )}

            <Link
              href="/student-dashboard/progress"
              className={cn(
                "flex items-center space-x-2 w-full px-3 py-2 rounded-md transition",
                isActive("/student-dashboard/progress")
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "hover:bg-muted"
              )}
              title="Progress"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              <LineChart className="w-6 h-6 shrink-0" />
              {!isCollapsed && <span>Progress</span>}
            </Link>

            <Link
              href="/student-dashboard/videos"
              className={cn(
                "flex items-center space-x-2 w-full px-3 py-2 rounded-md transition",
                isActive("/student-dashboard/videos")
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "hover:bg-muted"
              )}
              title="Videos"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              <Video className="w-6 h-6 shrink-0" />
              {!isCollapsed && <span>Videos</span>}
            </Link>

            <Link
              href="/student-dashboard/notice"
              className={cn(
                "flex items-center space-x-2 w-full px-3 py-2 rounded-md transition",
                isActive("/student-dashboard/notice")
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "hover:bg-muted"
              )}
              title="Notice"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              <Bell className="w-6 h-6 shrink-0" />
              {!isCollapsed && <span>Notice</span>}
            </Link>

            <Link
              href="/student-dashboard/profile"
              className={cn(
                "flex items-center space-x-2 w-full px-3 py-2 rounded-md transition",
                isActive("/student-dashboard/profile")
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "hover:bg-muted"
              )}
              title="Profile"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              <User className="w-6 h-6 shrink-0" />
              {!isCollapsed && <span>Profile</span>}
            </Link>
          </nav>
        </div>

        {/* Bottom User Section */}
        <div className="px-4 py-3 border-t bg-card">
          {!isCollapsed ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full px-0 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-2">
                    <Image
                      src={user.avatar}
                      alt="User"
                      width={32}
                      height={32}
                      className="rounded-full object-cover"
                    />
                    <div className="text-left">
                      <p className="text-sm font-semibold leading-tight">
                        {user.name}
                      </p>
                      <p className="text-xs text-muted-foreground leading-tight">
                        {user.email}
                      </p>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel>Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="w-full"
              onClick={handleLogout}
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          )}
        </div>
      </aside>
    </>
  );
};

export default SideBar;
