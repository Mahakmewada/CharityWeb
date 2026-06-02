import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUserProfile, updateUserProfile } from "../api/user/user.service";

export const useUserProfile = (id: string) => {
  return useQuery({
    queryKey: ["user-profile", id],
    queryFn: () => getUserProfile(id),
    enabled: !!id, 
    staleTime: 1000 * 60 * 5, 
  });
};

export const useUpdateUserProfile = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (profileData: any) => updateUserProfile(id, profileData),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["user-profile", id],
      });
    },
  });
};