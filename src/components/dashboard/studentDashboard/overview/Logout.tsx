"use client";

import Image from "next/image";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown, LogOut } from "lucide-react";

export default function SideBar() {
  //   const handleLogout = async () => {
  //     // Replace this with your actual logout logic
  //     await signOut({ callbackUrl: "/login" });
  //   };

  const handleLogout = () => { }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="w-full px-4 py-3 border-t flex items-center justify-between hover:bg-muted/50 transition-colors"
        >
          <div className="flex items-center space-x-2">
            <Image
              src="/icons/commonLayout/banner/banner_girl.png"
              alt="User"
              width={32}
              height={32}
              className="rounded-full object-cover"
            />
            <div className="text-left text-sm">
              <p className="font-semibold leading-tight">Nayan</p>
              <p className="text-muted-foreground text-xs leading-tight">
                nayan@gmail.com
              </p>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-40 mt-1 rounded-lg border bg-background shadow-md"
      >
        <DropdownMenuItem
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-600 focus:text-red-700 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
