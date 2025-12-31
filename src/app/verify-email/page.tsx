"use client";

import { VerifyForm } from "@/src/components/auth/verify-email-form";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

export default function VerifyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  // const [email, setEmail] = useState<string>("");

  const emailParam = searchParams.get("email");
  const typeParam = searchParams.get("type");
  const verificationType: "register" | "reset" =
    typeParam === "reset" ? "reset" : "register";

  useEffect(() => {
    if (!emailParam) {
      // If no email in URL, redirect to register
      router.push("/register");
      return;
    }
  }, [emailParam, router]);
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-screen">
        {/* Left Side - Verify Form */}
        <div className="flex flex-col items-center justify-center p-6 md:p-12 order-2 md:order-1">
          <div className="w-full max-w-sm">
            <div className="text-center mb-4">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                Verify Your Email
              </h1>
            </div>

            <Suspense>
              <VerifyForm email={emailParam} type={verificationType} />
            </Suspense>
          </div>
        </div>

        {/* Right Side - Background with Illustration */}
        <div
          className="hidden md:flex flex-col justify-center items-center p-8 md:p-12 relative bg-cover bg-center order-1 md:order-2"
          style={{
            backgroundImage: "url('/email-otp-image.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Optional: Add a light overlay if needed */}
          <div className="absolute inset-0 bg-white/5" />
        </div>
      </div>
    </div>
  );
}
