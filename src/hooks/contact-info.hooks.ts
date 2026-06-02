"use client";
import { useQuery } from "@tanstack/react-query";
import { getContactInfo } from "@/src/api/contact-info/contact-info.service";

export const useGetContactInfo = () => {
  return useQuery({
    queryKey: ["contact-info"],
    queryFn: getContactInfo,
  });
};