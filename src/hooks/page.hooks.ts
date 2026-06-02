import { useQuery } from "@tanstack/react-query";
import { getPublicMenu } from "../api/pages/pages.service";

export const useGetPublicMenu = () => {
  return useQuery({
    queryKey: ["public-menu"],
    queryFn: getPublicMenu,
  });
};