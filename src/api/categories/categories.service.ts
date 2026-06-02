import { Axios } from "@/src/lib/api/axios";
import { CategoriesResponse } from "./categories.types";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";

export const getAllCategories = async () => {
  const response = await Axios.get<CategoriesResponse>(API_ENDPOINTS.CATEGORIES.GET_ALL);
  return response.data.data;
};