import Image from "next/image";
import { Button } from "@/components/ui/button";

export function EmptyOrders() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6">
      <div className="mb-6">
        <Image
          src="/empty-order.png"
          alt="No orders illustration"
          width={280}
          height={200}
          className="mx-auto"
        />
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-2">
        Don't Have Any Orders
      </h2>
      <p className="text-foreground/60 mb-8">Go to shopping and add orders.</p>
      <Button variant={"gradient"}>Continue Shopping →</Button>
    </div>
  );
}
