'use client';

import { useState } from "react";
import StepOne from "./components/StepOne";
import Container from "@/src/components/common/Container";
import StepTwo from "./components/StepTwo";
import StepThree from "./components/StepThree";
import StepFour from "./components/StepFour";
import StepFive from "./components/StepFive";
import Confirmation from "./components/Confirmation";
import type { BookingAppointmentData } from "./types";

export default function BookAppointmentPage() {
  const [step, setStep] = useState(1);
  
  // 1. Array state for multiple services
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  const [appointmentData, setAppointmentData] = useState<BookingAppointmentData>({
    appointmentId: "",
    appointmentDate: "",
    appointmentTime: "",
    name: "",
    email: "",
    phone: "",
    notes: "",
    consent: false,
    planType: "MONTHLY",
    couponCode: "",
    appliedCoupon: null,
    paymentIntentId: "",
    paymentStatus: "",
    paymentMethod: "",
    finalAmount: 0,
  });

  // 2. Modified nextStep to accept an array
  const nextStep = (serviceIds?: string[]) => {
    if (Array.isArray(serviceIds)) {
      setSelectedServiceIds(serviceIds);
    }
    setStep((prev) => prev + 1);
  };

  const prevStep = () => setStep((prev) => prev - 1);

  const resetForm = () => {
    setStep(1);
    setSelectedServiceIds([]);
    setAppointmentData({
      appointmentId: "",
      appointmentDate: "",
      appointmentTime: "",
      name: "",
      email: "",
      phone: "",
      notes: "",
      consent: false,
      planType: "MONTHLY",
      couponCode: "",
      appliedCoupon: null,
      paymentIntentId: "",
      paymentStatus: "",
      paymentMethod: "",
      finalAmount: 0,
    });
  };

  return (
    <section className="min-h-screen bg-gray-50 py-12">
      <Container>
        {/* Step 1: Service Selection */}
        {step === 1 && (
          <StepOne
            next={nextStep}
            selectedServiceIds={selectedServiceIds}
            setSelectedServiceIds={setSelectedServiceIds}
          />
        )}

        {/* Baki steps mein serviceIds pass karein */}
        {step === 2 && (
          <StepTwo
            next={nextStep}
            back={prevStep}
            serviceIds={selectedServiceIds} 
          />
        )}

        {step === 3 && (
          <StepThree
            next={nextStep}
            back={prevStep}
            appointmentData={appointmentData}
            setAppointmentData={setAppointmentData}
            serviceIds={selectedServiceIds}
          />
        )}

        {step === 4 && (
          <StepFour
            next={nextStep}
            back={prevStep}
            appointmentData={appointmentData}
            setAppointmentData={setAppointmentData}
            serviceIds={selectedServiceIds}
          />
        )}

        {step === 5 && (
          <StepFive
            next={nextStep}
            back={prevStep}
            appointmentData={appointmentData}
            setAppointmentData={setAppointmentData}
            serviceIds={selectedServiceIds}
          />
        )}

        {step === 6 && (
          <Confirmation
            serviceIds={selectedServiceIds}
            appointmentData={appointmentData}
            resetForm={resetForm}
          />
        )}
      </Container>
    </section>
  );
}