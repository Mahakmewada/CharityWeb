"use client";

import Button from "@/src/components/common/Button";
import { useRouter } from "next/navigation";
import React from "react";

interface DropOffProps {
  title?: string;
  description?: string;
  instructionTitle?: string;
  addressTitle?: string;
  addressLine1?: string;
  addressLine2?: string;
  hoursTitle?: string;
  hoursLine1?: string;
  hoursLine2?: string;
  wishListTitle?: string;
  wishList?: string[];
  phone?: string;
  mapQuery?: string;
}

const DropOffDonations = ({
  title = "Drop-Off Donations",
  description = "We appreciate your generous donations! Please drop off your items at our office during the donation hours listed below.",
  instructionTitle = "Donation Drop-Off Instructions",
  addressTitle = "Drop-Off Location:",
  addressLine1 = "V'Peters Initiative",
  addressLine2 = "123 Any Street, Anytown, WA 98001",
  hoursTitle = "Donation Hours:",
  hoursLine1 = "Monday to Friday: 9:00 am - 5:00 pm",
  hoursLine2 = "Saturdays: 9:00 am - 1:00 pm",
  wishListTitle = "Full Wish List",
  wishList = [
    "Bring items to our front desk",
    "Please ensure all items are in new or gently used condition.",
    "A donation receipt can be provided for your records.",
  ],
  phone = "(253) 555-1234",
  mapQuery = "123 Any Street, Anytown, WA 98001",
}: DropOffProps) => {
  const router = useRouter();

  // CMS se aane wale mapQuery ko encode kar rahe hain
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&output=embed`;

  return (
    <section className="bg-gray-50 py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4">
        {/* Header Section */}
        <div className="flex items-center gap-4">
          <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
          <p className="whitespace-nowrap text-center text-2xl font-semibold text-black md:text-2xl">
            {title}
          </p>
          <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
        </div>

        <p className="mx-auto mt-8 max-w-5xl text-center text-sm leading-7 text-black md:text-[18px]">
          {description}
        </p>

        {/* Main Card */}
        <div className="mt-10 rounded-lg bg-white p-5 shadow-[0_15px_40px_rgba(0,0,0,0.10)] md:p-8">
          <div className="flex items-start gap-4">
            <img
              src="/images/give1.svg"
              alt="Donation instructions"
              className="h-[40px] w-[40px] md:h-[54px] md:w-[54px]"
            />
            <h3 className="pt-1 text-lg font-semibold text-black md:text-lg">
              {instructionTitle}
            </h3>
          </div>

          <div className="mt-6 border-t border-[#E5E5E5] pt-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              {/* Left Column: Details */}
              <div className="space-y-8">
                {/* Location Detail */}
                <div className="flex items-start gap-4 md:gap-6">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#43A047] text-[11px] text-white">✓</div>
                  <div className="grid flex-1 grid-cols-1 gap-2 md:grid-cols-[160px_1fr]">
                    <p className="text-sm md:text-base font-semibold text-black">{addressTitle}</p>
                    <div className="text-sm md:text-base leading-7 text-[#6B6B6B]">
                      {addressLine1} <br /> {addressLine2}
                    </div>
                  </div>
                </div>

                {/* Hours Detail */}
                <div className="flex items-start gap-4 md:gap-6">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#43A047] text-[11px] text-white">✓</div>
                  <div className="grid flex-1 grid-cols-1 gap-2 md:grid-cols-[160px_1fr]">
                    <p className="text-sm md:text-base font-semibold text-black">{hoursTitle}</p>
                    <div className="text-sm md:text-base leading-7 text-[#6B6B6B]">
                      {hoursLine1} <br /> {hoursLine2}
                    </div>
                  </div>
                </div>

                {/* Wishlist Detail */}
                <div className="flex items-start gap-4 md:gap-6">
                  <div className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#43A047] text-[11px] text-white">✓</div>
                  <div className="flex-1">
                    <p className="text-sm md:text-base font-semibold text-black">{wishListTitle}</p>
                    <ul className="mt-4 list-disc space-y-3 pl-6 text-sm md:text-lg leading-8 text-black">
                      {wishList.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column: Map */}
              <div className="flex flex-col">
                <div className="overflow-hidden rounded-md border border-[#E5E5E5] bg-[#F8F8F8]">
                  <iframe
                    src={mapSrc}
                    width="100%"
                    height="237"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[230px] w-full md:h-[237px]"
                    title="Drop-off location map"
                  />
                </div>
                <p className="mt-4 text-base text-[#6C6C6C]">{addressLine2}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 inline-flex max-w-full items-start rounded bg-[#EAF4E8] px-4 py-3 text-sm text-[#6B6B6B]">
          <span className="mr-2">•</span>
          <span>
            Have questions? Call us at{" "}
            <span className="font-semibold text-[#4B4B4B]">{phone}</span> if you
            need assistance with your donation drop-off.
          </span>
        </div>

        {/* Back Button */}
        <div className="mt-12 flex justify-center">
          <Button onClick={() => router.push("/give")}>Back to Give Page</Button>
        </div>
      </div>
    </section>
  );
};

export default DropOffDonations;