import { useQuery } from "@tanstack/react-query";
import {
  getLatestUpcomingAnnouncement,
  getAnnouncements,
  LatestUpcomingAnnouncementResponse,
  AnnouncementListResponse,
} from "../api/announcement/announcement.service";

/* =========================
   Latest Upcoming Hook
========================= */

export const useGetLatestUpcomingAnnouncement = () => {
  return useQuery<LatestUpcomingAnnouncementResponse>({
    queryKey: ["latest-upcoming-announcement"],
    queryFn: getLatestUpcomingAnnouncement,
  });
};

/* =========================
   Announcements List Hook
========================= */

export const useGetAnnouncements = (params?: {
  page?: number;
  limit?: number;
  event?: string;
  search?: string;
}) => {
  return useQuery<AnnouncementListResponse>({
    queryKey: ["announcements", params],
    queryFn: () => getAnnouncements(params),
  
  });
};