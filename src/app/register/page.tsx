import { RegisterForm } from "@/src/components/auth/register-form";

export default function RegisterPage() {
  return (
    <div className="min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 min-h-screen">
        {/* Right Side - Register Form */}
        <div className="flex flex-col items-center justify-center p-6 order-2 md:order-1">
          <div className="w-full max-w-md bg-white/60 p-6 rounded-lg">
            <div className="text-center mb-8">
              <h1 className="text-2xl  font-bold text-gray-900 mb-2">
                Welcome To Package
              </h1>
              <p className="text-gray-600">Create New Account</p>
            </div>

            <RegisterForm />
          </div>
        </div>

        {/* Left Side - Background with Image */}
        <div
          className="hidden md:flex flex-col justify-center items-center p-8  relative bg-cover bg-center order-1 md:order-2"
          style={{
            backgroundImage: "url('/register-image.png')",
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
