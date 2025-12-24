"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import Swal from "sweetalert2";
import { Checkbox } from "@/components/ui/checkbox";
// import { useLoginMutation } from "@/Redux/features/auth/authApi";
// import { useAppDispatch } from "@/Redux/hooks";
// import { setUser } from "@/Redux/features/auth/authSlice";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  student_id: z.string().min(1, { message: "Student ID is required." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
  terms: z.boolean().refine((val) => val, {
    message: "You must accept the terms to continue.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function StudentSignInForm() {
  // const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const isLoading = false; // placeholder
  // const [login, { isLoading }] = useLoginMutation();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", student_id: "", password: "", terms: false },
  });

  const onSubmit = async (values: FormValues) => {
    // 🔹 Example validation or mock login logic
    try {
      // const res = await login(values);

      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Logged in successfully",
        showConfirmButton: false,
        timer: 1500,
      });


      router.push("/");
    } catch (error) {
      console.error("Sign in error:", error);
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Invalid email, student ID, or password.",
      });
    }
  };

  return (
    <div className="flex items-center justify-center bg-background px-4 min-h-[calc(100vh-81px)]">
      <div className="w-full max-w-md space-y-8">
        <h1 className="text-2xl font-bold text-foreground">Sign In</h1>
        <p className="text-sm text-muted-foreground">
          Access a comprehensive hub of materials tailored for exam success.
          Gain instant mastery over all mandatory school-leaving exam topics
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your email address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Student ID */}
            <FormField
              control={form.control}
              name="student_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Student ID</FormLabel>
                  <FormControl>
                    <Input placeholder="ST123456" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Password */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        {...field}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-3 flex items-center text-muted-foreground"
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </FormControl>
                  <div className="flex justify-end text-xs text-muted-foreground mt-1">
                    <Link
                      href="/auth/forgot-password"
                      className="hover:underline"
                    >
                      Forgot Password?
                    </Link>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Terms Checkbox */}
            <FormField
              control={form.control}
              name="terms"
              render={({ field }) => (
                <FormItem className="flex items-start space-x-2">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="text-sm text-muted-foreground">
                    By signing in, you agree to our{" "}
                    <Link
                      href="/privacy-policy"
                      className="text-primary hover:underline"
                    >
                      Privacy Policy
                    </Link>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-primary flex items-center justify-center gap-2 text-foreground"
              disabled={isLoading}
            >
              {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </Form>

        {/* Footer */}
        <p className="text-center text-sm text-muted-foreground">
          Don’t have an account?{" "}
          <Link href="/auth/sign-up" className="text-primary hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
