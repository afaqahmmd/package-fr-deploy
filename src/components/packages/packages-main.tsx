"use client";

import React from "react";
import { SidebarNavigation } from "../shared/sidebar-navigation";
import PackagesEmpty from "./packages-empty";
import PackagesList from "./packages-list";
import GuestPackagesList from "./guest-packages-list";
import { fetchPackages } from "@/src/lib/api/packages";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/src/store/auth-store";
import { usePackageStore } from "@/src/store/packages-store";
import { syncGuestPackages } from "@/src/lib/sync-guest-packages";
import { Button } from "@/components/ui/button";

const PackagesMain = () => {
  const { isAuthenticated } = useAuthStore();
  const { guestPackages } = usePackageStore();
  const queryClient = useQueryClient();
  const [isSyncing, setIsSyncing] = React.useState(false);

  const { data: packagesData, isLoading } = useQuery({
    queryKey: ["packages"],
    queryFn: fetchPackages,
    enabled: isAuthenticated, // Only fetch server packages when authenticated
  });

  const packages = packagesData || [];

  const handleSyncGuestPackages = async () => {
    setIsSyncing(true);
    try {
      await syncGuestPackages();
      // Refresh the packages list after sync
      queryClient.invalidateQueries({ queryKey: ["packages"] });
      alert("Guest packages synced successfully!");
    } catch (error) {
      console.error("Error syncing guest packages:", error);
      alert("Failed to sync some packages. Please try again.");
    } finally {
      setIsSyncing(false);
    }
  };

  const renderContent = () => {
    if (isLoading && isAuthenticated) {
      return (
        <div className="flex flex-col w-full h-full items-center justify-center">
          <p className="text-gray-500">Loading packages...</p>
        </div>
      );
    }

    // Show guest packages if not authenticated or if there are guest packages
    const hasGuestPackages = guestPackages.length > 0;
    const hasServerPackages = packages?.length > 0;

    if (!hasGuestPackages && !hasServerPackages) {
      return <PackagesEmpty />;
    }

    return (
      <>
        {/* Show sync button if authenticated and has guest packages */}
        {isAuthenticated && hasGuestPackages && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-blue-900">
                  You have {guestPackages.length} package(s) waiting to be
                  synced
                </h3>
                <p className="text-sm text-blue-700">
                  Sync your packages to the cloud to access them across all
                  devices
                </p>
              </div>
              <Button
                onClick={handleSyncGuestPackages}
                disabled={isSyncing}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isSyncing ? "Syncing..." : "Sync Now"}
              </Button>
            </div>
          </div>
        )}

        {/* Show guest packages for non-authenticated users */}
        {!isAuthenticated && hasGuestPackages && (
          <GuestPackagesList packages={guestPackages} />
        )}

        {/* Show server packages for authenticated users */}
        {isAuthenticated && hasServerPackages && (
          <PackagesList packages={packages} />
        )}
      </>
    );
  };

  return (
    <div className="flex flex-col w-[85vw] mx-auto h-full">
      <div className="flex flex-col md:flex-row h-full w-full">
        {isAuthenticated && (
          <SidebarNavigation activeTab={"packages"} onTabChange={() => {}} />
        )}
        <main className="flex-1 md:pl-8 px-0 ">{renderContent()}</main>
      </div>
    </div>
  );
};

export default PackagesMain;
