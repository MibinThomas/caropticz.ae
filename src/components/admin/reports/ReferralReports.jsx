//src/components/admin/reports/ReferralReports.jsx
"use client";
import React from "react";

const referralData = [
  {
    user: "John Doe",
    referrals: 5,
    reward: 25,
  },
  {
    user: "Jane Smith",
    referrals: 3,
    reward: 15,
  },
  {
    user: "Alice Johnson",
    referrals: 7,
    reward: 35,
  },
  {
    user: "Bob Williams",
    referrals: 2,
    reward: 10,
  },
];

function ReferralReports() {
  const totalReferrals = referralData.reduce(
    (sum, item) => sum + item.referrals,
    0
  );
  const totalRewards = referralData.reduce((sum, item) => sum + item.reward, 0);

  return (
    <section>
      <div className="space-y-4 mt-10">
        {/* Referral Reports */}
        <h2 className="text-[16px] font-bold mb-4">Referral Reports</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-md border border-gray-200 shadow-sm p-4">
            Referrals Made: {totalReferrals}
          </div>
          <div className="bg-white rounded-md border border-gray-200 shadow-sm p-4">
            Rewards Paid: ${totalRewards}
          </div>
        </div>
        <table className="w-full text-left mt-5">
          <thead>
            <tr className="bg-gray-100 text-left text-sm text-gray-600">
              <th className="p-2">User</th>
              <th className="p-2">Referrals</th>
              <th className="p-2">Reward</th>
            </tr>
          </thead>
          <tbody>
            {referralData.map((item, index) => (
              <tr key={index} className="border-t border-gray-300">
                <td className="p-2">{item.user}</td>
                <td className="p-2">{item.referrals}</td>
                <td className="p-2">${item.reward}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Buttons */}
      <div className="flex gap-4 mt-8">
        <button className="bg-blue-600 text-white text-[14px] px-4 py-2 rounded-md">
          Export CSV
        </button>
        <button className="bg-green-600 text-white text-[14px] px-4 py-2 rounded-md">
          Export PDF
        </button>
      </div>
    </section>
  );
}

export default ReferralReports;
