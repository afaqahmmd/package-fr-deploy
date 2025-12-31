"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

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
import { toast } from "react-toastify";

import { login } from "@/src/lib/api/auth";
import { useAuthStore } from "@/src/store/auth-store";
import { syncGuestPackages } from "@/src/lib/sync-guest-packages";
import { usePackageStore } from "@/src/store/packages-store";
import Link from "next/link";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const setAuth = useAuthStore((state) => state.setAuth);
  const { getGuestPackages } = usePackageStore();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);
    try {
      const response = await login(values.email, values.password);

      // Check if response exists and has the expected structure
      if (response?.status === 200 && response?.data?.status) {
        const { token, user } = response.data.data;
        setAuth(user, token);
        toast.success(response.data.message || "Logged in successfully!");

        // Sync guest packages if any exist
        const guestPackages = getGuestPackages();
        if (guestPackages.length > 0) {
          toast.info(`Syncing ${guestPackages.length} package(s) to your account...`);
          
          // Sync in background (don't wait)
          syncGuestPackages().then(() => {
            toast.success("Guest packages synced successfully!");
          }).catch((error) => {
            console.error("Error syncing guest packages:", error);
            toast.warning("Some packages couldn't be synced. You can try again from the packages page.");
          });
        }

        // Redirect to home or dashboard
        router.push("/");
      } else {
        // Handle non-200 responses
        toast.error(response?.data?.message || "Invalid email or password");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      // Prevent any default behavior
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Something went wrong. Please try again."
      );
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
                    placeholder="name@gmail.com"
                    className="pl-10 border-gray-300 bg-gray-100 focus:border-teal-500 focus:ring-teal-500"
                    disabled={isLoading}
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
                    placeholder="********"
                    className="pl-10 pr-10 border-gray-300 bg-gray-100 focus:border-teal-500 focus:ring-teal-500"
                    disabled={isLoading}
                    {...field}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Login Button */}
        <Button
          type="submit"
          className="w-full font-medium py-2.5 rounded-md transition-colors"
          variant={"gradient"}
          disabled={isLoading}
        >
          {isLoading ? "Logging in..." : "Login"}
        </Button>
      </form>
      {/* Forgot Password and Register Links */}
      <div className="space-y-3 text-center mt-4">
        <div>
          <Link
            href="/forgot-password"
            className="text-teal-500 hover:text-teal-600 text-sm font-medium"
          >
            Forgot Password?
          </Link>
        </div>
        <div className="text-gray-600 text-sm">
          Are you new here?{" "}
          <Link
            href="/register"
            className="text-teal-500 hover:text-teal-600 font-semibold"
          >
            Register
          </Link>
        </div>
      </div>
    </Form>
  );
}
