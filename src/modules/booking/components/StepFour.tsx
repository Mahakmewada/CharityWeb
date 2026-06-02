'use client';

import { useMemo, useState } from "react";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import useGetServices from "@/src/hooks/useGetServices"; // Updated hook to fetch all
import { useCreateWalkinAppointment } from "@/src/hooks/useGetServiceById";
import type { BookingAppointmentData } from "../types";

interface Props {
  next: () => void;
  back: () => void;
  appointmentData: BookingAppointmentData;
  setAppointmentData: React.Dispatch<React.SetStateAction<BookingAppointmentData>>;
  serviceIds: string[]; // Changed to array
}

export default function StepFour({
  next,
  back,
  appointmentData,
  setAppointmentData,
  serviceIds,
}: Props) {
  const { data: allServices = [], isLoading: servicesLoading } = useGetServices();
  const { mutate, isPending } = useCreateWalkinAppointment();

  // Filter selected services
  const selectedServices = allServices.filter((s: any) => serviceIds.includes(s._id));

  const [errors, setErrors] = useState({ email: "", phone: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    let fieldValue: string | boolean = value;

    if (name === "phone") {
      const numericValue = value.replace(/\D/g, "");
      fieldValue = numericValue.slice(0, 10);
    }

    if (type === "checkbox") {
      fieldValue = (e.target as HTMLInputElement).checked;
    }

    setAppointmentData((prev) => ({ ...prev, [name]: fieldValue }));

    // Real-time validation
    let error = "";
    if (name === "email") {
      if (!value) error = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Enter valid email";
    }
    if (name === "phone" && fieldValue.toString().length < 10) {
      error = "Phone must be 10 digits";
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validate = () => {
    let newErrors = { email: "", phone: "" };
    let isValid = true;

    if (!appointmentData.email || !/^\S+@\S+\.\S+$/.test(appointmentData.email)) {
      newErrors.email = "Invalid email format";
      isValid = false;
    }
    if (!appointmentData.phone || appointmentData.phone.length < 10) {
      newErrors.phone = "Phone must be 10 digits";
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };

  const formattedDate = useMemo(() => {
    if (!appointmentData.appointmentDate) return "";
    return new Date(appointmentData.appointmentDate).toLocaleDateString("en-US", {
      weekday: "long", month: "short", day: "numeric", year: "numeric",
    });
  }, [appointmentData.appointmentDate]);

  const isValid =
    appointmentData.name.trim() &&
    appointmentData.email.trim() &&
    appointmentData.phone.trim() &&
    appointmentData.consent &&
    serviceIds.length > 0 &&
    appointmentData.appointmentDate &&
    appointmentData.appointmentTime;

  const handleSubmit = () => {
    if (!isValid || !validate()) return;

    // Send array of serviceIds to backend
    const payload = {
      name: appointmentData.name,
      email: appointmentData.email,
      phone: appointmentData.phone,
      notes: appointmentData.notes,
      serviceIds: serviceIds, 
      appointmentDate: appointmentData.appointmentDate,
      appointmentTime: appointmentData.appointmentTime,
    };

    mutate(payload, {
      onSuccess: (response) => {
        const appointment = response?.data?.appointment;
        setAppointmentData((prev) => ({
          ...prev,
          appointmentId: appointment?._id || "",
          paymentStatus: appointment?.paymentStatus || "PENDING",
          paymentIntentId: appointment?.paymentIntentId || "",
          finalAmount: appointment?.finalAmount || 0,
        }));
        next();
      },
      onError: (err) => console.error("Appointment failed:", err),
    });
  };

  return (
    <section className="bg-gray-50 pb-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-[1px] bg-[#D9D9D9]" />
          <h2 className="whitespace-nowrap text-xl md:text-2xl font-semibold">
            Step 4: Enter Information
          </h2>
          <div className="flex-1 h-[1px] bg-[#D9D9D9]" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="md:col-span-2 bg-white rounded-xl shadow-sm border p-6">
            <div className="space-y-5">
              <div>
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input
                  name="name"
                  placeholder="John Doe"
                  value={appointmentData.name}
                  onChange={handleChange}
                  className="w-full border rounded-lg p-3 mt-1 focus:ring-2 focus:ring-red-100 outline-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <input
                    name="email"
                    placeholder="example@mail.com"
                    value={appointmentData.email}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 mt-1 ${errors.email ? "border-red-500" : ""}`}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">Phone Number</label>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="1234567890"
                    value={appointmentData.phone}
                    onChange={handleChange}
                    className={`w-full border rounded-lg p-3 mt-1 ${errors.phone ? "border-red-500" : ""}`}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Notes (optional)</label>
                <textarea
                  name="notes"
                  value={appointmentData.notes}
                  onChange={handleChange}
                  rows={3}
                  className="w-full border rounded-lg p-3 mt-1"
                  placeholder="Anything else we should know?"
                />
              </div>

              <label className="flex gap-3 items-start bg-gray-50 p-3 rounded-lg border cursor-pointer">
                <input
                  type="checkbox"
                  name="consent"
                  checked={appointmentData.consent}
                  onChange={handleChange}
                  className="mt-1 accent-red-600 h-4 w-4"
                />
                <span className="text-sm text-gray-600">
                  I consent to receive text & email confirmations regarding my appointment for {selectedServices.length} service(s).
                </span>
              </label>
            </div>

            <div className="flex justify-between mt-10">
              <button onClick={back} className="px-6 py-2 border rounded-lg hover:bg-gray-50">Back</button>
              <button
                disabled={!isValid || isPending}
                onClick={handleSubmit}
                className={`px-10 py-2 rounded-lg text-white font-bold ${isValid && !isPending ? "bg-red-600 shadow-md" : "bg-gray-300"}`}
              >
                {isPending ? "Creating..." : "Confirm & Review"}
              </button>
            </div>
          </div>

          {/* Multi-Service Sidebar */}
          <div className="bg-white rounded-xl shadow-sm border h-fit sticky top-6">
            <div className="p-4 border-b bg-gray-50 rounded-t-xl font-bold">
              Appointment Summary
            </div>
            
            <div className="p-5 space-y-4">
              <div className="bg-red-50 p-3 rounded-lg border border-red-100">
                <p className="text-sm font-bold text-red-800">{formattedDate}</p>
                <p className="text-xs text-red-600">{appointmentData.appointmentTime}</p>
              </div>

              <div>
                <p className="text-xs uppercase font-bold text-gray-400 mb-2">Services Selected</p>
                <ul className="space-y-2">
                  {selectedServices.map((s: any) => (
                    <li key={s._id} className="flex items-center gap-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>

              {selectedServices.length > 0 && (
                <div className="pt-4 border-t">
                  <p className="text-xs uppercase font-bold text-gray-400 mb-2">Requirements</p>
                  <div className="max-h-40 overflow-y-auto space-y-2">
                    {selectedServices.map((s: any) => (
                      s.checklist?.map((item: any, idx: number) => (
                        <div key={idx} className="text-xs text-gray-500 flex gap-1">
                          <span>•</span> {item.title}
                        </div>
                      ))
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stepper Footer */}
        <div className="mt-12 flex justify-center gap-4 text-xs font-medium text-gray-400">
          <span>Step 1</span> <ChevronRight size={12}/>
          <span>Step 2</span> <ChevronRight size={12}/>
          <span>Step 3</span> <ChevronRight size={12}/>
          <span className="text-black font-bold">Step 4: Information</span> <ChevronRight size={12}/>
          <span>Step 5</span>
        </div>
      </div>
    </section>
  );
}