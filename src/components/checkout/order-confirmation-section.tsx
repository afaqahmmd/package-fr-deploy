"use client";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import Image from "next/image";

interface OrderItem {
  discounted_price?: number;
  id: string;
  image?: string;
  name: string;
  price: number;
  quantity: number;
  stock?: number;
}

interface OrderConfirmationProps {
  orderID: string;
  items: OrderItem[];
  contactEmail: string;
  shippingAddress: {
    fullName: string;
    street: string;
    apartment?: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  billingAddress?: {
    fullName: string;
    street: string;
    apartment?: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  paymentMethod: string;
  onContinueShopping?: () => void;
  onTrackOrder?: () => void;
}

export function OrderConfirmation({
  orderID,
  items,
  contactEmail,
  shippingAddress,
  billingAddress,
  paymentMethod,
  onContinueShopping,
  onTrackOrder,
}: OrderConfirmationProps) {
  return (
    <div className="space-y-6">
      {/* Header Section with Shopping Cart Icon */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Image
              src="/order.png"
              alt="Empty Cart Logo"
              width={70}
              height={40}
              // className="h-10 md:h-12 w-auto object-contain"
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Thank you, for your order!</h1>
            <p className="text-gray-500 text-sm">
              Confirmation order ID #{orderID}
            </p>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="bg-gray-200 rounded-xl h-64 overflow-hidden border border-gray-300">
        <iframe
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen={true}
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d115279.79677389357!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2ssa!4v1700000000000"
        ></iframe>
      </div>

      {/* Confirmation Message */}
      <div className="space-y-3">
        <h2 className="text-xl font-bold">Your order is confirmed</h2>
        <p className="text-gray-600 text-sm">
          You&apos;ll receive a confirmation email with your order number shortly.
        </p>
        <Button
          variant="outline"
          className="border-2 border-teal-500 text-teal-600 hover:bg-teal-50 bg-transparent"
          onClick={onTrackOrder}
        >
          Track Order →
        </Button>
      </div>

      {/* Email Subscription */}
      <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
        <input type="checkbox" className="w-4 h-4" />
        <span className="text-sm">Email me with news and offers</span>
      </label>

      {/* Order Details */}
      <div className="space-y-3">
        <h3 className="font-semibold">Order details</h3>

        <div className="border border-gray-300 rounded-lg p-6 space-y-6">
          {/* Top Row: Contact & Payment */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="text-sm text-gray-500 font-medium mb-1">
                Contact Information
              </p>
              <p className="text-sm font-medium">{contactEmail}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium mb-1">
                Payment Method
              </p>
              <p className="text-sm font-medium capitalize">
                {paymentMethod.replace("-", " ")}
              </p>
            </div>
          </div>

          <hr className="border-gray-200" />

          {/* Bottom Row: Shipping & Billing Addresses */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Shipping Address */}
            <div className="space-y-3">
              <p className="text-sm text-gray-500 font-medium">
                Shipping Address
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex">
                  <span className="text-gray-500 w-24">Full Name</span>
                  <span className="font-medium">
                    {shippingAddress.fullName}
                  </span>
                </div>
                <div className="flex">
                  <span className="text-gray-500 w-24">Country</span>
                  <span className="font-medium">{shippingAddress.country}</span>
                </div>
                {shippingAddress.apartment && (
                  <div className="flex">
                    <span className="text-gray-500 w-24">Apartment</span>
                    <span className="font-medium">
                      {shippingAddress.apartment}
                    </span>
                  </div>
                )}
                <div className="flex">
                  <span className="text-gray-500 w-24">City</span>
                  <span className="font-medium">{shippingAddress.city}</span>
                </div>
                <div className="flex">
                  <span className="text-gray-500 w-24">State</span>
                  <span className="font-medium">{shippingAddress.state}</span>
                </div>
                <div className="flex">
                  <span className="text-gray-500 w-24">ZIP Code</span>
                  <span className="font-medium">{shippingAddress.zipCode}</span>
                </div>
              </div>
            </div>

            {/* Billing Address */}
            <div className="space-y-3">
              <p className="text-sm text-gray-500 font-medium">
                Billing Address
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex">
                  <span className="text-gray-500 w-24">Full Name</span>
                  <span className="font-medium">
                    {billingAddress?.fullName || shippingAddress.fullName}
                  </span>
                </div>
                <div className="flex">
                  <span className="text-gray-500 w-24">Country</span>
                  <span className="font-medium">
                    {billingAddress?.country || shippingAddress.country}
                  </span>
                </div>
                {(billingAddress?.apartment || shippingAddress.apartment) && (
                  <div className="flex">
                    <span className="text-gray-500 w-24">Apartment</span>
                    <span className="font-medium">
                      {billingAddress?.apartment || shippingAddress.apartment}
                    </span>
                  </div>
                )}
                <div className="flex">
                  <span className="text-gray-500 w-24">City</span>
                  <span className="font-medium">
                    {billingAddress?.city || shippingAddress.city}
                  </span>
                </div>
                <div className="flex">
                  <span className="text-gray-500 w-24">State</span>
                  <span className="font-medium">
                    {billingAddress?.state || shippingAddress.state}
                  </span>
                </div>
                <div className="flex">
                  <span className="text-gray-500 w-24">ZIP Code</span>
                  <span className="font-medium">
                    {billingAddress?.zipCode || shippingAddress.zipCode}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          className="border-teal-500 text-teal-600 hover:bg-teal-50 bg-transparent flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          Download Invoice
        </Button>
        <Button
          onClick={onContinueShopping}
          className="bg-teal-500 hover:bg-teal-600 flex items-center justify-center gap-2"
        >
          Continue shopping →
        </Button>
      </div>
    </div>
  );
}
