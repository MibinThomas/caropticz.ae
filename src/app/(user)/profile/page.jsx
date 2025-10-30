//src/app/profile/page.jsx
"use client";
import Notifications from "@/src/components/profile/Notifications";
import Payments from "@/src/components/profile/Payments";
import SettingsAndSecurity from "@/src/components/profile/SettingsAndSecurity";
import UserProfile from "@/src/components/profile/UserProfile";
import ViewAllBookings from "@/src/components/profile/ViewAllBookings";
import ViewAllReferrals from "@/src/components/profile/ViewAllReferrals";
import React, { useState } from "react";

const menuItems = [
  "Profile",
  "Bookings",
  "Referrals",
  "Notifications",
  "Payments",
  "Settings & Security",
];

function Page() {
  const [activeTab, setActiveTab] = useState("Profile");

  return (
    <section className="bg-white h-auto pt-[7rem]  lg:px-20">
      <div className="container mx-auto">
        <h1
          style={{ fontFamily: "orbitron" }}
          className="text-3xl text-center text-black font-semibold mb-10"
        >
          {activeTab == "Profile" ? "My Profile" : activeTab}
        </h1>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          {menuItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`text-sm px-4 py-2 rounded-full border transition-all duration-200 ${
                activeTab === item
                  ? "border-[#ff330f] text-[#ff330f] font-semibold"
                  : "border-gray-300 text-gray-600 hover:border-[#ff330f] hover:text-[#ff330f]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* tab content */}
        {activeTab == "Profile" && <UserProfile />}
        {activeTab == "Bookings" && <ViewAllBookings />}
        {activeTab == "Referrals" && <ViewAllReferrals />}
        {activeTab == "Notifications" && <Notifications />}
        {activeTab == "Payments" && <Payments />}
        {activeTab == "Settings & Security" && <SettingsAndSecurity />}
      </div>
    </section>
  );
}

export default Page;
