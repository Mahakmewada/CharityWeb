"use client";

import Button from "@/src/components/common/Button";
import { useCreatePickupRequest } from "@/src/hooks/useCreateDonation ";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

interface RequestPickupProps {
  previewSubmitted?: boolean;
  sectionTitle?: string;
  sectionDescription?: string;
  cardTitle?: string;
  cardDescription?: string;
  pickupIcon?: string;
  successTitle?: string;
  successDescription?: string;
  summaryTitle?: string;
  summaryNote?: string;
  helpNote?: string;
  helpPhoneLabel?: string;
  helpPhone?: string;
  pickupTimeNote?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  confirmIcon?: string;
}

const RequestPickup = ({
  previewSubmitted = false,
  sectionTitle = "Request Pickup",
  sectionDescription = "We can arrange a pickup of your donated goods for larger donations by completing the form below.",
  cardTitle = "Request a Donation Pickup",
  cardDescription = "Let us know about the items you'd like to donate, and we'll arrange a convenient pickup time.",
  pickupIcon = "/images/pickup.svg",
  successTitle = "Request Submitted!",
  successDescription = "Thank you! Your request for a donation pickup has been submitted.",
  summaryTitle = "Pickup Request Summary",
  summaryNote = "Our team will contact you soon to confirm the pickup time. If you need to make any changes, please call us at (253) 555-1234, or email donations@vpeters.org",
  helpNote = "Please note: Pickup is subject to availability and is for larger donations only (subject to our discretion).",
  helpPhoneLabel = "Need help? Call us at",
  helpPhone = "(253) 555-1234",
  pickupTimeNote = "We offer pickups Monday-Friday based on availability\nOur team will contact you to confirm the time",
  primaryButtonText = "Submit Request",
  secondaryButtonText = "Back to Give Page",
  confirmIcon = "/images/confirm.svg",
}: RequestPickupProps) => {
  const router = useRouter();
  const { mutate, isPending } = useCreatePickupRequest();

  const [submitted, setSubmitted] = useState(previewSubmitted);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    pickupAddress: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.fullName.trim() || !formData.phone.trim() || !formData.email.trim() || !formData.pickupAddress.trim() || !formData.preferredDate.trim() || !formData.preferredTime.trim()) {
      alert("Please fill in all required fields");
      return;
    }

    mutate(formData, {
      onSuccess: () => {
        setSubmitted(true);
      },
      onError: (error: any) => {
        console.error("Pickup request failed:", error);
        alert(error?.response?.data?.message || "Request submission failed");
      },
    });
  };

  if (submitted || previewSubmitted) {
    return (
      <section className="bg-gray-50 py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
            <div className="flex items-center gap-2 whitespace-nowrap text-center text-2xl font-semibold text-black">
              <Image src={confirmIcon} alt="confirmation" width={64} height={64} className="h-10 w-10 md:h-16 md:w-16" />
              <p className="text-2xl">{successTitle}</p>
            </div>
            <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
          </div>

          <p className="mx-auto mt-5 max-w-4xl text-center text-base leading-7 text-black md:text-lg">
            {successDescription}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg bg-white p-5 shadow-[0_15px_40px_rgba(0,0,0,0.10)] md:p-6">
              <div className="flex items-start gap-4">
                <Image src={pickupIcon} alt="Summary" width={54} height={54} />
                <h3 className="pt-1 text-lg font-semibold text-black">{summaryTitle}</h3>
              </div>
              <div className="mt-6 border-t border-[#E5E5E5] pt-6 space-y-4">
                <p className="text-sm leading-8 text-[#6B6B6B]">
                  <strong>{formData.fullName || "John Doe"}</strong><br />
                  {formData.pickupAddress || "123 Main St, Anytown"}
                </p>
                <p className="text-sm font-semibold text-black">
                  Preferred Day: {formData.preferredDate || "YYYY-MM-DD"} {formData.preferredTime}
                </p>
                <p className="text-sm leading-7 text-black">{summaryNote}</p>
              </div>
            </div>

            <div className="rounded-lg bg-white p-5 shadow-[0_15px_40px_rgba(0,0,0,0.10)] md:p-6">
              <h3 className="text-lg font-semibold text-black">Contact Information</h3>
              <div className="mt-5 border-t border-[#E5E5E5] pt-4 space-y-4">
                {["Full Name", "Phone", "Email"].map((label) => (
                  <div key={label}>
                    <p className="text-sm text-[#6B6B6B]">{label}</p>
                    <p className="text-base font-medium text-black">
                      {formData[label.toLowerCase().replace(" ", "") as keyof typeof formData] || "---"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <Button onClick={() => router.push("/give")}>{secondaryButtonText}</Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-gray-50 py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center gap-4">
          <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
          <p className="whitespace-nowrap text-center text-2xl font-semibold text-black">{sectionTitle}</p>
          <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
        </div>
        <p className="mx-auto mt-8 max-w-4xl text-center text-base leading-7 text-black md:text-lg">
          {sectionDescription}
        </p>

        <div className="mt-10 rounded-lg bg-white p-5 shadow-[0_15px_40px_rgba(0,0,0,0.10)] md:p-8">
          <div className="flex items-start gap-4">
            <Image src={pickupIcon} alt="Pickup" width={54} height={54} />
            <div>
              <h3 className="pt-1 text-lg font-semibold text-black">{cardTitle}</h3>
              <p className="mt-1 text-sm leading-6 text-[#6B6B6B] md:text-base">{cardDescription}</p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#E5E5E5] pt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              { label: "Your Name", key: "fullName", type: "text" },
              { label: "Phone", key: "phone", type: "text" },
              { label: "Email", key: "email", type: "email" },
              { label: "Pickup Address", key: "pickupAddress", type: "text" },
            ].map((f) => (
              <div key={f.key}>
                <label className="mb-2 block text-base font-medium text-[#4B4B4B]">{f.label}</label>
                <input
                  type={f.type}
                  value={formData[f.key as keyof typeof formData]}
                  onChange={(e) => handleChange(f.key, e.target.value)}
                  className="h-11 w-full rounded-md border border-[#B7B7B7] px-4 text-sm outline-none focus:border-primary"
                />
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="mb-4 block text-base font-medium text-[#4B4B4B]">Preferred Pickup Time</label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input type="date" value={formData.preferredDate} onChange={(e) => handleChange("preferredDate", e.target.value)} className="h-11 rounded-md border border-[#B7B7B7] px-4 text-sm text-[#6B6B6B] outline-none" />
                <select value={formData.preferredTime} onChange={(e) => handleChange("preferredTime", e.target.value)} className="h-11 rounded-md border border-[#B7B7B7] px-4 text-sm text-[#6B6B6B] outline-none">
                  <option value="">Choose a Time</option>
                  <option value="Early Morning">Early Morning</option>
                  <option value="Late Morning">Late Morning</option>
                  <option value="Afternoon">Afternoon</option>
                  <option value="Evening">Evening</option>
                </select>
              </div>
              <p className="mt-4 text-sm whitespace-pre-line text-[#4B4B4B]">{pickupTimeNote}</p>
            </div>

            <div className="rounded-md bg-[#F5D6D6] p-5">
              <p className="text-sm leading-7 text-black">{helpNote}</p>
              <p className="mt-6 text-sm text-black">
                {helpPhoneLabel} <span className="font-semibold">{helpPhone}</span>
              </p>
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-base font-medium text-[#4B4B4B]">Notes</label>
            <textarea
              rows={4}
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="Large goods donation"
              className="w-full rounded-md border border-[#B7B7B7] px-4 py-3 text-sm outline-none"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button variant="secondary" className="!bg-[#005FC9] hover:!bg-[#0052ad]" onClick={handleSubmit} disabled={isPending}>
            {isPending ? "Submitting..." : primaryButtonText}
          </Button>
          <Button onClick={() => router.push("/give")}>{secondaryButtonText}</Button>
        </div>
      </div>
    </section>
  );
};

export default RequestPickup;