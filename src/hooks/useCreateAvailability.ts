import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast"; 
import { createVolunteerAvailability, getVolunteerAvailability } from "../api/volunteer/volunteer.service";

export const useCreateAvailability = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVolunteerAvailability,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["volunteer-availability"] });
      toast.success("Availability updated successfully!");
    },
    onError: (error: any) => {
      const message = error?.response?.data?.message || "Failed to update availability";
      toast.error(message);
    },
  });
};

export const useAvailability = (params: {
  volunteerId: string;
  page?: number;
  limit?: number;
}) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: [
      "volunteer_availability",
      params.volunteerId,
      params.page,
      params.limit,
    ],
    queryFn: () => getVolunteerAvailability(params),
    enabled: !!params.volunteerId,
  });

  const mutation = useMutation({
    mutationFn: createVolunteerAvailability,

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["volunteer_availability", variables.volunteerId],
      });

      toast.success("Availability updated successfully!");
    },

    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        "Failed to update availability";
      toast.error(message);
    },
  });

  return {
    ...query,             
    createAvailability: mutation.mutate,
    isSubmitting: mutation.isPending,
  };
};