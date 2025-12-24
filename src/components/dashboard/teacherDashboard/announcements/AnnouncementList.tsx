import { AnnouncementItem } from "./AnnouncementItem";

export interface Announcement {
  title: string;
  message: string;
  date: string;
}

export function AnnouncementList({ announcements }: { announcements: Announcement[] }) {
  return (
    <div className="flex flex-col gap-4">
      {announcements.map((a, i) => (
        <AnnouncementItem key={i} announcement={a} />
      ))}
    </div>
  );
}
