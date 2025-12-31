import ProductListing from "@/src/components/products/product-listing";
import { Suspense } from "react";

export default function ProductsPage() {
  
  return (
    <Suspense>
      <ProductListing mode="cart" />
    </Suspense>
  );
}
