"use client";

import { Control, Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormData } from "./main";

interface ShippingAddressSectionProps {
  control: Control<FormData>;
}

const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Australia",
  "Germany",
  "France",
  "India",
  "Japan",
];

export function ShippingAddressSection({
  control,
}: ShippingAddressSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Shipping Address</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <Label htmlFor="firstName" className="text-sm font-medium mb-2 block">
            First Name
          </Label>
          <Controller
            control={control}
            name="firstName"
            rules={{ required: "First name is required" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <Input
                  {...field}
                  id="firstName"
                  placeholder="First name"
                  className={error ? "border-destructive" : "border-gray-200"}
                />
                {error && (
                  <p className="text-xs text-destructive mt-1">{error.message}</p>
                )}
              </>
            )}
          />
        </div>
        <div>
          <Label htmlFor="lastName" className="text-sm font-medium mb-2 block">
            Last Name
          </Label>
          <Controller
            control={control}
            name="lastName"
            rules={{ required: "Last name is required" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <Input
                  {...field}
                  id="lastName"
                  placeholder="Last name"
                  className={error ? "border-destructive" : "border-gray-200"}
                />
                {error && (
                  <p className="text-xs text-destructive mt-1">{error.message}</p>
                )}
              </>
            )}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="phone" className="text-sm font-medium mb-2 block">
          Phone Number
        </Label>
        <Controller
          control={control}
          name="phone"
          rules={{ required: "Phone number is required" }}
          render={({ field, fieldState: { error } }) => (
            <>
              <Input
                {...field}
                id="phone"
                type="tel"
                placeholder="Phone number"
                className={error ? "border-destructive" : "border-gray-200"}
              />
              {error && (
                <p className="text-xs text-destructive mt-1">{error.message}</p>
              )}
            </>
          )}
        />
      </div>

      <div>
        <Label htmlFor="country" className="text-sm font-medium mb-2 block">
          Country/ Region
        </Label>
        <Controller
          control={control}
          name="country"
          rules={{ required: "Country is required" }}
          render={({ field, fieldState: { error } }) => (
            <>
              <Select value={field.value || ""} onValueChange={field.onChange}>
                <SelectTrigger
                  className={error ? "border-destructive" : "border-gray-200"}
                >
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {error && (
                <p className="text-xs text-destructive mt-1">{error.message}</p>
              )}
            </>
          )}
        />
      </div>

      <div>
        <Label htmlFor="addressLine1" className="text-sm font-medium mb-2 block">
          Address Line 1
        </Label>
        <Controller
          control={control}
          name="addressLine1"
          rules={{ required: "Address line 1 is required" }}
          render={({ field, fieldState: { error } }) => (
            <>
              <Input
                {...field}
                id="addressLine1"
                placeholder="Street address"
                className={error ? "border-destructive" : "border-gray-200"}
              />
              {error && (
                <p className="text-xs text-destructive mt-1">{error.message}</p>
              )}
            </>
          )}
        />
      </div>

      <div>
        <Label htmlFor="addressLine2" className="text-sm font-medium mb-2 block">
          Address Line 2 (Optional)
        </Label>
        <Controller
          control={control}
          name="addressLine2"
          render={({ field }) => (
            <Input
              {...field}
              id="addressLine2"
              placeholder="Apartment, suite, etc."
              className="border-gray-200"
            />
          )}
        />
      </div>

      <div>
        <Label htmlFor="apartment" className="text-sm font-medium mb-2 block">
          Apartment
        </Label>
        <Controller
          control={control}
          name="apartment"
          render={({ field }) => (
            <Input
              {...field}
              id="apartment"
              placeholder="Apartment"
              className="border-gray-200"
            />
          )}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <Label htmlFor="city" className="text-sm font-medium mb-2 block">
            City
          </Label>
          <Controller
            control={control}
            name="city"
            rules={{ required: "City is required" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <Input
                  {...field}
                  id="city"
                  placeholder="City"
                  className={error ? "border-destructive" : "border-gray-200"}
                />
                {error && (
                  <p className="text-xs text-destructive mt-1">
                    {error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>
        <div>
          <Label htmlFor="state" className="text-sm font-medium mb-2 block">
            State
          </Label>
          <Controller
            control={control}
            name="state"
            rules={{ required: "State is required" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <Input
                  {...field}
                  id="state"
                  placeholder="State"
                  className={error ? "border-destructive" : "border-gray-200"}
                />
                {error && (
                  <p className="text-xs text-destructive mt-1">
                    {error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <Label htmlFor="area" className="text-sm font-medium mb-2 block">
            Area
          </Label>
          <Controller
            control={control}
            name="area"
            render={({ field }) => (
              <Input
                {...field}
                id="area"
                placeholder="Area"
                className="border-gray-200"
              />
            )}
          />
        </div>
        <div>
          <Label htmlFor="zipCode" className="text-sm font-medium mb-2 block">
            ZIP Code
          </Label>
          <Controller
            control={control}
            name="zipCode"
            rules={{ required: "ZIP code is required" }}
            render={({ field, fieldState: { error } }) => (
              <>
                <Input
                  {...field}
                  id="zipCode"
                  placeholder="ZIP Code"
                  className={error ? "border-destructive" : "border-gray-200"}
                />
                {error && (
                  <p className="text-xs text-destructive mt-1">
                    {error.message}
                  </p>
                )}
              </>
            )}
          />
        </div>
      </div>
    </div>
  );
}
