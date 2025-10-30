// src/components/admin/referrals/ReferralProgramManagement.jsx
"use client";
import React, { useState } from "react";

function ReferralProgramManagement() {
  const [code, setCode] = useState("");
  const [reward, setReward] = useState("");

  const handleGenerateCode = () => {
    alert(`Code Generated: ${code}`);
  };

  const handleUpdateReward = () => {
    alert(`Reward Set: ${reward}`);
  };

  return (
    <section className="bg-white p-6 mt-6 rounded-xl shadow-md">
      <h2 className="text-[16px] font-bold mb-4">
        Referral Program Management
      </h2>

      <div className="grid md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium mb-3">
            Generate Referral Code
          </label>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full  rounded-md px-3 py-2 border border-gray-200 shadow-sm focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
            placeholder="Enter code or link"
          />
          <button
            onClick={handleGenerateCode}
            className="mt-2 bg-[#ff330f] text-white px-4 py-2 text-[12px] rounded-md"
          >
            Generate
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-3">
            Set Reward Structure
          </label>
          <input
            value={reward}
            onChange={(e) => setReward(e.target.value)}
            className="w-full border border-gray-200 shadow-sm focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f] rounded-md px-3 py-2"
            placeholder="e.g. 10% Discount"
          />
          <button
            onClick={handleUpdateReward}
            className="mt-2 bg-[#ff330f] text-white text-[12px] px-4 py-2 rounded-md"
          >
            Update
          </button>
        </div>
      </div>
    </section>
  );
}

export default ReferralProgramManagement;
