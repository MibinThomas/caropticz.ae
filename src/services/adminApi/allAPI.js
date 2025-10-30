// bookings

import SERVER_URL from "../baseUrl";
import { commonAPI } from "../commonAPI";

export const getAllUserBookings = async (reqHeader) => {
  return await commonAPI("GET", `${SERVER_URL}/admin/bookings`, "", reqHeader);
};

export const getBookingStats = async (period, reqHeader) => {
  return await commonAPI(
    "GET",
    `${SERVER_URL}/admin/bookings/stats?period=${period}`,
    "",
    reqHeader
  );
};

export const fetchAllNotification = async () => {
  return await commonAPI("GET", `${SERVER_URL}/admin/notifications`);
};

export const markNotificationAsRead = async (id) => {
  return await commonAPI(
    "PATCH",
    `${SERVER_URL}/admin/notifications/${id}/read`
  );
}

// get all services

export const getAllServicesAPI = async (reqHeader) => {
  return await commonAPI("GET", `${SERVER_URL}/admin/services`, "", reqHeader);
};

