import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import HomeIcon from "@/src/components/icons/home";
import ArrowRight from "@/src/components/icons/arrow-right";
import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: 1 | 2;
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div>
      {/* Breadcrumb */}
      {/* <div className="px-12 pt-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">
                  <HomeIcon width={24} height={24} className="text-[#349EFF]" />
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <ArrowRight color="#6E7E8C" />
            <BreadcrumbItem>
              <BreadcrumbLink
                asChild
                className="text-[#349EFF] text-[14px] font-medium"
              >
                <Link href="/packages">My Packages</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <ArrowRight color="#6E7E8C" />

            <BreadcrumbItem>
              <BreadcrumbPage className="text-[#596773] font-medium text-[14px]">
                Add Package
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div> */}

      {/* Stepper Component */}
      <div className="flex items-center justify-center mt-8">
        <div className="flex items-center">
          {/* Step */}
          <div className="flex flex-col items-center">
            <div
              className={`flex w-8 h-8 rounded-full p-1 items-center text-[12px] justify-center border-2 ${
                currentStep === 1
                  ? "text-[#00C48A] border-[#00C48A] bg-[#E5EBF0]"
                  : currentStep > 1
                  ? "text-[#00C48A] border-[#00C48A] bg-[#00C48A]"
                  : "text-[#8894A0] border-[#C8D1DA] bg-[#E5EBF0]"
              }`}
            >
              {currentStep == 1 ? "1" : <Check size={20} color="#FBFDFE" />}
            </div>
            <p
              className={`mt-2 text-[16px] font-medium ${
                currentStep >= 1 ? "text-[#00C48A]" : "text-[#8B96A5]"
              }`}
            >
              Add Products
            </p>
          </div>

          {/* Connector Line (between steps) */}
          <div className="flex h-6">
            <div
              className="w-24 h-px"
              style={{
                backgroundImage: `linear-gradient(to right, ${
                  currentStep >= 1 + 1 ? "#00C48A" : "#C8D1DA"
                } 50%, transparent 50%)`,
                backgroundSize: "12px 1px",
                backgroundRepeat: "repeat-x",
              }}
            />
          </div>

          <div className="flex flex-col items-center">
            <div
              className={`flex w-8 h-8 rounded-full p-2 items-center text-[12px] justify-center border-2 ${
                currentStep === 2
                  ? "text-[#00C48A] border-[#00C48A] bg-[#E5EBF0]"
                  : "text-[#8894A0] border-[#C8D1DA] bg-[#E5EBF0]"
              }`}
            >
              2
            </div>
            <p
              className={`mt-2 text-[16px] font-medium ${
                currentStep === 2 ? "text-[#00C48A]" : "text-[#8B96A5]"
              }`}
            >
              Package Name
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
