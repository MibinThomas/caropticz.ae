// src/components/admin/referrals/ReferralOverview.jsx
"use client";
import React from "react";

const referralData = [
  {
    id: 1,
    code: "REF123",
    referredBy: "Alice",
    referredUser: "Bob",
    status: "successful",
    reward: "10% Discount",
    date: "2025-05-08",
  },
  {
    id: 2,
    code: "REF456",
    referredBy: "Carol",
    referredUser: "Dan",
    status: "unsuccessful",
    reward: "None",
    date: "2025-05-07",
  },
  {
    id: 3,
    code: "REF123",
    referredBy: "Alice",
    referredUser: "Bob",
    status: "successful",
    reward: "10% Discount",
    date: "2025-05-08",
  },
];

function ReferralOverview() {
  return (
    <section className="bg-white p-6 rounded-md shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-[16px] font-bold">Referral Overview</h2>
        <button className="bg-[#ff330f] text-white text-[12px] px-4 py-2 rounded-sm">
          Export Data
        </button>
      </div>
      <div className="overflow-x-scroll ">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-left text-sm font-normal text-black ">
            <tr>
              <th className="p-2">Code</th>
              <th className="p-2">Referred By</th>
              <th className="p-2">Referred User</th>
              <th className="p-2">Status</th>
              <th className="p-2">Reward</th>
              <th className="p-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {referralData.map((ref) => (
              <tr key={ref.id} className="border-t border-gray-300">
                <td className="p-2">{ref.code}</td>
                <td className="p-2">{ref.referredBy}</td>
                <td className="p-2">{ref.referredUser}</td>
                <td className="p-2">
                  <span
                    className={`px-2 py-1 rounded-full text-white text-xs ${
                      ref.status === "successful"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  >
                    {ref.status}
                  </span>
                </td>
                <td className="p-4">{ref.reward}</td>
                <td className="p-3">{ref.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ReferralOverview;
