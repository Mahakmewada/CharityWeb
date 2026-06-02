"use client";

import { RxCrossCircled } from "react-icons/rx";
import { PiPhoneCallLight } from "react-icons/pi";
import { HiOutlineMail } from "react-icons/hi";

type ChangeProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Change({ isOpen, onClose }: ChangeProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-[500px] overflow-hidden rounded-2xl bg-white shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-[#F7EEFA] px-6 py-4">
          <h2 className="text-xl font-bold text-gray-800">
            Name Change Request
          </h2>

          <button
            onClick={onClose}
            className="cursor-pointer text-gray-500 transition-colors hover:text-black"
          >
            <RxCrossCircled size={28} className="text-gray-800" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="mb-8 text-md font-bold leading-snug text-gray-800">
            To update your name in the system, please contact HR or the Volunteer
            Coordinator. This helps ensure your volunteer records remain accurate.
          </p>

          <div className="space-y-6 border-t border-gray-300 pt-6">
            
            {/* Phone */}
            <div className="flex items-center gap-4 text-gray-900">
              <PiPhoneCallLight className="text-2xl" />
              <span className="text-md font-semibold">(253) 555-1234</span>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4 text-gray-900">
              <HiOutlineMail className="text-2xl text-gray-700" />
              <span className="text-md font-semibold">
                info@vpetersinitiative.org
              </span>
            </div>
          </div>

          {/* Button */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={onClose}
              className="cursor-pointer rounded-xl bg-[#D90102] px-10 py-3 text-lg font-bold text-white shadow-md transition-all hover:bg-red-700 active:scale-95"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}