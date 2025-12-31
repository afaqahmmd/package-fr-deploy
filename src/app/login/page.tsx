"use client";

import { LoginForm } from "@/src/components/auth/login-form";
import Image from "next/image";

export default function LoginPage() {
  return (
    <div className="min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2  gap-0 min-h-screen">
        {/* Left Side - Background with Logo and Info */}
        <div
          className="relative flex items-center justify-center h-screen bg-cover bg-center"
          style={{
            backgroundImage: "url('/login-image.jpg')",
          }}
        >
          {/* Dark overlay */}
          <div className="absolute inset-0 " />

          {/* Glass content box */}
          <div className="relative z-10 bg-[#033A3778]/80 backdrop-blur-[2px] border border-white/20 rounded-2xl p-8 text-center max-w-md mx-auto">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <Image
                src="/logo-transparent.png"
                alt="Package Logo"
                width={100}
                height={100}
                className="object-contain"
              />
            </div>

            {/* Tagline */}
            <p className="text-white text-lg font-medium mb-6">
              Your neighborhood marketplace for fresh produce
            </p>

            {/* Buttons */}
            <div className="flex justify-center gap-4">
              <button className="px-6 py-2 border-2 border-white text-white rounded-full hover:bg-white hover:text-teal-600 transition-colors font-medium">
                Popular Products
              </button>
              <button className="px-6 py-2 border-2 border-white text-white rounded-full hover:bg-white hover:text-teal-600 transition-colors font-medium">
                Organic
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="flex flex-col items-center justify-center">
          <div className="w-full max-w-sm bg-white/60 p-6 rounded-lg">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Welcome Back
              </h1>
              <p className="text-gray-600">
                Sign in to your account to continue
              </p>
            </div>

            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
