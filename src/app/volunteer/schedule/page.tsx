"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  Search,
  ChevronDown,
  ChevronRight,
  Filter,
} from "lucide-react";
import Availability from "./Availability";
import { useGetVolunteerShifts } from "@/src/hooks/useGetVolunteerShifts";
import { useGetBranding } from "@/src/hooks/branding.hooks";

type ShiftItem = {
  shiftId: any;
  _id: string;
  volunteerId: { name: string } | null;
  activity: string;
  shiftDate: string;
  startTime: string;
  endTime: string;
  duration: string;
  comments: string;
  status: string;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
};

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export default function Schedule() {
  
  const [showAvailability, setShowAvailability] = useState<boolean>(false);

  const [searchText, setSearchText] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [selectedActivity, setSelectedActivity] = useState("");
  const [page, setPage] = useState(1);

  const [calendarDate, setCalendarDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const storedUser =
    typeof window !== "undefined" ? localStorage.getItem("user") : null;
  const parsedUserData = storedUser ? JSON.parse(storedUser) : null;
  const volunteerId = parsedUserData?._id || parsedUserData?.id || "";
  const calculateDuration = (start: string, end: string) => {
    if (!start || !end) return "N/A";
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);
    const diff = (eh * 60 + em) - (sh * 60 + sm);
    const hrs = Math.floor(diff / 60);
    const mins = diff % 60;
    return `${hrs}h ${mins}m`;
  };
  const formatYMD = (date: Date) => {
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, "0");
    const day = `${date.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const calendarFrom = new Date(
    calendarDate.getFullYear(),
    calendarDate.getMonth(),
    1
  );
  const calendarTo = new Date(
    calendarDate.getFullYear(),
    calendarDate.getMonth() + 1,
    0
  );

  const {
    data: calendarData,
    isLoading: isCalendarLoading,
  } = useGetVolunteerShifts({
    volunteerId,
    page: 1,
    limit: 100,
    from: formatYMD(calendarFrom),
    to: formatYMD(calendarTo),
  });

  const {
    data: tableData,
    isLoading,
    isError,
  } = useGetVolunteerShifts({
    volunteerId,
    page,
    limit: 10,
    status: "Upcoming",
    search: searchValue,
    activity: selectedActivity,
  });

  const calendarShifts: ShiftItem[] = calendarData?.items || [];
  const shifts: ShiftItem[] = tableData?.items || [];
  const pagination = tableData?.pagination;

  const uniqueActivities = useMemo(() => {
    const activities = shifts.map((item) => item.activity).filter(Boolean);
    return [...new Set(activities)];
  }, [shifts]);

  const formatDate = (dateString: string) => {
    if (!dateString) return "--";

    const date = new Date(dateString);

    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getDateKey = (dateValue: string | Date) => {
    const date = new Date(dateValue);
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, "0");
    const day = `${date.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const calendarShiftMap = useMemo(() => {
    const map = new Map<string, ShiftItem[]>();

    calendarShifts.forEach((shift) => {
      const key = getDateKey(shift.shiftDate);
      if (!map.has(key)) {
        map.set(key, []);
      }
      map.get(key)?.push(shift);
    });

    return map;
  }, [calendarShifts]);

  const calendarRows = useMemo(() => {
    const year = calendarDate.getFullYear();
    const month = calendarDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const cells: {
      day: number;
      isCurrentMonth: boolean;
      fullDate: Date;
      hasShift: boolean;
    }[] = [];

    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      const day = prevMonthDays - i;
      const fullDate = new Date(year, month - 1, day);
      cells.push({
        day,
        isCurrentMonth: false,
        fullDate,
        hasShift: calendarShiftMap.has(getDateKey(fullDate)),
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const fullDate = new Date(year, month, day);
      cells.push({
        day,
        isCurrentMonth: true,
        fullDate,
        hasShift: calendarShiftMap.has(getDateKey(fullDate)),
      });
    }

    while (cells.length < 42) {
      const day = cells.length - (firstDayOfMonth + daysInMonth) + 1;
      const fullDate = new Date(year, month + 1, day);
      cells.push({
        day,
        isCurrentMonth: false,
        fullDate,
        hasShift: calendarShiftMap.has(getDateKey(fullDate)),
      });
    }

    const rows = [];
    for (let i = 0; i < cells.length; i += 7) {
      rows.push(cells.slice(i, i + 7));
    }

    return rows;
  }, [calendarDate, calendarShiftMap]);

  const handleSearch = () => {
    setPage(1);
    setSearchValue(searchText);
  };

  const handleActivityChange = (value: string) => {
    setSelectedActivity(value);
    setPage(1);
  };

  const handlePrevPage = () => {
    if ((pagination?.page || 1) > 1) {
      setPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (pagination && pagination.page < pagination.totalPages) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrevMonth = () => {
    const newDate = new Date(
      calendarDate.getFullYear(),
      calendarDate.getMonth() - 1,
      1
    );
    setCalendarDate(newDate);
    setSelectedDate(newDate);
  };

  const handleNextMonth = () => {
    const newDate = new Date(
      calendarDate.getFullYear(),
      calendarDate.getMonth() + 1,
      1
    );
    setCalendarDate(newDate);
    setSelectedDate(newDate);
  };

  const handleDateClick = (fullDate: Date, isCurrentMonth: boolean) => {
    if (!isCurrentMonth) return;
    setSelectedDate(fullDate);
  };

  const handleClearTableFilters = () => {
    setSearchText("");
    setSearchValue("");
    setSelectedActivity("");
    setPage(1);
  };

  const handleClearCalendarFilters = () => {
    const today = new Date();
    setCalendarDate(today);
    setSelectedDate(today);
  };

  const selectedHeaderLabel = `${monthNames[selectedDate.getMonth()]} ${selectedDate.getDate()}, ${selectedDate.getFullYear()}`;

  if (showAvailability) {
    return <Availability volunteerId={volunteerId} onCancel={() => setShowAvailability(false)} />;
  }

  return (
    <div className="w-full space-y-8 font-sans">
      <div className="rounded-[28px] border border-gray-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-6 px-2">
            <button
              onClick={handlePrevMonth}
              className="text-gray-400 transition-colors hover:text-black"
            >
              <ChevronLeft size={20} />
            </button>

            <h2 className="text-[17px] font-bold text-gray-800">
              {selectedHeaderLabel}
            </h2>

            <button
              onClick={handleNextMonth}
              className="text-gray-400 transition-colors hover:text-black"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => setShowAvailability(true)}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#0061AF] px-7 py-3 text-sm font-bold text-white shadow-sm transition-all active:scale-95"
            >
              Add Availability
            </button>


          </div>
        </div>

        <div className="rounded-[32px] border border-gray-100 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <button
                onClick={handlePrevMonth}
                className="border-r border-gray-100 px-3 text-gray-400 hover:bg-gray-50"
              >
                <ChevronLeft size={16} />
              </button>

              {["Month", "Week", "Day"].map((view, index) => (
                <button
                  key={view}
                  className={`px-8 py-3 text-[14px] font-bold transition-all ${view === "Month"
                      ? "bg-[#F5F0FF] text-[#7E22CE]"
                      : "bg-white text-gray-400 hover:text-gray-600"
                    } ${index !== 2 ? "border-r border-gray-100" : ""}`}
                >
                  {view}
                </button>
              ))}

              <button
                onClick={handleNextMonth}
                className="px-3 text-gray-400 hover:bg-gray-50"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="flex overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <button className="flex items-center gap-2 border-r border-gray-200 bg-[#F5F0FF] px-8 py-3 text-[14px] font-bold text-gray-600 hover:bg-[#ece4ff]">
                <Filter size={16} className="text-[#7E22CE]" />
                Filters
              </button>
              <button
                onClick={handleClearCalendarFilters}
                className="px-8 py-3 text-[14px] font-bold text-gray-500 hover:bg-gray-50"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="max-w-[760px]">
            <div className="mb-6 grid grid-cols-[90px_1fr]">
              <div className="flex items-center justify-center border-r border-gray-100">
                <ChevronLeft size={16} className="text-gray-300" />
              </div>

              <div className="grid grid-cols-7 text-center">
                {weekDays.map((day) => (
                  <div
                    key={day}
                    className="text-[14px] font-bold text-gray-700"
                  >
                    {day}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {calendarRows.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className="grid grid-cols-[90px_1fr] items-center"
                >
                  <div className="text-center text-[11px] font-bold leading-tight text-gray-400">
                    {monthNames[calendarDate.getMonth()]} <br />
                    {calendarDate.getFullYear()}
                  </div>

                  <div className="grid grid-cols-7 text-center">
                    {row.map((cell, index) => {
                      const isSelected =
                        getDateKey(cell.fullDate) ===
                        getDateKey(selectedDate);

                      return (
                        <div
                          key={index}
                          className="flex justify-center items-center py-2"
                        >
                          <button
                            onClick={() =>
                              handleDateClick(
                                cell.fullDate,
                                cell.isCurrentMonth
                              )
                            }
                            className={`relative flex h-11 w-11 items-center justify-center rounded-full text-[14px] font-bold transition-all ${!cell.isCurrentMonth
                                ? "text-gray-200"
                                : "text-gray-800 hover:bg-gray-100"
                              } ${isSelected ? "bg-[#D32F2F] text-white shadow-lg" : ""}`}
                          >
                            {cell.day < 10 ? `0${cell.day}` : cell.day}

                            {cell.hasShift && !isSelected && (
                              <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#D32F2F]" />
                            )}

                            {cell.hasShift && isSelected && (
                              <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full border border-white bg-green-500" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {isCalendarLoading && (
              <p className="mt-6 text-center text-sm text-gray-500">
                Loading calendar shifts...
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl">
        <div className="flex flex-col gap-4 p-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Upcoming shifts</h2>

          {/* <div className="flex h-12 overflow-hidden rounded-lg border border-gray-400">
            <button className="cursor-pointer px-7 text-sm text-gray-700 hover:bg-gray-50">
              View
            </button>
            <button className="cursor-pointer border-l border-gray-100 bg-[#F6E9F2] px-7 text-sm font-semibold text-gray-700">
              Activity
            </button>
          </div> */}
        </div>

        <div className="flex flex-col gap-4 px-6 pb-6 lg:flex-row">
          <div className="relative w-full lg:w-1/4">
            <select
              value={selectedActivity}
              onChange={(e) => handleActivityChange(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-400 bg-white px-4 py-2.5 text-md text-gray-600 outline-none"
            >
              <option value="">All Activities</option>
              {uniqueActivities.map((activity) => (
                <option key={activity} value={activity}>
                  {activity}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            />
          </div>

          <div className="flex flex-1 text-gray-700">
            <input
              type="text"
              placeholder="Search by activity or comments..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch();
                }
              }}
              className="flex-1 rounded-l-lg border border-gray-400 px-4 py-2.5 text-md outline-none"
            />
            <button
              onClick={handleSearch}
              className="flex items-center gap-2 rounded-r-lg border border-l-0 border-gray-400 px-6 text-md font-semibold text-gray-600 hover:bg-gray-50"
            >
              <Search size={16} />
              Search
            </button>
          </div>

          <button
            onClick={handleClearTableFilters}
            className="rounded-lg border border-gray-300 px-6 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            Clear
          </button>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-[#F7EEFA] text-md font-semibold text-gray-800">
              <tr>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Volunteer Name</th>
                <th className="px-6 py-4">Activity</th>
                <th className="px-6 py-4">Shift</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Comments</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="text-md text-gray-700">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                    Loading shifts...
                  </td>
                </tr>
              ) : isError ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-red-500">
                    Failed to load shifts
                  </td>
                </tr>
              ) : shifts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                    No shifts found
                  </td>
                </tr>
              ) : (
                shifts.map((shift) => (
                  <tr
                    key={shift._id}
                    className="border-t bg-[#FFF5F6] hover:bg-gray-50"
                  >
                    <td className="px-6 py-5">{formatDate(shift.shiftDate)}</td>
                    <td className="px-6 py-5">{shift?.volunteerId?.name || "--"}</td>
                    <td className="px-6 py-5">{shift.activity || "--"}</td>
                    <td className="px-6 py-5">{shift.shiftId
                      ? `${shift.shiftId.startTime} - ${shift.shiftId.endTime}`
                      : "N/A"}</td>
                    <td className="px-6 py-5">{shift.shiftId
                      ? calculateDuration(
                        shift.shiftId.startTime,
                        shift.shiftId.endTime
                      )
                      : "N/A"}</td>
                    <td className="max-w-xs truncate px-6 py-5 italic text-gray-400">
                      {shift.comments || "--"}
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-flex rounded bg-[#D90102] px-4 py-1.5 text-sm font-bold text-white">
                        {shift.status || "--"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {pagination && pagination.totalPages > 0 && (
          <div className="flex flex-col gap-4 border-t border-gray-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-gray-600">
              Page {pagination.page} of {pagination.totalPages} | Total{" "}
              {pagination.total}
            </p>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrevPage}
                disabled={pagination.page <= 1 || isLoading}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Prev
              </button>

              <button
                onClick={handleNextPage}
                disabled={pagination.page >= pagination.totalPages || isLoading}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}