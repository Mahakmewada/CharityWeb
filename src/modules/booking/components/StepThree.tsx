"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import useGetServices from "@/src/hooks/useGetServices";
import type { BookingAppointmentData } from "../types";

interface Props {
  next: () => void;
  back: () => void;
  appointmentData: BookingAppointmentData;
  setAppointmentData: React.Dispatch<React.SetStateAction<BookingAppointmentData>>;
  serviceIds: string[]; 
}

export default function StepThree({
  next,
  back,
  appointmentData,
  setAppointmentData,
  serviceIds,
}: Props) {
  const { data: allServices = [], isLoading } = useGetServices();

  // 1. Selected services ko filter karke memoize karna
  const selectedServices = useMemo(() => 
    allServices.filter((s: any) => serviceIds.includes(s._id)),
    [allServices, serviceIds]
  );

  const selectedDate = appointmentData.appointmentDate
    ? Number(appointmentData.appointmentDate.split("-")[2])
    : null;

  const handleDateSelect = (day: number) => {
    // Dynamic month/year integration yahan ho sakta hai, filhal 2026-03 logic hai
    const formattedDate = `2026-03-${String(day).padStart(2, "0")}`;
    setAppointmentData((prev) => ({
      ...prev,
      appointmentDate: formattedDate,
      appointmentTime: "", 
    }));
  };

  const handleTimeSelect = (time: string) => {
    setAppointmentData((prev) => ({ ...prev, appointmentTime: time }));
  };

  const formatTime = (time: string) => {
    if (!time) return "";
    const [hourStr, minute] = time.split(":");
    const hour = Number(hourStr);
    const suffix = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minute} ${suffix}`;
  };

  const getDayName = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { weekday: "long" }).toLowerCase();
  };

  const dayName = appointmentData.appointmentDate ? getDayName(appointmentData.appointmentDate) : null;
  
  // 2. Logic: Sabhi selected services ke beech common slots dhoondna
  const availableSlots = useMemo(() => {
    if (!dayName || selectedServices.length === 0) return [];

    // Check karein ki kya har service is din khuli hai
    const isEveryServiceOpen = selectedServices.every((s: any) => 
      s.availableHours?.[dayName]?.isOpen === true
    );

    if (!isEveryServiceOpen) return [];

    // Saari services ke slots ka collection
    const allServicesSlots = selectedServices.map((s: any) => 
      s.availableHours?.[dayName]?.slots || []
    );

    // Intersection: Sirf wo slots rakhein jo sab mein common hon
    return allServicesSlots.reduce((common, currentServiceSlots) => {
      return common.filter((slotA: any) =>
        currentServiceSlots.some((slotB: any) => slotB.start === slotA.start)
      );
    });
  }, [dayName, selectedServices]);

  return (
    <section className="bg-gray-50 py-4">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex items-center gap-4">
          <div className="flex-1 h-[1px] bg-[#D9D9D9]"></div>
          <h2 className="whitespace-nowrap text-xl md:text-2xl font-semibold">
            Step 3: Choose Date & Time
          </h2>
          <div className="flex-1 h-[1px] bg-[#D9D9D9]"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-10">
          {/* Calendar Section */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Image src="/images/step-2.svg" alt="calendar" width={40} height={40} />
              </div>
              <div>
                <p className="font-bold text-lg">Select Date</p>
                <p className="text-sm text-gray-500">
                  Checking {selectedServices.length} services...
                </p>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center">
              {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
                <span key={d} className="text-xs font-bold text-gray-400 mb-2">{d}</span>
              ))}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleDateSelect(day)}
                  className={`
                    aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all
                    ${selectedDate === day
                      ? "bg-red-600 text-white shadow-md scale-110"
                      : "hover:bg-red-50 text-gray-700"
                    }
                  `}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Slots Section */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h3 className="font-bold text-lg mb-4 flex items-center justify-between">
              Common Availability
              {appointmentData.appointmentDate && (
                <span className="text-xs font-normal text-gray-400">
                  {appointmentData.appointmentDate}
                </span>
              )}
            </h3>

            {isLoading ? (
              <div className="space-y-3">
                {[1,2,3,4].map(i => <div key={i} className="h-12 bg-gray-100 animate-pulse rounded-md" />)}
              </div>
            ) : !appointmentData.appointmentDate ? (
              <div className="text-center py-10">
                <p className="text-gray-400 italic text-sm">Select a date to find a time that works for all selected services.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {availableSlots.length > 0 ? (
                  availableSlots.map((slot: any, index: number) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleTimeSelect(slot.start)}
                      className={`
                        border p-3 rounded-xl text-center transition-all
                        ${appointmentData.appointmentTime === slot.start
                          ? "bg-red-600 text-white border-red-600 shadow-md"
                          : "border-gray-200 hover:border-red-300 hover:bg-red-50"
                        }
                      `}
                    >
                      <span className="block font-bold">{formatTime(slot.start)}</span>
                      <span className="text-[10px] opacity-70">Synced Slot</span>
                    </button>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-10">
                    <p className="text-red-500 text-sm font-medium">No common slots found for these services.</p>
                    <p className="text-gray-400 text-xs mt-1">Try another date.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        {(appointmentData.appointmentDate && appointmentData.appointmentTime) && (
          <div className="mt-8 bg-green-50 border border-green-200 p-4 rounded-xl flex items-center gap-3">
            <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm">✓</div>
            <p className="text-green-800 text-sm font-medium">
              Great! You selected <b>{appointmentData.appointmentDate}</b> at <b>{formatTime(appointmentData.appointmentTime)}</b>.
            </p>
          </div>
        )}

        <div className="flex justify-between mt-10">
          <button onClick={back} className="px-8 py-3 border rounded-lg font-medium hover:bg-gray-100 transition">
            Back
          </button>
          <button
            disabled={!appointmentData.appointmentTime}
            onClick={next}
            className={`
              px-12 py-3 rounded-lg text-white font-bold transition-all
              ${appointmentData.appointmentTime ? "bg-red-600 hover:bg-red-700 shadow-lg" : "bg-gray-300 cursor-not-allowed"}
            `}
          >
            Continue
          </button>
        </div>
      </div>
    </section>
  );
}