export interface AvailableDayTime {
  start: string;
  end: string;
}

export interface AvailableHours {
  monday?: AvailableDayTime;
  tuesday?: AvailableDayTime;
  wednesday?: AvailableDayTime;
  thursday?: AvailableDayTime;
  friday?: AvailableDayTime;
  saturday?: AvailableDayTime;
  sunday?: AvailableDayTime;
}

export interface ServiceChecklistItem {
  _id: string;
  title: string;
  details?: string;
  isRequired: boolean;
}

export interface ServiceFeeItem {
  _id: string;
  title: string;
  amount: number;
  description?: string;
}

export interface ServiceDownloadItem {
  _id: string;
  name: string;
  url: string;
}

export interface ServiceItem {
  _id: string;
  name: string;
  subtitle?: string;
  status: "active" | "coming_soon" | "hidden";
  bookingType: "appointment_required" | "walk_in" | "request_form" | "external_link";
  externalBookingUrl?: string;
  durationMinutes?: number;
  bufferMinutes?: number;
  locations?: string;
  availableHours?: AvailableHours;
  checklist?: ServiceChecklistItem[];
  fees?: ServiceFeeItem[];
  confirmationMessage?: string;
  downloads?: ServiceDownloadItem[];
  image?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ServicesResponse {
  success: boolean;
  data: ServiceItem[];
}