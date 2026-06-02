import { useQuery } from "@tanstack/react-query";
import { getFooterData } from "@/src/api/footer/footer.service";

export const useGetFooterData = () => {
  return useQuery({
    queryKey: ["footer-data"],
    queryFn: getFooterData,
  });
};