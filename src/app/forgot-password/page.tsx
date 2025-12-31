import { ForgotPasswordForm } from "@/src/components/auth/forget-password-form";

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-screen">
        {/* Left Side - Form */}
        <div className="flex flex-col items-center justify-center order-2 md:order-1">
          <div className="w-full max-w-sm bg-white/60 p-6 rounded-lg  2xl:max-w-lg 2xl:p-10 2xl:scale-[1.15]">
            <div className="text-center mb-8 pt-8">
              <h1 className="text-2xl 2xl:text-2xl font-bold text-gray-900 mb-2">
                Forget Password?
              </h1>
              <p className="text-gray-600 2xl:text-md">
                Add your email address
              </p>
            </div>

            <ForgotPasswordForm />
          </div>
        </div>

        {/* Right Side - Image Section */}
        <div
          className="hidden md:flex flex-col justify-center items-center p-8  relative bg-cover bg-center order-1 md:order-2"
          style={{
            backgroundImage: "url('/forget-password-image.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Optional light overlay */}
          <div className="absolute inset-0 bg-white/5" />
        </div>
      </div>
    </div>
  );
}
