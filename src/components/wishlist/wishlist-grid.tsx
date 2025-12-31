"use client";

import React from "react";
import { Button } from "@/components/ui/button";

type WishItem = {
  id: string;
  title: string;
  price: number;
  image?: string;
};

const mockWishlist: WishItem[] = [
  { id: "w1", title: "Premium Coffee", price: 14.99 },
  { id: "w2", title: "Thermal Mug", price: 19.99 },
];

export function WishlistGrid() {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockWishlist.map((item) => (
          <div key={item.id} className="border rounded-lg p-4 bg-card">
            <div className="h-40 bg-gray-100 rounded mb-3 flex items-center justify-center">
              Img
            </div>
            <h3 className="font-medium">{item.title}</h3>
            <p className="text-muted-foreground">${item.price.toFixed(2)}</p>
            <div className="mt-4 flex gap-2">
              <Button variant="ghost">View</Button>
              <Button variant="outline">Remove</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
