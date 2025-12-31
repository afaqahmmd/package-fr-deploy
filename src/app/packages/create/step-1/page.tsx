import { StepIndicator } from "@/src/components/packages/step-indicator";
import PackageProductListing from "@/src/components/packages/step1-packages-product-list";
import { Suspense } from "react";

export default function Step1SelectProducts() {
  return (
    <div>
      <Suspense>
        <StepIndicator currentStep={1} />
        <PackageProductListing />
      </Suspense>
    </div>
  );
}
