// import { mockPages } from "./mockPages";


// export async function getPage(slug: string) {
//   return mockPages[slug] || null;
// }
import { getPageBySlug } from "@/src/api/pages/pages.service";

export async function getPage(slug: string) {
  try {
    const response = await getPageBySlug(slug);
    return response || null;
  } catch (error) {
    console.error("Failed to fetch page:", error);
    return null;
  }
}