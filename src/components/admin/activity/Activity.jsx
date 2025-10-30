//src/components/admin/activity/Activity.jsx
"use client";
import React, { useState } from "react";

// Sample activity data
const activityData = [
  {
    id: 1,
    timestamp: "2024-05-23T10:30:00Z",
    admin: "John Smith",
    action: "Profile Edit",
    details: "Updated email address for user jane.doe@example.com",
    target: "User Profile",
    ipAddress: "192.168.1.100",
  },
  {
    id: 2,
    timestamp: "2024-05-23T09:15:00Z",
    admin: "Sarah Johnson",
    action: "Payment Modification",
    details: "Updated billing address for subscription plan",
    target: "Payment Method",
    ipAddress: "192.168.1.101",
  },
  {
    id: 3,
    timestamp: "2024-05-23T08:45:00Z",
    admin: "Mike Davis",
    action: "Booking Modification",
    details: "Cancelled booking for conference room A",
    target: "Booking",
    ipAddress: "192.168.1.102",
  },
  {
    id: 4,
    timestamp: "2024-05-22T16:20:00Z",
    admin: "Emily Carter",
    action: "Password Reset",
    details: "Reset password for user mark.lee@example.com",
    target: "User Account",
    ipAddress: "192.168.1.103",
  },
  {
    id: 5,
    timestamp: "2024-05-22T14:10:00Z",
    admin: "David Wilson",
    action: "Role Update",
    details: "Changed role of user anna.kim@example.com to 'Manager'",
    target: "User Permissions",
    ipAddress: "192.168.1.104",
  },
  {
    id: 6,
    timestamp: "2024-05-22T13:05:00Z",
    admin: "Olivia Brown",
    action: "Service Activation",
    details: "Activated premium subscription for user sam.green@example.com",
    target: "Subscription",
    ipAddress: "192.168.1.105",
  },
];

function Activity() {
  const [searchText, setSearchText] = useState("");
  const [selectedAction, setSelectedAction] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  // Filter logic
  const filteredData = activityData.filter((log) => {
    const matchesSearch =
      log.admin.toLowerCase().includes(searchText.toLowerCase()) ||
      log.action.toLowerCase().includes(searchText.toLowerCase()) ||
      log.details.toLowerCase().includes(searchText.toLowerCase());

    const matchesAction = selectedAction ? log.action === selectedAction : true;

    const matchesDate = selectedDate
      ? new Date(log.timestamp).toISOString().split("T")[0] === selectedDate
      : true;

    return matchesSearch && matchesAction && matchesDate;
  });

  return (
    <section>
      <h1 className="font-semibold text-[20px] uppercase mb-4 ">
        Activity Logs
      </h1>

      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by admin, action, or description..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="p-3 text-[14px] text-gray-700 flex-1 min-w-[200px] rounded-md border border-gray-300 shadow-sm focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
        />
        <select
          value={selectedAction}
          onChange={(e) => setSelectedAction(e.target.value)}
          className="p-3 text-[14px] text-gray-700 rounded-md border border-gray-300 shadow-sm focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
        >
          <option value="">All Actions</option>
          <option value="Profile Edit">Profile Edit</option>
          <option value="Payment Modification">Payment Modification</option>
          <option value="Booking Modification">Booking Modification</option>
          <option value="Password Reset">Password Reset</option>
          <option value="Role Update">Role Update</option>
          <option value="Service Activation">Service Activation</option>
        </select>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="p-3 text-sm text-gray-700 rounded-md border border-gray-300 shadow-sm focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
        />
        <button className="bg-[#ff330f] hover:bg-[#cc3b24] text-white text-sm px-5 py-2 rounded-md transition-all duration-150">
          Export CSV
        </button>
      </div>

      <div className="overflow-auto rounded-lg border border-gray-200 shadow-sm">
        <table className="min-w-full text-sm text-gray-700">
          <thead className="bg-[#f9f9f9] text-gray-600 sticky top-0 z-10">
            <tr>
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">Timestamp</th>
              <th className="px-4 py-3 text-left">Admin</th>
              <th className="px-4 py-3 text-left">Action</th>
              <th className="px-4 py-3 text-left">Details</th>
              <th className="px-4 py-3 text-left">Target</th>
              <th className="px-4 py-3 text-left">IP Address</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((log, idx) => (
                <tr
                  key={log.id}
                  className={`border-t border-gray-100 ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100 transition-all`}
                >
                  <td className="px-4 py-3">{log.id}</td>
                  <td className="px-4 py-3">
                    <div>
                      {new Date(log.timestamp).toLocaleDateString()}
                      <br />
                      <span className="text-xs text-gray-500">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">{log.admin}</td>
                  <td className="px-4 py-3">{log.action}</td>
                  <td className="px-4 py-3">{log.details}</td>
                  <td className="px-4 py-3">{log.target}</td>
                  <td className="px-4 py-3">{log.ipAddress}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center py-4 text-gray-500">
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Activity;
