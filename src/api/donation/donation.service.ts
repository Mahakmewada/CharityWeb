import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";
import { Axios } from "@/src/lib/api/axios";

export interface CreateDonationPayload {
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  amount: number;
  recurring: boolean;
  coverProcessingFee: boolean;
  paymentMethod: "CARD" | "UPI" | "NETBANKING";
  transactionId: string;
  receiptUrl: string;
  status: "SUCCESS" | "FAILED" | "PENDING";
}

export interface CreatePickupRequestPayload {
  fullName: string;
  email: string;
  phone: string;
  pickupAddress: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

export const createDonation = async (data: CreateDonationPayload) => {
  const response = await Axios.post(API_ENDPOINTS.DONATIONS.CREATE, data);
  return response.data;
};

export const createPickupRequest = async (
  data: CreatePickupRequestPayload
) => {
  const response = await Axios.post(
    API_ENDPOINTS.DONATIONS.CREATE_PICKUP_REQUEST,
    data
  );

  return response.data;
};