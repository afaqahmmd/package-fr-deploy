"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { changePassword } from "@/src/lib/api/auth";
import { toast } from "react-toastify";

interface ChangePasswordFormProps {
  onSave: () => void;
  onCancel: () => void;
}

export function ChangePasswordForm({
  onSave,
  onCancel,
}: ChangePasswordFormProps) {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.currentPassword) {
      newErrors.currentPassword = "Current password is required";
    }

    if (!formData.newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = "Password must be at least 8 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (formData.currentPassword === formData.newPassword) {
      newErrors.newPassword =
        "New password must be different from current password";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await changePassword({
        current_password: formData.currentPassword,
        new_password: formData.newPassword,
      });

      if (response && response.status) {
        toast.success(response.message || "Password changed successfully");
        onSave();
        // Reset form
        setFormData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
      } else {
        console.log("RES", response);
        toast.error(response?.message || "Failed to change password");
      }
    } catch (error: any) {
      console.error("Error changing password:", error);
      toast.error(error.message || "An error occurred while changing password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Change Password</h1>
        <div className="flex gap-2">
          <Button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg font-semibold transition-colors cursor-pointer "
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="px-4 py-2  rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer "
            variant={"gradient"}
          >
            {isLoading ? "Updating..." : "Update"}
          </Button>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl border border-gray-200 p-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            {/* Current Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showCurrentPassword ? "text" : "password"}
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="Enter current password"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-teal-500 bg-[#ECF3F8] ${
                    errors.currentPassword
                      ? "border-red-500"
                      : "border-gray-200"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showCurrentPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
              {errors.currentPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.currentPassword}
                </p>
              )}
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="Enter new password"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-teal-500 bg-[#ECF3F8] ${
                    errors.newPassword ? "border-red-500" : "border-gray-200"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.newPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.newPassword}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm New Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Enter confirm password"
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-teal-500 bg-[#ECF3F8] ${
                    errors.confirmPassword
                      ? "border-red-500"
                      : "border-gray-200"
                  }`}
                />
                <button
                  type="button"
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
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          {/* Password Requirements */}
          <div className="bg-[#ECF3F8] rounded-lg p-4 min-h-[220px] mt-7">
            <h4 className="text-sm font-semibold text-gray-800 mb-3">
              Password Requirements
            </h4>

            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <span
                  className={`h-5 w-5 flex items-center justify-center rounded-full text-xs font-bold
        ${
          formData.newPassword.length >= 8
            ? "bg-linear-to-r from-[#03B4AB] to-[#07A4CD] text-white"
            : "bg-gray-300 text-gray-600"
        }`}
                >
                  ✓
                </span>
                <span className="text-sm text-gray-700">
                  At least 8 characters
                </span>
              </li>

              <li className="flex items-center gap-3">
                <span
                  className={`h-5 w-7 flex items-center justify-center rounded-full text-xs font-bold
        ${
          formData.newPassword !== formData.currentPassword &&
          formData.newPassword.length > 0
            ? "bg-linear-to-r from-[#03B4AB] to-[#07A4CD] text-white"
            : "bg-gray-300 text-gray-600"
        }`}
                >
                  ✓
                </span>
                <span className="text-sm text-gray-700">
                  Different from current password
                </span>
              </li>

              <li className="flex items-center gap-3">
                <span
                  className={`h-5 w-5 flex items-center justify-center rounded-full text-xs font-bold
        ${
          formData.newPassword === formData.confirmPassword &&
          formData.newPassword.length > 0
            ? "bg-linear-to-r from-[#03B4AB] to-[#07A4CD] text-white"
            : "bg-gray-300 text-gray-600"
        }`}
                >
                  ✓
                </span>
                <span className="text-sm text-gray-700">Passwords match</span>
              </li>
            </ul>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden mt-4">
              <div
                className={`h-full transition-all duration-300
      ${
        formData.newPassword.length >= 8
          ? "w-full bg-linear-to-r from-[#03B4AB] to-[#07A4CD] text-white"
          : "w-1/3 bg-yellow-400"
      }`}
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
