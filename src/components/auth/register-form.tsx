"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react";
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

import { register as registerAPI } from "@/src/lib/api/auth";

const registerSchema = z
  .object({
    fullName: z
      .string()
      .min(2, "Full name must be at least 2 characters")
      .max(100, "Full name must not exceed 100 characters")
      .regex(/^[a-zA-Z\s]+$/, "Full name can only contain letters and spaces"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Please enter a valid email address")
      .toLowerCase()
      .trim(),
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

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setIsLoading(true);
    try {
      const response = await registerAPI(
        values.fullName,
        values.email,
        values.password
      );

      if (response?.status === 201 || response?.status === 200) {
        toast.success(
          response?.data?.message ||
            "Registration successful! Please verify your email."
        );

        // Redirect to verify email page with email in query params
        router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
      } else if (response?.status === 400) {
        // Handle validation errors from backend
        const errorData = response?.data?.errors;
        console.log("error data", errorData.email[0]);

        if (errorData?.email) {
          form.setError("email", {
            type: "manual",
            message: Array.isArray(errorData.email)
              ? errorData.email[0].toCapitalize()
              : errorData.email,
          });
        }

        if (errorData?.password) {
          form.setError("password", {
            type: "manual",
            message: Array.isArray(errorData.password)
              ? errorData.password[0]
              : errorData.password,
          });
        }

        if (errorData?.full_name) {
          form.setError("fullName", {
            type: "manual",
            message: Array.isArray(errorData.full_name)
              ? errorData.full_name[0]
              : errorData.full_name,
          });
        }

        // Show generic error if no specific field errors
        if (
          !errorData?.email ||
          !errorData?.password ||
          !errorData?.full_name
        ) {
          toast.error(
            errorData?.message ||
              "Registration failed. Please check your information."
          );
        }
      } else {
        toast.error(
          response?.data?.message || "Registration failed. Please try again."
        );
      }
    } catch (error: any) {
      console.error("Registration error:", error);

      // Handle specific error messages
      if (error?.message?.includes("email")) {
        form.setError("email", {
          type: "manual",
          message: "This email is already registered",
        });
        toast.error("This email is already registered");
      } else {
        toast.error("Something went wrong. Please try again later.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {/* Full Name Field */}
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-700 font-medium">
                Full Name
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <User
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <Input
                    placeholder="Full Name"
                    disabled={isLoading}
                    className="pl-10 border-gray-300 bg-gray-100 focus:border-teal-500 focus:ring-teal-500"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Email Field */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-700 font-medium">
                Email Address
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    size={18}
                  />
                  <Input
                    type="email"
                    placeholder="name@gmail"
                    disabled={isLoading}
                    className="pl-10 border-gray-300 bg-gray-100 focus:border-teal-500 focus:ring-teal-500"
                    {...field}
                  />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Password Field */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-gray-700 font-medium">
                Password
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
                    className="pl-10 pr-10 border-gray-300 bg-gray-100 focus:border-teal-500 focus:ring-teal-500"
                    disabled={isLoading}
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

        {/* Confirm Password Field */}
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
                    className="pl-10 pr-10 border-gray-300 bg-gray-100 focus:border-teal-500 focus:ring-teal-500"
                    disabled={isLoading}
                    {...field}
                  />
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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

        {/* Register Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full font-medium py-2.5 rounded-md transition-colors"
          variant={"gradient"}
        >
          {isLoading ? "Creating Account..." : "Register"}
        </Button>

        {/* Login Link */}
        <div className="text-center text-gray-600 text-sm">
          Have an account?{" "}
          <a
            href="/login"
            className="text-teal-500 hover:text-teal-600 font-semibold"
          >
            Login
          </a>
        </div>
      </form>
    </Form>
  );
}
