//src/components/admin/payments/PaymentOverview
"use client";
import React from "react";

const cards = [
  {
    title: "Today's Payments",
    value: "₹12,000",
    change: "+5%",
    color: "text-green-500",
    fill: "#22c55e",
    bars: [10, 30, 25, 35, 45, 50, 40],
  },
  {
    title: "This Week",
    value: "₹78,000",
    change: "-2%",
    color: "text-red-500",
    fill: "#ef4444",
    bars: [20, 40, 35, 25, 45, 30, 50],
  },
  {
    title: "This Month",
    value: "₹2,40,000",
    change: "+8%",
    color: "text-green-500",
    fill: "#22c55e",
    bars: [25, 20, 30, 15, 25, 35, 40],
  },
];

function PaymentOverview() {
  return (
    <section className="mb-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-semibold text-[16px] uppercase py-4">
          Payment Overview
        </h1>
        {/* export payment data*/}

        <button className="bg-[#ff330f] text-white text-[12px] px-4 py-2 rounded-sm ">
          Export Payment Data
        </button>
      </div>
      {/* card details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-1">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-md shadow p-4 space-y-2 border border-transparent "
          >
            <div className="text-sm text-gray-500">{card.title}</div>
            <div className="text-2xl font-semibold">{card.value}</div>
            <div className={`text-xs ${card.color}`}>
              {card.change} last week
            </div>
            {/* Mini Bar Chart */}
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
    </section>
  );
}

export default PaymentOverview;
