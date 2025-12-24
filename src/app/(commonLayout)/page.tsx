import Banner from "@/components/commonLayout/home/banner/Banner";
import HowItWorks from "@/components/commonLayout/home/HowItWorks/HowItWorks";
import LearningFeatures from "@/components/commonLayout/home/LearningFeatures/LearningFeatures";
import WhatOurStudentsSay from "@/components/commonLayout/home/WhatOurStudentsSay/WhatOurStudentsSay";
import WhyChooseOurPlatform from "@/components/commonLayout/home/WhyChooseOurPlatform/WhyChooseOurPlatform";

export default function Home() {
  return (
    <main>
      <Banner />
      <WhyChooseOurPlatform />
      <LearningFeatures />
      <HowItWorks />
      <WhatOurStudentsSay />
    </main>
  );
}
