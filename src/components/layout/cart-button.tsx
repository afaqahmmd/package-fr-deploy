"use client";

import CartIcon from "@/src/components/icons/cart";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCartStore } from "@/src/store/cart-store";

export function CartButton() {
  const router = useRouter();
  const { getTotalItems } = useCartStore();
  const itemCount = getTotalItems();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative cursor-pointer"
      onClick={() => router.push("/cart")}
    >
      <CartIcon className="h-5! w-5!" />
      {itemCount > 0 && (
        <Badge
          variant="destructive"
            className="absolute -top-1 bg-[#349EFF] rounded-full text-white font-normal -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
        >
          {itemCount}
        </Badge>
      )}
    </Button>
  );
}
