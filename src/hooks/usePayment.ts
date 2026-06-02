import { useMutation } from "@tanstack/react-query";
import { ConfirmPaymentPayload, confirmPayment, createPaymentIntent, CreatePaymentIntentPayload, validateCoupon, ValidateCouponPayload, createDonationPaymentIntent, CreateDonationIntentPayload } from "../api/payment/payment.service";


export const useValidateCoupon = () => {
  return useMutation({
    mutationFn: (payload: ValidateCouponPayload) => validateCoupon(payload),
  });
};

export const useCreatePaymentIntent = () => {
  return useMutation({
    mutationFn: (payload: CreatePaymentIntentPayload) =>
      createPaymentIntent(payload),
  });
};

export const useConfirmPayment = () => {
  return useMutation({
    mutationFn: (payload: ConfirmPaymentPayload) => confirmPayment(payload),
  });
};

export const useCreateDonationPaymentIntent = () => {
  return useMutation({
    mutationFn: (payload: CreateDonationIntentPayload) =>
      createDonationPaymentIntent(payload),
  });
};