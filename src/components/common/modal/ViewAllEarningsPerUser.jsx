import React from "react";

const ViewAllEarningsPerUser = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // 🔹 Dummy Data defined inside the component
  const dummyReferralData = [
    { id: 1, name: "Alice", date: "2025-04-01", rewards: "$10" },
    { id: 2, name: "Bob", date: "2025-04-02", rewards: "$15" },
    { id: 3, name: "Charlie", date: "2025-04-03", rewards: "$12" },
    { id: 4, name: "Diana", date: "2025-04-04", rewards: "$20" },
  ];

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center">
      <div className="bg-white w-3/4 h-3/4 rounded-lg shadow-lg overflow-y-auto relative p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-700 text-lg font-bold"
        >
          ✕
        </button>
        <h2 className="text-xl font-semibold text-center mb-4 text-primary">
          Earnings Details
        </h2>

        <div className="overflow-x-auto">
          <div className="max-h-[300px] overflow-y-auto">
            <table className="w-full bg-white border border-gray-200 rounded-lg shadow-md table-fixed">
              <thead className="bg-gray-100 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-2 text-left text-gray-700 font-semibold text-sm w-1/3">
                    Name
                  </th>
                  <th className="px-4 py-2 text-left text-gray-700 font-semibold text-sm w-1/3">
                    Date
                  </th>
                  <th className="px-4 py-2 text-left text-gray-700 font-semibold text-sm w-1/3">
                    Rewards
                  </th>
                </tr>
              </thead>
              <tbody>
                {dummyReferralData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 text-sm text-gray-700">{item.name}</td>
                    <td className="px-4 py-2 text-sm text-gray-700">{item.date}</td>
                    <td className="px-4 py-2 text-sm text-gray-700">{item.rewards}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewAllEarningsPerUser;
