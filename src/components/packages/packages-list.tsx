"use client";
import { CustomButton } from "../shared/gradient-button";
import { CirclePlus } from "lucide-react";
import PencilIcon from "@/src/components/icons/utility/pencil";
import TrashIcon from "@/src/components/icons/utility/trash";
import EyeIcon from "@/src/components/icons/utility/eye";
import IconWrapper from "../shared/icon-wrapper";
import { useRouter } from "next/navigation";
import { deletePackage as deletePackageApi } from "@/src/lib/api/packages";
import { useQueryClient } from "@tanstack/react-query";
import { PackageItem } from "@/src/types/packages";

interface PackagesListProps {
  packages: PackageItem[];
}

const PackagesList = ({ packages }: PackagesListProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const handleViewPackage = (id: string, name: string) => {
    router.push(`/packages/${id}?name=${encodeURIComponent(name)}`);
  };

  const handleEditPackage = (id: string) => {
    router.push(`/packages/${id}/edit`);
  };

  const handleDeletePackage = async (uuid: string) => {
    if (!confirm("Are you sure you want to delete this package?")) {
      return;
    }

    try {
      const success = await deletePackageApi(uuid);
      if (success) {
        alert("Package deleted successfully");
        // Reload the list by refetching the packages query
        queryClient.invalidateQueries({ queryKey: ["packages"] });
      } else {
        alert("Failed to delete package");
      }
    } catch (error) {
      console.error("Error deleting package:", error);
      alert("Failed to delete package");
    }
  };

  return (
    <div className="flex flex-col w-full h-full">
      <div className="flex items-center w-full justify-between">
        <h2 className="font-semibold text-[24px]">My Packages</h2>

        <CustomButton
          className="cursor-pointer"
          onClick={() => router.push("/packages/create/step-1")}
        >
          <CirclePlus />
          <span className="hidden sm:inline-block">Add Package</span>
          <span className="inline-block sm:hidden">Add </span>
        </CustomButton>
      </div>

      <div className="flex flex-col gap-3 mt-4">
        {packages.map((pkg) => (
          <div
            key={pkg.uuid}
            className="flex items-center justify-between bg-white border border-[#C8D1DA] rounded-xl p-4"
          >
            <div className="flex-1 space-y-2">
              <h3 className="font-semibold md:text-[20px] text-[18px]">
                {pkg.name}
              </h3>
              <p className="text-sm font-medium text-muted-foreground">
                {pkg.total_items} Items
              </p>
              <p className="text-[#596773] text-[16px] font-medium">
                Created On{" "}
                {new Date(pkg.created_at).toLocaleDateString("en-GB")}
              </p>
            </div>

            <div className="flex gap-3 h-full self-start">
              <IconWrapper onClick={() => handleViewPackage(pkg.uuid, pkg.name)}>
                <EyeIcon color="#349EFF" size={20} />
              </IconWrapper>

              <IconWrapper onClick={() => handleEditPackage(pkg.uuid)}>
                <PencilIcon color="#00C48A" size={20} />
              </IconWrapper>

              <IconWrapper onClick={() => handleDeletePackage(pkg.uuid)}>
                <TrashIcon color="#EA3B1F" size={20} />
              </IconWrapper>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PackagesList;
