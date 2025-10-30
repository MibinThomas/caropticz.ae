//src/app/(admin)/admin/reports/page.jsx
"use client";
import BookingReports from "@/src/components/admin/reports/BookingReports";
import ReferralReports from "@/src/components/admin/reports/ReferralReports";
import RevenueReports from "@/src/components/admin/reports/RevenueReports";
import React, { useState } from "react";

const menuItems = ["Booking Reports", "Revenue Reports", "Referral Reports"];
function page() {
  const [activeTab, setActiveTab] = useState("Booking Reports");

  return (
    <section>
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-4  ">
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
      {activeTab == "Booking Reports" && <BookingReports />}
      {activeTab == "Revenue Reports" && <RevenueReports />}
      {activeTab == "Referral Reports" && <ReferralReports />}
    </section>
  );
}

export default page;
