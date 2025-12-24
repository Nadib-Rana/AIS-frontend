import React from "react";
import { ArrowRight, BookOpen, Target, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function WhyChooseOurPlatform() {
  const features = [
    {
      icon: BookOpen,
      title: "tructured Exam Topics",
      description:
        "Complete and organized learning materials for all our exam subjects. Find everything you need in one place, perfectly structured for efficient studying.",
    },
    {
      icon: Target,
      title: "Interactive Exercises",
      description:
        "Modern and engaging exercises make learning fun and effective. Practice theory with hands-on activities that reinforce your understanding.",
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description:
        "Track your progress as it happens! With saved results and comprehensive stats, you can easily identify the areas that require your attention.",
    },
  ];

  return (
    <section className="py-15 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="heading text-center ">
          Why Choose Our <span className="text-primary">Platform?</span>
        </h2>
        <p className="subheading text-center text-muted-foreground">
          We&apos;re here to help you ace your exams with minimal stress and
          maximum efficiency.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          {features.map((feature, idx) => (
            <Card
              key={idx}
              className="p-6"
              style={{
                backgroundImage:
                  "url(/icons/commonLayout/WhyChooseOurPlatform/card_background.png)",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <CardHeader className="text-left p-0">
                <div className="mb-4 w-12 h-12 flex items-center justify-center rounded-lg bg-primary/20 text-primary">
                  <feature.icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-4xl font-bold text-background">
                  {feature.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="p-0 text-left">
                <p className="text-lg text-background">{feature.description}</p>
                <Link href="#" className="inline-flex gap-6 text-primary mt-6">
                  I want to know more <ArrowRight />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
