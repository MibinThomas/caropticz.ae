"use client";
import { logout } from "@/src/store/slices/authSlice";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useDispatch } from "react-redux";

function LogoutBtn() {
  const dispatch = useDispatch();
  const [isLogout, setIsLogout] = useState(false);
  const router = useRouter();
  const handleLogout = () => {
    setIsLogout(true);
    setTimeout(() => {
      dispatch(logout());
      setIsLogout(false);
      router.push("/auth");
    }, 1000);
  };
  return (
    <div className="w-full">
      <button
        onClick={() => {
          handleLogout();
        }}
        type="button"
        className="bg-[#ff330f] text-white lg:text-[12px] px-4 py-2.5 rounded-md lg:w-max w-full transition duration-300 ease-in-out hover:bg-[#e62e00]"
      >
       {isLogout ? "Logging Out..." : "Logout"}
      </button>
    </div>
  );
}

export default LogoutBtn;
