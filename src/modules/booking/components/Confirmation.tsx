'use client';

import React, { useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import useGetServices from "@/src/hooks/useGetServices";
import { getImageUrl } from "@/src/lib/utils/getImageUrl";
import { useGetFooterData } from "@/src/hooks/footer.hooks";
import type { BookingAppointmentData } from "../types";

interface Props {
  serviceIds: string[];
  appointmentData: BookingAppointmentData;
  resetForm: () => void;
}

export default function Confirmation({
  serviceIds,
  appointmentData,
  resetForm,
}: Props) {
  const router = useRouter();
  const { data: allServices = [], isLoading } = useGetServices();
  const { data } = useGetFooterData();
  // 1. Memory optimization: Services filter logic
  const selectedServices = useMemo(() => {
    if (!allServices || !Array.isArray(allServices)) return [];
    return allServices.filter((s: any) => serviceIds.includes(s._id));
  }, [allServices, serviceIds]);

  // 2. Date Formatting with Fallback
  const formattedDate = useMemo(() => {
    if (!appointmentData.appointmentDate) return "Date not set";
    try {
      return new Date(appointmentData.appointmentDate).toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch (e) {
      return appointmentData.appointmentDate;
    }
  }, [appointmentData.appointmentDate]);

  const handleBackHome = () => {
    resetForm();
    router.push("/");
  };

  return (
    <section className="min-h-screen bg-white flex items-center justify-center p-4 md:p-8">
      <div className="max-w-5xl w-full rounded-3xl bg-[#F9FAFB] border border-gray-100 p-6 md:p-12 shadow-sm">

        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="mb-6 relative">
            <div className="absolute inset-0 bg-green-100 rounded-full scale-150 blur-xl opacity-50 animate-pulse"></div>
            <Image
              src="/images/confirm.svg"
              alt="Confirmed"
              width={100}
              height={100}
              className="relative w-20 h-20 md:w-28 md:h-28"
            />
          </div>

          <div className="flex items-center gap-4 w-full max-w-md mb-4">
            <div className="h-[1px] flex-1 bg-gray-200"></div>
            <h2 className="text-2xl md:text-3xl font-black text-gray-900">
              Booking Confirmed!
            </h2>
            <div className="h-[1px] flex-1 bg-gray-200"></div>
          </div>

          <p className="text-gray-600 md:text-lg max-w-lg">
            Thank you, <span className="font-bold text-gray-900">{appointmentData.name || 'Guest'}</span>.
            We&apos;ve reserved your spot for:
            <br />
            <span className="inline-block mt-2 px-4 py-1 bg-white border rounded-full font-bold text-primary shadow-sm">
              {formattedDate} @ {appointmentData.appointmentTime}
            </span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Services List */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Your Selected Services</h3>

            {isLoading ? (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div key={i} className="h-32 bg-gray-200 animate-pulse rounded-2xl" />
                ))}
              </div>
            ) : selectedServices.length > 0 ? (
              selectedServices.map((service: any) => (
                <div key={service._id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex gap-5 items-start">
                    <div className="h-16 w-16 relative flex-shrink-0">
                      <Image
                        src={getImageUrl(service?.image) || "/images/step2-2.svg"}
                        alt={service.name}
                        fill
                        className="rounded-xl object-cover border border-gray-50"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-900">{service.name}</h4>
                      <p className="text-sm text-gray-500 line-clamp-1">{service.subtitle || "Professional Consultation"}</p>

                      <div className="mt-4 flex flex-wrap gap-4 items-center">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                          <span className="text-xs font-bold text-gray-600 uppercase tracking-tight">
                            Location: {service.locations || "Main Office"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Checklist Section */}
                  {service.checklist && service.checklist.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-dashed border-gray-100">
                      <p className="text-[10px] font-black text-red-600 uppercase mb-2 tracking-widest italic">Preparation Checklist</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.checklist.map((item: any, i: number) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-gray-600 bg-red-50/50 p-2 rounded-lg border border-red-100/50">
                            <span className="text-red-500">●</span>
                            {item.title}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="p-10 text-center border-2 border-dashed rounded-2xl text-gray-400">
                Service details could not be loaded.
              </div>
            )}
          </div>

          {/* Support Sidebar */}
          <div className="space-y-6">
            <div className="bg-[#ffffff] rounded-3xl p-8 text-dark shadow-xl shadow-purple-200">
              <h3 className="text-xl font-bold mb-4">Need to change?</h3>
              <p className="text-dark-100 text-sm leading-relaxed mb-8">
                Life happens. If you need to reschedule or cancel, please reach out at least 24 hours in advance.
              </p>

              <div className="space-y-5">
                <a href="tel:2535551234" className="flex items-center gap-4 group">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/images/Phone.png"
                      alt="Phone"
                      width={18}
                      height={18}
                      className="w-[15px] h-[15px] md:w-[18px] md:h-[18px]"
                    />
                  </div>

                  <div>
                    <p className="text-[10px] text-black-300 uppercase font-bold">Call Us</p>
                    <p className="font-bold">{data?.contactDetails?.phoneNumber}</p>
                  </div>
                </a>

                <a href="mailto:info@veteransinitiative.org" className="flex items-center gap-4 group">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/images/mail.png"
                      alt="Mail"
                      width={18}
                      height={18}
                      className="w-[15px] h-[15px] md:w-[18px] md:h-[18px]"
                    />
                  </div>
                  <div>
                    <p className="text-[10px] text-black-300 uppercase font-bold">Email Us</p>
                    <p className="font-bold text-sm break-all">{data?.contactDetails?.emailAddress}</p>
                  </div>
                </a>
              </div>
            </div>

            {/* <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center">
              <p className="text-xs text-gray-400 font-medium italic">
                A copy of this confirmation has been sent to your inbox at:
                <br />
                <span className="text-gray-900 not-italic font-bold">{appointmentData.email}</span>
              </p>
            </div> */}
          </div>
        </div>

        <p className="text-gray-500 text-sm md:text-base mt-10 sm:text-center">
          We'll see you soon! A confirmation email has been sent to you.
          Please arrive 10 minutes early with required documents.
          </p>

        <div className="flex justify-center mt-8">
          <button
            onClick={handleBackHome}
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-medium transition"
          >
            Back to Home
          </button>
        </div>
      </div>
    </section>
  );
}