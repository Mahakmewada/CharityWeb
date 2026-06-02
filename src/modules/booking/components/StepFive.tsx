"use client";

import React, { Dispatch, SetStateAction, useMemo, useState } from "react";
import Image from "next/image";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";

import useGetServices from "@/src/hooks/useGetServices";
import {
  useConfirmPayment,
  useCreatePaymentIntent,
  useValidateCoupon,
} from "@/src/hooks/usePayment";
import type { BookingAppointmentData } from "../types";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
);

type StepFiveProps = {
  next: () => void;
  back: () => void;
  serviceIds: string[];
  appointmentData: BookingAppointmentData;
  setAppointmentData: Dispatch<SetStateAction<BookingAppointmentData>>;
};

function StripeCheckoutForm({
  appointmentId,
  paymentIntentId,
  onPaid,
}: {
  appointmentId: string;
  paymentIntentId: string;
  onPaid: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const confirmPaymentMutation = useConfirmPayment();
  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const handlePayNow = async () => {
    if (!stripe || !elements || isPaying) return;
    setPaymentError("");
    setIsPaying(true);

    const result = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (result.error) {
      setPaymentError(result.error.message || "Payment failed.");
      setIsPaying(false);
      return;
    }

    if (result.paymentIntent?.status === "succeeded") {
      await confirmPaymentMutation.mutateAsync({
        appointmentId,
        paymentIntentId: result.paymentIntent.id || paymentIntentId,
      });
      onPaid();
      return;
    }
    setPaymentError("Payment is not completed yet.");
    setIsPaying(false);
  };

  return (
    <div className="rounded-[18px] border border-gray-100 bg-white p-5">
      <PaymentElement />
      {paymentError && <p className="mt-3 text-sm font-medium text-red-500">{paymentError}</p>}
      <button
        type="button"
        onClick={handlePayNow}
        disabled={!stripe || isPaying}
        className="mt-5 w-full rounded-[14px] bg-primary px-8 py-3 font-semibold text-white transition-all hover:opacity-90 disabled:opacity-60"
      >
        {isPaying ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
}

export default function StepFive({
  next,
  back,
  serviceIds,
  appointmentData,
  setAppointmentData,
}: StepFiveProps) {
  const { data: allServices = [] } = useGetServices();
  const validateCouponMutation = useValidateCoupon();
  const createPaymentIntentMutation = useCreatePaymentIntent();

  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [clientSecret, setClientSecret] = useState("");
  const [paymentIntentId, setPaymentIntentId] = useState("");

  const selectedServices = allServices.filter((s: any) => serviceIds.includes(s._id));
  const serviceIdsParam = serviceIds.join(",");

  const hasPaidServices = useMemo(() => {
    return selectedServices.some((s: any) => s.isPaidService === true);
  }, [selectedServices]);

  const baseAmount = useMemo(() => {
    return selectedServices.reduce((total: number, service: any) => {
      const serviceFee = Array.isArray(service.fees)
        ? service.fees.reduce((sum: number, f: any) => sum + Number(f.amount || 0), 0)
        : 0;
      return total + serviceFee;
    }, 0);
  }, [selectedServices]);

  const discountAmount = appointmentData.appliedCoupon?.discountAmount || 0;
  const finalAmount = Math.max(baseAmount - discountAmount, 0);

  const handleApplyCoupon = async () => {
    setCouponError("");
    setCouponSuccess("");
    const code = appointmentData.couponCode.trim().toUpperCase();

    if (!code) return setCouponError("Enter a coupon code.");
    if (!hasPaidServices) return setCouponError("Not applicable for free services.");

    try {
      const response = await validateCouponMutation.mutateAsync({
        couponCode: code,
        planType: appointmentData.planType,
        serviceIds: serviceIds.join(','),
      });

      const coupon = response?.data?.coupon;
      let discount = coupon.discountType === "PERCENTAGE" 
        ? (baseAmount * coupon.discountValue) / 100 
        : Math.min(coupon.discountValue, baseAmount);

      setAppointmentData(prev => ({
        ...prev,
        appliedCoupon: { code: coupon.couponCode, type: coupon.discountType, value: coupon.discountValue, discountAmount: discount },
        finalAmount: baseAmount - discount
      }));
      setCouponSuccess("Coupon applied!");
      setClientSecret(""); 
    } catch (err: any) {
      setCouponError(err?.response?.data?.message || "Invalid coupon.");
    }
  };

  const handleContinue = async () => {
    // If all services are free OR user selected In Person, skip Stripe
    if (!hasPaidServices || finalAmount <= 0 || appointmentData.paymentMethod === "IN_PERSON") {
      setAppointmentData(prev => ({ 
        ...prev, 
        paymentStatus: appointmentData.paymentMethod === "IN_PERSON" ? "IN_PERSON_PENDING" : "NOT_REQUIRED" 
      }));
      next();
      return;
    }

    try {
      const response = await createPaymentIntentMutation.mutateAsync({
        appointmentId: appointmentData.appointmentId,
        couponCode: appointmentData.appliedCoupon?.code || "",
      });

      setClientSecret(response.data.clientSecret);
      setPaymentIntentId(response.data.paymentIntentId);
    } catch (err: any) {
      setPaymentError("Could not initialize payment.");
    }
  };

  return (
    <div className="mx-auto max-w-6xl pb-10">
      <div className="mb-10 flex items-center gap-4">
        <div className="h-[1px] flex-1 bg-gray-200" />
        <h2 className="text-xl font-bold md:text-2xl">Step 5: Review & Pay</h2>
        <div className="h-[1px] flex-1 bg-gray-200" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          
          {/* FREE SERVICE MESSAGE */}
          {!hasPaidServices && (
            <div className="rounded-2xl border border-green-100 bg-green-50 p-4 text-green-700 text-sm font-medium">
              Note: The selected services are free. No payment is required to confirm your booking.
            </div>
          )}

          {/* Invoice Summary */}
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold mb-4">Invoice Summary</h3>
            <div className="space-y-3">
              {selectedServices.map((s: any) => (
                <div key={s._id} className="flex justify-between border-b pb-2">
                  <span>{s.name} {!s.isPaidService && "(Free)"}</span>
                  <span className="font-semibold">
                    {s.isPaidService 
                      ? `$${(s.fees?.reduce((acc: number, f: any) => acc + f.amount, 0) || 0).toFixed(2)}` 
                      : "$0.00"}
                  </span>
                </div>
              ))}
              <div className="flex justify-between pt-2 text-gray-500">
                <span>Customer</span>
                <span>{appointmentData.name}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Date & Time</span>
                <span>{appointmentData.appointmentDate} at {appointmentData.appointmentTime}</span>
              </div>
            </div>
          </div>

          {/* PAYMENT METHOD SELECTION */}
          {hasPaidServices && !clientSecret && (
            <div className="rounded-2xl border bg-white p-6">
              <h3 className="font-bold mb-3">Choose Payment Method</h3>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="payMethod" 
                    className="accent-primary w-4 h-4"
                    checked={appointmentData.paymentMethod === "ONLINE"}
                    onChange={() => setAppointmentData(prev => ({ ...prev, paymentMethod: "ONLINE" }))}
                  />
                  <span className="text-sm font-medium">Pay Online</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="payMethod" 
                    className="accent-primary w-4 h-4"
                    checked={appointmentData.paymentMethod === "IN_PERSON"}
                    onChange={() => setAppointmentData(prev => ({ ...prev, paymentMethod: "IN_PERSON" }))}
                  />
                  <span className="text-sm font-medium">Pay In Person</span>
                </label>
              </div>
            </div>
          )}

          {/* COUPON & PLAN TYPE */}
          {hasPaidServices && !clientSecret && (
            <div className="rounded-2xl border bg-white p-6">
              <h3 className="font-bold mb-3">Coupon & Plan Selection</h3>
              
              {/* Plan Type Radios */}
              <div className="flex gap-6 mb-4 pb-4 border-b">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="planType"
                    className="accent-primary"
                    checked={appointmentData.planType === "MONTHLY"}
                    onChange={() => setAppointmentData(prev => ({ ...prev, planType: "MONTHLY" }))}
                  />
                  <span className="text-sm">Monthly Plan</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="planType"
                    className="accent-primary"
                    checked={appointmentData.planType === "YEARLY"}
                    onChange={() => setAppointmentData(prev => ({ ...prev, planType: "YEARLY" }))}
                  />
                  <span className="text-sm">Yearly Plan</span>
                </label>
              </div>

              <div className="flex gap-2">
                <input 
                  className="flex-1 border rounded-xl px-4 outline-none focus:border-primary" 
                  placeholder="Enter code"
                  value={appointmentData.couponCode}
                  onChange={(e) => setAppointmentData(prev => ({ ...prev, couponCode: e.target.value }))}
                />
                <button onClick={handleApplyCoupon} className="bg-primary text-white px-6 py-2 rounded-xl">Apply</button>
              </div>
              {couponError && <p className="text-red-500 text-xs mt-2">{couponError}</p>}
              {couponSuccess && <p className="text-green-600 text-xs mt-2">{couponSuccess}</p>}
            </div>
          )}

          {/* Buttons/Stripe Logic */}
          {clientSecret ? (
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <StripeCheckoutForm 
                appointmentId={appointmentData.appointmentId} 
                paymentIntentId={paymentIntentId} 
                onPaid={next} 
              />
            </Elements>
          ) : (
            <div className="flex justify-between pt-4">
              <button onClick={back} className="px-8 py-3 border rounded-xl font-medium">Back</button>
              <button 
                onClick={handleContinue} 
                className="bg-primary text-white px-10 py-3 rounded-xl font-bold shadow-lg"
              >
                {hasPaidServices 
                  ? (appointmentData.paymentMethod === "IN_PERSON" ? "Confirm Booking" : "Proceed to Payment") 
                  : "Confirm Free Booking"}
              </button>
            </div>
          )}
          {paymentError && <p className="text-red-500 text-sm mt-2 text-center">{paymentError}</p>}
        </div>

        {/* Breakdown Sidebar */}
        <div className="bg-gray-50 rounded-2xl border p-6 h-fit sticky top-5">
          <h3 className="font-bold border-b pb-3 mb-4">Payment Breakdown</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">${baseAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-green-600 font-medium">
              <span>Discount</span>
              <span>-${discountAmount.toFixed(2)}</span>
            </div>
            <div className="border-t pt-3 flex justify-between items-center">
              <span className="text-lg font-bold">Total Amount</span>
              <span className="text-2xl font-black">${finalAmount.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-white rounded-xl border border-dashed border-gray-300">
             <p className="text-xs text-gray-400 uppercase font-bold mb-2">Notice</p>
             <p className="text-xs text-gray-500 leading-relaxed">
               By confirming, you agree to the selected services and the booking policy. 
               {appointmentData.paymentMethod === "IN_PERSON" && " Please be ready to pay in person at the time of appointment."}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}