"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FaChevronDown, FaCheckCircle } from "react-icons/fa";
import Change from "./Change";
import { useUpdateUserProfile, useUserProfile } from "@/src/hooks/useUserProfile";
import toast from "react-hot-toast";
import { getImageUrl } from "@/src/lib/utils/getImageUrl";
import useUploadSingleFile from "@/src/hooks/useUploadFile";

type ToggleProps = {
  enabled: boolean;
  onChange: () => void;
  disabled?: boolean;
};

const Toggle = ({ enabled, onChange, disabled = false }: ToggleProps) => (
  <button
    onClick={disabled ? undefined : onChange}
    disabled={disabled}
    className={`${enabled ? 'bg-green-600' : 'bg-gray-300'
      } relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
      }`}
  >
    <span
      className={`${enabled ? 'translate-x-6' : 'translate-x-1'
        } inline-block h-4 w-4 transform rounded-full bg-white transition-transform`}
    />
  </button>
);

export default function Profile() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [userId, setUserId] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [phone, setPhone] = useState("");
  const [preview, setPreview] = useState("");
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUserId(parsedUser?._id || parsedUser?.id || "");
      } catch (e) {
        console.error("Failed to parse user", e);
      }
    }
  }, []);

  const { data, isLoading, error } = useUserProfile(userId);
  const profile = data?.data;

  const uploadFileMutation = useUploadSingleFile();
  const updateProfileMutation = useUpdateUserProfile(userId);

  // Sync state with fetched profile data
  useEffect(() => {
    if (profile) {
      setPhone(profile?.phone || "");
      setPreview(profile?.image || "");
    }
  }, [profile]);

  // --- API Handlers ---

  // Handle Toggle (Email Notification)
  const handleToggle = async (type: string) => {
    if (!userId || !profile) return;

    try {
      // Toggle logic: Current value ko invert kar rahe hain
      const currentEmailStatus = profile?.notifications?.emailEnabled ?? false;

      await updateProfileMutation.mutateAsync({
        notifications: {
          ...profile.notifications,
          emailEnabled: !currentEmailStatus
        }
      });

      toast.success(`Email notifications ${!currentEmailStatus ? 'enabled' : 'disabled'}`);
    } catch (err: any) {
      toast.error(err?.message || "Failed to update preference");
    }
  };

  const handlePickImage = () => fileInputRef.current?.click();

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !userId) return;

    try {
      setIsUploading(true);
      const localPreview = URL.createObjectURL(file);
      setPreview(localPreview);

      const uploadRes = await uploadFileMutation.mutateAsync({ file, folder: "common" });
      const uploadedImage = uploadRes?.path || uploadRes?.data?.path || uploadRes?.url || "";

      if (!uploadedImage) throw new Error("Image upload failed");

      await updateProfileMutation.mutateAsync({ image: uploadedImage });
      setPreview(uploadedImage);
      toast.success("Profile image updated");
    } catch (err: any) {
      toast.error(err?.message || "Failed to update image");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!userId) return;
    try {
      await updateProfileMutation.mutateAsync({
        phone,
        image: preview && !preview.startsWith("blob:") ? preview : profile?.image,
      });
      toast.success("Profile updated successfully");
    } catch (err: any) {
      toast.error(err?.message || "Failed to update profile");
    }
  };

  if (isLoading) return <div className="flex min-h-screen items-center justify-center">Loading Profile...</div>;
  if (error || !profile) return <div className="flex min-h-screen items-center justify-center text-red-500">Error loading profile data.</div>;

  return (
    <div className="min-h-screen font-sans text-gray-800">
      <div className="space-y-12 pt-12">
        {/* Profile Card Header */}
        <div className="relative rounded-xl border border-gray-100 bg-white p-6 pt-16 shadow-xl md:p-10">
          <div className="absolute -top-20 right-6 flex flex-col items-center md:right-12">
            <div className="relative">
              <div className="flex h-[180px] w-[180px] items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gray-50 shadow-lg">
                <Image
                  src={preview ? (preview.startsWith("blob:") ? preview : getImageUrl(preview)) : "/icons/defaultprofile.png"}
                  alt="Profile" width={180} height={180} className="h-full w-full object-cover"
                />
              </div>
              <div onClick={handlePickImage} className="absolute -right-8 bottom-1 h-22 w-22 cursor-pointer transition-transform hover:scale-110">
                <Image src="/icons/Picon.png" alt="Upload" width={88} height={88} />
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
            </div>
            <p className="mt-2 text-xl font-bold text-gray-900">{profile?.name || "--"}</p>
            {isUploading && <p className="mt-2 text-sm text-blue-600">Uploading...</p>}
          </div>

          {/* Stats Section */}
          <div className="mb-14 mt-4 flex flex-col items-center space-y-4 md:mt-0 md:flex-row md:items-start md:space-x-10 md:space-y-0">
            <div className="text-center">
              <p className="text-3xl font-bold">{profile?.totalHours || 0} hrs</p>
              <p className="mt-2 text-sm font-medium text-gray-700">Total Hours</p>
            </div>
            <div className="hidden h-14 w-[1px] bg-gray-300 md:block" />
            <div className="text-center">
              <p className="text-3xl font-bold">{profile?.userType || "--"}</p>
              <p className="mt-2 text-sm font-medium text-gray-700">Member Since <br />
                {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" }) : "--"}
              </p>
            </div>
            <div className="hidden h-14 w-[1px] bg-gray-300 md:block" />
            <button onClick={() => setIsModalOpen(true)} className="mt-4 rounded-md bg-[#D90102] px-6 py-2.5 text-md font-bold text-white shadow-sm hover:bg-red-700 active:scale-95">
              Request Name change
            </button>
          </div>

          <div className="mb-10 h-[1px] w-full bg-gray-300" />

          {/* Personal Info Form */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Personal Information</h2>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <div className="flex flex-col space-y-2">
                <label className="text-md font-bold text-gray-700">Email</label>
                <input type="text" readOnly value={profile?.email || ""} className="w-full rounded-lg border border-gray-400 bg-gray-50 p-3.5 text-gray-500 outline-none" />
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-md font-bold text-gray-700">Phone Number</label>
                <input
                  type="text" value={phone}
                  onChange={(e) => /^\d*$/.test(e.target.value) && e.target.value.length <= 10 && setPhone(e.target.value)}
                  className="w-full rounded-lg border border-gray-400 bg-white p-3.5 text-gray-800 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="10 digit phone number"
                />
              </div>
            </div>
            <div className="flex justify-center pt-6">
              <button
                onClick={handleSaveProfile}
                disabled={updateProfileMutation.isPending || isUploading}
                className="rounded-lg bg-[#D90102] px-14 py-3.5 text-md font-bold text-white shadow-lg hover:bg-red-700 disabled:opacity-60 transition-all active:scale-95"
              >
                {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>

        {/* Notification Preference Block */}
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-xl text-left">
          <h2 className="text-2xl font-bold">Notification Preference</h2>
          <p className="mb-6 mt-2 text-md text-gray-600">Choose how you&apos;d like to receive notifications.</p>

          <div className="divide-y divide-gray-200">
            {/* Email Toggle */}
            <div className="flex items-center justify-between py-5">
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <FaCheckCircle className={`text-xl ${profile?.notifications?.emailEnabled ? "text-green-600" : "text-gray-300"}`} />
                  <span className="font-bold text-gray-800">Email Notifications</span>
                </div>
                <span className="ml-7 text-sm font-medium text-gray-400">{profile?.email || "No email provided"}</span>
              </div>
              <Toggle
                enabled={profile?.notifications?.emailEnabled}
                onChange={() => handleToggle('email')}
                disabled={updateProfileMutation.isPending}
              />
            </div>

            {/* SMS Block (Static/Disabled) */}
            {/* <div className="flex items-center justify-between py-5 opacity-60 bg-gray-50/50 px-2 rounded-lg">
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <FaCheckCircle className="text-xl text-gray-200" />
                  <span className="font-bold text-gray-400">Text Messages (SMS)</span>
                </div>
                <span className="ml-7 text-[10px] uppercase tracking-wider font-bold text-red-400">Coming Soon</span>
              </div>
              <span className="text-xs text-gray-400 italic font-medium">Currently Unavailable</span>
            </div> */}

            {/* Time Zone */}
            <div className="flex items-center justify-between py-5">
              <div className="flex flex-col">
                <span className="font-bold text-gray-800 ml-1">Time Zone</span>
                <span className="text-sm font-medium text-gray-400 ml-1">(GMT-08:00) Pacific Time</span>
              </div>
              {/* <button className="px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-md transition-colors">
                Change
              </button> */}
            </div>
          </div>
        </div>
      </div>

      <Change isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}