import { useMutation } from "@tanstack/react-query";
import { loginUser } from "@/src/api/auth/auth.service";
import { LoginPayload, LoginResponse } from "@/src/api/auth/auth.types";

export const useLogin = () => {
  return useMutation<LoginResponse, Error, LoginPayload>({
    mutationFn: loginUser,
  });
};