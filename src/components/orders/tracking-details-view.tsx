import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getOrderTracking } from "@/src/lib/api/orders";
// OrderDetails type available in types but not used directly here

interface TrackingDetailsViewProps {
  orderUuid: string;
  onViewDetails?: () => void;
}

export function TrackingDetailsView({
  orderUuid,
  onViewDetails,
}: TrackingDetailsViewProps) {
  const {
    data: tracking,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["orderTrack", orderUuid],
    queryFn: () => getOrderTracking(orderUuid),
    enabled: !!orderUuid,
    retry: 1,
  });

  if (isLoading) {
    return <div className="text-center py-8">Loading tracking details...</div>;
  }

  if (isError || !tracking) {
    return (
      <div className="text-center py-8">Unable to load tracking details.</div>
    );
  }

  // Build steps based on delivery_status
  const deliveryStatus = tracking.delivery_status;

  const stepLabels = [
    "Placed",
    "Processing",
    "Confirmed",
    "Dispatched",
    "Delivered",
  ];

  let currentIndex = 2; // default to Confirmed
  if (deliveryStatus === "DISPATCHED") currentIndex = 3;
  else if (deliveryStatus === "DELIVERED") currentIndex = 4;

  const steps = stepLabels.map((label, idx) => ({
    label,
    completed: idx < currentIndex,
    current: idx === currentIndex,
  }));

  const items = tracking.items.map((it) => ({
    id: it.uuid,
    image: it.product?.image || "/logo.png",
    name: it.product?.title || "Product",
    price: it.unit_price,
    discount: it.product?.percentage_off || 0,
    weight: "", // not provided in API
    quantity: it.quantity,
  }));

  const sa = tracking.shipping_address as Record<string, unknown> | null;
  const email =
    sa && typeof sa["email"] === "string" ? (sa["email"] as string) : "";
  const billingAddress = {
    fullName:
      (sa &&
        (typeof sa["full_name"] === "string"
          ? (sa["full_name"] as string)
          : undefined)) ||
      (sa &&
        (typeof sa["address_name"] === "string"
          ? (sa["address_name"] as string)
          : undefined)) ||
      "",
    country:
      (sa &&
        (typeof sa["country"] === "string"
          ? (sa["country"] as string)
          : undefined)) ||
      (sa &&
        (typeof sa["area"] === "string"
          ? (sa["area"] as string)
          : undefined)) ||
      "",
    apartment:
      sa && typeof sa["apartment_name"] === "string"
        ? (sa["apartment_name"] as string)
        : "",
    city: sa && typeof sa["city"] === "string" ? (sa["city"] as string) : "",
    state:
      (sa &&
        (typeof sa["state"] === "string"
          ? (sa["state"] as string)
          : undefined)) ||
      (sa &&
        (typeof sa["floor"] === "string"
          ? (sa["floor"] as string)
          : undefined)) ||
      "",
    zipCode:
      (sa &&
        (typeof sa["zip"] === "string" ? (sa["zip"] as string) : undefined)) ||
      (sa &&
        (typeof sa["phone"] === "string"
          ? (sa["phone"] as string)
          : undefined)) ||
      "",
  };

  return (
    <div className="bg-white rounded-lg p-8">
      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2">
          <h2 className="text-2xl font-bold text-foreground mb-1">
            Tracking details
          </h2>
          <p className="text-sm text-foreground/60 mb-6">
            Confirmation order ID {tracking.uuid}
          </p>

          <div className="mb-12">
            <div className="space-y-4">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    {step.completed || step.current ? (
                      <CheckCircle2 className="w-6 h-6 text-teal-600" />
                    ) : (
                      <Circle className="w-6 h-6 text-gray-300" />
                    )}
                    {index !== steps.length - 1 && (
                      <div
                        className={`w-0.5 h-8 ${
                          step.completed || step.current
                            ? "bg-teal-600"
                            : "bg-gray-300"
                        }`}
                      />
                    )}
                  </div>
                  <div className="pt-1">
                    <p
                      className={`font-medium ${
                        step.completed || step.current
                          ? "text-teal-600"
                          : "text-foreground/60"
                      }`}
                    >
                      {step.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-foreground">Items Summary</h3>
              <button className="text-teal-600 hover:text-teal-700 text-sm font-medium">
                Cancel items
              </button>
            </div>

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
                        <span className="font-semibold text-foreground">
                          {item.price} ₹
                        </span>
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

          <Button
            variant="outline"
            className="text-teal-600 border-teal-600 w-full"
            onClick={onViewDetails}
          >
            View order/invoice summary Details →
          </Button>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 h-fit space-y-6">
          <div>
            <p className="text-foreground/60 text-sm mb-2">
              Contact information
            </p>
            <p className="text-foreground font-medium">{email}</p>
          </div>

          <div>
            <p className="text-foreground/60 text-sm mb-2">Billing address</p>
            <p className="text-foreground font-medium">
              {billingAddress.fullName}
            </p>
            <p className="text-foreground/60 text-sm">
              {billingAddress.country}
            </p>
            <p className="text-foreground/60 text-sm">
              {billingAddress.apartment}
            </p>
            <p className="text-foreground/60 text-sm">{billingAddress.city}</p>
            <p className="text-foreground/60 text-sm">{billingAddress.state}</p>
            <p className="text-foreground/60 text-sm">
              {billingAddress.zipCode}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
