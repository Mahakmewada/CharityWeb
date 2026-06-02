"use client";

import React from "react";
import Image from "next/image";
import { useGetContactInfo } from "@/src/hooks/contact-info.hooks";

const socialIconsMap: Record<string, string> = {
  facebook: "/icons/fb.png",
  twitter: "/icons/twitter.png",
  youtube: "/icons/yt.png",
  linkedin: "/icons/ln.png",
  instagram: "/icons/instagram.png",
};

const formatDayLabel = (day: string) => {
  return day.charAt(0).toUpperCase() + day.slice(1);
};

const ContactSection: React.FC = () => {
  const { data, isLoading } = useGetContactInfo();
  const hoursEntries = data?.hours ? Object.entries(data.hours) : [];
  const socialEntries = data?.socialLinks ? Object.entries(data.socialLinks) : [];

  if (isLoading) {
    return (
      <div className="w-full rounded-[24px] border border-gray-50 bg-white p-8 font-canela shadow-sm">
        <div className="flex min-h-[300px] items-center justify-center">
          <p className="text-base font-medium text-gray-500">
            Loading contact information...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-[24px] border border-gray-50 bg-white p-8 font-canela shadow-sm">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col">
          <div className="mb-6">
            <h2 className="mb-6 text-2xl font-bold text-[#010101]">
              {data?.heading || "Contact Information"}
            </h2>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-[#010101]">
                <Image
                  src="/icons/phone.png"
                  width={18}
                  height={17}
                  className="h-5 w-5 object-contain"
                  alt="phone"
                />
                <span className="text-[16px] font-medium">
                  {data?.phoneNumber || "N/A"}
                </span>
              </div>

              <div className="flex items-center gap-3 text-[#010101]">
                <Image
                  src="/icons/email.png"
                  width={18}
                  height={14}
                  className="h-5 w-5 object-contain"
                  alt="email"
                />
                <span className="text-[15px] font-medium">
                  {data?.emailAddress || "N/A"}
                </span>
              </div>

              <div className="flex items-center gap-3 text-[#010101]">
                <Image
                  src="/icons/locations.png"
                  width={17}
                  height={19}
                  className="h-5 w-5 object-contain"
                  alt="location"
                />
                <span className="text-[16px] font-medium">
                  {data?.address || "N/A"}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              {socialEntries.length > 0 ? (
                socialEntries.map(([platform, url]) => {
                  const icon = socialIconsMap[platform.toLowerCase()] || "/icons/fb.png";

                  return (
                    <a
                      key={platform}
                      href={String(url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-transform duration-200 hover:scale-105"
                    >
                      <Image
                        src={icon}
                        width={23}
                        height={23}
                        className="h-6 w-6 cursor-pointer object-contain"
                        alt={platform}
                      />
                    </a>
                  );
                })
              ) : (
                <p className="text-sm font-medium text-gray-400">
                  No social links available
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <div className="mb-4 flex items-center gap-2">
              <Image
                src="/icons/loghours.png"
                width={26}
                height={25}
                className="h-6 w-6 object-contain invert"
                alt="hours-icon"
              />
              <h3 className="text-2xl font-bold text-[#010101]">Hours</h3>
            </div>

            {hoursEntries.length > 0 ? (
              <div className="grid grid-cols-[150px_1fr] gap-y-2 text-[16px]">
                {hoursEntries.map(([day, value]) => (
                  <React.Fragment key={day}>
                    <span className="font-bold text-[#010101] capitalize">
                      {formatDayLabel(day)}
                    </span>
                    <span className="text-right font-medium text-gray-500 lg:text-left">
                      {String(value) || "Closed"}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            ) : (
              <p className="text-sm font-medium text-gray-400">
                No hours available
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="h-[260px] overflow-hidden rounded-[24px] border border-gray-50 shadow-sm">
            <Image
              src="/icons/img.jpg"
              alt="Volunteers"
              width={517}
              height={248}
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h2 className="mb-3 text-2xl font-semibold text-[#010101]">
              Calendar
            </h2>

            {/* <div className="rounded-[20px] border border-gray-100 bg-[#F8F9FA] p-5">
              <h3 className="mb-1 text-[17px] font-bold text-[#010101]">
                Tutoring Session
              </h3>

              <p className="mb-3 text-[14px] font-medium italic text-gray-400">
                Thursday, April 11
              </p>

              <div className="flex items-center justify-between">
                <span className="text-[14px] font-bold text-[#010101]">
                  4:00 - 5:30 PM
                </span>

                <button className="flex items-center gap-1 text-[12px] font-bold text-[#D90102] hover:underline">
                  View Full Schedule <span className="text-[10px]">&gt;</span>
                </button>
              </div>
            </div> */}
          </div>

          {(data?.description || data?.faqPageLink) && (
            <div className="rounded-[20px] border border-gray-100 bg-[#F8F9FA] p-5">
              {data?.description && (
                <p className="text-[15px] font-medium text-gray-600">
                  {data.description}
                </p>
              )}

              {data?.faqPageLink && (
                <a
                  href={data.faqPageLink}
                  className="mt-3 inline-flex items-center gap-1 text-[14px] font-bold text-[#D90102] hover:underline"
                >
                  Visit FAQ <span className="text-[10px]">&gt;</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactSection;