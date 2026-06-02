import { Axios } from "@/src/lib/api/axios";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";

export const getCareers = async (params?: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}) => {
  const query = new URLSearchParams();

  query.append("page", String(params?.page ?? 1));
  query.append("limit", String(params?.limit ?? 10));

  if (params?.status) query.append("status", params.status);
  if (params?.search) query.append("search", params.search);

  const response = await Axios.get(
    `${API_ENDPOINTS.CAREER.GET_CAREER}?${query.toString()}`
  );

  return response.data;
};

export const applyCareer = async (payload: FormData) => {
  const response = await Axios.post(
    API_ENDPOINTS.CAREER.APPLY,
    payload,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};