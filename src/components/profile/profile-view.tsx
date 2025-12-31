"use client";

import { Button } from "@/components/ui/button";
import { UserProfile } from "@/src/types/profile";
import { Edit, Lock } from "lucide-react";
import TrashIcon from "../icons/utility/trash";
import { Skeleton } from "@/components/ui/skeleton";
import { capitalize } from "../shared/utility";

interface ProfileViewProps {
  data: UserProfile | null;
  isLoading: boolean;
  onEdit: () => void;
  onChangePassword: () => void;
  onDeleteAccount: () => void;
}
export function ProfileView({
  data,
  isLoading,
  onEdit,
  onChangePassword,
  onDeleteAccount,
}: ProfileViewProps) {
  if (isLoading) {
    return <ProfileSkeleton />;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">Profile</h1>
        <Button
          onClick={onEdit}
          className="px-6 py-2 border border-teal-500 text-teal-600 hover:bg-teal-50 rounded-lg font-semibold transition-colors cursor-pointer"
        >
          Edit
          <Edit size={16} />
        </Button>
      </div>

      {/* <div className="bg-white rounded-lg border  p-4 space-y-4"> */}
      {/* Profile Fields */}
      <div className="grid grid-cols-[1fr_3fr] p-6 bg-white rounded-2xl  gap-y-4">
        {/* Labels */}
        <div className="flex flex-col gap-4 text-sm text-gray-500">
          <span>Full Name</span>
          <span>Email</span>
          <span>Phone Number</span>
          <span>Gender</span>
        </div>

        {/* Data */}
        <div className="flex flex-col gap-4 text-sm font-medium text-gray-900">
          <span>
            {capitalize(data?.first_name) + " " + capitalize(data?.last_name)}
          </span>
          <span>{data?.email}</span>
          <span>{data?.phone}</span>
          <span>{capitalize(data?.gender)}</span>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_3fr] p-6 bg-white rounded-2xl  gap-y-4">
        <div className="flex flex-col gap-4 text-sm text-gray-500">
          <p className="text-sm text-gray-500">Language</p>
        </div>
        {/* Data */}
        <div className="flex flex-col gap-4 text-sm font-medium text-gray-900">
          <span>{capitalize(data?.language)}</span>
        </div>
      </div>

      {/* Change Password */}
      <button
        onClick={onChangePassword}
        className="flex items-center gap-2 text-teal-600 hover:text-teal-700 font-semibold py-4 px-6 bg-white rounded-2xl  w-full cursor-pointer"
      >
        <Lock size={18} />
        Change Password?
      </button>

      {/* Delete Account */}
      <button
        onClick={onDeleteAccount}
        className="flex items-center gap-2 bg-[#E0221514] text-red-500 hover:text-red-600  font-semibold py-4 px-6  rounded-2xl  w-full cursor-pointer"
      >
        <TrashIcon size={18} />
        {/* <BasketIcon className="h-5! w-5! text-red-500" /> */}
        Delete Account
      </button>
      {/* </div> */}
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-32 rounded-lg" />
        <Skeleton className="h-10 w-24 rounded-lg" />
      </div>

      {/* Profile Fields */}
      <div className="grid grid-cols-[1fr_3fr] p-6 bg-white rounded-2xl gap-y-4">
        <div className="flex flex-col gap-4">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-16" />
        </div>

        <div className="flex flex-col gap-4">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-4 w-52" />
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>

      {/* Language */}
      <div className="grid grid-cols-[1fr_3fr] p-6 bg-white rounded-2xl gap-y-4">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-4 w-24" />
      </div>

      {/* Buttons */}
      <Skeleton className="h-14 w-full rounded-2xl" />
      <Skeleton className="h-14 w-full rounded-2xl" />
    </div>
  );
}
