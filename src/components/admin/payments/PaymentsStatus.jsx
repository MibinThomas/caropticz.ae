//src/components/admin/payments/PaymentsStatus.jsx
"use client";
import React, { useState } from "react";

const paymentData = [
  {
    id: 1,
    name: "John Doe",
    date: "2025-05-10T10:45:00",
    amount: "₹1,000",
    method: "Stripe",
    status: "Successful",
  },
  {
    id: 2,
    name: "Alice Smith",
    date: "2025-05-10T12:15:00",
    amount: "₹500",
    method: "Razorpay",
    status: "Pending",
  },
  {
    id: 3,
    name: "Bob Johnson",
    date: "2025-05-09T09:30:00",
    amount: "₹1,500",
    method: "Stripe",
    status: "Failed",
  },
  {
    id: 4,
    name: "Jane Doe",
    date: "2025-05-08T16:20:00",
    amount: "₹2,000",
    method: "Razorpay",
    status: "Successful",
  },
];

const formatDate = (datetimeStr) => {
  const date = new Date(datetimeStr);
  return date.toLocaleDateString("en-CA"); // YYYY-MM-DD
};

const formatTime = (datetimeStr) => {
  const date = new Date(datetimeStr);
  return date.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  }); // HH:mm
};

function PaymentsStatus() {
  const [filter, setFilter] = useState("All");

  const getStatusColor = (status) => {
    switch (status) {
      case "Successful":
        return "text-green-600 font-semibold";
      case "Pending":
        return "text-yellow-500 font-semibold";
      case "Failed":
        return "text-red-500 font-semibold";
      default:
        return "";
    }
  };

  const filteredData =
    filter === "All"
      ? paymentData
      : paymentData.filter((item) => item.status === filter);

  return (
    <section className="mb-6">
      <h1 className="font-semibold text-[16px] uppercase py-4">
        Payment Status
      </h1>
      <div className="bg-white shadow rounded-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[14px] font-semibold">All Payment Records</h2>

          {/* Dropdown Filter */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border cursor-pointer border-gray-300 rounded-md px-3 py-1 text-sm text-gray-700 focus:outline-none focus:ring focus:ring-blue-200"
          >
            <option value="All">View All</option>
            <option value="Successful">Successful</option>
            <option value="Pending">Pending</option>
            <option value="Failed">Failed</option>
          </select>
        </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full table-auto border-collapse">
              <thead>
                <tr className="bg-gray-100 text-left text-sm text-gray-600">
                  <th className="p-3">Name</th>
                  <th className="p-3">Date & Time</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Method</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm text-gray-700">
                {filteredData.map((payment) => (
                  <tr
                    key={payment.id}
                    className="border-t border-gray-300 hover:bg-gray-50"
                  >
                    <td className="p-3">{payment.name}</td>
                    <td className="p-3">
                      <div className="flex flex-col">
                        <span>{formatDate(payment.date)}</span>
                        <span className="text-xs text-gray-500">
                          {formatTime(payment.date)}
                        </span>
                      </div>
                    </td>
                    <td className="p-3">{payment.amount}</td>
                    <td className="p-3">{payment.method}</td>
                    <td className={`p-3 ${getStatusColor(payment.status)}`}>
                      {payment.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredData.length === 0 && (
              <div className="text-center py-4 text-gray-500">
                No records found.
              </div>
            )}
          </div>
      </div>
    </section>
  );
}

export default PaymentsStatus;
