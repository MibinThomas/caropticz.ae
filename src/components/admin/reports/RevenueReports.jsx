//src/components/admin/reports/RevenueReports.jsx
"use client";
import React from "react";
const cards = [
  {
    title: " Daily Revenue",
    value: "$500",
    bars: [10, 30, 25, 35, 45, 50, 40],
    fill: "#10B981", // green
  },
  {
    title: "Weekly Revenue",
    value: "$3,500",
    bars: [25, 20, 30, 15, 25, 35, 40],
    fill: "#F59E0B", // amber
  },
  {
    title: "Monthly Revenue",
    value: "$15,000",
    bars: [20, 40, 35, 25, 45, 30, 50],
    fill: "#EF4444", // red
  },
];
function RevenueReports() {
  return (
    <section>
      <div className="space-y-4 mt-10">
        <h2 className="text-[16px] font-bold mb-4">Revenue Reports</h2>
        {/* card details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-1 ">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-md shadow p-4 space-y-2 border border-transparent  "
            >
              <div className="text-sm text-gray-500">{card.title}</div>
              <div className="text-2xl font-semibold">{card.value}</div>
              <div className={`text-xs ${card.color}`}>{card.change}</div>
              {/* Bar Chart */}
              <div className="flex items-end h-16 gap-1">
                {card.bars.map((height, i) => (
                  <div
                    key={i}
                    className="w-2 rounded bg-opacity-80"
                    style={{
                      height: `${height}%`,
                      backgroundColor: card.fill,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* payment methods */}
        <div className="mt-10">
          <h3 className="font-semibold mb-5">Payment Method Breakdown</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { method: "Stripe", value: 60, icon: "💳" },
              { method: "Razorpay", value: 30, icon: "🏦" },
              { method: "Cash", value: 10, icon: "💵" },
            ].map((item) => (
              <div
                key={item.method}
                className="bg-white p-4 rounded-lg shadow flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="font-semibold">{item.method}</span>
                </div>
                <span className="text-indigo-600 font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
        {/* revenue by service type */}
        <div className="mt-10">
          <h3 className="font-semibold mb-5">Revenue by Service Type</h3>
          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { type: "Tinting", value: 70 },
              { type: "Wrapping", value: 50 },
              { type: "PPF", value: 30 },
              { type: "Cleaning", value: 20 },
            ].map((item) => (
              <div
                key={item.type}
                className="p-4 bg-white shadow rounded-lg flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full border-4 border-[#ff330f] flex items-center justify-center text-sm font-semibold">
                  {item.value}%
                </div>
                <h4 className="mt-2 font-semibold">{item.type}</h4>
              </div>
            ))}
          </div> */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { type: "Tinting", amount: 1000, icon: "🔧" },
              { type: "Wrapping", amount: 1500, icon: "🎨" },
              { type: "PPF", amount: 800, icon: "🛡️" },
              { type: "Cleaning", amount: 400, icon: "🧼" },
            ].map((item) => (
              <div
                key={item.type}
                className="p-4 bg-white rounded-lg shadow flex flex-col items-center text-center"
              >
                <span className="text-3xl mb-2">{item.icon}</span>
                <h4 className="font-semibold">{item.type}</h4>
                <p className="text-green-600 font-bold text-lg mt-1">
                  ${item.amount}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* button */}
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

export default RevenueReports;
