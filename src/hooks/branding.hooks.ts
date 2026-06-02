import { useQuery } from "@tanstack/react-query";
import { getBranding } from "@/src/api/branding/branding.service";

export const useGetBranding = () => {
  return useQuery({
    queryKey: ["branding"],
    queryFn: getBranding,
  });
};