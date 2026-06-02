import { useMutation, useQuery } from "@tanstack/react-query";
import {
  createWalkinAppointment,
  getServiceById,
} from "../api/services/services.service";

export default function useGetServiceById(id: string | null) {
  return useQuery({
    queryKey: ["service-by-id", id ?? ""],
    queryFn: () => getServiceById(id as string),
    enabled: typeof id === "string" && !!id,
  });
}

type AppointmentPayload = {
  name: string;
  email: string;
  phone: string;
  notes: string;
  serviceIds:string[];
  appointmentDate: string;
  appointmentTime: string;
};

export const useCreateWalkinAppointment = () => {
  return useMutation({
    mutationFn: (payload: AppointmentPayload) =>
      createWalkinAppointment(payload),
  });
};