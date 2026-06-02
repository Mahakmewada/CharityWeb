import { useMutation } from "@tanstack/react-query";
import { Axios } from "@/src/lib/api/axios";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";
import { LogHoursPayload, LogHoursResponse } from "../api/volunteer/volunteer.types";

export const useCreateLogHours = () => {
  return useMutation<LogHoursResponse, Error, LogHoursPayload>({
    mutationFn: async (payload: LogHoursPayload) => {
      const response = await Axios.post(API_ENDPOINTS.VOLUNTEER.LOG_HOURS, payload);
      return response.data;
    },
  });
};