"use client";
import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { MdDashboard } from "react-icons/md";
import { FiActivity, FiUsers } from "react-icons/fi";
import { FaSignOutAlt } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { HiMenu, HiX } from "react-icons/hi";
import {
  FaMoneyBillAlt,
  FaBell,
  FaCog,
  FaChartBar,
  FaUserFriends,
} from "react-icons/fa";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { logout } from "@/src/store/slices/authSlice";

function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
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

  const data = [
    {
      id: 1,
      label: "Dashboard",
      icon: <MdDashboard />,
      path: "/admin/dashboard",
    },
    { id: 2, label: "All Users", icon: <FiUsers />, path: "/admin/all-users" },
    { id: 3, label: "Bookings", icon: <SlCalender />, path: "/admin/bookings" },
    {
      id: 4,
      label: "Referrals",
      icon: <FaUserFriends />,
      path: "/admin/referrals",
    },
    {
      id: 5,
      label: "Payments",
      icon: <FaMoneyBillAlt />,
      path: "/admin/payments",
    },
    {
      id: 6,
      label: "Notifications",
      icon: <FaBell />,
      path: "/admin/notifications",
    },
    { id: 7, label: "Settings", icon: <FaCog />, path: "/admin/settings" },
    { id: 8, label: "Reports", icon: <FaChartBar />, path: "/admin/reports" },
    { id: 9, label: "Activity", icon: <FiActivity />, path: "/admin/activity" },
  ];

  return (
    <>
      {/* Mobile Hamburger Button */}
      <div className="md:hidden  flex justify-between items-center p-4 shadow bg-white">
        <h1 className="text-xl font-bold text-[#ff330f]">Admin Panel</h1>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-3xl text-[#ff330f] focus:outline-none"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`sidebar  fixed md:static z-50 top-20 left-0 w-full md:w-[300px] min-h-[100vh] bg-white shadow-   transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <nav className="w-full h-full px-2 pt-4 overflow-y-auto">
          <ul className="mt-1 max-h-[80%] list-none flex flex-col">
            <div className="logo-container mb-4">
              <Link
                href="/"
                className="logo-container flex items-center justify-center w-[100px] h-[50px] relative p-2"
              >
                <Image
                  fill
                  className="object-contain"
                  src="/assets/logo/caropticz-logo.png"
                  alt="caropticz-logo"
                  title="caropticz-logo"
                />
              </Link>
            </div>
            {data.map((item) => (
              <li key={item.id}>
                <Link
                  onClick={() => setIsOpen(false)}
                  href={item.path}
                  className={`mb-3 ps-3 py-4 font-[600] text-[14px] uppercase border-b border-[#ff330f]/10 flex items-center gap-4 transition-all duration-300 ${
                    pathname === item.path
                      ? "bg-gradient-to-r from-[#ff330f] to-[#ff330f]/30 text-white rounded-[10px]"
                      : "text-[#ff330f] hover:bg-gradient-to-r hover:from-[#ff330f] hover:to-[#ff330f]/30 hover:text-white hover:rounded-[10px] rounded-[10px]"
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            ))}
            <button
              type="button"
              onClick={handleLogout}
              className={`mb-3 ps-3 py-4 font-[600] text-[14px] uppercase border-b border-[#ff330f]/10 flex items-center gap-4 transition-all duration-300 bg-[#ff330f] text-white rounded-[10px]
              }`}
            > 
              <span className="text-xl">
                <FaSignOutAlt />
              </span>
              {isLogout ? "Logging Out..." : "Logout"}
            </button>
          </ul>
        </nav>
      </div>
    </>
  );  
}

export default Sidebar;
