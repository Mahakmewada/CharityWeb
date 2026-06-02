import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";
import { Axios } from "@/src/lib/api/axios";

export interface ValidateCouponPayload {
  couponCode: string;
  planType?: "BOTH" | string;
  serviceId?: string;
  serviceIds?: string; 
}

export interface CreatePaymentIntentPayload {
  appointmentId: string;
  couponCode?: string;
  planType?: "BOTH" | string;
}

export interface ConfirmPaymentPayload {
  appointmentId: string;
  paymentIntentId: string;
}

export const validateCoupon = async (data: ValidateCouponPayload) => {
  const response = await Axios.post(
    API_ENDPOINTS.PAYMENT.VALIDATE_COUPON,
    data
  );

  return response.data;
};

export const createPaymentIntent = async (
  data: CreatePaymentIntentPayload
) => {
  const response = await Axios.post(
    API_ENDPOINTS.PAYMENT.CREATE_INTENT,
    data
  );

  return response.data;
};

export const confirmPayment = async (data: ConfirmPaymentPayload) => {
  const response = await Axios.post(API_ENDPOINTS.PAYMENT.CONFIRM, data);

  return response.data;
};

// 🔥 DONATION PAYMENT

export interface CreateDonationIntentPayload {
  amount: number;
  donorName: string;
  donorEmail: string;
  donorPhone?: string;
  recurring?: boolean;
  coverProcessingFee?: boolean;
}

export const createDonationPaymentIntent = async (
  data: CreateDonationIntentPayload
) => {
  const response = await Axios.post(
    API_ENDPOINTS.PAYMENT.CREATE_DONATION_INTENT,
    data
  );

  return response.data;
};