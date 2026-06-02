import Announcements from "@/src/components/volunteer/Announcements";

export const API_ENDPOINTS = {
  Upload: {
    Upload: "/upload/single",
  },
  PAGES: {
    GET_ALL: "/pages",
    GET_BY_SLUG: (slug: string) => `/pages/public/${slug}`,
    GET_MENU: "/pages/public/menu",
  },
  AUTH: {
    LOGIN: "/auth/login",
  },
  FOOTER: {
    GET_FOOTER: "/footer-content",
  },
  CONTACT_INFO: {
    GET_CONTACT_INFO: "/contact-info",
  },
  BRANDING: {
    GET_BRANDING: "/branding",
  },
  CATEGORIES: {
    GET_ALL: "/categories",
  },
  SERVICES: {
    GET_ALL: "/services",
    GET_BY_ID: (id: string) => `/services/${id}`,
    BOOK_WALKIN: "/appointments/book-appointment",
  },
  VOLUNTEER: {
    LOG_HOURS: "/volunteer-hours",
    MY_HOURS: "/volunteer-hours/my",
    SHIFTS: "/volunteer-shifts",
    SLOT:"/shifts",
    AVAILABILITY: "/volunteer-availability"

  },
  DONATIONS: {
    CREATE: "/donations/online",
    CREATE_PICKUP_REQUEST: "/donations/pickup-request",
  },
  CAREER: {
    GET_CAREER: "/careers",
    APPLY: "/career-applications"
  },
  USERS: {
    GET_PROFILE: (id: string) => `/users/${id}`,
    UPDATE_PROFILE: (id: string) => `/users/${id}`,
  },
  Announcements: {
    GET_UPCOMING: "announcements/latest-upcoming"
  },
PAYMENT: {
  VALIDATE_COUPON: "/payments/validate-coupon",
  CREATE_INTENT: "/payments/create-intent",
  CONFIRM: "/payments/confirm",
  CREATE_DONATION_INTENT: "/payments/create-donation-intent",
},
};