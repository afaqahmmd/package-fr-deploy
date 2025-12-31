"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { UpdateAddressPayload } from "@/src/types/address";
import { UpdateProfilePayload, UserProfile } from "@/src/types/profile";
import { useState } from "react";
import EmailIcon from "../icons/utility/email";
import PhoneIcon from "../icons/utility/phone";

interface EditProfileFormProps {
  profile: UpdateProfilePayload | null;
  onSave: (formData: UpdateAddressPayload) => Promise<void>;
  onCancel: () => void;
}

export function EditProfileForm({
  profile,
  onSave,
  onCancel,
}: EditProfileFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ phone?: string }>({});
  const [formData, setFormData] = useState({
    first_name: profile?.first_name ?? "",
    last_name: profile?.last_name ?? "",
    email: profile?.email ?? "",
    phone: profile?.phone ?? "",
    gender: profile?.gender ?? "male",
    language: profile?.language ?? "english",
  });

  const validatePhone = (phone: string) => {
    const phoneRegex = /^(\+?\d{10,15})$/;

    if (!phone) return "Phone number is required";
    if (!phoneRegex.test(phone))
      return "Enter a valid phone number (10–15 digits)";

    return "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const phoneError = validatePhone(formData.phone);

    if (phoneError) {
      setErrors({ phone: phoneError });
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      await onSave({ ...formData });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Edit Profile</h1>
        <Button
          onClick={handleSubmit}
          disabled={isLoading}
          className="relative px-8 py-2 h-11 rounded-lg font-semibold transition-all flex border border-teal-400 items-center gap-2 cursor-pointer bg-transparent"
        >
          {/* Gradient Border */}
          {/* <span className="absolute inset-0 rounded-lg p-[1.5px] bg-linear-to-r from-[#03B4AB] to-[#07A4CD]" /> */}

          {/* Button Content */}
          {/* <span className="relative flex items-center gap-2 bg-white rounded-lg px-6 py-2">
            {isLoading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#03B4AB] border-t-transparent" />
            )} */}

          <span className="bg-linear-to-r from-[#03B4AB] to-[#07A4CD] bg-clip-text text-transparent">
            {isLoading ? "Updating..." : "Update"}
          </span>
          {/* </span> */}
        </Button>
      </div>

      <form
        onSubmit={handleSubmit}
        // className="bg-white rounded-lg border border-gray-200 p-6 space-y-8"
      >
        <div className="bg-white rounded-2xl p-6 space-y-8 mb-6">
          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600 font-semibold">
                First Name
              </label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                placeholder="First name"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:border-teal-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600 font-semibold">
                Last Name
              </label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                placeholder="Last name"
                className="w-full px-4 py-2 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:border-teal-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600 font-semibold">
                Add Your Email
              </label>
              <div className="relative">
                {/* <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" /> */}
                <EmailIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Add your email"
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-gray-50
                 focus:bg-white focus:border-teal-500 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-600 font-semibold">
                Phone Number
              </label>

              <div className="relative">
                <PhoneIcon className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => {
                    handleChange(e);
                    setErrors({});
                  }}
                  placeholder="Phone number"
                  className={`w-full pl-10 pr-4 py-2 rounded-lg border bg-gray-50
        focus:bg-white focus:outline-none
        ${
          errors.phone
            ? "border-red-500 focus:border-red-500"
            : "border-gray-200 focus:border-teal-500"
        }`}
                />
              </div>

              {errors.phone && (
                <span className="text-xs text-red-500 mt-1">
                  {errors.phone}
                </span>
              )}
            </div>
          </div>

          {/* Gender */}
          {/* <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-600">Gender</label>
            <div className="flex items-center gap-10 mt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={formData.gender === "male"}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                <span className="text-gray-700">Male</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={formData.gender === "female"}
                  onChange={handleChange}
                  className="w-4 h-4 accent-teal-500"
                />
                <span className="text-gray-700">Female</span>
              </label>
            </div>
          </div> */}
          {/* Gender */}
          <div className="flex flex-col gap-1">
            <label className="text-sm text-gray-600 font-semibold">
              Gender
            </label>

            <RadioGroup
              value={formData.gender}
              onValueChange={(value) =>
                setFormData((prev) => ({ ...prev, gender: value }))
              }
              className="flex items-center gap-10 mt-1 text-teal-500"
            >
              <label className="flex items-center gap-2 cursor-pointer">
                <RadioGroupItem value="male" className="text-teal-500" />
                <span className="text-gray-700">Male</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <RadioGroupItem value="female" />
                <span className="text-gray-700">Female</span>
              </label>
            </RadioGroup>
          </div>
        </div>

        {/* Language Section */}
        {/* <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-8">
          <div className="flex flex-row justify-between gap-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="language"
                value="english"
                checked={formData.language === "english"}
                onChange={handleChange}
                className="w-4 h-4 accent-teal-500"
              />
              <span className="text-gray-700">English</span>
            </label>

            <label className="flex items-center gap-2 cursor cursor-pointer">
              <input
                type="radio"
                name="language"
                value="arabic"
                checked={formData.language === "arabic"}
                onChange={handleChange}
                className="w-4 h-4 accent-teal-500"
              />
              <span className="text-gray-700">اللغة العربية</span>
            </label>
          </div>
        </div> */}
        {/* Language Section */}
        <div className="bg-white rounded-2xl p-6">
          <RadioGroup
            value={formData.language}
            onValueChange={(value) =>
              setFormData((prev) => ({ ...prev, language: value }))
            }
            className="flex justify-between items-center w-full text-teal-500"
          >
            <label className="flex items-center gap-2 cursor-pointer">
              <RadioGroupItem value="english" />
              <span className="text-gray-700 font-semibold">English</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <RadioGroupItem value="arabic" />
              <span className="text-gray-700 font-semibold">اللغة العربية</span>
            </label>
          </RadioGroup>
        </div>
      </form>
    </div>
  );
}
