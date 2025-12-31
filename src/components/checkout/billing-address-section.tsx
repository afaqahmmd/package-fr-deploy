"use client";

import { Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface BillingAddressSectionProps {
  control: any;
  watch: any;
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

export function BillingAddressSection({
  control,
  watch,
}: BillingAddressSectionProps) {
  const sameAsShipping = watch("sameAsShipping");

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Billing Address</h2>

      <Controller
        control={control}
        name="sameAsShipping"
        render={({ field }) => (
          <RadioGroup
            value={field.value ? "same" : "different"}
            onValueChange={(value) => field.onChange(value === "same")}
          >
            <div className="flex items-center space-x-2 p-3 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50">
              <RadioGroupItem value="same" id="same-address" />
              <Label
                htmlFor="same-address"
                className="flex-1 cursor-pointer font-medium text-sm"
              >
                Same as shipping address
              </Label>
            </div>

            <div
              className={`flex items-center space-x-2 p-3 rounded-md cursor-pointer transition-colors ${
                sameAsShipping === false
                  ? "border-2 border-teal-500 bg-teal-50"
                  : "border border-gray-200 hover:bg-gray-50"
              }`}
            >
              <RadioGroupItem value="different" id="different-address" />
              <Label
                htmlFor="different-address"
                className="flex-1 cursor-pointer font-medium text-sm"
              >
                Use a different billing address
              </Label>
            </div>
          </RadioGroup>
        )}
      />

      {sameAsShipping === false && (
        <div className="space-y-4 mt-4 pt-4 border-t">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <Label
                htmlFor="billingFirstName"
                className="text-sm font-medium mb-2 block"
              >
                First Name
              </Label>
              <Controller
                control={control}
                name="billingFirstName"
                rules={{ required: "First name is required" }}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <Input
                      {...field}
                      id="billingFirstName"
                      placeholder="First name"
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
              <Label
                htmlFor="billingLastName"
                className="text-sm font-medium mb-2 block"
              >
                Last Name
              </Label>
              <Controller
                control={control}
                name="billingLastName"
                rules={{ required: "Last name is required" }}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <Input
                      {...field}
                      id="billingLastName"
                      placeholder="Last name"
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

          <div>
            <Label
              htmlFor="billingEmail"
              className="text-sm font-medium mb-2 block"
            >
              Email
            </Label>
            <Controller
              control={control}
              name="billingEmail"
              rules={{
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
              }}
              render={({ field, fieldState: { error } }) => (
                <>
                  <Input
                    {...field}
                    id="billingEmail"
                    type="email"
                    placeholder="Email"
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
            <Label
              htmlFor="billingPhone"
              className="text-sm font-medium mb-2 block"
            >
              Phone Number
            </Label>
            <Controller
              control={control}
              name="billingPhone"
              rules={{ required: "Phone number is required" }}
              render={({ field, fieldState: { error } }) => (
                <>
                  <Input
                    {...field}
                    id="billingPhone"
                    type="tel"
                    placeholder="Phone number"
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
            <Label
              htmlFor="billingCountry"
              className="text-sm font-medium mb-2 block"
            >
              Country/ Region
            </Label>
            <Controller
              control={control}
              name="billingCountry"
              rules={{ required: "Country is required" }}
              render={({ field, fieldState: { error } }) => (
                <>
                  <Select
                    value={field.value || ""}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      className={
                        error ? "border-destructive" : "border-gray-200"
                      }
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
                    <p className="text-xs text-destructive mt-1">
                      {error.message}
                    </p>
                  )}
                </>
              )}
            />
          </div>

          <div>
            <Label
              htmlFor="billingAddressLine1"
              className="text-sm font-medium mb-2 block"
            >
              Address Line 1
            </Label>
            <Controller
              control={control}
              name="billingAddressLine1"
              rules={{ required: "Address line 1 is required" }}
              render={({ field, fieldState: { error } }) => (
                <>
                  <Input
                    {...field}
                    id="billingAddressLine1"
                    placeholder="Street address"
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
            <Label
              htmlFor="billingAddressLine2"
              className="text-sm font-medium mb-2 block"
            >
              Address Line 2 (Optional)
            </Label>
            <Controller
              control={control}
              name="billingAddressLine2"
              render={({ field }) => (
                <Input
                  {...field}
                  id="billingAddressLine2"
                  placeholder="Apartment, suite, etc."
                  className="border-gray-200"
                />
              )}
            />
          </div>

          <div>
            <Label
              htmlFor="billingApartment"
              className="text-sm font-medium mb-2 block"
            >
              Apartment
            </Label>
            <Controller
              control={control}
              name="billingApartment"
              render={({ field }) => (
                <Input
                  {...field}
                  id="billingApartment"
                  placeholder="Apartment"
                  className="border-gray-200"
                />
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <Label
                htmlFor="billingCity"
                className="text-sm font-medium mb-2 block"
              >
                City
              </Label>
              <Controller
                control={control}
                name="billingCity"
                rules={{ required: "City is required" }}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <Input
                      {...field}
                      id="billingCity"
                      placeholder="City"
                      className={
                        error ? "border-destructive" : "border-gray-200"
                      }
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
              <Label
                htmlFor="billingState"
                className="text-sm font-medium mb-2 block "
              >
                State
              </Label>
              <Controller
                control={control}
                name="billingState"
                rules={{ required: "State is required" }}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <Input
                      {...field}
                      id="billingState"
                      placeholder="State"
                      className={
                        error ? "border-destructive" : "border-gray-200"
                      }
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
              <Label
                htmlFor="billingArea"
                className="text-sm font-medium mb-2 block"
              >
                Area
              </Label>
              <Controller
                control={control}
                name="billingArea"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="billingArea"
                    placeholder="Area"
                    className="border-gray-200"
                  />
                )}
              />
            </div>
            <div>
              <Label
                htmlFor="billingZipCode"
                className="text-sm font-medium mb-2 block"
              >
                ZIP Code
              </Label>
              <Controller
                control={control}
                name="billingZipCode"
                rules={{ required: "ZIP code is required" }}
                render={({ field, fieldState: { error } }) => (
                  <>
                    <Input
                      {...field}
                      id="billingZipCode"
                      placeholder="ZIP Code"
                      className={
                        error ? "border-destructive" : "border-gray-200"
                      }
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
      )}
    </div>
  );
}
