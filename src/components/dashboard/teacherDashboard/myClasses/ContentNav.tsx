// components/ContentNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const tabs = [
  { name: "Learning Texts", href: "/course/texts" },
  { name: "Video", href: "/course/video" },
  { name: "Audio", href: "/course/audio" },
  { name: "Exercises", href: "/course/exercises" },
  { name: "Assignment", href: "/course/assignment" },
];

export default function ContentNav() {
  const pathname = usePathname();

  return (
    <nav className="w-full overflow-x-auto">
      <ul className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-4 p-2 sm:p-4 bg-muted rounded-lg">
        {tabs.map((tab) => (
          <li key={tab.name}>
            <Link
              href={tab.href}
              className={clsx(
                "px-4 py-2 text-sm sm:text-base rounded-md whitespace-nowrap transition-colors",
                pathname === tab.href
                  ? "bg-primary text-black font-semibold"
                  : "bg-muted-foreground/10 text-muted-foreground hover:bg-muted-foreground/20"
              )}
            >
              {tab.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}