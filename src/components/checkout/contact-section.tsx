"use client";

import { Controller } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface ContactSectionProps {
  control: any;
  isLoggedIn?: boolean;
  userEmail?: string;
  onLogout?: () => void;
}

export function ContactSection({
  control,
  isLoggedIn,
  userEmail,
  onLogout,
}: ContactSectionProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Contact</h2>
        {isLoggedIn && (
          <Button
            onClick={onLogout}
            className="text-sm text-primary hover:underline"
            variant={"gradient"}
          >
            Logout
          </Button>
        )}
      </div>

      {isLoggedIn ? (
        <div className="text-sm text-muted-foreground">
          <p>Account: {userEmail}</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div>
            <Label htmlFor="email" className="text-sm font-medium mb-2 block">
              Email
            </Label>
            <Controller
              control={control}
              name="email"
              rules={{
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
              }}
              render={({ field, fieldState: { error } }) => (
                <>
                  <Input
                    {...field}
                    id="email"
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

          <div className="flex items-center space-x-2">
            <Controller
              control={control}
              name="emailNews"
              render={({ field }) => (
                <Checkbox
                  id="emailNews"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="border border-teal-500 text-teal-500"
                />
              )}
            />
            <Label htmlFor="emailNews" className="text-sm cursor-pointer">
              Email me with news and offers
            </Label>
          </div>
        </div>
      )}
    </div>
  );
}
