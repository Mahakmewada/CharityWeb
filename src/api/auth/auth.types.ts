export interface LoginPayload {
  email: string;
  password: string;
}

export interface UserType {
  _id: string;
  name?: string;
  email: string;
  role?: string;
}

export interface LoginResponse {
  data: any;
  success: boolean;
  message: string;
  token?: string;
  user?: UserType;
}