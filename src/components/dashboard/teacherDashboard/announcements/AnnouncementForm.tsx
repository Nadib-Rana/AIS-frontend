"use client";

import { useState } from "react";
import { Send, Clock, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AnnouncementForm() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  return (
    <div>
        
             <Button className="flex justify-center items-center text-lg font-semibold" >
                <span> <Plus size={20} className="" /> </span>
                <span className="ml-2">Create New Announcement</span>
             </Button>
     <br />
      <div className="space-y-4">
        {/* Title */}
        <input
          type="text"
          placeholder="Enter announcement title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-lg px-4 py-2"
        />

        {/* Message */}
        <textarea
          placeholder="Write your announcement message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          className="w-full border rounded-lg px-4 py-2"
        />

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="flex items-center justify-center gap-2 bg-chart-4 text-black px-6 py-2 rounded-lg font-medium hover:bg-yellow-500 transition">
            <Send size={18} />
            Send Now
          </button>

          <button className="flex items-center justify-center gap-2 border px-6 py-2 rounded-lg hover:bg-gray-100 transition">
            <Clock size={18} />
            Schedule
          </button>
        </div>
      </div>
    </div>
  );
}
