"use client";

import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Video, GraduationCap } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: <Video className="h-6 w-6 text-primary" />,
    title: "Video Training",
    description:
      "Interactive video lessons and practice tests to help you master every concept.",
  },
  {
    icon: <BookOpen className="h-6 w-6 text-primary" />,
    title: "Versatile Course",
    description:
      "Explore a wide range of topics with video lessons tailored to your learning style.",
  },
  {
    icon: <GraduationCap className="h-6 w-6 text-primary" />,
    title: "Expert Teacher",
    description:
      "Learn from certified expert teachers who provide clear video guidance on complex topics.",
  },
];

export default function LearningFeatures() {
  return (
    <section className="bg-background2 py-16">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center px-6">
        {/* Left Content */}
        <div className="space-y-5 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground leading-snug">
            Taking learning to the next level
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto lg:mx-0">
            Unlock your full potential with interactive lessons and smart
            progress tracking.
          </p>

          {/* Image section */}
          <div className="flex justify-center lg:justify-start gap-4 mt-6">
            <div className="relative w-40 h-28 md:w-48 md:h-32 rounded-xl overflow-hidden shadow-md">
              <Image
                src="/icons/commonLayout/takingLearningFeature/picture_1.jpg"
                alt="Student learning"
                width={1000}
                height={1000}
                className="object-cover"
              />
            </div>
            <div className="relative w-40 h-28 md:w-48 md:h-32 rounded-xl overflow-hidden shadow-md">
              <Image
                src="/icons/commonLayout/takingLearningFeature/picture_2.jpg"
                alt="Group study"
                width={1000}
                height={1000}
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="flex flex-col gap-5">
          {features.map((item, index) => (
            <Card
              key={index}
              className="flex items-start gap-4 border-none shadow-sm hover:shadow-md transition-all"
            >
              <CardContent className="flex items-start gap-4 p-5">
                <div className="shrink-0 bg-primary/20 p-3 rounded-full">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
