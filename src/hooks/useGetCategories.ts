import { useQuery } from "@tanstack/react-query";
import { getAllCategories } from "../api/categories/categories.service";

export const useGetCategories = () => {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getAllCategories,
  });
};
