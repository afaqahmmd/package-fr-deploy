"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { SuccessModal } from "../modals/success-modal";
import { useSuccessModal } from "../hooks/use-success-modal";

import { verifyEmail, verifyResetOTP, resendOTP } from "@/src/lib/api/auth";

const verifySchema = z.object({
  otp: z
    .string()
    .length(6, "OTP must be 6 digits")
    .regex(/^\d{6}$/, "OTP must contain only numbers"),
});

type VerifyFormValues = z.infer<typeof verifySchema>;

interface VerifyFormProps {
  email: string | null;
  type?: "register" | "reset";
}

export function VerifyForm({ email, type = "register" }: VerifyFormProps) {
  const { isOpen, config, openSuccessModal, closeSuccessModal } =
    useSuccessModal();
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const form = useForm<VerifyFormValues>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      otp: "",
    },
  });

  useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const onSubmit = async (values: VerifyFormValues) => {
    if (!email) {
      toast.error("Email is required. Please go back to registration.");
      router.push("/register");
      return;
    }

    setLoading(true);
    try {
      // Call different API based on type
      const response =
        type === "reset"
          ? await verifyResetOTP(email, values.otp)
          : await verifyEmail(email, values.otp);

      if (response?.status === 200 || response?.status === 201) {
        if (type === "reset") {
          // For password reset, redirect to add-new-password page
          toast.success(response?.data?.message || "OTP verified successfully");
          router.push(`/add-new-password?email=${encodeURIComponent(email)}`);
        } else {
          // For email verification, show success modal
          openSuccessModal({
            title: "Email Verified Successfully!",
            description:
              "Your email has been verified successfully. You can now log in and start shopping.",
            buttonText: "Go to Login",
            onButtonClick: () => {
              closeSuccessModal();
              router.push("/login");
            },
          });
        }
      } else if (response?.status === 400) {
        // Handle validation errors
        const errorData = response?.data;

        if (errorData?.otp) {
          const otpError = Array.isArray(errorData.otp)
            ? errorData.otp[0]
            : errorData.otp;
          form.setError("otp", {
            type: "manual",
            message: otpError,
          });
          toast.error(otpError);
        } else if (errorData?.message) {
          toast.error(errorData.message);
        } else {
          toast.error("Invalid OTP. Please try again.");
        }
      } else if (response?.status === 404) {
        toast.error("Email not found. Please register first.");
        router.push("/register");
      } else {
        toast.error(
          response?.data?.message || "Verification failed. Please try again."
        );
      }
    } catch (error: any) {
      console.error("Verification error:", error);

      if (error?.message?.includes("expired")) {
        toast.error("OTP has expired. Please request a new one.");
        form.reset();
      } else if (error?.message?.includes("invalid")) {
        toast.error("Invalid OTP. Please check and try again.");
        form.setError("otp", {
          type: "manual",
          message: "Invalid OTP code",
        });
      } else {
        toast.error("Verification failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (!email) {
      toast.error("Email is required");
      return;
    }

    setResending(true);
    try {
      const response = await resendOTP(email);

      if (response?.status === 200 || response?.status === 201) {
        toast.success(
          response?.data?.message || "OTP has been sent to your email"
        );
        setTimeLeft(60);
        setCanResend(false);
        form.reset();
      } else if (response?.status === 404) {
        toast.error("Email not found. Please register first.");
        router.push("/register");
      } else if (response?.status === 429) {
        toast.error("Too many requests. Please try again later.");
      } else {
        toast.error(
          response?.data?.message || "Failed to resend OTP. Please try again."
        );
      }
    } catch (error: any) {
      console.error("Resend OTP error:", error);
      toast.error("Failed to resend OTP. Please try again.");
    } finally {
      setResending(false);
    }
  };

  return (
    <>
      <SuccessModal
        isOpen={isOpen}
        onClose={closeSuccessModal}
        title={config?.title || "Success!"}
        description={config?.description || ""}
        buttonText={config?.buttonText || "Continue"}
        onButtonClick={config?.onButtonClick || (() => {})}
      />
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Email Display */}
          <div className="text-center mb-6">
            <p className="text-gray-600 text-sm">
              {type === "reset"
                ? "Password reset OTP has been sent to your email"
                : "OTP has been sent to your email"}
            </p>
            <p className="text-gray-900 font-medium">{email}</p>
          </div>

          {/* OTP Input Fields */}
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="flex gap-2 justify-center">
                    {Array.from({ length: 6 }).map((_, index) => (
                      <Input
                        key={index}
                        type="text"
                        maxLength={1}
                        inputMode="numeric"
                        className="w-12 h-12 text-center border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:ring-teal-500 text-lg font-semibold"
                        value={field.value?.[index] || ""}
                        onChange={(e) => {
                          const value = e.target.value;

                          // Only allow numbers
                          if (value && !/^\d$/.test(value)) {
                            return;
                          }

                          const newOtp = (field.value || "").split("");
                          newOtp[index] = value;
                          field.onChange(newOtp.join(""));

                          // Auto-focus next input
                          if (value && index < 5) {
                            const nextInput = document.querySelectorAll(
                              "input[maxLength='1']"
                            )[index + 1] as HTMLInputElement;
                            nextInput?.focus();
                          }
                        }}
                        onKeyDown={(e) => {
                          // Handle backspace to focus previous input
                          if (
                            e.key === "Backspace" &&
                            !field.value?.[index] &&
                            index > 0
                          ) {
                            const prevInput = document.querySelectorAll(
                              "input[maxLength='1']"
                            )[index - 1] as HTMLInputElement;
                            prevInput?.focus();
                          }
                        }}
                        onPaste={(e) => {
                          e.preventDefault();
                          const pastedData = e.clipboardData
                            .getData("text")
                            .slice(0, 6)
                            .replace(/\D/g, "");

                          if (pastedData) {
                            field.onChange(pastedData);
                            // Focus the last input or the next empty one
                            const lastIndex = Math.min(
                              pastedData.length - 1,
                              5
                            );
                            const inputs = document.querySelectorAll(
                              "input[maxLength='1']"
                            );
                            (inputs[lastIndex] as HTMLInputElement)?.focus();
                          }
                        }}
                      />
                    ))}
                  </div>
                </FormControl>
                <FormMessage className="text-center mt-2" />
              </FormItem>
            )}
          />

          {/* Timer and Resend OTP */}
          <div className="flex items-center justify-center gap-2 text-sm">
            <span className="text-gray-600">{formatTime(timeLeft)}</span>
            {canResend ? (
              <>
                <span className="text-gray-600">Didn't receive OTP?</span>
                <button
                  type="button"
                  onClick={handleResendOTP}
                  disabled={resending}
                  className="text-teal-500 hover:text-teal-600 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {resending ? "Sending..." : "Resend OTP"}
                </button>
              </>
            ) : (
              <span className="text-gray-500">Resend OTP</span>
            )}
          </div>

          {/* Continue Button */}
          <Button
            type="submit"
            disabled={loading || form.watch("otp")?.length !== 6}
            className="w-full  font-medium py-2.5 rounded-md transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            variant={"gradient"}
          >
            {loading ? (
              "Verifying..."
            ) : (
              <>
                Continue
                <span>→</span>
              </>
            )}
          </Button>
        </form>
      </Form>
    </>
  );
}
