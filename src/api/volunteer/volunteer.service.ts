import { Axios } from "@/src/lib/api/axios";
import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";
import { CreateAvailabilityPayload, GetVolunteerHoursParams, GetVolunteerShiftsParams } from "./volunteer.types";

export const createLogHours = async (payload: FormData) => {
  const response = await Axios.post(
    API_ENDPOINTS.VOLUNTEER.LOG_HOURS,
    payload,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};




export const getMyVolunteerHours = async (
  params: GetVolunteerHoursParams
) => {
  const query = new URLSearchParams();

  query.append("volunteerId", params.volunteerId);
  query.append("page", String(params.page ?? 1));
  query.append("limit", String(params.limit ?? 10));

  if (params.activity) query.append("activity", params.activity);
  if (params.search) query.append("search", params.search);
  if (params.from) query.append("from", params.from);
  if (params.to) query.append("to", params.to);
  if (params.status) query.append("status", params.status);

  const response = await Axios.get(
    `${API_ENDPOINTS.VOLUNTEER.MY_HOURS}?${query.toString()}`
  );

  return response.data;
};

export const getVolunteerShifts = async (
  params: GetVolunteerShiftsParams
) => {
  const query = new URLSearchParams();

  query.append("volunteerId", params.volunteerId);

  if (params.from) query.append("from", params.from);
  if (params.to) query.append("to", params.to);
  if (params.status) query.append("status", params.status);
  if (params.search) query.append("search", params.search);
  if (params.activity) query.append("activity", params.activity);
  query.append("page", String(params.page ?? 1));
  query.append("limit", String(params.limit ?? 10));


  const response = await Axios.get(
    `${API_ENDPOINTS.VOLUNTEER.SHIFTS}?${query.toString()}`
  );
  return response.data;
};

export const getVolunteerShiftsWithFilters = async (
  params: GetVolunteerShiftsParams & {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
    activity?: string;
  }
) => {
  const query = new URLSearchParams();

  query.append("volunteerId", params.volunteerId);
  query.append("page", String(params.page ?? 1));
  query.append("limit", String(params.limit ?? 10));

  if (params.status) query.append("status", params.status);
  if (params.search) query.append("search", params.search);
  if (params.activity) query.append("activity", params.activity);
  if (params.from) query.append("from", params.from);
  if (params.to) query.append("to", params.to);

  const response = await Axios.get(
    `${API_ENDPOINTS.VOLUNTEER.SHIFTS}?${query.toString()}`
  );

  return response.data;
};
export const createVolunteerAvailability = async (payload: CreateAvailabilityPayload) => {
  const response = await Axios.post(
    API_ENDPOINTS.VOLUNTEER.AVAILABILITY,
    payload
  );
  return response.data;
};
export const getVolunteerAvailability = async (params: {
  volunteerId: string;
  page?: number;
  limit?: number;
}) => {
  const query = new URLSearchParams();

  query.append("volunteerId", params.volunteerId);
  query.append("page", String(params.page ?? 1));
  query.append("limit", String(params.limit ?? 10));

  const response = await Axios.get(
    `${API_ENDPOINTS.VOLUNTEER.AVAILABILITY}?${query.toString()}`
  );

  return response.data;
};
export const updateVolunteerAvailability = async (
  id: string,
  payload: CreateAvailabilityPayload
) => {
  const response = await Axios.put(
    `${API_ENDPOINTS.VOLUNTEER.AVAILABILITY}/${id}`,
    payload
  );

  return response.data;
};
export const deleteVolunteerAvailability = async (id: string) => {
  const response = await Axios.delete(
    `${API_ENDPOINTS.VOLUNTEER.AVAILABILITY}/${id}`
  );

  return response.data;
};
export const getAllShifts = async (params?: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) => {
  const query = new URLSearchParams();

  if (params?.page) query.append("page", String(params.page));
  if (params?.limit) query.append("limit", String(params.limit));
  if (params?.search) query.append("search", params.search);
  if (params?.status) query.append("status", params.status);


  const response = await Axios.get(
    `${API_ENDPOINTS.VOLUNTEER.SLOT}?isActive=true`
  );

  return response.data;
};