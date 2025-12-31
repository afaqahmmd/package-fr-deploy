import Image from "next/image";
import { X } from "lucide-react";
import DirhamSybmol from "../shared/dirham-symbol";

interface OrderItem {
  id: string;
  image: string;
  name: string;
  price: number;
  discount: number;
  quantity: number;
  weight: string;
}

interface OrderDetailsViewProps {
  orderId: string;
  datePlaced: string;
  deliveryStatus: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharges: number;
  vat: number;
  total: number;
  paymentMethod: string;
  email: string;
  billingAddress: {
    fullName: string;
    country: string;
    apartment: string;
    city: string;
    state: string;
    zipCode: string;
  };
  onClose?: () => void;
}

export function OrderDetailsView({
  orderId,
  datePlaced,
  deliveryStatus,
  items,
  subtotal,
  deliveryCharges,
  vat,
  total,
  paymentMethod,
  email,
  billingAddress,
  onClose,
}: OrderDetailsViewProps) {
  return (
    <div className="bg-white rounded-lg p-8">
      {/* Header with close button */}
      <div className="flex justify-between items-start mb-8 pb-8 border-b">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-1">
            Order ID {orderId}
          </h2>
          <p className="text-sm text-foreground/60">Placed on {datePlaced}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-foreground/60 hover:text-foreground"
          >
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* Left side - Order Items */}
        <div className="col-span-2">
          <h3 className="font-semibold text-foreground mb-4">
            Delivery by tomorrow{" "}
            <span className="text-teal-600">{deliveryStatus}</span>
          </h3>

          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 pb-4 border-b">
                <Image
                  src={item.image || "/logo.png"}
                  alt={item.name}
                  width={60}
                  height={60}
                  className="rounded"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{item.name}</h4>
                  <p className="text-sm text-foreground/60">{item.weight}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-sm">
                      <div className="font-semibold flex gap-1 items-center text-foreground">
                        <p className="mt-0.5">{item.price}</p>
                        <DirhamSybmol width={15} height={12} />
                      </div>
                      <span className="text-teal-600 text-sm ml-2">
                        {item.discount}% OFF
                      </span>
                    </span>
                    <span className="text-sm text-foreground/60">
                      Qty: {item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side - Invoice Summary */}
        <div className="bg-gray-50 rounded-lg p-6 h-fit">
          <h3 className="font-bold text-foreground mb-6">Order Invoice</h3>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between text-sm">
              <span className="text-foreground/60">
                Sub Total ({items.length} items)
              </span>
              <span className="flex gap-1 items-center text-foreground">
                <p className="mt-0.5">{subtotal}</p>
                <DirhamSybmol width={12} height={10} />
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-foreground/60">Delivery Charges</span>
              <span className="flex gap-1 items-center text-foreground">
                <p className="mt-0.5">{deliveryCharges}</p>
                <DirhamSybmol width={12} height={10} />
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-foreground/60">VAT</span>
              <span className="flex gap-1 items-center text-foreground">
                <p className="mt-0.5">{vat}</p>
                <DirhamSybmol width={12} height={10} />
              </span>
            </div>
          </div>

          <div className="border-t pt-4 mb-6">
            <div className="flex justify-between font-bold">
              <span>Total (VAT included)</span>
              <span className="flex gap-1 items-center text-foreground">
                <p className="mt-0.5">{total}</p>
                <DirhamSybmol width={12} height={10} />
              </span>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <p className="text-foreground/60 mb-1">Payment method</p>
              <p className="text-foreground font-medium">{paymentMethod}</p>
            </div>

            <div>
              <p className="text-foreground/60 mb-1">Contact information</p>
              <p className="text-foreground">{email}</p>
            </div>

            <div>
              <p className="text-foreground/60 mb-2">Billing address</p>
              <p className="text-foreground font-medium">
                {billingAddress.fullName}
              </p>
              <p className="text-foreground/60">{billingAddress.country}</p>
              <p className="text-foreground/60">{billingAddress.apartment}</p>
              <p className="text-foreground/60">{billingAddress.city}</p>
              <p className="text-foreground/60">{billingAddress.state}</p>
              <p className="text-foreground/60">{billingAddress.zipCode}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
