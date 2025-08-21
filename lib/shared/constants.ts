export const API_ENDPOINTS = {
  // Auth endpoints
  LOGIN: "/auth/login",
  REFRESH_TOKEN: "/auth/refresh",

  // Instructor endpoints
  INSTRUCTORS: "/instructor/all",
  CREATE_INSTRUCTOR: "/instructor/create",
  UPDATE_INSTRUCTOR: "/instructor/update",
  DELETE_INSTRUCTOR: "/instructor/delete",
  INSTRUCTOR_BY_ID: "/instructor/by-id",

  // Course endpoints
  GET_ALL_COURSES: "/course/all",
  CREATE_COURSE: "/course/create",
  DELETE_COURSE: "/course/delete",
  UPDATE_COURSE: "/course/update",
  COURSE_BY_ID: "/course/:id",

  // Contact endpoints
  GET_ALL_INQUIRIES: "/contactUs/all",
  CREATE_INQUIRY: "/contactUs/create",
  DELETE_INQUIRY: "/contactUs/delete",
  UPDATE_INQUIRY: "/contactUs/update",
  INQUIRY_BY_ID: "/contactUs/:id",

  // Booking endpoints
  GET_ALL_BOOKINGS: "/bookings/list",
  CREATE_BOOKING: "/bookings/create",
  DELETE_BOOKING: "/bookings/:id",
  UPDATE_BOOKING: "/bookings/update",
  BOOKING_BY_ID: "/bookings/:id",
} as const;

export const TOKEN_STORAGE_KEYS = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  USER_DATA: "user_data",
} as const;

export const AUTH_CONFIG = {
  TOKEN_REFRESH_THRESHOLD: 5 * 60 * 1000, // 5 minutes before expiry
  SESSION_TIMEOUT: 24 * 60 * 60 * 1000, // 24 hours
} as const;
