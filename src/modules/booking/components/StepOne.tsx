'use client';

import Image from "next/image";
import { CheckCircle, ChevronRight } from "lucide-react";
import useGetServices from "@/src/hooks/useGetServices";

interface Props {
  // Ab ye array expect karega
  next: (serviceIds: string[]) => void;
  selectedServiceIds: string[];
  setSelectedServiceIds: React.Dispatch<React.SetStateAction<string[]>>;
}

export default function StepOne({
  next,
  selectedServiceIds,
  setSelectedServiceIds,
}: Props) {
  const { data: servicesData = [], isLoading, isError } = useGetServices();

  const iconList = [
    "/images/step1-1.png",
    "/images/step1-2.png",
    "/images/step1-3.png",
    "/images/step1-4.png",
    "/images/step1-5.svg",
    "/images/step1-6.svg",
    "/images/step1-7.svg",
    "/images/step1-8.svg",
  ];

  // Logic to handle multiple selection (Toggle)
  const handleServiceSelect = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id)
        ? prev.filter((serviceId) => serviceId !== id) // Remove if already selected
        : [...prev, id] // Add if not selected
    );
  };

  if (isLoading) {
    return (
      <div className="bg-[gray-50] py-10">
        <p className="text-center text-gray-500">Loading services...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-[gray-50] py-10">
        <p className="text-center text-red-500">Failed to load services.</p>
      </div>
    );
  }

  return (
    <div className="bg-[gray-50]">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="mb-10">
          <div className="flex items-center gap-4">
            <div className="flex-1 h-[1px] bg-[#D9D9D9]"></div>
            <h2 className="whitespace-nowrap text-xl md:text-2xl font-semibold">
              Step 1: Choose Services
            </h2>
            <div className="flex-1 h-[1px] bg-[#D9D9D9]"></div>
          </div>

          <div className="flex justify-start mt-4">
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <Image src="/images/checkicon.png" alt="icon" width={18} height={18} />
              <p className="text-sm md:text-lg">
                You can select <b>multiple services</b> for your appointment.
              </p>
            </div>
          </div>
        </div>

        {/* Grid for Services */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {servicesData.map((service: any, index: number) => {
            const isSelected = selectedServiceIds.includes(service._id);
            return (
              <div
                key={service._id || index}
                onClick={() => handleServiceSelect(service._id)}
                className={`
                  relative cursor-pointer rounded-xl p-4 bg-white
                  shadow-sm transition-all duration-300
                  hover:shadow-lg border
                  ${isSelected ? "border-red-600 ring-2 ring-red-200" : "border-gray-200"}
                `}
              >
                <div className="flex gap-4 pr-6">
                <div>
                  <div className="flex items-start gap-2">
                  <Image
                    src={iconList[index % iconList.length] || "/images/step1-1.png"}
                    alt={service.name}
                    width={32}
                    height={32}
                    className="shrink-0 mt-1"
                  />

                    <p className="text-base md:text-lg font-bold leading-snug">
                      {service.name}
                    </p>
                  </div>

                  <p className="ms-9 text-sm md:text-base text-gray-600 mt-1">
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                {/* Visual indicator for selection */}
                {isSelected && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle size={20} className="text-red-600" />
                  </div>
                )}
                
                <ChevronRight size={20} className="absolute bottom-4 right-4 text-gray-400" />
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-green-100 text-green-800 flex items-start gap-2 text-sm p-3 rounded-md">
          <CheckCircle size={16} className="text-green-600 shrink-0 mt-[2px]" />
          <span>Select all the services you need help with today.</span>
        </div>

        <div className="flex justify-center mt-10">
          <button
            disabled={selectedServiceIds.length === 0}
            onClick={() => next(selectedServiceIds)}
            className={`
              px-12 py-3 rounded-md text-white font-medium
              transition-all duration-300
              ${selectedServiceIds.length > 0 ? "bg-red-600 hover:bg-red-700" : "bg-gray-300 cursor-not-allowed"}
            `}
          >
            Continue with {selectedServiceIds.length} Service{selectedServiceIds.length > 1 ? 's' : ''}
          </button>
        </div>
      </div>
    </div>
  );
}