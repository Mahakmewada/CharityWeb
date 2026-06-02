import { API_ENDPOINTS } from "@/src/lib/api/api-endpoints";
import { CmsPageResponse, PublicMenuItem } from "./pages.types";
import { Axios } from "@/src/lib/api/axios";

export const getPageBySlug = async (
    slug: string
): Promise<CmsPageResponse> => {
    const response = await Axios.get(API_ENDPOINTS.PAGES.GET_BY_SLUG(slug));
    return response.data.data;
};

export const getPublicMenu = async (): Promise<PublicMenuItem[]> => {
  const response = await Axios.get(API_ENDPOINTS.PAGES.GET_MENU);
  return response.data.data || [];
};