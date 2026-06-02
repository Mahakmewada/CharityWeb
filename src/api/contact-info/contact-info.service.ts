import { Axios } from "@/src/lib/api/axios";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";
import {
  ContactInfoData,
  ContactInfoResponse,
} from "./contact-info.types";

export const getContactInfo = async (): Promise<ContactInfoData> => {
  const response = await Axios.get<ContactInfoResponse>(
    API_ENDPOINTS.CONTACT_INFO.GET_CONTACT_INFO
  );

  return response.data.data;
};