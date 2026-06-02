import { Axios } from "@/src/lib/api/axios";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";

export const uploadFile = async (payload: FormData) => {
  
  const response = await Axios.post(API_ENDPOINTS.Upload.Upload, payload, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};