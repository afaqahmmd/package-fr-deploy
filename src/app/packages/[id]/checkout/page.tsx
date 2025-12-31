"use client";

import { Suspense, use } from "react";
import PackageCheckout from "@/src/components/packages/package-checkout";

interface PackageCheckoutPageProps {
  params: Promise<{
    id: string;
  }>;
}

const PackageCheckoutPage = ({ params }: PackageCheckoutPageProps) => {
  const { id } = use(params);
  
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <PackageCheckout packageId={id} />
    </Suspense>
  );
};

export default PackageCheckoutPage;
