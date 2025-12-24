"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { useEffect, useState } from "react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "High School Student",
    text: "Thanks to this platform, I improved my grade from a C to an A. The exercises are amazing and seeing my progress motivates me to keep learning!",
    img: "/icons/commonLayout/WhatOurStudentsSay/card_profile.png",
  },
  {
    name: "James Wilson",
    role: "High School Student",
    text: "The best thing about this platform is that everything is beautifully organized. I no longer have to search for materials all over the internet.",
    img: "/icons/commonLayout/WhatOurStudentsSay/card_profile.png",
  },
  {
    name: "Emily Thompson",
    role: "High School Student",
    text: "The interactive exercises are fantastic! Learning becomes more fun and I remember much more than when just reading from a textbook.",
    img: "/icons/commonLayout/WhatOurStudentsSay/card_profile.png",
  },
];

export default function WhatOurStudentsSay() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-background2">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-3">
          What Our Students <span className="text-primary">Say</span>
        </h2>
        <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
          Start your journey to exam success in three simple steps
        </p>

        {/* Carousel */}
        <div className="relative w-full flex justify-center items-center overflow-hidden">
          <div className="relative w-full md:w-[600px] h-[500px] flex items-center justify-center">
            {testimonials.map((t, index) => {
              const offset =
                (index - current + testimonials.length) % testimonials.length;

              let transform = "";
              let opacity = "opacity-0";
              let zIndex = "z-0";

              if (offset === 0) {
                transform = "scale-100 translate-x-0";
                opacity = "opacity-100";
                zIndex = "z-30";
              } else if (offset === 1) {
                transform = "scale-90 translate-x-[50%]";
                opacity = "opacity-50";
                zIndex = "z-20";
              } else if (offset === testimonials.length - 1) {
                transform = "scale-90 -translate-x-[50%]";
                opacity = "opacity-50";
                zIndex = "z-20";
              }

              return (
                <AnimatePresence key={index}>
                  <motion.div
                    key={t.name}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={`absolute transition-all duration-700
                      ease-in-out ${transform} ${opacity} ${zIndex} w-[90%] md:w-[600px]`}
                  >
                    <Card
                      className="rounded-2xl shadow-lg border-none"
                      style={{
                        backgroundImage:
                          "url(/icons/commonLayout/WhyChooseOurPlatform/card_background.png)",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    >
                      <CardContent className="p-6 md:p-10 text-center">
                        {/* profile */}
                        <div
                          className="rounded-xl flex flex-col items-center text-center p-4 sm:p-6"
                          style={{
                            backgroundImage:
                              "url(/icons/commonLayout/WhatOurStudentsSay/background_card.png)",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }}
                        >
                          <div className="w-20 h-20 rounded-full overflow-hidden mb-4 shadow">
                            <Image
                              src={t.img}
                              alt={t.name}
                              width={1000}
                              height={1000}
                              className="object-cover"
                            />
                          </div>

                          <h3 className="text-lg font-semibold text-foreground">
                            {t.name}
                          </h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            {t.role}
                          </p>
                        </div>

                        <p className="text-sm md:text-base font-medium text-background leading-relaxed italic mt-10">
                          “{t.text}”
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatePresence>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
