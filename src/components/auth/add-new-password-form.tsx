"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Lock, Eye, EyeOff } from "lucide-react";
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
import { SuccessModal } from "../modals/success-modal";
import { useSuccessModal } from "../hooks/use-success-modal";

import { resetPassword } from "@/src/lib/api/auth";

const passwordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128, "Password must not exceed 128 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one uppercase letter, one lowercase letter, and one number"
      ),
    confirmPassword: z
      .string()
      .min(8, "Password must be at least 8 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type PasswordFormValues = z.infer<typeof passwordSchema>;

export function AddNewPasswordForm() {
  const { isOpen, config, openSuccessModal, closeSuccessModal } =
    useSuccessModal();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  // const [email, setEmail] = useState<string>("");

  const emailParam = searchParams.get("email");
  useEffect(() => {
    if (!emailParam) {
      toast.error(
        "Email is required. Please start the password reset process again."
      );
      router.push("/forgot-password");
      return;
    }
  }, [emailParam, router]);

  const form = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: PasswordFormValues) => {
    if (!emailParam) {
      toast.error("Email is missing. Please start over.");
      router.push("/forgot-password");
      return;
    }

    setIsLoading(true);
    try {
      const response = await resetPassword(emailParam, values.password);

      if (response?.status === 200 || response?.status === 201) {
        openSuccessModal({
          title: "Password Reset Successfully!",
          description:
            "Your password has been reset successfully. You can now log in with your new password.",
          buttonText: "Go to Login",
          onButtonClick: () => {
            closeSuccessModal();
            router.push("/login");
          },
        });
      } else if (response?.status === 400) {
        const errorData = response?.data;

        if (errorData?.new_password) {
          const passwordError = Array.isArray(errorData.new_password)
            ? errorData.new_password[0]
            : errorData.new_password;
          form.setError("password", {
            type: "manual",
            message: passwordError,
          });
          toast.error(passwordError);
        } else if (errorData?.message) {
          toast.error(errorData.message);
        } else {
          toast.error("Failed to reset password. Please try again.");
        }
      } else if (response?.status === 404) {
        toast.error("Email not found. Please register first.");
        router.push("/register");
      } else {
        toast.error(
          response?.data?.message ||
            "Failed to reset password. Please try again."
        );
      }
    } catch (error: any) {
      console.error("Reset password error:", error);

      if (error?.message?.includes("weak")) {
        toast.error("Password is too weak. Please choose a stronger password.");
        form.setError("password", {
          type: "manual",
          message: "Password is too weak",
        });
      } else {
        toast.error("Something went wrong. Please try again later.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!emailParam) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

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
          {/* New Password */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700 font-medium">
                  New Password
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Lock
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      disabled={isLoading}
                      className="pl-10 pr-10 border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                      {...field}
                    />
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Confirm Password */}
          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-700 font-medium">
                  Confirm Password
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Lock
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                      size={18}
                    />
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="••••••••"
                      disabled={isLoading}
                      className="pl-10 pr-10 border-gray-300 focus:border-teal-500 focus:ring-teal-500"
                      {...field}
                    />
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full  font-medium py-2.5 rounded-md transition-all"
            variant="gradient"
          >
            {isLoading ? "Resetting Password..." : "Change Password →"}
          </Button>
          {/* Back to Login */}
          <div className="text-center text-gray-600 text-sm">
            Remember your password?{" "}
            <a
              href="/login"
              className="text-teal-500 hover:text-teal-600 font-semibold"
            >
              Login
            </a>
          </div>
        </form>
      </Form>
    </>
  );
}
