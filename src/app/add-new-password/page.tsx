import { AddNewPasswordForm } from "@/src/components/auth/add-new-password-form";
import { Suspense } from "react";

export default function AddNewPasswordPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-screen">
        {/* Left Side - Form */}
        <div className="flex flex-col items-center justify-center p-6 md:p-12 order-2 md:order-1">
          <div className="w-full max-w-sm">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Add New Password
              </h1>
              <p className="text-gray-600">Add your email address</p>
            </div>

              <AddNewPasswordForm />
          </div>
        </div>

        {/* Right Side - Background Image */}
        <div
          className="hidden md:flex flex-col justify-center items-center p-8 md:p-12 relative bg-cover bg-center order-1 md:order-2"
          style={{
            backgroundImage: "url('/add-pass-image.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Optional overlay */}
          <div className="absolute inset-0 bg-white/5" />
        </div>
      </div>
    </div>
  );
}
