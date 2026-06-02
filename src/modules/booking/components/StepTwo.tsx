'use client';

import Image from "next/image";
import { ChevronRight, Clock, MapPin } from "lucide-react";
import Button from "@/src/components/common/Button";
import useGetServices from "@/src/hooks/useGetServices"; // Sab data ek baar mein fetch karne ke liye
import { getImageUrl } from "@/src/lib/utils/getImageUrl";

interface Props {
  next: () => void;
  back: () => void;
  serviceIds: string[]; // Changed from serviceId (string) to serviceIds (array)
}

export default function StepTwo({ next, back, serviceIds }: Props) {
  const { data: allServices = [], isLoading, isError } = useGetServices();

  // Filter only the selected services from the full list
  const selectedServices = allServices.filter((s: any) => serviceIds.includes(s._id));

  // Loading & Error States
  if (isLoading) return <div className="py-10 text-center">Loading requirements...</div>;
  if (isError) return <div className="py-10 text-center text-red-500">Error loading services.</div>;

  if (serviceIds.length === 0) {
    return (
      <section className="bg-gray-50 py-10">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-red-500">No services selected.</p>
          <button onClick={back} className="mt-4 px-6 py-2 border rounded-md">Go Back</button>
        </div>
      </section>
    );
  }

  // Calculate totals
  const totalDuration = selectedServices.reduce((acc: number, s: any) => acc + (s.durationMinutes || 0), 0);
  const totalFees = selectedServices.reduce((acc: number, s: any) => {
    const serviceFee = s.fees?.reduce((sum: number, f: any) => sum + Number(f.amount || 0), 0) || 0;
    return acc + serviceFee;
  }, 0);

  return (
    <section className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="mb-10">
          <div className="flex items-center gap-4">
            <div className="flex-1 h-[1px] bg-[#D9D9D9]" />
            <h2 className="whitespace-nowrap text-2xl font-semibold">Step 2: Requirements Summary</h2>
            <div className="flex-1 h-[1px] bg-[#D9D9D9]" />
          </div>
          <p className="text-center text-gray-600 mt-4">
            Review requirements for all <b>{selectedServices.length}</b> selected services.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column: List of Services & Checklists */}
          <div className="lg:col-span-2 space-y-6">
            {selectedServices.map((service: any) => (
              <div key={service._id} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-red-50 rounded-lg">
                    <Image src="/images/step-2.svg" alt="icon" width={30} height={30} />
                  </div>
                  <h3 className="font-bold text-lg">{service.name}</h3>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">What to bring:</p>
                  {service.checklist?.map((item: any) => (
                    <div key={item._id} className="flex gap-3 items-start">
                      <Image src="/images/checkicon.svg" alt="check" width={16} height={16} className="mt-1" />
                      <p className="text-gray-700 text-sm">
                        <span className="font-bold">{item.title}:</span> {item.details}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Sticky Summary Box */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 border-t-4 border-red-600 sticky top-6">
              <h3 className="font-bold text-xl mb-4">Booking Summary</h3>
              
              <div className="space-y-4 border-b pb-4 mb-4">
                <div className="flex items-center gap-3 text-gray-700">
                  <Clock size={18} className="text-red-600" />
                  <span>Total Time: <b>{totalDuration} mins</b></span>
                </div>
                <div className="flex items-start gap-3 text-gray-700">
                  <MapPin size={18} className="text-red-600 shrink-0 mt-1" />
                  <span className="text-sm">{selectedServices[0]?.locations}</span>
                </div>
              </div>

              <div className="mb-6">
                <p className="font-bold mb-2">Estimated Fees:</p>
                <div className="space-y-1">
                 {selectedServices.map((s: any) => {
  // Har service ki total fees calculate karein (agar multiple fee items hain)
  const serviceTotal = s.fees?.reduce((acc: number, fee: any) => acc + (Number(fee.amount) || 0), 0) || 0;

  return (
    <div key={s._id} className="flex justify-between text-sm text-gray-600">
      <span>{s.name}</span>
      <span className="font-medium">${serviceTotal.toFixed(2)}</span>
    </div>
  );
})}
                  <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2 text-black">
                    <span>Total</span>
                    <span>${totalFees}</span>
                  </div>
                </div>
              </div>

              <Button onClick={next} className="w-full">Select Date & Time</Button>
              <button onClick={back} className="w-full mt-3 text-sm text-gray-500 hover:underline">
                Change Services
              </button>
            </div>
          </div>
        </div>

        {/* Stepper Navigation Labels */}
        <div className="mt-12 flex flex-wrap gap-4 justify-center opacity-50 text-sm">
           <span className="flex items-center gap-1">Step 1 <ChevronRight size={12}/></span>
           <span className="flex items-center gap-1 font-bold text-black opacity-100">Step 2 <ChevronRight size={12}/></span>
           <span className="flex items-center gap-1">Step 3 <ChevronRight size={12}/></span>
           <span className="flex items-center gap-1">Step 4 <ChevronRight size={12}/></span>
           <span className="flex items-center gap-1">Step 5</span>
        </div>
      </div>
    </section>
  );
}