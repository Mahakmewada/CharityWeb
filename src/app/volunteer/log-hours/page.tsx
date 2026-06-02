"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import useUploadSingleFile from "@/src/hooks/useUploadFile";
import { useCreateLogHours } from "@/src/hooks/useLogHours";
import { LogHoursResponse } from "@/src/api/volunteer/volunteer.types";

type FormDataType = {
  activity: string;
  date: string;
  startTime: string;
  endTime: string;
  comments: string;
};

export default function LogHours() {
  const [formData, setFormData] = useState<FormDataType>({
    activity: "",
    date: "",
    startTime: "",
    endTime: "",
    comments: "",
  });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedPath, setUploadedPath] = useState<string>("");
  const dateInputRef = useRef<HTMLInputElement | null>(null);
  const startInputRef = useRef<HTMLInputElement | null>(null);
  const endInputRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { mutate: createLogHours, isPending } = useCreateLogHours();
  const { mutateAsync: uploadFile, isPending: isUploading } = useUploadSingleFile();
  const calculateHours = (): string => {
    if (!formData.startTime || !formData.endTime) return "0:00";

    const start = new Date(`2026-01-01T${formData.startTime}`);
    const end = new Date(`2026-01-01T${formData.endTime}`);
    const diff = end.getTime() - start.getTime();

    if (diff <= 0) return "0:00";

    const hours = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);

    return `${hours}:${mins < 10 ? "0" : ""}${mins}`;
  };
  const formatTimeTo12Hour = (time: string) => {
    if (!time) return "";

    const [hourStr, minute] = time.split(":");
    let hour = parseInt(hourStr);

    const ampm = hour >= 12 ? "PM" : "AM";

    hour = hour % 12;
    if (hour === 0) hour = 12;

    return `${hour.toString().padStart(2, "0")}:${minute} ${ampm}`;
  };

  const getTotalHoursNumber = (): number => {
    if (!formData.startTime || !formData.endTime) return 0;

    const start = new Date(`2026-01-01T${formData.startTime}`);
    const end = new Date(`2026-01-01T${formData.endTime}`);
    const diff = end.getTime() - start.getTime();

    if (diff <= 0) return 0;

    return Number((diff / 3600000).toFixed(2));
  };

  const resetForm = () => {
    setFormData({
      activity: "",
      date: "",
      startTime: "",
      endTime: "",
      comments: "",
    });
    setSelectedFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };
  const getVolunteerId = () => {
    try {
      return JSON.parse(localStorage.getItem("user") || "{}")?._id || null;
    } catch {
      return null;
    }
  };
  const volunteerId = getVolunteerId();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.activity) {
      toast.error("Please select volunteer activity");
      return;
    }

    if (!formData.date) {
      toast.error("Please select date");
      return;
    }

    if (!formData.startTime) {
      toast.error("Please select start time");
      return;
    }

    if (!formData.endTime) {
      toast.error("Please select end time");
      return;
    }

    if (calculateHours() === "0:00") {
      toast.error("End time must be greater than start time");
      return;
    }

    createLogHours({
      volunteerId: volunteerId || undefined,
      activity: formData.activity,
      date: formData.date,
      startTime: formatTimeTo12Hour(formData.startTime),
      endTime: formatTimeTo12Hour(formData.endTime),
      totalHours: calculateHours(),
      comments: formData.comments,
      attachment: uploadedPath,
    }, {
      onSuccess: (data: LogHoursResponse) => {
        toast.success(data?.message || "Hours submitted successfully");
        resetForm();
      },
      onError: (error: Error) => {
        toast.error(error?.message || "Failed to submit hours");
      },
    });
  };

  return (
    <div className="animate-in fade-in duration-500 pb-10">
      <style jsx>{`
        input::-webkit-calendar-picker-indicator {
          display: none !important;
          -webkit-appearance: none;
        }
      `}</style>

      <div className="mx-auto max-w-5xl rounded-[24px] border border-gray-50 bg-white p-10 font-sans shadow-sm">
        <form className="space-y-8" onSubmit={handleSubmit}>
          <div>
            <label className="mb-3 block font-canela text-[18px] font-bold text-[#010101]">
              Volunteer Activity
            </label>

            <div className="relative">
              <select
                value={formData.activity}
                className="w-full cursor-pointer appearance-none rounded-lg border border-gray-200 bg-white p-3.5 text-gray-700 outline-none focus:border-[#0066CC]"
                onChange={(e) =>
                  setFormData({ ...formData, activity: e.target.value })
                }
              >
                <option value="">Please select</option>
                <option value="Tutoring Session">Tutoring Session</option>
                <option value="Event Support">Event Support</option>
              </select>

              <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[12px] text-gray-400">
                ▼
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <label className="mb-3 block font-canela text-[17px] font-bold text-[#010101]">
                Date
              </label>

              <div className="relative">
                <input
                  type="date"
                  ref={dateInputRef}
                  value={formData.date}
                  className="w-full rounded-lg border border-gray-200 p-3.5 text-sm uppercase outline-none focus:border-[#0066CC]"
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                />

                <Image
                  src="/icons/calendar.png"
                  width={20}
                  height={20}
                  className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 cursor-pointer opacity-70"
                  alt="calendar"
                  onClick={() => dateInputRef.current?.showPicker?.()}
                />
              </div>
            </div>

            <div className="hidden md:block" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <label className="mb-3 block font-canela text-[17px] font-bold text-[#010101]">
                Start Time
              </label>

              <div className="relative">
                <input
                  type="time"
                  ref={startInputRef}
                  value={formData.startTime}
                  className="w-full rounded-lg border border-gray-200 p-3.5 text-sm outline-none focus:border-[#0066CC]"
                  onChange={(e) =>
                    setFormData({ ...formData, startTime: e.target.value })
                  }
                />

                <Image
                  src="/icons/hour2.png"
                  width={20}
                  height={20}
                  className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 cursor-pointer opacity-70"
                  alt="clock"
                  onClick={() => startInputRef.current?.showPicker?.()}
                />
              </div>
            </div>

            <div>
              <label className="mb-3 block font-canela text-[17px] font-bold text-[#010101]">
                End Time
              </label>

              <div className="relative">
                <input
                  type="time"
                  ref={endInputRef}
                  value={formData.endTime}
                  className="w-full rounded-lg border border-gray-200 p-3.5 text-sm outline-none focus:border-[#0066CC]"
                  onChange={(e) =>
                    setFormData({ ...formData, endTime: e.target.value })
                  }
                />

                <Image
                  src="/icons/hour2.png"
                  width={20}
                  height={20}
                  className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 cursor-pointer opacity-70"
                  alt="clock"
                  onClick={() => endInputRef.current?.showPicker?.()}
                />
              </div>

              <p className="mt-1 flex items-center justify-end gap-1 text-[11px] italic text-green-600">
                <span>✓</span> Calculated automatically
              </p>
            </div>
          </div>

          <div>
            <label className="mb-3 block font-canela text-[17px] font-bold text-[#010101]">
              Total Hours{" "}
              <span className="ml-1 text-sm font-normal text-gray-400">ⓘ</span>
            </label>

            <div className="flex h-[52px] overflow-hidden rounded-lg border border-gray-200">
              <div className="flex w-20 items-center justify-center border-r border-gray-200 bg-gray-50 font-bold text-[#010101]">
                {calculateHours()}
              </div>

              <div className="flex flex-grow items-center bg-white px-4 text-sm italic text-gray-400">
                Calculated automatically
              </div>
            </div>
          </div>

          <div>
            <label className="mb-3 block font-canela text-[17px] font-bold text-[#010101]">
              Comments (Optional)
            </label>

            <textarea
              rows={4}
              value={formData.comments}
              placeholder="Add any comments or details about your volunteer work..."
              className="w-full resize-none rounded-lg border border-gray-200 p-4 outline-none focus:border-[#0066CC]"
              onChange={(e) =>
                setFormData({ ...formData, comments: e.target.value })
              }
            />
          </div>

          <div>
            <label className="mb-3 block font-canela text-[17px] font-bold text-[#010101]">
              Choose file
            </label>

            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setSelectedFile(file);

                try {
                  const res = await uploadFile({
                    file,
                    folder: "volunteer-hours",
                  });

                  const path =
                    res?.data?.path ||
                    res?.data?.filePath ||
                    res?.path ||
                    res?.filePath ||
                    "";

                  setUploadedPath(path);

                  toast.success("File uploaded successfully");
                } catch (error: any) {
                  toast.error("File upload failed");
                }
              }}
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              className="flex cursor-pointer flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-blue-100 bg-[#F8FBFF] p-10 transition-all hover:bg-blue-50/50"
            >
              <Image
                src="/icons/choose.svg"
                width={48}
                height={48}
                className="mb-3 h-12 w-12"
                alt="upload"
              />

              <p className="mb-4 text-sm text-gray-400">
                {selectedFile ? selectedFile.name : "No file chosen"}
              </p>

              <button
                type="button"
                className="rounded-lg bg-[#2D808E] px-8 py-2.5 text-sm font-bold text-white"
              >
                Choose File
              </button>
            </div>
          </div>

          <div className="flex justify-center pt-6">
            <button
              type="submit"
              disabled={isPending}
              className="rounded-lg bg-[#D90102] px-20 py-4 font-bold uppercase tracking-widest text-white shadow-lg transition-all hover:bg-[#b80102] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Submitting..." : "Submit Hours"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}