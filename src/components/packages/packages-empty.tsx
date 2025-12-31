import Image from "next/image";
import { CustomButton } from "../shared/gradient-button";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

const PackagesEmpty = () => {
  const router = useRouter();

  return (
    <div className="flex flex-col md:py-8 py-4 pt-0 w-full h-full">
      <h2 className="font-semibold text-[24px]">My Packages</h2>
      <div className="flex flex-col h-full  items-center justify-center gap-4">
        <div className="md:w-1/3 w-1/2 relative aspect-video mx-auto">
          <Image
            src="/assets/my-packages/empty.svg"
            alt="my-packages"
            fill
            style={{ objectFit: "contain" }}
          />
        </div>
        <h2 className="text-[#01080E] font-bold md:text-[32px] text-[24px] capitalize">
          Don&apos;t have any Packages
        </h2>
        <p className="font-normal text-[16px]">
          Go to shopping and add your Packages.
        </p>
        <CustomButton
          className="cursor-pointer mt-4"
          onClick={() => router.push("/packages/create/step-1")}
        >
          Add Package
          <ArrowRight />
        </CustomButton>
      </div>
    </div>
  );
};

export default PackagesEmpty;
