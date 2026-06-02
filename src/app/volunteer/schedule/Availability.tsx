"use client";

import { useEffect, useState } from "react";
import {
  ChevronDown,
  CalendarDays,
  Check,
  Circle,
} from "lucide-react";
import DatePicker from "react-datepicker";
// @ts-ignore: importing side-effect CSS from react-datepicker
import "react-datepicker/dist/react-datepicker.css";

import {
  useAvailability, // ✅ combined get + create/update
} from "@/src/hooks/useCreateAvailability";

import { useGetBranding } from "@/src/hooks/branding.hooks";
import { useGetAllShifts } from "@/src/hooks/useGetVolunteerShifts";

const DAYS_OF_WEEK = [
  { label: "Sun", key: "sun" },
  { label: "Mon", key: "mon" },
  { label: "Tue", key: "tue" },
  { label: "Wed", key: "wed" },
  { label: "Thu", key: "thu" },
  { label: "Fri", key: "fri" },
  { label: "Sat", key: "sat" },
];

type AvailabilityProps = {
  onCancel: () => void;
  volunteerId: string;
};

export default function Availability({ onCancel, volunteerId }: AvailabilityProps) {
 const { data } = useGetBranding();

  /* -------------------- SHIFTS -------------------- */
  const { data: shiftSlotsData, isLoading: isSlotsLoading } =
    useGetAllShifts({ page: 1, limit: 50 });

  const shiftSlots = shiftSlotsData || [];

  /* -------------------- AVAILABILITY (GET + MUTATION) -------------------- */
  const {
    data: availabilityData,
    createAvailability,
    isSubmitting,
  } = useAvailability({
    volunteerId,
    page: 1,
    limit: 1,
  });

  const existingAvailability = availabilityData?.items?.[0];

  /* -------------------- STATES -------------------- */
  const [grid, setGrid] = useState<number[][]>([]);
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [repeat, setRepeat] = useState("Weekly");

  /* -------------------- INIT GRID -------------------- */
  useEffect(() => {
    if (shiftSlots.length) {
      setGrid(shiftSlots.map(() => Array(7).fill(0)));
    }
  }, [shiftSlots]);

  /* -------------------- PREFILL (EDIT MODE) -------------------- */
  useEffect(() => {
    if (!existingAvailability || !shiftSlots.length) return;

    // set repeat + date
    setRepeat(existingAvailability.repeat || "Weekly");

    if (existingAvailability.repeatUntil) {
      setStartDate(new Date(existingAvailability.repeatUntil));
    }

    // map slots -> grid
    if (existingAvailability.slots?.length) {
      const newGrid = shiftSlots.map(() => Array(7).fill(0));

      existingAvailability.slots.forEach((slot: any) => {
        const rowIndex = shiftSlots.findIndex(
          (s: any) => s._id === slot.shiftId?._id
        );

        if (rowIndex !== -1) {
          slot.days.forEach((day: string) => {
            const colIndex = DAYS_OF_WEEK.findIndex(
              (d) => d.key === day
            );
            if (colIndex !== -1) {
              newGrid[rowIndex][colIndex] = 1;
            }
          });
        }
      });

      setGrid(newGrid);
    }

    // fallback old API (days object)
    else if (existingAvailability.days) {
      const newGrid = shiftSlots.map(() => Array(7).fill(0));

      DAYS_OF_WEEK.forEach((day, colIndex) => {
        if (existingAvailability.days[day.key]) {
          newGrid.forEach((row: number[]) => {
            row[colIndex] = 1;
          });
        }
      });

      setGrid(newGrid);
    }
  }, [existingAvailability, shiftSlots]);

  /* -------------------- TOGGLE -------------------- */
  const toggleCell = (rowIndex: number, colIndex: number) => {
    const newGrid = [...grid];
    newGrid[rowIndex][colIndex] =
      newGrid[rowIndex][colIndex] === 1 ? 0 : 1;
    setGrid(newGrid);
  };

  /* -------------------- SUBMIT (CREATE / UPDATE AUTO) -------------------- */
  const handleSubmit = () => {
    const slots = shiftSlots
      .map((slot: any, rowIndex: number) => {
        const days: string[] = [];

        DAYS_OF_WEEK.forEach((day, colIndex) => {
          if (grid[rowIndex]?.[colIndex] === 1) {
            days.push(day.key);
          }
        });

        if (days.length > 0) {
          return {
            shiftId: slot._id,
            days,
          };
        }

        return null;
      })
      .filter(Boolean);

    const payload = {
      volunteerId,
      slots,
      repeat,
      repeatUntil: startDate
        ? startDate.toISOString().split("T")[0]
        : "",
      notes: "Available mostly mornings",
      createdBy: volunteerId,
    };

    createAvailability(payload, {
      onSuccess: () => onCancel(),
    });
  };

  /* -------------------- UI -------------------- */
  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-[#333]">
      <div className="mb-10 rounded-xl border bg-white p-8 shadow-xl">

        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full min-w-[800px]">
            <thead className="bg-[#F7EEFA]">
              <tr>
                <th className="px-4 py-4 text-left font-bold">
                  Time Slot
                </th>
                {DAYS_OF_WEEK.map((day) => (
                  <th key={day.key} className="text-center font-bold">
                    {day.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {isSlotsLoading ? (
                <tr>
                  <td colSpan={8} className="text-center py-6">
                    Loading slots...
                  </td>
                </tr>
              ) : (
                shiftSlots.map((slot: any, rowIndex: number) => (
                  <tr key={slot._id} className="border-t bg-[#FFF5F6]">
                    <td className="px-4 py-4 font-semibold">
                      {slot.label ||
                        `${slot.startTime} - ${slot.endTime}`}
                    </td>

                    {grid[rowIndex]?.map((val, colIndex) => (
                      <td key={colIndex} className="text-center">
                        <button
                          onClick={() =>
                            toggleCell(rowIndex, colIndex)
                          }
                        >
                          {val === 1 ? (
                            <div className="h-6 w-6 bg-green-700 rounded-full flex items-center justify-center">
                              <Check className="text-white w-3 h-3" />
                            </div>
                          ) : (
                            <Circle className="text-gray-400" />
                          )}
                        </button>
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Info */}
      <p className='mt-3 text-base text-[#6C6C6C]'> Select the days and times when you are available to volunteer. This schedule will be visible to administrations for planning activities and shifts.{" "} <a href={data?.learnMoreUrl || "#"} target="_blank" rel="noopener noreferrer" className="text-[#0160BC] cursor-pointer hover:underline" > Learn More... </a> </p>

        {/* Repeat */}
        <label className="text-md font-bold text-gray-800">Repeat Until</label>
        <div className="flex flex-col gap-4 sm:flex-row"></div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex h-11 w-44 items-center rounded-lg border border-gray-400 bg-white px-4">
            <select
              value={repeat}
              onChange={(e) => setRepeat(e.target.value)}
              className="w-full appearance-none bg-white text-md outline-none cursor-pointer"
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
              <option value="Monthly">Monthly</option>
            </select>
            <ChevronDown size={18} className="absolute right-3 text-gray-500 pointer-events-none" />
          </div>

          <div className="relative flex h-11 w-44 items-center rounded-lg border border-gray-400 bg-white px-4">
            <DatePicker
              selected={startDate}
              onChange={(date: Date | null) => setStartDate(date)}
              dateFormat="MMM d, yyyy"
              className="w-full cursor-pointer text-md outline-none"
            />
            <CalendarDays size={18} className="ml-2 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-6">
        <button onClick={onCancel} className="w-48 rounded-lg border border-red-300 py-3 text-md font-bold text-[#D91B1B] hover:bg-red-50">
          Cancel
        </button>

        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-48 rounded-lg bg-[#D90102] py-3 text-md font-bold text-white shadow-md hover:bg-red-700"
        >
          {isSubmitting ? "Saving..." : "Save Availability"}
        </button>
      </div>
    </div>
  );
}