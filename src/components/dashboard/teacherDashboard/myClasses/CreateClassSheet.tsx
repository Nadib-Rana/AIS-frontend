"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export default function CreateClassModal({ onCreate }: { onCreate?: (data: any) => void }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit() {
    const payload = { title, subject, description };
    if (onCreate) onCreate(payload);

    // Reset fields
    setTitle("");
    setSubject("");
    setDescription("");
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="bg-primary text-foreground/70 p-6">
          + Create New Class
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl p-6">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-2xl">Launch a fresh course</DialogTitle>
              <DialogDescription>
                Please provide the details for your new class.
              </DialogDescription>
            </div>

            <DialogClose asChild>
              <button aria-label="Close" className="text-muted-foreground hover:text-foreground">
                <X />
              </button>
            </DialogClose>
          </div>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium">Course Title</label>
            <Input
              placeholder="Class name"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Subject</label>
            <Input
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">
              A brief overview of the topic.
            </label>
            <Textarea
              placeholder="Brief description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter className="mt-6 flex justify-end gap-3">
          <DialogClose asChild>
            <Button variant="secondary">Cancel</Button>
          </DialogClose>

          <DialogClose asChild>
            <Button onClick={handleSubmit} className="bg-yellow-300 text-yellow-900">
              Create Class
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
