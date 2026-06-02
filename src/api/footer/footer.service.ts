import { Axios } from "@/src/lib/api/axios";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";
import { FooterResponse, FooterData } from "./footer.types";

export const getFooterData = async (): Promise<FooterData> => {
  const response = await Axios.get<FooterResponse>(API_ENDPOINTS.FOOTER.GET_FOOTER);
  return response.data.data;
};