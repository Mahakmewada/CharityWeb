"use client";

import React, { useState } from "react";
import { useGetAnnouncements } from "@/src/hooks/announcement.hooks";
import {
  ChevronRight,
  ChevronLeft,
  X,
  Calendar,
  Bell,
  Info,
  Download,
  ExternalLink,
  FileText,
} from "lucide-react";

export default function Announcements() {
  const [page, setPage] = useState(1);
  const limit = 5;
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const { data, isLoading } = useGetAnnouncements({ page, limit });

  const announcements = data?.items || [];
  const totalPages = data?.pagination?.totalPages || 1;
 const handleAddToCalendar = (item: any) => {
  const start = new Date(item.startDate).toISOString().replace(/[-:]|\.\d+/g, "");
  const end = new Date(item.endDate).toISOString().replace(/[-:]|\.\d+/g, "");

  const url = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    item.title
  )}&details=${encodeURIComponent(item.message)}&dates=${start}/${end}`;

  window.open(url, "_blank");
};
  const formatDate = (dateString: string) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // 🎨 Consistent theme (NO harsh red now)
  const getTypeStyles = () => {
    return {
      border: "border-l-red-500",
      badge: "bg-red-100 text-red-600",
      iconBg: "bg-red-50",
      icon: <Bell size={20} />,
    };
  };

  return (
    <div className="w-full max-w-[780px] rounded-[28px] border border-gray-100 bg-white p-6 shadow-sm">

      {/* HEADER */}
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <Bell size={20} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Announcements
            </h2>
            <p className="text-xs text-gray-400">
              Showing latest updates
            </p>
          </div>
        </div>
      </div>

      {/* LIST (Scrollable for large data) */}
      <div className="flex flex-col gap-3 max-h-[420px] overflow-y-auto pr-1">
        {isLoading && (
          <div className="py-10 text-center text-gray-400 text-sm animate-pulse">
            Loading...
          </div>
        )}

        {announcements.map((item: any) => {
          const styles = getTypeStyles();

          return (
            <div
              key={item._id}
              onClick={() => setSelectedItem(item)}
              className={`group flex cursor-pointer gap-3 rounded-xl border border-gray-100 border-l-4 ${styles.border} p-4 transition hover:shadow-sm hover:bg-gray-50`}
            >
              {/* ICON */}
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${styles.iconBg}`}
              >
                {styles.icon}
              </div>

              {/* CONTENT */}
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className={`text-[10px] px-2 py-1 rounded ${styles.badge}`}>
                    {item.type}
                  </span>

                  <span className="text-xs text-gray-400">
                    {formatDate(item.publishedAt)}
                  </span>
                </div>

                <h3 className="text-sm font-semibold text-gray-900 mt-1 group-hover:text-red-600">
                  {item.title}
                </h3>

                <p className="text-xs text-gray-500 line-clamp-1">
                  {item.message}
                </p>

                <div className="flex justify-between items-center mt-2">
                  <span className="text-xs text-red-600 flex items-center gap-1">
                    Read <ChevronRight size={12} />
                  </span>

                  {item.attachment?.fileUrl && (
                    <FileText size={14} className="text-green-500" />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* PAGINATION */}
      <div className="mt-5 flex items-center justify-between">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border disabled:opacity-40 hover:bg-gray-50"
        >
          <ChevronLeft size={16} /> Prev
        </button>

        <span className="text-xs text-gray-500">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="flex items-center gap-1 px-3 py-1.5 text-sm rounded-lg border disabled:opacity-40 hover:bg-gray-50"
        >
          Next <ChevronRight size={16} />
        </button>
      </div>

      {/* MODAL */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-[580px] rounded-2xl bg-white shadow-2xl">

            <div className="p-6">

              {/* HEADER */}
              <div className="flex justify-between items-start">
                <div className="flex gap-3">

                  {/* ICON */}
                  <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-red-50 text-red-500">
                    <Bell size={22} />
                  </div>

                  <div>
                    <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-1 rounded">
                      {selectedItem.type}
                    </span>

                    <h2 className="mt-1 text-lg font-semibold text-gray-900 leading-tight">
                      {selectedItem.title}
                    </h2>

                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                      <Calendar size={12} />
                      Posted: {formatDate(selectedItem.publishedAt)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 rounded-full hover:bg-gray-100"
                >
                  <X size={18} />
                </button>
              </div>

              {/* DIVIDER */}
              <div className="my-5 h-[1px] bg-gray-100" />

              {/* MESSAGE */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {selectedItem.message || "No details provided."}
              </p>

              {/* DETAILS */}
              <div className="mt-5 grid grid-cols-2 gap-y-3 text-sm">
                <div>
                  <p className="text-gray-400 text-xs">Audience</p>
                  <p className="font-medium text-gray-800">{selectedItem.audience || "—"}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-xs">Priority</p>
                  <p className="font-medium text-gray-800">{selectedItem.priority}</p>
                </div>

                <div>
                  <p className="text-gray-400 text-xs">Start</p>
                  <p className="font-medium text-gray-800">
                    {formatDate(selectedItem.startDate)}
                  </p>
                </div>

                <div>
                  <p className="text-gray-400 text-xs">End</p>
                  <p className="font-medium text-gray-800">
                    {formatDate(selectedItem.endDate)}
                  </p>
                </div>
              </div>

              {/* ATTACHMENTS */}
              {selectedItem.attachment?.fileUrl && (
                <div className="mt-6">
                  <p className="text-xs text-gray-400 mb-2">Attachments</p>

                  <div className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-xl">
                    <div className="flex items-center gap-2">
                      <FileText size={16} className="text-red-500" />
                      <span className="text-sm text-gray-700">
                        {selectedItem.attachment.fileName || "Attachment"}
                      </span>
                    </div>

                    <a
                      href={selectedItem.attachment.fileUrl}
                      target="_blank"
                      className="text-red-600 text-sm font-medium hover:underline"
                    >
                      Download
                    </a>
                  </div>
                </div>
              )}

              {/* ACTIONS */}
              <div className="mt-6 flex justify-end gap-3">


                <button onClick={() => handleAddToCalendar(selectedItem)} className="px-4 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-500">
                  Add to Calendar
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}