"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import useGetMyVolunteerHours from "@/src/hooks/useGetMyVolunteerHours";

type VolunteerHourItem = {
  _id: string;
  volunteerId: string | null;
  activity: string;
  date: string;
  startTime: string;
  endTime: string;
  totalHours: number;
  comments: string;
  attachment: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  adminRemarks: string;
  approvedBy: string | null;
  approvedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export default function ViewHours() {
  const startInputRef = useRef<HTMLInputElement | null>(null);
  const endInputRef = useRef<HTMLInputElement | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [appliedFromDate, setAppliedFromDate] = useState("");
  const [appliedToDate, setAppliedToDate] = useState("");

  const [status, setStatus] = useState("");
  const [activity, setActivity] = useState("");
  const [search, setSearch] = useState("");

  const [appliedStatus, setAppliedStatus] = useState("");
  const [appliedActivity, setAppliedActivity] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const volunteerId =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "{}")?._id || ""
      : "";

  const { data, isLoading, isError } = useGetMyVolunteerHours({
    volunteerId,
    page,
    limit,
    activity: appliedActivity,
    search: appliedSearch,
    from: appliedFromDate,
    to: appliedToDate,
    status: appliedStatus,
  });

  const rows: VolunteerHourItem[] = useMemo(() => data?.items || [], [data]);
  const pagination = data?.pagination;

  const totalPages = pagination?.totalPages || 1;

  const handleApplyFilters = () => {
    setPage(1);
    setAppliedFromDate(fromDate);
    setAppliedToDate(toDate);
    setAppliedStatus(status);
    setAppliedActivity(activity);
    setAppliedSearch(search);
  };

  const formatDate = (date: string) => {
    if (!date) return "-";
    return new Date(date).toISOString().split("T")[0];
  };

  return (
    <div className="mx-auto max-w-[1400px] animate-in px-4 pb-20 font-sans fade-in duration-500">
      <style jsx>{`
        input::-webkit-calendar-picker-indicator {
          display: none;
          -webkit-appearance: none;
        }
      `}</style>

      <div className="mb-12">
        <h1 className="mb-2 text-2xl font-bold">View My Volunteer Hours</h1>
        <p className="mb-6 text-gray-500">
          Track and manage the hours you've volunteered with VPeters Initiative
        </p>

        <div className="rounded-t-[24px] border border-gray-100 bg-white p-5 shadow-sm md:p-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* From Date */}
            <div className="lg:col-span-3">
              <div
                className="flex h-[52px] w-full items-center rounded-lg border border-gray-200 bg-white px-4 text-gray-500"
                onClick={() => startInputRef.current?.showPicker?.()}
              >
                <div className="relative w-full cursor-pointer">
                  <span className={`${fromDate ? "text-gray-700" : "text-gray-400"}`}>
                    {fromDate ? fromDate.split("-").reverse().join("/") : "From date"}
                  </span>
                  <input
                    type="date"
                    ref={startInputRef}
                    className="absolute inset-0 cursor-pointer opacity-0"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* To Date */}
            <div className="lg:col-span-3">
              <div
                className="flex h-[52px] w-full items-center rounded-lg border border-gray-200 bg-white px-4 text-gray-500"
                onClick={() => endInputRef.current?.showPicker?.()}
              >
                <div className="relative w-full cursor-pointer">
                  <span className={`${toDate ? "text-gray-700" : "text-gray-400"}`}>
                    {toDate ? toDate.split("-").reverse().join("/") : "To date"}
                  </span>
                  <input
                    type="date"
                    ref={endInputRef}
                    className="absolute inset-0 cursor-pointer opacity-0"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Activity */}
            <div className="lg:col-span-3">
              <select
                value={activity}
                onChange={(e) => setActivity(e.target.value)}
                className="h-[52px] w-full rounded-lg border border-gray-200 bg-white px-4 text-gray-500 outline-none focus:border-[#D90102]"
              >
                <option value="">All Activities</option>
                <option value="Tutoring Session">Tutoring Session</option>
                <option value="Health Fair">Health Fair</option>
                <option value="Food Distribution">Food Distribution</option>
                <option value="Community Clean Up">Community Clean Up</option>
              </select>
            </div>

            {/* Status */}
            <div className="lg:col-span-3">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="h-[52px] w-full rounded-lg border border-gray-200 bg-white px-4 text-gray-500 outline-none focus:border-[#D90102]"
              >
                <option value="">All Status</option>
                <option value="PENDING">Pending</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>

            {/* Search */}
            <div className="lg:col-span-9">
              <div className="relative">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by activity"
                  className="h-[52px] w-full rounded-lg border border-gray-200 bg-white px-4 pr-12 outline-none focus:border-[#D90102]"
                />

                <Image
                  src="/icons/vector.png"
                  width={16}
                  height={16}
                  alt="search"
                  className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50"
                />
              </div>
            </div>

            {/* Button */}
            <div className="lg:col-span-3">
              <button
                onClick={handleApplyFilters}
                className="h-[52px] w-full rounded-lg bg-[#D90102] px-8 font-bold text-white transition hover:bg-red-700"
              >
                Filter
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-b-[24px] border border-t-0 border-gray-100 bg-white shadow-sm">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[1200px] text-left">
              <thead className="bg-[#F9F5F9]">
                <tr>
                  <th className="p-4 font-bold text-[#010101]">Date</th>
                  <th className="p-4 font-bold text-[#010101]">Volunteer Activity</th>
                  <th className="p-4 font-bold text-[#010101]">Duration</th>
                  <th className="p-4 font-bold text-[#010101]">Start Time</th>
                  <th className="p-4 font-bold text-[#010101]">End Time</th>
                  <th className="p-4 font-bold text-[#010101]">Comments</th>
                  <th className="p-4 font-bold text-[#010101]">Status</th>
                  <th className="p-4 font-bold text-[#010101]">Attachment</th>
                  <th className="p-4 font-bold text-[#010101]">Remarks</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {isLoading ? (
                  <tr>
                    <td colSpan={8} className="p-6 text-center text-gray-500">
                      Loading hours...
                    </td>
                  </tr>
                ) : isError ? (
                  <tr>
                    <td colSpan={8} className="p-6 text-center text-red-500">
                      Failed to load volunteer hours.
                    </td>
                  </tr>
                ) : rows.length > 0 ? (
                  rows.map((row) => (
                    <tr
                      key={row._id}
                      className="transition-colors hover:bg-gray-50/50"
                    >
                      <td className="p-4 font-medium text-gray-600">
                        {formatDate(row.date)}
                      </td>
                      <td className="p-4 text-gray-600">{row.activity}</td>
                      <td className="p-4 text-gray-600">{row.totalHours} hrs</td>
                      <td className="p-4 text-gray-600">{row.startTime}</td>
                      <td className="p-4 text-gray-600">{row.endTime}</td>
                      <td className="p-4 text-gray-600">{row.comments || "-"}</td>
                      <td className="p-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${row.status === "APPROVED"
                            ? "bg-green-100 text-green-700"
                            : row.status === "REJECTED"
                              ? "bg-red-100 text-red-700"
                              : "bg-yellow-100 text-yellow-700"
                            }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="p-4 text-gray-600">
                        {row.attachment ? (
                          <a
                            href={row.attachment}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 underline"
                          >
                            View File
                          </a>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="p-4 text-gray-600">
                        {row.adminRemarks || "-"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="p-6 text-center text-gray-500">
                      No hours found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-center gap-2 p-4">
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="rounded border border-gray-200 px-3 py-1 text-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              &lt;
            </button>

            <span className="rounded border border-red-200 bg-red-50 px-3 py-1 font-bold text-[#D90102]">
              {page}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="rounded border border-gray-200 px-3 py-1 text-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}