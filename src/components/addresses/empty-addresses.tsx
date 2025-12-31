"use client";

import { MapPin } from "lucide-react";

export function EmptyAddresses() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="mb-6">
        {/* Illustration placeholder */}
        <div className="w-64 h-64 bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <MapPin size={64} className="text-teal-500 mx-auto mb-4" />
            <div className="flex gap-4 justify-center">
              <div className="w-12 h-12 bg-yellow-400 rounded-lg flex items-center justify-center">
                <span className="text-xl">📍</span>
              </div>
              <div className="w-12 h-12 bg-teal-400 rounded-lg flex items-center justify-center">
                <span className="text-xl">📍</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        You Don't Have Any Addresses
      </h2>
      <p className="text-gray-600 text-center max-w-sm">
        Add your first address to get started with faster checkout
      </p>
    </div>
  );
}
