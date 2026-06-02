export interface LogHoursPayload {
  volunteerId?: string; 
  activity: string;
  date: string;
  startTime: string;
  endTime: string;
  totalHours: string;
  comments: string;
  attachment: string;
}

export interface LogHoursResponse {
  message: string;
  data?: any;
}

export type GetVolunteerHoursParams = {
  volunteerId: string;
  page?: number;
  limit?: number;
  activity?: string;
  search?: string;
  from?: string;
  to?: string;
  status?: string;
};

export type GetVolunteerShiftsParams = {
  volunteerId: string;
  page?: number;
  limit?: number;
  activity?: string;
  search?: string;
  from?: string;
  to?: string;
  status?: string;
};
export type CreateAvailabilityPayload = {
  volunteerId: string;
  slots: {
    shiftId: string;
    days: string[];
  }[];
  repeat: string;
  repeatUntil: string;
  notes?: string;
  createdBy: string;
};