import SERVER_URL from "../baseUrl";
import { commonAPI } from "../commonAPI";

export const bookingServiceAPI = async (reqBody, reqHeader) => {
  return await commonAPI("POST", `${SERVER_URL}/bookings`, reqBody, reqHeader);
};

// bookings

export const getAllUserBookingsAPI = async (userId, reqHeader) => {
  return await commonAPI(
    "GET",
    `${SERVER_URL}/bookings/user/${userId}`,
    "",
    reqHeader
  );
};

// get uncompleted bookings
export const getPendingBookingsAPI = async (userId, reqHeader) => {
  return await commonAPI(
    "GET",
    `${SERVER_URL}/bookings/uncompleted?userId=${userId}`,
    "",
    reqHeader
  );
};

export const getAllUsersApi = async () => {
  return await commonAPI("GET", `${SERVER_URL}/admin/users`, "", {});
};

export const toggleBlockUserApi = async (userId, block) => {
  return await commonAPI(
    "PATCH",
    `${SERVER_URL}/admin/block-unblock/${userId}`
  );
};

export const submitContactForm = async (data) => {
  return await commonAPI("POST", `${SERVER_URL}/contact`, data);
};
