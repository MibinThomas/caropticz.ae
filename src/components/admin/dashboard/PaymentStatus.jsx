//src/components/admin/dashboard/paymentStatus.jsx
"use client"
import React from "react";

function PaymentStatus() {
    const paymentData = [
        {
          period: 'Today',
          totalRevenue: '$1,200',
          successful: 28,
          pending: 4,
          failed: 2,
        },
        {
          period: 'This Week',
          totalRevenue: '$8,950',
          successful: 210,
          pending: 12,
          failed: 5,
        },
        {
          period: 'This Month',
          totalRevenue: '$35,400',
          successful: 860,
          pending: 25,
          failed: 18,
        },
      ]
  return (
    <section className="mb-6">
      <h1 className="font-semibold text-[16px] uppercase py-4">Payment Status</h1>
      <div className="bg-white shadow rounded-md p-6">
      <h2 className="text-lg font-semibold mb-4 text-[14px]">Payment Status</h2>
      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-sm text-gray-600">
              <th className="p-3">Period</th>
              <th className="p-3">Total Revenue</th>
              <th className="p-3">Successful Payments</th>
              <th className="p-3">Pending Payments</th>
              <th className="p-3">Failed Payments</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {paymentData.map((row, index) => (
              <tr key={index} className="border-t border-gray-300 hover:bg-gray-50">
                <td className="p-3 font-medium">{row.period}</td>
                <td className="p-3">{row.totalRevenue}</td>
                <td className="p-3 text-green-600">{row.successful}</td>
                <td className="p-3 text-yellow-500">{row.pending}</td>
                <td className="p-3 text-red-500">{row.failed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </section>
  );
}

export default PaymentStatus;
