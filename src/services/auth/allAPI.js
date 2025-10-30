import SERVER_URL from "../baseUrl";
import { commonAPI } from "../commonAPI";

export const registerAPI = async (reqBody) => {
  return await commonAPI("POST", `${SERVER_URL}/auth/register`, reqBody, {});
};

export const registeredOtpVerify = async (reqBody) => {
  return await commonAPI(
    "POST",
    `${SERVER_URL}/auth/register/otp-verify`,
    reqBody,
    {}
  );
};

export const loginAPI = async (reqBody) => {
  return await commonAPI("POST", `${SERVER_URL}/auth/login`, reqBody, {});
};

export const forgotPasswordAPI = async (reqBody) => {
  return await commonAPI(
    "POST",
    `${SERVER_URL}/auth/forgot-password`,
    reqBody,
    {}
  );
};

export const verifyOTPAPI = async (reqBody) => {
  return await commonAPI("POST", `${SERVER_URL}/auth/verify-otp`, reqBody, {});
};

export const resetPasswordAPI = async (reqBody) => {
  return await commonAPI(
    "POST",
    `${SERVER_URL}/auth/reset-password`,
    reqBody,
    {}
  );
};

// get user details
export const getMeAPI = async (id, reqHeader) => {
  return await commonAPI("GET", `${SERVER_URL}/auth/me/${id}`, "", reqHeader);
};

export const updateMeAPI = async (id, reqBody, reqHeader) => {
  return await commonAPI(
    "PUT",
    `${SERVER_URL}/auth/update/${id}`,
    reqBody,
    reqHeader
  );
};
