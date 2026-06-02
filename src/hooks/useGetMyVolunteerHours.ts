"use client";

import { useQuery } from "@tanstack/react-query";
import { getMyVolunteerHours } from "../api/volunteer/volunteer.service";
import { GetVolunteerHoursParams } from "../api/volunteer/volunteer.types";


export default function useGetMyVolunteerHours(
  params: GetVolunteerHoursParams
) {
  return useQuery({
    queryKey: ["my-volunteer-hours", params],
    queryFn: () => getMyVolunteerHours(params),
    enabled: !!params.volunteerId,
    placeholderData: (prev) => prev,    
  });
}