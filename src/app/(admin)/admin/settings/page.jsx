//src/app/(admin)/admin/settings/page.jsx
"use client";
import SecuritySettings from "@/src/components/admin/settings/SecuritySettings";
import SystemSettings from "@/src/components/admin/settings/SystemSettings";
import React, { useState } from "react";

const menuItems = ["System Settings", "Security Settings"];

export default function Page() {
  const [activeTab, setActiveTab] = useState("System Settings");

  return (
    <div className="p-6 space-y-8">
      <div className="flex flex-wrap gap-4">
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

      {/* Tab content */}
      {activeTab === "System Settings" && <SystemSettings />}
      {activeTab === "Security Settings" && <SecuritySettings />}
    </div>
  );
}
