"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function ForgotOtp() {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // Handle OTP input typing and focus shifting
  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return; // only allow digits
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prev = document.getElementById(`otp-${index - 1}`);
      prev?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");

    if (code.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Invalid OTP",
        text: "Please enter all 6 digits.",
      });
      return;
    }

    setIsLoading(true);

    try {
      // 🔹 You’ll integrate your API call here
      // Example:
      // const res = await verifyOtpApi({ code });

      Swal.fire({
        icon: "success",
        title: "OTP Verified",
        showConfirmButton: false,
        timer: 1500,
      });

      router.push("/auth/update-password");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Verification Failed",
        text: "Invalid or expired OTP. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center bg-background px-4 min-h-[calc(100vh-80px)]">
      <div className="w-full max-w-md bg-card rounded-2xl p-8 space-y-6">
        <div className="space-y-2 text-center">
          <h2 className="text-2xl font-semibold text-foreground">
            Enter Your OTP
          </h2>
          <p className="text-sm text-muted-foreground">
            Access a comprehensive hub of materials tailored for exam success.
            Gain instant mastery over all mandatory school-leaving exam topics.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <p className="text-center text-sm text-muted-foreground">
            Enter the 6-digit code sent to you at <b>email@gmail.com</b>.
          </p>

          {/* OTP Inputs */}
          <div className="flex justify-center gap-2">
            {otp.map((digit, i) => (
              <Input
                key={i}
                id={`otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className="w-12 h-12 text-center text-lg font-semibold rounded-lg border border-input focus-visible:ring-2 focus-visible:ring-primary"
              />
            ))}
          </div>

          <Button
            type="submit"
            className="w-full bg-[#FFD43B] text-black font-medium hover:bg-[#ffcc00]"
            disabled={isLoading}
          >
            {isLoading ? "Verifying..." : "Verify"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <a
            href="/auth/sign-up"
            className="text-primary font-medium hover:underline"
          >
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}
