import SignUpForm from "@/components/auth/SignUpForm";
import Image from "next/image";
import React from "react";
import SvgLogo from "../../../../../public/icons/commonLayout/header/Logo";

export default function page() {
  return (
    <section className="overflow-hidden min-h-screen bg-background2">
      <div className="grid md:grid-cols-2 grid-cols-1">
        {/* sign in form */}
        <div className="bg-background rounded-r-2xl">
          <div className="p-4 container flex items-center justify-start gap-2">
            <SvgLogo />{" "}
            <h1 className="font-semibold text-lg">ANGLICTINA NA STREDNI</h1>
          </div>
          <SignUpForm />
        </div>
        {/* photo */}
        <div className="relative overflow-hidden hidden min-h-screen md:flex items-center justify-center bg-background2">
          <Image
            src="/icons/auth/sign_up.png"
            alt="photo"
            width={1000}
            height={1000}
            loading="eager"
            className="w-120 h-120 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
