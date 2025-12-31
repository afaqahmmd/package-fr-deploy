"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CustomButton } from "@/src/components/shared/gradient-button";
import { usePackageStore } from "@/src/store/packages-store";
import { Input } from "@/components/ui/input";
import BasketIcon from "@/src/components/icons/basket";
import { createPackage, addProductToPackage } from "@/src/lib/api/packages";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/src/store/auth-store";

export default function Step2NamePackageClient() {
  const {
    draftPackageName,
    setDraftPackageName,
    items,
    resetDraftPackage,
    saveCurrentPackage,
  } = usePackageStore();

  const { isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const queryClient = useQueryClient();

  const handleSave = async () => {
    if (!draftPackageName.trim()) {
      alert("Please enter a package name");
      return;
    }

    if (items.length === 0) {
      alert("Please add at least one product to the package");
      return;
    }

    // If user is not authenticated, save as guest package
    if (!isAuthenticated) {
      saveCurrentPackage(draftPackageName, true); // true = isGuest
      alert("Package saved locally! Please log in to sync your packages to the cloud.");
      resetDraftPackage();
      router.push("/packages");
      return;
    }

    setIsLoading(true);

    try {
      // Step 1: Create the package
      const packageData = {
        name: draftPackageName,
        description: "",
        category: 3,
        customizable: true,
        is_active: true,
      };

      const createdPackage = await createPackage(packageData);

      if (!createdPackage || !createdPackage.uuid) {
        alert("Failed to create package");
        setIsLoading(false);
        return;
      }

      console.log("Package created:", createdPackage);
      queryClient.invalidateQueries({ queryKey: ["packages"] });


      // Step 2: Add all products to the package
      const addProductPromises = items.map((item) =>
        addProductToPackage(createdPackage.uuid, {
          product_uuid: item.id.toString(),
          qty: item.quantity,
        })
      );

      const results = await Promise.all(addProductPromises);

      const allSuccessful = results.every((result) => result === true);

      if (allSuccessful) {
        alert("Package created successfully!");
        resetDraftPackage();
        router.push("/packages");
      } else {
        alert("Package created but some products failed to add");
        resetDraftPackage();
        router.push("/packages");
      }
    } catch (error) {
      console.error("Error creating package:", error);
      alert("Failed to create package. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-full px-12">
        <div className="p-6 pb-8 space-y-4 max-w-md mx-auto mt-8 md:min-w-2xl rounded-2xl  bg-[#F8FAFC]">
          <h1 className="text-xl font-semibold">Package Name</h1>

          <Input
            type="text"
            value={draftPackageName}
            onChange={(e) => setDraftPackageName(e.target.value)}
            className="border bg-[#ECF3F8] border-[#C8D1DA] p-3! px-3.5! h-auto rounded-lg w-full"
            placeholder="Package Name"
          />
        </div>
        <div className="flex justify-center gap-3">
          <CustomButton 
            className="px-12 md:mt-8 mt-4" 
            onClick={handleSave}
            disabled={isLoading}
          >
            <BasketIcon width={24} height={24} className="h-6! w-6!" /> 
            {isLoading ? "Creating Package..." : "Add To My Package"}
          </CustomButton>
        </div>
      </div>
    </div>
  );
}
