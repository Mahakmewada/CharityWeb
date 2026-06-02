import { Axios } from "@/src/lib/api/axios";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";
import { BrandingData, BrandingResponse } from "./branding.types";

export const getBranding = async (): Promise<BrandingData> => {
  const response = await Axios.get<BrandingResponse>(
    API_ENDPOINTS.BRANDING.GET_BRANDING
  );

  return response.data.data;
};