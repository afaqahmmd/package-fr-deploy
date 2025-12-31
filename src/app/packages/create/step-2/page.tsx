import { StepIndicator } from "@/src/components/packages/step-indicator";
import Step2NamePackageClient from "@/src/components/packages/step2-package-name";
import { Suspense } from "react";

export default function Step2NamePackage() {
  return (
    <div>
      <Suspense>
        <StepIndicator currentStep={2} />
        <Step2NamePackageClient />
      </Suspense>
    </div>
  );
}
