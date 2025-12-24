import ContactInformation from "@/components/commonLayout/contactUs/ContactInformation";
import SendUsAMassege from "@/components/commonLayout/contactUs/SendUsAMassege";
import React from "react";

export default function ContactUs() {
  return (
    <section className="py-15 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="heading text-center ">
          Help <span className="text-primary">Center</span>
        </h2>
        <p className="subheading text-center text-muted-foreground">
          Have questions about CraneInspect? We&apos;d love to hear from you. Get in
          touch with our team.
        </p>

        <div className="grid grid-cols-12 gap-4">
            <div className="col-span-8"><SendUsAMassege /></div>
            <div className="col-span-4"><ContactInformation /></div>
        </div>
      </div>
    </section>
  );
}
