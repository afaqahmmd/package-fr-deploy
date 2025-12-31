"use client";

import { useState, useEffect } from "react";
import { Plus, Loader2 } from "lucide-react";
import { EmptyAddresses } from "./empty-addresses";
import { AddressCard } from "./address-card";
import { AddAddressForm } from "./add-address-form";
import { EditAddressModal } from "./edit-address-modal";
import { toast } from "react-toastify";
import {
  getAddresses,
  addAddress,
  updateAddress,
  removeAddress,
} from "@/src/lib/api/address";
import type { Address, AddressDisplay } from "@/src/types/address";
import { Button } from "@/components/ui/button";

type ViewMode = "list" | "add" | "edit";

// Helper function to convert backend Address to frontend AddressDisplay
const convertToDisplayAddress = (address: Address): AddressDisplay => ({
  id: address.id.toString(),
  uuid: address.uuid,
  name: address.address_name,
  recipientName: address.address_name, // Using address_name as recipient name
  address: `${address.address_line_1}, ${address.address_line_2}, ${address.city} ${address.zip} ${address.state}`,
  phoneNumber: address.phone,
  isDefault: address.is_default,
  status: address.is_default ? "Default" : "Verify",
  fullName: address.address_name,
  country: address.state, // Adjust based on your needs
  apartment: address.apartment_name,
  city: address.city,
  state: address.state,
  zipCode: address.zip,
  floor: address.floor,
  buildingName: address.building_name,
  addressLine1: address.address_line_1,
  addressLine2: address.address_line_2,
  area: address.area,
});

export function AddressesSection() {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [addresses, setAddresses] = useState<AddressDisplay[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingAddress, setEditingAddress] = useState<
    AddressDisplay | undefined
  >();

  // Fetch addresses on component mount
  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    try {
      setLoading(true);
      const response = await getAddresses();

      if (response && response.data) {
        const displayAddresses = response.data.map(convertToDisplayAddress);
        setAddresses(displayAddresses);
      }
    } catch (error) {
      console.error("Error loading addresses:", error);
      toast.error("Failed to load addresses");
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = async (addressData: any) => {
    try {
      const payload = {
        address_name: addressData.address_name,
        address_line_1: addressData.address_line_1 || "",
        address_line_2: addressData.address_line_2 || "",
        building_name: addressData.building_name || "",
        apartment_name: addressData.apartment_name || "",
        floor: addressData.floor || "",
        city: addressData.city,
        area: addressData.area || addressData.state, // Area added as per Option A
        zip: addressData.zip,
        state: addressData.state,
        phone: addressData.phone || "",
        is_default: addressData.is_default ?? false,
      };

      const response = await addAddress(payload);

      if (response && response.data) {
        toast.success(response.message || "Address added successfully");

        await loadAddresses(); // Reload list

        setViewMode("list");
      } else {
        toast.error("Failed to add address");
      }
    } catch (error: any) {
      console.error("Error adding address:", error);
      toast.error(error?.message || "Failed to add address");
    }
  };

  const handleEditAddress = async (addressData: any) => {
    if (!editingAddress) return;

    try {
      const payload = {
        address_name: addressData.fullName,
        address_line_1: addressData.addressLine1 || addressData.apartment,
        address_line_2: addressData.addressLine2 || "",
        building_name: addressData.buildingName || "",
        apartment_name: addressData.apartment,
        floor: addressData.floor || "",
        city: addressData.city,
        area: addressData.area || addressData.state,
        zip: addressData.zipCode,
        state: addressData.state,
        phone: addressData.phoneNumber || "",
        is_default: addressData.isDefault,
      };

      const response = await updateAddress(editingAddress.uuid, payload);

      if (response && response.data) {
        toast.success(response.message || "Address updated successfully");
        await loadAddresses(); // Reload addresses
        setViewMode("list");
        setEditingAddress(undefined);
      } else {
        toast.error("Failed to update address");
      }
    } catch (error: any) {
      console.error("Error updating address:", error);
      toast.error(error?.message || "Failed to update address");
    }
  };

  const handleDeleteAddress = async (uuid: string) => {
    // Confirm deletion
    if (!window.confirm("Are you sure you want to delete this address?")) {
      return;
    }

    try {
      const response = await removeAddress(uuid);

      if (response && response.status) {
        toast.success(response.message || "Address removed successfully");
        await loadAddresses(); // Reload addresses
      } else {
        toast.error("Failed to remove address");
      }
    } catch (error: any) {
      console.error("Error removing address:", error);
      toast.error(error?.message || "Failed to remove address");
    }
  };

  const handleSetDefault = async (uuid: string) => {
    try {
      const response = await updateAddress(uuid, { is_default: true });

      if (response && response.data) {
        toast.success("Default address updated");
        await loadAddresses(); // Reload addresses
      } else {
        toast.error("Failed to set default address");
      }
    } catch (error: any) {
      console.error("Error setting default address:", error);
      toast.error(error?.message || "Failed to set default address");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-teal-500 mx-auto mb-4" />
          <p className="text-gray-600">Loading addresses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {viewMode === "list" && (
        <>
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Addresses</h1>
            <Button
              variant={"gradient"}
              onClick={() => setViewMode("add")}
              className="px-4 py-2 cursor-pointer text-white rounded-lg font-semibold text-sm transition-colors flex items-center gap-2"
            >
              <Plus size={18} />
              Add Address
            </Button>
          </div>

          {addresses.length === 0 ? (
            <EmptyAddresses />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((address) => (
                <AddressCard
                  key={address.uuid}
                  {...address}
                  onEdit={() => {
                    setEditingAddress(address);
                    setViewMode("edit");
                  }}
                  onDelete={() => handleDeleteAddress(address.uuid)}
                  onSetDefault={() => handleSetDefault(address.uuid)}
                />
              ))}
            </div>
          )}
        </>
      )}

      {viewMode === "add" && (
        <AddAddressForm
          onSave={handleAddAddress}
          onCancel={() => setViewMode("list")}
        />
      )}

      {viewMode === "edit" && editingAddress && (
        <EditAddressModal
          address={editingAddress}
          onSave={handleEditAddress}
          onCancel={() => {
            setViewMode("list");
            setEditingAddress(undefined);
          }}
        />
      )}
    </div>
  );
}
