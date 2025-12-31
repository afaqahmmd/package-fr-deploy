"use client";

import React, { useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, Loader2 } from "lucide-react";
import { AddAddressPayload } from "@/src/types/address";

// Keep same countries and states
const countries = [
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "India",
  "UAE",
] as const;

const statesByCountry: Record<string, string[]> = {
  "United States": ["California", "Texas", "Florida", "New York"],
  "United Kingdom": ["England", "Scotland", "Wales"],
  Canada: ["Ontario", "Quebec", "British Columbia"],
  Australia: ["New South Wales", "Victoria", "Queensland"],
  India: ["Delhi", "Maharashtra", "Karnataka"],
  UAE: ["Dubai", "Abu Dhabi", "Sharjah"],
};

// Zod schema matches UI-friendly fields (Option A)
const AddressSchema = z.object({
  fullName: z.string().min(1, { message: "Full name is required" }),
  country: z.string().min(1, { message: "Country is required" }),
  addressLine1: z.string().min(1, { message: "Address line 1 is required" }),
  addressLine2: z.string().optional().nullable().or(z.literal("")),
  buildingName: z.string().optional().nullable().or(z.literal("")),
  apartment: z.string().optional().nullable().or(z.literal("")),
  floor: z.string().optional().nullable().or(z.literal("")),
  city: z.string().min(1, { message: "City is required" }),
  area: z.string().optional().nullable().or(z.literal("")),
  state: z.string().min(1, { message: "State/Area is required" }),
  zipCode: z.string().min(1, { message: "ZIP code is required" }),
  phoneNumber: z
    .string()
    .min(1, { message: "Phone number is required" })
    .regex(/^\+?[\d\s-()]+$/, { message: "Invalid phone number format" }),
  isDefault: z.boolean().optional(),
});

type AddressFormValues = z.infer<typeof AddressSchema>;

interface AddAddressFormProps {
  onSave: (addressData: AddAddressPayload) => Promise<void> | void;
  onCancel: () => void;
}

