import { Send, Edit3, Trash2 } from "lucide-react";


export interface Announcement {
  title: string;
  message: string;
  date: string;
}

export function AnnouncementItem({ announcement }: { announcement: Announcement }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5 flex justify-between items-start">
      <div className="flex gap-4">
        <div className="bg-chart-4/70 rounded-lg p-3 h-fit">
          <Send size={20} className="text-black" />
        </div>

        <div>
          <h3 className="font-semibold text-lg">{announcement.title}</h3>
          <p className="text-sm text-accent-foreground mt-1">{announcement.message}</p>
        </div>
      </div>

      <div className="flex flex-col items-end gap-3">
        <p className="text-xs text-gray-400">{announcement.date}</p>

        <div className="flex gap-2">
          <button className="text-foreground hover:text-chart-1/50">
            <Edit3 size={18} />
          </button>
          <button className="text-foreground hover:text-chart-1/50">
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
