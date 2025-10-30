import {
  forgotPasswordAPI,
  resetPasswordAPI,
  verifyOTPAPI,
} from "@/src/services/auth/allAPI";
import React, { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { toast } from "react-toastify";

function ForgotPassword({ setIsForgotPassword }) {
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isOTPSent, setIsOTPSent] = useState(false);
  const [resetPasswordData, setResetPasswordData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [email, setEmail] = useState("");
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
    //   handleVerifyOTP();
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

  // Simulate sending OTP
  const hanldeSentOTP = async () => {
    try {
      if (!email) {
        toast.info("Please enter your email");
      } else {
        const result = await forgotPasswordAPI({ email });
        console.log(result);
        if (result.status === 200) {
          toast.success(result.data.message);
          setIsOTPSent(true);
          setStep(2);
        } else {
          toast.error(result.response.data.message || "Failed to send OTP");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Simulate verifying OTP
  const handleVerifyOTP = async () => {
    setIsVerifying(true);
    try {
      const enteredOtp = otp.join("");
      const result = await verifyOTPAPI({ otp: enteredOtp, email });
      console.log(result);
      if (result.status === 200) {
        setStep(3);
        toast.success(result.data.message);
      } else {
        toast.error(
          result.response.data.message || "Invalid OTP! Please try again."
        );
        setOtp(["", "", "", ""]); // Clear OTP input
        setIsOTPSent(true);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong. Please try again.");
      setOtp(["", "", "", ""]); // Clear OTP input
      setIsOTPSent(false);
    } finally {
      setIsVerifying(false);
    }
  };

  // Handle button click based on OTP state
  const handleOtpButtonClick = () => {
    if (!isOTPSent) {
      hanldeSentOTP();
    } else {
      handleVerifyOTP();
    }
  };

  // Resend OTP
  const handleResend = () => {
    setOtp(["", "", "", ""]);
    hanldeSentOTP();
  };

  // reset password

  const handleResetPassword = async () => {
    try {
      const { password, confirmPassword } = resetPasswordData;
      if (!password || !confirmPassword) {
        toast.info("Please fill all the fields");
      }
      const result = await resetPasswordAPI({ email, ...resetPasswordData });
      console.log(result);
      if (result.status === 200) {
        toast.success(result.data.message);
        setIsForgotPassword(false);
      } else {
        toast.error(result.response.data.message || "Failed to reset password");
      }
    } catch (error) {
      console.log(error || "Failed to reset password");
    }
  };

  return (
    <div className="z-50 flex items-center justify-center">
      <form className="md:w-[400px] w-full glassy-container rounded-3xl p-8">
        <div className="flex flex-col gap-6">
          {/* Step 1 - Email input */}
          {step === 1 && (
            <>
              <h2 className="text-white font-orbitron text-center text-2xl font-semibold mb-2">
                Reset Password
              </h2>
              <div>
                <p className="text-[12px] text-white py-2">
                  Enter the email address associated with your account
                </p>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                />
              </div>
              <button
                onClick={hanldeSentOTP}
                type="button"
                className="w-full py-3 bg-[#ff330f] text-white font-bold text-sm rounded hover:bg-red-500 transition duration-300"
              >
                Next
              </button>
            </>
          )}

          {/* Step 2 - OTP Verification */}
          {step === 2 && (
            <>
              <h2 className="text-white font-orbitron text-center text-2xl font-semibold mb-2">
                {isVerifying
                  ? isOTPSent
                    ? "Verifying OTP..."
                    : "Sending OTP..."
                  : isOTPSent
                  ? "Verify OTP"
                  : "Send OTP"}
              </h2>
              <p className="text-sm text-center text-white font-medium">
                {isOTPSent
                  ? "Please enter the OTP sent to your email"
                  : `We'll send a 4-digit code to`}
                {!isOTPSent && <strong>email</strong>}
              </p>

              {!isVerifying && (
                <div className="flex items-center justify-evenly my-4">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      maxLength={1}
                      value={digit}
                      disabled={!isOTPSent}
                      onChange={(e) => handleOTPChange(e, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      onPaste={handlePaste}
                      className={`w-[60px] px-4 py-3 text-center text-xl bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg transition-all duration-300 ${
                        isOTPSent
                          ? "bg-white text-black cursor-pointer"
                          : "bg-gray-300 cursor-not-allowed"
                      }`}
                    />
                  ))}
                </div>
              )}

              {/* Loader */}
              {!isOTPSent && isVerifying && (
                <div className="flex justify-center">
                  <img
                    src="/assets/gif/sending.gif"
                    alt="Sending OTP..."
                    className="w-full h-full"
                  />
                </div>
              )}

              {/* Send or Verify Button */}
              <button
                type="button"
                onClick={handleOtpButtonClick}
                disabled={isVerifying}
                className={`w-full py-3 ${
                  isOTPSent ? "bg-green-600" : "bg-[#ff330f]"
                } text-white font-bold text-sm rounded hover:bg-red-500 transition duration-300`}
              >
                {isVerifying
                  ? isOTPSent
                    ? "Verifying..."
                    : "Sending OTP..."
                  : isOTPSent
                  ? "Verify OTP"
                  : "Send OTP"}
              </button>

              {/* Resend OTP */}
              {isOTPSent && !isVerifying && (
                <button
                  type="button"
                  onClick={handleResend}
                  className="mt-3 text-center font-bold text-sm text-white hover:text-[#ff330f] underline"
                >
                  Resend OTP
                </button>
              )}
            </>
          )}

          {/* Step 3 - Reset Password */}
          {step === 3 && (
            <>
              <h2 className="text-white font-orbitron text-center text-2xl font-semibold mb-2">
                Reset Password
              </h2>
              <div className="flex flex-col gap-3">
                <input
                  value={resetPasswordData.password}
                  onChange={(e) =>
                    setResetPasswordData({
                      ...resetPasswordData,
                      password: e.target.value,
                    })
                  }
                  type="password"
                  placeholder="Enter New Password"
                  className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg transition-all duration-300"
                />
                <input
                  value={resetPasswordData.confirmPassword}
                  onChange={(e) =>
                    setResetPasswordData({
                      ...resetPasswordData,
                      confirmPassword: e.target.value,
                    })
                  }
                  type="password"
                  placeholder="Confirm New Password"
                  className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg transition-all duration-300"
                />
              </div>
              <button
                onClick={handleResetPassword}
                type="button"
                className="w-full py-3 bg-[#ff330f] text-white font-bold text-sm rounded hover:bg-red-500 transition duration-300"
              >
                Reset Password
              </button>
            </>
          )}

          {/* Back to login */}
          <button
            type="button"
            onClick={() => setIsForgotPassword(false)}
            className="text-sm flex items-center text-white hover:text-[#ff330f] font-normal hover:underline text-center"
          >
            <span className="mr-2">
              <FaArrowLeft />
            </span>
            Back to Login
          </button>
        </div>
      </form>
    </div>
  );
}

export default ForgotPassword;
