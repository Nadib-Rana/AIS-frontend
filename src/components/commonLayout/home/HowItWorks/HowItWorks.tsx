import React from "react";
import { BookOpen, Target, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HowItWorks() {
  const features = [
    {
      icon: BookOpen,
      title: "Register",
      description:
        "Create your free account in seconds. No credit card required, no commitments.",
    },
    {
      icon: Target,
      title: "Choose a Topic",
      description:
        "Browse available exam topics and select the one you want to practice.",
    },
    {
      icon: TrendingUp,
      title: "Start Practicing",
      description:
        "Begin with interactive exercises and track your progress in real-time.",
    },
  ];

  return (
    <section className="py-15 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="heading text-center ">
          How It  <span className="text-primary">Works</span>
        </h2>
        <p className="subheading text-center text-muted-foreground">
          Start your journey to exam success in three simple steps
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
                <div className="mb-4 w-12 h-12 flex items-center justify-center rounded-lg bg-primary/20 text-primary relative">
                  <feature.icon className="w-6 h-6" />
                  <p className="w-6 h-6 flex justify-center items-center rounded-full bg-primary text-foreground absolute -right-2 -top-2 text-xs">{idx + 1}</p>
                </div>
                <CardTitle className="text-2xl font-bold text-background">
                  {feature.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="p-0 text-left">
                <p className="text-md text-background">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
