"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail } from "lucide-react";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { forgotPassword } from "@/src/lib/api/auth";
import { useState } from "react";

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .toLowerCase()
    .trim(),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export function ForgotPasswordForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setIsLoading(true);
    try {
      const response = await forgotPassword(values.email);

      if (response?.status === 200 || response?.status === 201) {
        toast.success(
          response?.data?.message || "OTP has been sent to your email"
        );

        // Redirect to verify-email page with email and type=reset query params
        router.push(
          `/verify-email?email=${encodeURIComponent(values.email)}&type=reset`
        );
      } else if (response?.status === 404) {
        form.setError("email", {
          type: "manual",
          message: "Email not found. Please check and try again.",
        });
        toast.error("Email not found. Please register first.");
      } else if (response?.status === 400) {
        const errorData = response?.data;

        if (errorData?.email) {
          form.setError("email", {
            type: "manual",
            message: Array.isArray(errorData.email)
              ? errorData.email[0]
              : errorData.email,
          });
        } else {
          toast.error(errorData?.message || "Invalid email address");
        }
      } else {
        toast.error(
          response?.data?.message ||
            "Failed to send reset code. Please try again."
        );
      }
    } catch (error: any) {
      console.error("Forgot password error:", error);
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Email Field */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-700 font-medium 2xl:text-md 2xl:mb-2">
                Email Address
              </FormLabel>
              <FormControl>
                <div className="relative 2xl:h-14 2xl:text-md 2xl:mt-2">
                  <Mail
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <Input
                    placeholder="name@email.com"
                    disabled={isLoading}
                    className="pl-10 border-gray-300 bg-gray-100 focus:border-teal-500 focus:ring-teal-500 2xl:h-12 2xl:text-md"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Send Code Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full  font-medium py-2.5 rounded-md transition-all 2xl:py-5! 2xl:text-md"
          variant={"gradient"}
        >
          {isLoading ? "Sending..." : "Send Code →"}
        </Button>

        {/* Back to Login Link */}
        <div className="text-center text-gray-600 text-sm 2xl:text-md pb-8">
          Back to{" "}
          <a
            href="/login"
            className="text-teal-500 hover:text-teal-600 font-semibold 2xl:text-md"
          >
            Login
          </a>
        </div>
      </form>
    </Form>
  );
}
