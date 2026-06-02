import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";

import {
  getAllShifts,
  getVolunteerShifts,
  createVolunteerAvailability,
  updateVolunteerAvailability,
  deleteVolunteerAvailability,
} from "../api/volunteer/volunteer.service";

import { GetVolunteerShiftsParams } from "../api/volunteer/volunteer.types";

/* -------------------- GET ALL SHIFTS -------------------- */
type GetAllShiftsParams = {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
};

export const useGetAllShifts = (params?: GetAllShiftsParams) => {
  return useQuery({
    queryKey: [
      "all_shifts",
      params?.page ?? 1,
      params?.limit ?? 50,
      params?.search ?? "",
      params?.status ?? "",
    ],
    queryFn: async () => {
      const res = await getAllShifts(params);
      return res?.data || res?.items || [];
    },
    placeholderData: keepPreviousData,
  });
};

/* -------------------- GET VOLUNTEER SHIFTS -------------------- */
export const useGetVolunteerShifts = (params: GetVolunteerShiftsParams) => {
  return useQuery({
    queryKey: [
      "volunteer_shifts",
      params.volunteerId,
      params.page ?? 1,
      params.limit ?? 10,
      params.status ?? "",
      params.search ?? "",
      params.activity ?? "",
      params.from ?? "",
      params.to ?? "",
    ],
    queryFn: () => getVolunteerShifts(params),
    enabled: !!params.volunteerId,
    placeholderData: keepPreviousData,
  });
};

/* -------------------- CREATE AVAILABILITY -------------------- */
export const useCreateAvailability = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVolunteerAvailability,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["volunteer_availability"],
      });
    },
  });
};

/* -------------------- UPDATE AVAILABILITY -------------------- */
export const useUpdateAvailability = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: any;
    }) => updateVolunteerAvailability(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["volunteer_availability"],
      });
    },
  });
};

/* -------------------- DELETE AVAILABILITY -------------------- */
export const useDeleteAvailability = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteVolunteerAvailability(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["volunteer_availability"],
      });
    },
  });
};