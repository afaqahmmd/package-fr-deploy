"use client";

import { Controller } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import Image from "next/image";

interface PaymentSectionProps {
  control: any;
  paymentMethod?: string;
}

const PAYMENT_METHODS = [
  { src: "/visa.png", alt: "Visa" },
  { src: "/mastercard.png", alt: "Mastercard" },
  { src: "/unionpay.png", alt: "Payment Gateway" },
  { src: "/amex.png", alt: "American Express" },
];

export function PaymentSection({
  control,
  paymentMethod,
}: PaymentSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Payment</h2>
      <p className="text-sm text-muted-foreground">
        All transactions are secure and encrypted
      </p>

      <Controller
        control={control}
        name="paymentMethod"
        rules={{ required: "Payment method is required" }}
        render={({ field }) => (
          <RadioGroup
            value={field.value || "credit-card"}
            onValueChange={field.onChange}
          >
            {/* Credit Card */}
            <div className="flex items-center space-x-2 p-3 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50">
              <RadioGroupItem value="credit-card" id="credit-card" />
              <Label
                htmlFor="credit-card"
                className="flex-1 cursor-pointer font-medium text-sm"
              >
                Credit card
              </Label>
              <div className="flex items-center gap-1">
                {/* Payment icons */}
                {/* <div className="w-8 h-5 bg-gray-100 rounded flex items-center justify-center text-xs font-bold">
                  Visa
                </div>
                <div className="w-8 h-5 bg-gray-100 rounded flex items-center justify-center text-xs font-bold">
                  MC
                </div>
                <div className="w-8 h-5 bg-gray-100 rounded flex items-center justify-center text-xs font-bold">
                  Pay
                </div>
                <div className="w-8 h-5 bg-gray-100 rounded flex items-center justify-center text-xs">
                  💳
                </div> */}

                {PAYMENT_METHODS.map((method, i) => (
                  <Image
                    key={i}
                    src={method.src}
                    alt={method.alt}
                    width={20}
                    height={15}
                    //   className="md:h-6 object-contain"
                  />
                ))}
              </div>
            </div>

            {/* Cash on Delivery */}
            <div className="flex items-center space-x-2 p-3 border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50">
              <RadioGroupItem
                value="cash-on-delivery"
                id="cash-on-delivery"
                className="  "
              />
              <Label
                htmlFor="cash-on-delivery"
                className="flex-1 cursor-pointer font-medium text-sm"
              >
                Cash on Delivery (COD)
              </Label>
            </div>
          </RadioGroup>
        )}
      />
    </div>
  );
}
