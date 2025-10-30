//src/components/admin/dashboard/TopBar.jsx
"use client";
import React, { useState, useRef, useEffect } from "react";
import { FaBell, FaTimesCircle } from "react-icons/fa";
import { HiOutlineSearch } from "react-icons/hi";
import { FaExclamationTriangle } from "react-icons/fa";

const alerts = [
  {
    id: 1,
    type: "critical",
    message: "Payment failed for user John Doe.",
  },
  {
    id: 2,
    type: "warning",
    message: "Referral code ABC123 expired yesterday.",
  },
  {
    id: 3,
    type: "critical",
    message: "Scheduled maintenance at 2 AM tonight.",
  },
  {
    id: 4,
    type: "success", // Changed type to 'success'
    message: "Payment successful for user John Doe.",
  },
];

function TopBar() {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="mb-6 relative">
      <div className="flex justify-between items-center mr-4">
        {/* Search */}
        <div className="relative lg:w-2/3 w-[80%]">
          <HiOutlineSearch className="absolute top-3 left-3 text-gray-400" />
          <input
            className="w-full pl-10 pr-3 py-2 rounded-md border border-gray-200 shadow-sm focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f] text-[16px]"
            placeholder="Search"
          />
        </div>

        {/* Bell Icon */}
        <div className="flex items-center gap-4 relative">
          <button onClick={() => setShowDropdown(!showDropdown)}>
            <FaBell className="text-xl text-gray-600 cursor-pointer" />
          </button>

          {/* Alerts Dropdown */}
          {showDropdown && (
            <div
              ref={dropdownRef}
              className="absolute right-10 mt-28 w-90 bg-white shadow-lg rounded-md border border-gray-100 z-50 p-4"
            >
              <ul className="space-y-2 max-h-60 overflow-y-auto">
                {alerts.map((alert) => (
                  <li
                    key={alert.id}
                    className={`flex items-start gap-2 p-2 rounded-md border-l-4 ${
                      alert.type === "critical"
                        ? "bg-red-50 border-red-500 text-red-700"
                        : alert.type === "warning"
                        ? "bg-amber-50 border-amber-400 text-amber-700"
                        : "bg-green-50 border-green-500 text-green-700" // Added success type with green styling
                    }`}
                  >
                    <span className="text-lg mt-0.5">
                      {alert.type === "critical" ? (
                        <FaTimesCircle />
                      ) : alert.type === "warning" ? (
                        <FaExclamationTriangle />
                      ) : (
                        <FaBell />
                      )}
                    </span>
                    <span className="text-sm">{alert.message}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default TopBar;
