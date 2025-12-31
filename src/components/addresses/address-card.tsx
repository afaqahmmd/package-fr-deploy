"use client";

import { MapPin, Edit2, Trash2 } from "lucide-react";

interface AddressCardProps {
  id: string;
  name: string;
  recipientName: string;
  address: string;
  phoneNumber: string;
  isDefault: boolean;
  status?: "Default" | "Verify";
  onEdit: () => void;
  onDelete: () => void;
  onSetDefault: () => void;
}

export function AddressCard({
  id,
  name,
  recipientName,
  address,
  phoneNumber,
  isDefault,
  status,
  onEdit,
  onDelete,
  onSetDefault,
}: AddressCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1">
          <MapPin size={20} className="text-teal-600 mt-1 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-gray-900">{name}</h3>
            {status && (
              <span
                className={`inline-block mt-1 px-2 py-1 text-xs font-semibold rounded ${
                  status === "Default"
                    ? "bg-teal-100 text-teal-700"
                    : "bg-orange-100 text-orange-700"
                }`}
              >
                {status}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onEdit}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Edit address"
          >
            <Edit2 size={18} className="text-gray-600" />
          </button>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={isDefault}
              onChange={onSetDefault}
              className="w-5 h-5 text-teal-600 rounded cursor-pointer"
            />
            <span className="text-sm text-gray-600">Set as default</span>
          </label>
        </div>
      </div>

      <div className="mb-4 pl-8">
        <p className="text-sm font-medium text-gray-700 mb-1">
          {recipientName}
        </p>
        <p className="text-sm text-gray-600 mb-3">{address}</p>
        <p className="text-sm text-gray-600">{phoneNumber}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="flex-1 px-4 py-2 border border-gray-200 hover:bg-gray-50 rounded-lg text-sm font-medium text-gray-700 transition-colors"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="px-4 py-2 border border-red-200 hover:bg-red-50 rounded-lg text-sm font-medium text-red-600 transition-colors"
          title="Delete address"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
