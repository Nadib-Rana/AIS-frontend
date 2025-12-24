"use client";

import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// ---------- ZOD VALIDATION SCHEMA ----------
const profileSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email format"),
  school: z.string().min(2, "School name is required"),
  studentId: z.string().min(2, "Student ID is required"),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function TeacherProfileSettings() {
  const [isEditing, setIsEditing] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string>(
    "https://api.dicebear.com/7.x/avataaars/svg?seed=Nayan"
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  // ---------- REACT HOOK FORM ----------
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "Eva",
      lastName: "Srostlikova",
      email: "evasrostlikova@email.com",
      school: "The American School of Asuncion",
      studentId: "STU001",
    },
  });

  const onSubmit = (data: ProfileFormData) => {
    console.log("Saved data:", data);
    console.log("Profile photo:", profilePhoto);
    setIsEditing(false);
  };

  const handleCancel = () => {
    reset(); // resets to defaultValues
    setIsEditing(false);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be under 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setProfilePhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleChangePhotoClick = () => fileInputRef.current?.click();

  return (
    <div className="w-full">
      <div className="bg-background rounded-lg shadow-sm p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Profile & Settings
          </h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        {/* Avatar + Edit Buttons */}
        <div className="flex md:items-center md:justify-between mb-8 pb-4 border-b flex-col md:flex-row gap-4 justify-start items-start">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={profilePhoto} alt="Profile" />
              <AvatarFallback>PR</AvatarFallback>
            </Avatar>

            <div>
              <h2 className="text-lg font-semibold text-foreground">Profile</h2> 
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
              <Button
                type="button"
                onClick={handleChangePhotoClick}
                disabled={!isEditing}
                className="text-sm hover:underline disabled:opacity-50 bg-primary text-background"
              >
                Change Photo
              </Button>
            </div>
          </div>

          {!isEditing ? (
            <Button
              variant="outline"
              className="px-4"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </Button>
          ) : (
            <div className="flex gap-3">
              <Button variant="outline" className="px-4" onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                className="px-4 bg-primaryhover:bg-primary/40"
                onClick={handleSubmit(onSubmit)}
              >
                Save Changes
              </Button>
            </div>
          )}
        </div>

        {/* ---------- FORM FIELDS ---------- */}
        <div className="space-y-4">
          {/* Name Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* First Name */}
            <div className="space-y-2">
              <Label>First name</Label>
              <Input
                {...register("firstName")}
                disabled={!isEditing}
                className="bg-background isabled:opacity-60"
              />
              {errors.firstName && (
                <p className="text-red-500 text-sm">
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div className="space-y-2">
              <Label>Last name</Label>
              <Input
                {...register("lastName")}
                disabled={!isEditing}
                className="bg-background disabled:opacity-60"
              />
              {errors.lastName && (
                <p className="text-red-500 text-sm">
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          {/* Email + School Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
            <div className="space-y-2">
              <Label>Email address</Label>
              <Input
                {...register("email")}
                disabled={!isEditing}
                className="bg-background disabled:opacity-60"
              />
              {errors.email && (
                <p className="text-destructive text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* School */}
            <div className="space-y-2">
              <Label>School name</Label>
              <Input
                {...register("school")}
                disabled={!isEditing}
                className="bg-background disabled:opacity-60"
              />
              {errors.school && (
                <p className="text-destructive text-sm">{errors.school.message}</p>
              )}
            </div>
          </div>

          {/* Student ID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Student ID</Label>
              <Input
                {...register("studentId")}
                disabled={!isEditing}
                className="bg-background disabled:opacity-60"
              />
              {errors.studentId && (
                <p className="text-destructive text-sm">
                  {errors.studentId.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
