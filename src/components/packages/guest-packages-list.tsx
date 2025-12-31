"use client";
import { CustomButton } from "../shared/gradient-button";
import { CirclePlus } from "lucide-react";
import TrashIcon from "@/src/components/icons/utility/trash";
import EyeIcon from "@/src/components/icons/utility/eye";
import IconWrapper from "../shared/icon-wrapper";
import { useRouter } from "next/navigation";
import { usePackageStore } from "@/src/store/packages-store";

interface SavedPackage {
  id: string;
  name: string;
  items: any[];
  createdAt: string;
  isGuest?: boolean;
}

interface GuestPackagesListProps {
  packages: SavedPackage[];
}

const GuestPackagesList = ({ packages }: GuestPackagesListProps) => {
  const router = useRouter();
  const { deletePackage } = usePackageStore();

  const handleViewPackage = (id: string, name: string) => {
    // Guest users can now view packages
    router.push(`/packages/${id}?name=${encodeURIComponent(name)}`);
  };

  const handleDeletePackage = (id: string) => {
    if (!confirm("Are you sure you want to delete this package?")) {
      return;
    }

    deletePackage(id);
    alert("Package deleted successfully");
  };

  const getTotalItems = (pkg: SavedPackage) => {
    return pkg.items.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex items-center w-full justify-between">
        <h2 className="font-semibold text-[24px]">My Packages (Local)</h2>

        <CustomButton
          className="cursor-pointer"
          onClick={() => router.push("/packages/create/step-1")}
        >
          <CirclePlus />
          Add Package
        </CustomButton>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-2 mb-4">
        <p className="text-sm text-yellow-800">
          📦 These packages are stored locally. Log in to sync them to the cloud and access them from any device.
        </p>
      </div>

      <div className="flex flex-col gap-3 mt-4">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="flex items-center justify-between bg-white border border-[#C8D1DA] rounded-xl p-4"
          >
            <div className="flex-1 space-y-2">
              <h3 className="font-semibold md:text-[20px] text-[18px]">
                {pkg.name}
              </h3>
              <p className="text-sm font-medium text-muted-foreground">
                {getTotalItems(pkg)} Items
              </p>
              <p className="text-[#596773] text-[16px] font-medium">
                Created On {pkg.createdAt}
              </p>
            </div>

            <div className="flex gap-3 h-full self-start">
              <IconWrapper onClick={() => handleViewPackage(pkg.id, pkg.name)}>
                <EyeIcon color="#349EFF" size={20} />
              </IconWrapper>

              <IconWrapper onClick={() => handleDeletePackage(pkg.id)}>
                <TrashIcon color="#EA3B1F" size={20} />
              </IconWrapper>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuestPackagesList;
