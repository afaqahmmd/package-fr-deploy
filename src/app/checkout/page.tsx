import React, { Suspense } from "react";
import CheckoutPage from "@/src/components/checkout/main";

const Checkout = () => {
  return (
    <Suspense>
      <CheckoutPage />
    </Suspense>
  );
};

export default Checkout;
