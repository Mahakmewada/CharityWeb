import { Axios } from "@/src/lib/api/axios";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";
import { LoginPayload, LoginResponse } from "./auth.types";

export const loginUser = async (
  payload: LoginPayload
): Promise<LoginResponse> => {
  const response = await Axios.post(API_ENDPOINTS.AUTH.LOGIN, payload);
  return response.data;
};