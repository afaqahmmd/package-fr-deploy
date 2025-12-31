"use client";

import { CartItem } from "@/src/store/cart-store";
import Image from "next/image";

interface OrderItem {
  id: string;
  name: string;
  image: string;
  price: number;
  discount?: number;
  quantity: number;
  weight: string;
}

interface OrderSummaryProps {
  items: CartItem[];
  subTotal: number;
  deliveryCharges: number;
  vat: number;
  discount: number;
}

export function OrderSummary({
  items,
  subTotal,
  deliveryCharges,
  vat,
  discount,
}: OrderSummaryProps) {
  const total = Number(subTotal) + Number(deliveryCharges) + Number(vat) - Number(discount);

  console.log("subtotal", subTotal);
  console.log("deliveryCharges", deliveryCharges);
  console.log("vat", vat);
  console.log("discount", discount);
  console.log("total", total);

  return (
    <div className="bg-gray-50 rounded-lg p-4 sm:p-6 h-fit sticky top-4">
      <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

      <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex gap-3 pb-3 border-b last:border-b-0"
          >
            <div className="w-12 h-12 shrink-0 relative bg-gray-200 rounded">
              <Image
                src={item.image || "/logo.png"}
                alt={item.name}
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="flex-1 text-sm">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.stock}</p>
                </div>
                <span className="font-semibold whitespace-nowrap">
                  {item.price}$
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">
                  Qty: {item.quantity}
                </span>
                {item.discounted_price && (
                  <span className="text-xs text-teal-600 font-medium">
                    {item.discounted_price}% OFF
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2 text-sm border-t pt-4">
        <div className="flex justify-between">
          <span className="text-muted-foreground">
            Sub Total ({items.length})
          </span>
          <span className="font-medium">{subTotal}$</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Delivery Charges</span>
          <span className="font-medium">{deliveryCharges}$</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">VAT</span>
          <span className="font-medium">{vat}$</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-destructive">
            <span>Discount</span>
            <span>-{discount}$</span>
          </div>
        )}

        <div className="flex justify-between text-base font-bold pt-2 border-t">
          <span>Total (VAT included)</span>
          <span>{total}$</span>
        </div>
      </div>
    </div>
  );
}