export function AddAddressForm({ onSave, onCancel }: AddAddressFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(AddressSchema),
    defaultValues: {
      fullName: "",
      country: "",
      addressLine1: "",
      addressLine2: "",
      buildingName: "",
      apartment: "",
      floor: "",
      city: "",
      area: "",
      state: "",
      zipCode: "",
      phoneNumber: "",
      isDefault: false,
    },
  });

  // Watch country to update available states
  const watchedCountry = watch("country");
  const availableStates = useMemo(() => {
    if (!watchedCountry) return [];
    return statesByCountry[watchedCountry] ?? [];
  }, [watchedCountry]);

  // When country changes, clear state value
  const onCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const country = e.target.value;
    setValue("country", country);
    setValue("state", "");
  };

  // Map UI fields to AddAddressPayload
  const mapToPayload = (values: AddressFormValues): AddAddressPayload => {
    return {
      address_name: values.fullName,
      address_line_1: values.addressLine1,
      address_line_2: values.addressLine2 ?? "",
      building_name: values.buildingName ?? "",
      apartment_name: values.apartment ?? "",
      floor: values.floor ?? "",
      city: values.city,
      area: values.area ?? "",
      zip: values.zipCode,
      state: values.state,
      phone: values.phoneNumber,
      is_default: !!values.isDefault,
    };
  };

  const onSubmit = async (values: AddressFormValues) => {
    const payload = mapToPayload(values);
    try {
      await onSave(payload);
    } catch (err) {
      // keep behavior similar to original: log error
      // caller can show notification based on their implementation
      // eslint-disable-next-line no-console
      console.error("Error saving address:", err);
    }
  };

  return (
    <div className="bg-white rounded-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Add Address</h2>
        <button
          onClick={onCancel}
          disabled={isSubmitting}
          className="px-6 py-2 border border-teal-500 text-teal-600 rounded-lg font-semibold hover:bg-teal-50 transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register("fullName")}
            placeholder="Enter your full name"
            className={`w-full px-4 py-3 border rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 ${
              errors.fullName ? "border-red-500" : "border-gray-200"
            }`}
          />
          {errors.fullName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Country */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country/Region <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              title="country"
              {...register("country")}
              onChange={onCountryChange}
              className={`w-full px-4 py-3 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                errors.country ? "border-red-500" : "border-gray-200"
              }`}
            >
              <option value="">Select country</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
            <ChevronDown
              size={20}
              className="absolute right-3 top-3.5 text-gray-400 pointer-events-none"
            />
          </div>
          {errors.country && (
            <p className="text-red-500 text-sm mt-1">
              {errors.country.message}
            </p>
          )}
        </div>

        {/* Address Line 1 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address Line 1 <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register("addressLine1")}
            placeholder="Street address, P.O. box"
            className={`w-full px-4 py-3 border rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 ${
              errors.addressLine1 ? "border-red-500" : "border-gray-200"
            }`}
          />
          {errors.addressLine1 && (
            <p className="text-red-500 text-sm mt-1">
              {errors.addressLine1.message}
            </p>
          )}
        </div>

        {/* Address Line 2 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Address Line 2
          </label>
          <input
            type="text"
            {...register("addressLine2")}
            placeholder="Apartment, suite, unit, building, floor, etc."
            className="w-full px-4 py-3 border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Building Details */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Building Name
            </label>
            <input
              type="text"
              {...register("buildingName")}
              placeholder="Building"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Apartment No.
            </label>
            <input
              type="text"
              {...register("apartment")}
              placeholder="Apt #"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Floor
            </label>
            <input
              type="text"
              {...register("floor")}
              placeholder="Floor"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        {/* City, Area, State, ZIP */}
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register("city")}
              placeholder="City"
              className={`w-full px-4 py-3 border rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                errors.city ? "border-red-500" : "border-gray-200"
              }`}
            />
            {errors.city && (
              <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Area
            </label>
            <input
              type="text"
              {...register("area")}
              placeholder="Area"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              State/Area <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                title="state"
                {...register("state")}
                className={`w-full px-4 py-3 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-teal-500 ${
                  errors.state ? "border-red-500" : "border-gray-200"
                }`}
              >
                <option value="">Select state</option>
                {watchedCountry &&
                  availableStates.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
              </select>
              <ChevronDown
                size={20}
                className="absolute right-3 top-3.5 text-gray-400 pointer-events-none"
              />
            </div>
            {errors.state && (
              <p className="text-red-500 text-sm mt-1">
                {errors.state.message}
              </p>
            )}
          </div>
        </div>

        {/* ZIP Code */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ZIP Code <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            {...register("zipCode")}
            placeholder="ZIP"
            className={`w-full px-4 py-3 border rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 ${
              errors.zipCode ? "border-red-500" : "border-gray-200"
            }`}
          />
          {errors.zipCode && (
            <p className="text-red-500 text-sm mt-1">
              {errors.zipCode.message}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            {...register("phoneNumber")}
            placeholder="+1 (555) 123-4567"
            className={`w-full px-4 py-3 border rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 ${
              errors.phoneNumber ? "border-red-500" : "border-gray-200"
            }`}
          />
          {errors.phoneNumber && (
            <p className="text-red-500 text-sm mt-1">
              {errors.phoneNumber.message}
            </p>
          )}
        </div>

        {/* Set as Default */}
        <div className="flex items-center gap-2">
          <input
            title="set as default"
            type="checkbox"
            {...register("isDefault")}
            className="w-5 h-5 text-teal-600 rounded cursor-pointer"
          />
          <label className="text-sm text-gray-700 cursor-pointer">
            Set as default address
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="flex-1 px-6 py-3 border border-gray-200 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 px-6 py-3 bg-teal-500 text-white rounded-lg font-semibold hover:bg-teal-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Address"
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
