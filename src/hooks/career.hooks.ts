import {  useQuery } from "@tanstack/react-query";
import { applyCareer, getCareers } from "../api/career/career.service";
import { useMutation } from "@tanstack/react-query";

export type GetCareersParams = {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
};


export const useGetCareers = (params: GetCareersParams) => {
  return useQuery({
    queryKey: ["careers", params.page, params.limit, params.status, params.search],
    queryFn: () => getCareers(params),
  });
};

export const useApplyCareer = () => {
  return useMutation({
    mutationFn: (payload: FormData) => applyCareer(payload),
  });
};
