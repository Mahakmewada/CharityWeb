import { Axios } from "@/src/lib/api/axios";

/* =========================
   TYPES
========================= */

export type AnnouncementAttachment = {
  fileName: string;
  fileUrl: string;
  fileType: string;
  link: string;
};

export type AnnouncementItem = {
  _id: string;
  title: string;
  audience: string;
  priority: string;
  type: string;
  message: string;

  // Dates (API inconsistency handled)
  date?: string;
  startDate?: string;
  endDate: string | null;

  event?: string;

  sendNotification: boolean;
  pinAnnouncement: boolean;

  status: string;
  isActive: boolean;

  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;

  createdBy: string | null;
  updatedBy: string | null;

  description?: string;
  link?: string;

  attachment: AnnouncementAttachment;

  __v: number;
};

export type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

/* =========================
   RESPONSES
========================= */

export type AnnouncementListResponse = {
  success: boolean;
  items: AnnouncementItem[];
  pagination: Pagination;
};

export type LatestUpcomingAnnouncementResponse = {
  success: boolean;
  message: string;
  data: AnnouncementItem | null;
};

/* =========================
   SERVICES
========================= */

/**
 * Get latest upcoming announcement
 */
export const getLatestUpcomingAnnouncement =
  async (): Promise<LatestUpcomingAnnouncementResponse> => {
    const response = await Axios.get("/announcements/latest-upcoming");
    return response.data;
  };

/**
 * Get announcements list with filters
 */
export const getAnnouncements = async (params?: {
  page?: number;
  limit?: number;
  event?: string;
  search?: string;
}): Promise<AnnouncementListResponse> => {
  const response = await Axios.get("/announcements", {
    params: {
      page: params?.page ?? 1,
      limit: params?.limit ?? 10,
      ...(params?.event && { event: params.event }),
      ...(params?.search && { search: params.search }),
    },
  });

  return response.data;
};