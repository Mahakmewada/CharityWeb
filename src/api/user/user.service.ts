import { Axios } from "@/src/lib/api/axios";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";


export const getUserProfile = async (id: string) => {
  const response = await Axios.get(API_ENDPOINTS.USERS.GET_PROFILE(id));
  return response.data; 
};

export const updateUserProfile = async (id: string, profileData: any) => {
  const response = await Axios.put(API_ENDPOINTS.USERS.UPDATE_PROFILE(id), profileData);
  return response.data; 
}