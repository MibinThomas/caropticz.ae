"use client";

import Link from "next/link";
import React, { useState } from "react";
import "./auth.css";
import Image from "next/image";
import ForgotPassword from "@/src/components/auth/ForgotPassword";
import { toast } from "react-toastify";
import {
  loginAPI,
  registerAPI,
  registeredOtpVerify,
} from "@/src/services/auth/allAPI";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUser } from "@/src/store/slices/authSlice";

function Auth() {
  const [isRegister, setIsRegister] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [isOtpStage, setIsOtpStage] = useState(false);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const dispatch = useDispatch();
  const [inputData, setInputData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const router = useRouter();

  // Function to handle input changes
  const handleInputChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setInputData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Function to handle registration
  const handleRegister = async (e) => {
    e.preventDefault();
    const { name, email, password } = inputData;
    if (!name || !email || !password) {
      toast.info("Please fill all the fields");
    } else {
      try {
        const result = await registerAPI(inputData);
        console.log(result);
        if (result.status === 201) {
          toast.success(result.data.message);
          // go to OTP stage immediately
          setIsOtpStage(true);

          // keep email (needed for verification)
          setInputData({
            email,
            password: "",
            name: "",
          });
        } else {
          toast.error(result.response.data.message || "Registration failed");
        }
      } catch (error) {
        console.log("Error during registration:", error);
      }
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { email, password } = inputData;
      if (!email || !password) {
        toast.info("Please fill all the fields");
      } else {
        const result = await loginAPI({ email, password });
        console.log(result);

        if (result.status === 200) {
          toast.success(result.data.message);
          // console.log(result.data.user);
          sessionStorage.setItem("user", JSON.stringify(result.data.user));
          sessionStorage.setItem("token", result.data.token);

          dispatch(
            setUser({
              user: result.data.user,
              token: result.data.token,
              role: result.data.user.role,
            })
          );

          setInputData({ email: "", password: "" });

          setTimeout(() => {
            if (result.data.user.role === "admin") {
              router.push("/admin/dashboard");
            } else {
              router.push("/");
            }
          }, 2000);
        } else {
          toast.error(result.response.data.message || "Login failed");
        }
      }
    } catch (error) {
      console.log("Error during login:", error);
    }
  };

  // console.log("Input Data:", inputData);

  // Handle OTP input change
  const handleOTPChange = (e, index) => {
    const value = e.target.value;
    if (!/^\d?$/.test(value)) return; // Only allow digits

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto move forward
    if (value && index < otp.length - 1) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] === "") {
        if (index > 0) {
          document.getElementById(`otp-${index - 1}`)?.focus();
          const newOtp = [...otp];
          newOtp[index - 1] = "";
          setOtp(newOtp);
        }
      } else {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }

    // if (e.key === "Enter") {
    //   handleVerifyOtp();
    // }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("Text").trim().slice(0, 4);
    if (!/^\d+$/.test(pasteData)) return;

    const newOtp = [...otp];
    for (let i = 0; i < pasteData.length; i++) {
      newOtp[i] = pasteData[i];
    }
    setOtp(newOtp);

    const nextInput = document.getElementById(`otp-${pasteData.length - 1}`);
    nextInput?.focus();
  };
  const handleVerifyOtp = async () => {
    if (!otp.every((d) => d !== "")) {
      toast.error("Please enter the full OTP");
      return;
    }
    const enteredOtp = otp.join("");
    setIsVerifying(true);

    try {
      const result = await registeredOtpVerify({
        email: inputData.email,
        otp: enteredOtp,
      });

      if (result.status === 200) {
        toast.success("OTP Verified Successfully!");
        setIsOtpStage(false); // go back to login
        setIsRegister(false); // make sure it's login form
        setOtp(["", "", "", ""]);
      } else {
        toast.error(
          result.response?.data?.message || "OTP verification failed"
        );
        setOtp(["", "", "", ""]);
      }
    } catch (error) {
      console.log("Error verifying OTP:", error);
      toast.error("OTP verification failed");
    } finally {
      setIsVerifying(false);
    }
  };

  // const handleResend = () => {
  //   setIsOTPSent(false);
  //   setOtp(["", "", "", ""]);
  //   handleOtpButtonClick();
  // };

  return (
    <section className="w-full min-h-screen">
      <div
        className="w-full h-screen flex items-center justify-end overlay-login-bg"
        style={{
          backgroundImage: `url('/assets/images/login/login-ui-3.jpeg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container flex items-center lg:justify-start justify-center">
          {isForgotPassword ? (
            <ForgotPassword setIsForgotPassword={setIsForgotPassword} />
          ) : (
            <div className="z-50 flex items-center justify-center">
              <form className="md:w-[400px] w-full glassy-container rounded-3xl p-8">
                <div className="flex flex-col gap-6">
                  {/* ===================== OTP UI ===================== */}
                  {isOtpStage ? (
                    <>
                      <h2 className="text-white text-center text-2xl font-semibold mb-2">
                        {isVerifying ? "Verifying OTP..." : "Verify OTP"}
                      </h2>
                      <p className="text-sm text-center text-white font-medium">
                        Please enter the 4-digit OTP sent to{" "}
                        <strong>{inputData.email}</strong>
                      </p>

                      <div className="flex items-center justify-evenly my-4">
                        {otp.map((digit, index) => (
                          <input
                            key={index}
                            id={`otp-${index}`}
                            type="text"
                            maxLength={1}
                            value={digit}
                            disabled={isVerifying}
                            onChange={(e) => handleOTPChange(e, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            onPaste={handlePaste}
                            className={`w-[60px] px-4 py-3 text-center text-xl border rounded ${
                              isVerifying
                                ? "bg-gray-300"
                                : "bg-white text-black"
                            }`}
                          />
                        ))}
                      </div>

                      {/* Send or Verify Button */}
                      <button
                        type="button"
                        onClick={handleVerifyOtp}
                        disabled={isVerifying}
                        className={`w-full py-3 ${
                          !isVerifying ? "bg-green-600" : "bg-[#ff330f]"
                        } text-white font-bold text-sm rounded hover:bg-red-500 transition duration-300`}
                      >
                        {isVerifying ? "Verifying..." : "Verify OTP"}
                      </button>
                    </>
                  ) : (
                    <>
                      <h2 className="text-white text-center text-2xl font-semibold mb-2">
                        {isRegister ? "Register" : "Login"}
                      </h2>
                      {isRegister && (
                        <input
                          name="name"
                          onChange={handleInputChange}
                          value={inputData.name}
                          type="text"
                          placeholder="Username"
                          className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                        />
                      )}

                      <input
                        name="email"
                        onChange={handleInputChange}
                        value={inputData.email}
                        type="email"
                        placeholder="Email"
                        required
                        className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                      />

                      <input
                        name="password"
                        onChange={handleInputChange}
                        value={inputData.password}
                        type="password"
                        required
                        placeholder="Password"
                        className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50  placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                      />

                      {!isRegister && (
                        <div className="flex items-center justify-between w-full -mt-3">
                          <div className="flex items-center justify-start">
                            <div className="checkbox-wrapper-12 mr-2">
                              <div className="cbx">
                                <input id="cbx-12" type="checkbox" />
                                <label htmlFor="cbx-12"></label>
                                <svg
                                  width="15"
                                  height="14"
                                  viewBox="0 0 15 14"
                                  fill="none"
                                >
                                  <path d="M2 8.36364L6.23077 12L13 2"></path>
                                </svg>
                              </div>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                version="1.1"
                              >
                                <defs>
                                  <filter id="goo-12">
                                    <feGaussianBlur
                                      in="SourceGraphic"
                                      stdDeviation="4"
                                      result="blur"
                                    ></feGaussianBlur>
                                    <feColorMatrix
                                      in="blur"
                                      mode="matrix"
                                      values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -7"
                                      result="goo-12"
                                    ></feColorMatrix>
                                    <feBlend
                                      in="SourceGraphic"
                                      in2="goo-12"
                                    ></feBlend>
                                  </filter>
                                </defs>
                              </svg>
                            </div>
                            <p className="md:text-sm text-[12px] text-white hover:text-[#ff330f] font-normal  ">
                              Remember me
                            </p>
                          </div>
                          <button
                            onClick={() => setIsForgotPassword(true)}
                            title="forgot-password"
                            className="md:text-sm text-[12px] text-white hover:text-[#ff330f] font-normal hover:underline  "
                          >
                            Forgot Password?
                          </button>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={isRegister ? handleRegister : handleLogin}
                        className="w-full py-3 bg-[#ff330f] text-white font-bold text-sm rounded focus:bg-[#ff330f]/80 focus:translate-y-[10px] hover:bg-red-500 transition duration-100 active:translate-y-[5px] active:shadow-md"
                      >
                        {isRegister ? "Sign Up" : "Sign In"}
                      </button>

                      <div className="flex items-center gap-2 w-full">
                        <span className="flex-1 h-[1px] bg-white/30"></span>
                        <span className="text-white text-sm whitespace-nowrap font-semibold">
                          or sign in with
                        </span>
                        <span className="flex-1 h-[1px] bg-white/30"></span>
                      </div>

                      <div className="flex items-center justify-center gap-4">
                        <button
                          type="submit"
                          className="py-2 flex items-center justify-center gap-2 w-1/2 text-white text-sm border border-white/20"
                        >
                          <Image
                            width={30}
                            height={30}
                            src="/assets/svg/google.svg"
                            alt="google-icon"
                            title="google-icon"
                          />
                          Google
                        </button>
                        <button
                          type="submit"
                          className="py-2  flex items-center justify-center w-1/2 gap-2 text-white border text-sm border-white/20 "
                        >
                          <Image
                            width={30}
                            height={30}
                            src="/assets/svg/facebook.svg"
                            alt="facebook-icon"
                            title="facebook-icon"
                          />
                          Facebook
                        </button>
                      </div>

                      <div className="flex items-center justify-end text-white gap-2 mt-[-10px]">
                        {isRegister ? (
                          <div className="w-full flex items-center justify-center gap-2 mt-3">
                            <span className="text-sm ">
                              Already have an account?
                            </span>
                            <button
                              onClick={() => setIsRegister(false)}
                              type="button"
                              className="text-sm hover:text-white text-[#ff330f] font-semibold hover:underline"
                            >
                              Sign In
                            </button>
                          </div>
                        ) : (
                          <div className="w-full flex items-center justify-center gap-2    mt-3">
                            <span className="text-sm">
                              Don't have an account?
                            </span>
                            <button
                              onClick={() => setIsRegister(true)}
                              type="button"
                              className="text-sm hover:text-white text-[#ff330f] font-semibold hover:underline"
                            >
                              Sign Up
                            </button>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Auth;
