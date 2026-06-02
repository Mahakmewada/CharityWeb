"use client";

import Button from "@/src/components/common/Button";
import { useCreateDonation } from "@/src/hooks/useCreateDonation ";
import { useCreateDonationPaymentIntent } from "@/src/hooks/usePayment";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
);

interface DonateProps {
  title?: string;
  subtitle?: string;
  pickupTitle?: string;
  pickupDesc?: string;
  amounts?: number[];
  successTitle?: string;
  successSubtitle?: string;
  phone?: string;
  email?: string;
  previewSuccess?: boolean;
}

type DonationPayload = {
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  amount: number;
  recurring: boolean;
  coverProcessingFee: boolean;
  paymentMethod: "CARD";
  transactionId: string;
  receiptUrl: string;
  status: "SUCCESS" | "FAILED" | "PENDING";
};

function DonationCheckoutForm({
  donationPayload,
  onSuccess,
}: {
  donationPayload: DonationPayload;
  onSuccess: (transactionId: string) => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const { mutate, isPending } = useCreateDonation();
  const [isPaying, setIsPaying] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const handlePay = async () => {
    if (!stripe || !elements || isPaying) return;

    setIsPaying(true);
    setPaymentError("");

    const result = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (result.error) {
      setPaymentError(result.error.message || "Payment failed.");
      setIsPaying(false);
      return;
    }

    if (result.paymentIntent?.status !== "succeeded") {
      setPaymentError("Payment is not completed yet.");
      setIsPaying(false);
      return;
    }

    mutate(
      {
        ...donationPayload,
        transactionId: result.paymentIntent.id,
        status: "SUCCESS",
      },
      {
        onSuccess: (data) => {
          onSuccess(data?.data?.transactionId || result.paymentIntent?.id || "");
        },
        onError: (error: any) => {
          setPaymentError(
            error?.response?.data?.message || "Donation save failed."
          );
          setIsPaying(false);
        },
      }
    );
  };

  const loading = isPaying || isPending;

  return (
    <div className="mt-5 rounded-lg border border-[#E5E5E5] bg-white p-4">
      <PaymentElement />

      {paymentError && (
        <p className="mt-3 text-sm font-medium text-red-500">{paymentError}</p>
      )}

      <Button onClick={handlePay} disabled={!stripe || loading}>
        {loading ? "Processing..." : "Pay & Donate"}
      </Button>
    </div>
  );
}

const Donate = ({
  title = "Give Online",
  subtitle = "Support our mission by making a secure online donation",
  pickupTitle = "Request a Donation Pickup",
  pickupDesc = "Let us know about the items you would like to donate and we will arrange a convenient pickup.",
  amounts = [25, 50, 100],
  successTitle = "Thank You for Your Gift!",
  successSubtitle = "An email receipt has been sent to your email. Your support helps provide essential services to those in need.",
  phone = "(253) 555-1234",
  email = "give@vpetersinitiative.org",
  previewSuccess = false,
}: DonateProps) => {
  const router = useRouter();
  const createDonationIntentMutation = useCreateDonationPaymentIntent();

  const [showSuccess, setShowSuccess] = useState(previewSuccess);
  const [transactionId, setTransactionId] = useState("TXN_PREVIEW");
  const [selectedAmount, setSelectedAmount] = useState<number>(amounts[1] || 50);
  const [otherAmount, setOtherAmount] = useState("");
  const [recurring, setRecurring] = useState(false);
  const [coverProcessingFee, setCoverProcessingFee] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentIntentId, setPaymentIntentId] = useState("");
  const [paymentError, setPaymentError] = useState("");

  const [formData, setFormData] = useState({
    donorName: "",
    donorEmail: "",
    donorPhone: "",
  });

  const donationOptions = [...amounts, -1];
  const finalAmount =
    selectedAmount === -1 ? Number(otherAmount || 0) : selectedAmount;

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setClientSecret("");
    setPaymentIntentId("");
  };

  const handleStartPayment = async () => {
    setPaymentError("");

    if (!formData.donorName.trim()) {
      setPaymentError("Please enter full name.");
      return;
    }

    if (!formData.donorEmail.trim()) {
      setPaymentError("Please enter email.");
      return;
    }

    if (!finalAmount || finalAmount <= 0) {
      setPaymentError("Please enter a valid donation amount.");
      return;
    }

    try {
      const response = await createDonationIntentMutation.mutateAsync({
        donorName: formData.donorName,
        donorEmail: formData.donorEmail,
        donorPhone: formData.donorPhone,
        amount: finalAmount,
        recurring,
        coverProcessingFee,
      });

      setClientSecret(response?.data?.clientSecret || "");
      setPaymentIntentId(response?.data?.paymentIntentId || "");
    } catch (error: any) {
      setPaymentError(
        error?.response?.data?.message || "Unable to start payment."
      );
    }
  };

  const donationPayload: DonationPayload = {
    donorName: formData.donorName,
    donorEmail: formData.donorEmail,
    donorPhone: formData.donorPhone,
    amount: finalAmount,
    recurring,
    coverProcessingFee,
    paymentMethod: "CARD",
    transactionId: paymentIntentId,
    receiptUrl: "",
    status: "PENDING",
  };

  if (showSuccess || previewSuccess) {
    return (
      <section className="bg-gray-50 py-10 md:py-12">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex items-center gap-4">
            <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
            <p className="whitespace-nowrap text-center text-xl font-semibold md:text-2xl">
              {successTitle}
            </p>
            <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
          </div>

          <p className="mt-6 text-center text-sm text-[#4B4B4B] md:text-lg">
            {successSubtitle}
          </p>

          <div className="mt-10 rounded-lg bg-white p-4 shadow-[0_15px_40px_rgba(0,0,0,0.12)] md:p-5">
            <div className="flex items-start gap-3">
              <Image
                src="/images/give1.svg"
                alt="Gift Summary"
                width={54}
                height={54}
                className="h-[40px] w-[40px] md:h-[54px] md:w-[54px]"
              />
              <div>
                <p className="text-lg font-semibold text-black">Gift Summary</p>
                <p className="text-base text-[#6C6C6C]">
                  {formData.donorName || "Donor Name"} -{" "}
                  {formData.donorEmail || "Donor Email"}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-[#E5E5E5] pt-5">
              <div className="grid grid-cols-1 divide-y divide-[#E5E5E5] md:grid-cols-2 md:divide-x md:divide-y-0">
                <div className="py-4 text-center">
                  <p className="text-lg font-semibold text-black">
                    Gift Amount
                  </p>
                  <p className="mt-1 text-xl font-bold text-primary">
                    ${finalAmount.toFixed(2)}
                  </p>
                  <p className="mt-1 text-base text-[#6C6C6C]">
                    {recurring ? "Monthly Gift" : "One-Time Gift"}
                  </p>
                </div>

                <div className="py-4 text-center">
                  <p className="text-lg font-semibold text-black">
                    Transaction ID: {transactionId}
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <Image src="/images/visa.svg" alt="Visa" width={35} height={24} />
                    <Image src="/images/card.svg" alt="Mastercard" width={35} height={24} />
                    <Image src="/images/amex.svg" alt="Amex" width={35} height={24} />
                    <Image src="/images/discover.svg" alt="Discover" width={35} height={24} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-lg bg-[#F6F6F6] p-6 text-center">
            <h3 className="text-2xl font-semibold text-black">Stay Connected</h3>
            <p className="mt-4 text-base text-black md:text-lg">
              Need assistance? Contact us at {phone} or {email}
            </p>
          </div>

          <div className="mt-8 flex justify-center">
            <Button onClick={() => router.push("/give")}>Back to Home</Button>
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
          <p className="whitespace-nowrap text-center text-lg font-semibold md:text-2xl">
            {title}
          </p>
          <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
        </div>

        <p className="mt-5 text-center text-sm text-[#4B4B4B] md:text-lg">
          {subtitle}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-lg bg-white p-4 shadow-[0_15px_40px_rgba(0,0,0,0.12)] sm:p-6">
            <div className="flex items-start gap-3">
              <Image
                src="/images/give1.svg"
                alt="Donate"
                width={54}
                height={54}
                className="h-[48px] w-[48px] md:h-[54px] md:w-[54px]"
              />
              <div>
                <h3 className="text-base font-semibold md:text-lg">
                  {pickupTitle}
                </h3>
                <p className="mt-1 text-sm leading-6 text-[#6B6B6B] md:text-base">
                  {pickupDesc}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {donationOptions.map((amount) => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => {
                    setSelectedAmount(amount);
                    setClientSecret("");
                    setPaymentIntentId("");
                  }}
                  className={`min-w-[70px] rounded-md border px-4 py-2 text-sm font-semibold ${
                    selectedAmount === amount
                      ? "border-primary bg-primary text-white"
                      : "border-[#B7B7B7] bg-[#F6F6F6]"
                  }`}
                >
                  {amount === -1 ? "Other" : `$${amount}`}
                </button>
              ))}
            </div>

            {selectedAmount === -1 && (
              <div className="mt-5 flex items-center gap-3">
                <label className="text-base">Other $</label>
                <input
                  type="number"
                  placeholder="0.00"
                  value={otherAmount}
                  onChange={(e) => {
                    setOtherAmount(e.target.value);
                    setClientSecret("");
                    setPaymentIntentId("");
                  }}
                  className="h-10 w-full rounded-md border border-[#B7B7B7] bg-[#F6F6F6] px-3 outline-none"
                />
              </div>
            )}

            <label className="mt-5 flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={recurring}
                onChange={(e) => {
                  setRecurring(e.target.checked);
                  setClientSecret("");
                  setPaymentIntentId("");
                }}
              />
              Make this a monthly recurring Gift.
            </label>
          </div>

          <div className="rounded-lg bg-white p-4 shadow-[0_15px_40px_rgba(0,0,0,0.12)] sm:p-6">
            <h3 className="text-base font-semibold md:text-lg">
              Payment Information
            </h3>

            <div className="mt-5 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={formData.donorName}
                  onChange={(e) => handleChange("donorName", e.target.value)}
                  className="h-11 rounded-md border border-[#B7B7B7] px-4 text-sm outline-none"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  value={formData.donorEmail}
                  onChange={(e) => handleChange("donorEmail", e.target.value)}
                  className="h-11 rounded-md border border-[#B7B7B7] px-4 text-sm outline-none"
                />
              </div>

              <input
                type="text"
                placeholder="Phone (Optional)"
                value={formData.donorPhone}
                onChange={(e) => handleChange("donorPhone", e.target.value)}
                className="h-11 w-full rounded-md border border-[#B7B7B7] px-4 text-sm outline-none"
              />

              {paymentError && (
                <p className="text-sm font-medium text-red-500">{paymentError}</p>
              )}

              {!clientSecret ? (
                <Button
                  onClick={handleStartPayment}
                  disabled={createDonationIntentMutation.isPending}
                >
                  {createDonationIntentMutation.isPending
                    ? "Loading Payment..."
                    : "Continue to Payment"}
                </Button>
              ) : (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <DonationCheckoutForm
                    donationPayload={donationPayload}
                    onSuccess={(id) => {
                      setTransactionId(id);
                      setShowSuccess(true);
                    }}
                  />
                </Elements>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center gap-6">
          <label className="flex max-w-2xl cursor-pointer items-start gap-2 text-sm">
            <input
              type="checkbox"
              className="mt-1"
              checked={coverProcessingFee}
              onChange={(e) => {
                setCoverProcessingFee(e.target.checked);
                setClientSecret("");
                setPaymentIntentId("");
              }}
            />
            Yes, I will cover the processing fee so 100% of my donation goes to
            V&apos;Peters Initiative
          </label>

          <p className="text-xs text-gray-500">
            🔒 Secure 256-bit SSL Encrypted Donation
          </p>
        </div>
      </div>
    </section>
  );
};

export default Donate;