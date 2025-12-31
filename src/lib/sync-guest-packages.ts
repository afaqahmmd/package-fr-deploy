import { usePackageStore } from "@/src/store/packages-store";
import { createPackage, addProductToPackage } from "@/src/lib/api/packages";

/**
 * Syncs guest packages to the server after user login
 * This function should be called after successful authentication
 */
export const syncGuestPackages = async (): Promise<void> => {
  const { getGuestPackages, markPackageAsSynced } = usePackageStore.getState();
  const guestPackages = getGuestPackages();

  if (guestPackages.length === 0) {
    console.log("No guest packages to sync");
    return;
  }

  console.log(`Syncing ${guestPackages.length} guest package(s)...`);

  for (const guestPackage of guestPackages) {
    try {
      // Create the package on the server
      const createdPackage = await createPackage({
        name: guestPackage.name,
        description: "",
        category: 3, // Default category
        customizable: true,
        is_active: true,
      });

      if (!createdPackage) {
        console.error(`Failed to create package: ${guestPackage.name}`);
        continue;
      }

      // Add all items to the created package
      const addProductPromises = guestPackage.items.map((item) =>
        addProductToPackage(createdPackage.uuid, {
          product_uuid: item.id.toString(),
          qty: item.quantity,
        })
      );

      await Promise.all(addProductPromises);

      // Mark this guest package as synced (remove from guestPackages)
      markPackageAsSynced(guestPackage.id);

      console.log(`✅ Synced package: ${guestPackage.name}`);
    } catch (error) {
      console.error(`❌ Error syncing package ${guestPackage.name}:`, error);
    }
  }

  console.log("Guest package sync complete");
};
