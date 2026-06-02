import { Axios } from "@/src/lib/api/axios";
import { ServicesResponse } from "./services.types";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";

export const getAllServices = async () => {
  const response = await Axios.get<ServicesResponse>(API_ENDPOINTS.SERVICES.GET_ALL);
  return response.data.data;
};

export const getServiceById = async (id: string) => {
  const response = await Axios.get(API_ENDPOINTS.SERVICES.GET_BY_ID(id));
  return response.data.data;
}

export const createWalkinAppointment = async (payload: {
  name: string;
  email: string;
  phone: string;
  serviceIds:string[];
  appointmentDate: string;
  appointmentTime: string;
}) => {
  const response = await Axios.post(API_ENDPOINTS.SERVICES.BOOK_WALKIN, payload);
  return response.data;
};
