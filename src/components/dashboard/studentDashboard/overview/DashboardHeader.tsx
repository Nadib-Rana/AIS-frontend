"use client";

import { Bell, Search } from "lucide-react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import SvgLogo from "../../../../../public/icons/commonLayout/header/Logo";

export default function DashboardHeader() {
  return (
    <header className="w-full h-14 border-b bg-background flex items-center justify-between px-6 shadow-sm sticky top-0 z-10">
      {/* Left Section - Logo and Title */}
      <div className="flex gap-2 items-center justify-start">
        <SvgLogo />
        <h1 className="font-semibold text-lg">ANGLICTINA NA STREDNI</h1>
      </div>

      {/* Center Section - Search */}
      <div className="flex items-center w-[300px] relative">
        <Search className="absolute left-3 text-muted-foreground w-4 h-4" />
        <Input
          type="text"
          placeholder="Search needs"
          className={cn(
            "pl-9 pr-3 py-2 text-sm bg-muted border-none focus-visible:ring-0 rounded-md"
          )}
        />
      </div>

      {/* Right Section - Notifications and Profile */}
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Bell className="w-5 h-5 text-foreground cursor-pointer" />
          <Badge
            variant="destructive"
            className="absolute -top-1 -right-1 px-1 text-[10px] leading-none h-3 w-3 flex items-center justify-center rounded-full"
          >
            3
          </Badge>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-foreground">Eva</span>
          <Image
            src="/icons/commonLayout/banner/banner_girl.png"
            alt="User Avatar"
            width={32}
            height={32}
            className="rounded-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
