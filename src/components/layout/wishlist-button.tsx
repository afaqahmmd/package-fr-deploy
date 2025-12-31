"use client";

import HeartIcon from "@/src/components/icons/heart";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWishlistStore } from "@/src/store/wishlist-store";

export function WishlistButton() {
  const router = useRouter();
  const { items } = useWishlistStore();

  return (
    <Button
      variant="ghost"
      size="icon"
      className="relative cursor-pointer"
      onClick={() => router.push("/profile?tab=wishlist")}
    >
      <HeartIcon className="h-5! w-5!" />
      {items.length > 0 && (
        <Badge
          variant="secondary"
          className="absolute -top-1 bg-[#349EFF] rounded-full text-white font-normal -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
        >
          {items.length}
        </Badge>
      )}
    </Button>
  );
}
