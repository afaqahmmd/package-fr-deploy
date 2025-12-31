"use client";

import { useEffect, useState } from "react";
import { ProfileView } from "./profile-view";
import { EditProfileForm } from "./edit-profile-form";
import { ChangePasswordForm } from "./change-password-form";
import { DeleteAccountModal } from "../modals/delete-account-modal";
import { UpdateProfilePayload, UserProfile } from "@/src/types/profile";
import { fetchProfile, updateProfile } from "@/src/lib/api/auth";

type ProfileMode = "view" | "edit" | "changePassword";

export function ProfileSection() {
  const [mode, setMode] = useState<ProfileMode>("view");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch profile on mount
  useEffect(() => {
    async function loadProfile() {
      setIsLoading(true);
      try {
        const res = await fetchProfile();
        if (res?.status) {
          setProfile(res.data);
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadProfile();
  }, []);

  // Save profile handler
  const handleSaveProfile = async (updatedData: UpdateProfilePayload) => {
    const res = await updateProfile(updatedData);
    if (res?.status) {
      setProfile(res.data);
      setMode("view");
    }
  };

  const handleSavePassword = () => {
    // Handle password change logic here
    setMode("view");
  };

  const handleDeleteAccount = () => {
    // Handle account deletion logic here
    setShowDeleteModal(false);
    setMode("view");
  };

  return (
    <>
      {mode === "view" && (
        <ProfileView
          data={profile}
          isLoading={isLoading}
          onEdit={() => setMode("edit")}
          onChangePassword={() => setMode("changePassword")}
          onDeleteAccount={() => setShowDeleteModal(true)}
        />
      )}

      {mode === "edit" && (
        <EditProfileForm
          profile={profile}
          onSave={handleSaveProfile}
          onCancel={() => setMode("view")}
        />
      )}

      {mode === "changePassword" && (
        <ChangePasswordForm
          onSave={handleSavePassword}
          onCancel={() => setMode("view")}
        />
      )}

      {showDeleteModal && (
        <DeleteAccountModal
          onConfirm={handleDeleteAccount}
          onCancel={() => setShowDeleteModal(false)}
        />
      )}
    </>
  );
}
