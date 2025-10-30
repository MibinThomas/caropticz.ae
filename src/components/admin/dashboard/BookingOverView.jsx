"use client";
import React, { useEffect, useState } from "react";
import { getBookingStats } from "@/src/services/adminApi/allAPI";
import { useSelector } from "react-redux";

function BookingOverView() {
  const { token } = useSelector((state) => state.auth);
  const [period, setPeriod] = useState("daily"); // default
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchBookingStats = async () => {
    if (!token) {
      console.error("No token found. Redirecting to login...");
      return;
    }

    try {
      setLoading(true);

      // Pass token as Authorization header
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };

      const response = await getBookingStats(period, reqHeader);

      if (response.status === 200) {
        const stats = response.data.stats;
        setCards([
          {
            title: "Total Bookings",
            value: stats.totalBookings.count,
            change: `${stats.totalBookings.change}%`,
            color:
              stats.totalBookings.change >= 0
                ? "text-green-500"
                : "text-red-500",
            bars: [20, 40, 35, 25, 45, 30, 50],
            fill: "#EF4444",
          },
          {
            title: "Pending Bookings",
            value: stats.pendingBookings.count,
            change: `${stats.pendingBookings.change}%`,
            color:
              stats.pendingBookings.change >= 0
                ? "text-green-500"
                : "text-red-500",
            bars: [25, 20, 30, 15, 25, 35, 40],
            fill: "#F59E0B",
          },
          {
            title: "Bookings to approve",
            value: stats.toApproveBookings.count,
            change: `${stats.toApproveBookings.change}%`,
            color:
              stats.toApproveBookings.change >= 0
                ? "text-green-500"
                : "text-red-500",
            bars: [10, 30, 25, 35, 45, 50, 40],
            fill: "#10B981",
          },
        ]);
      }
    } catch (error) {
      console.error("Error fetching booking stats:", error);
      setCards([]); // reset cards on error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookingStats();
  }, [period, token]);

  return (
    <section className="mb-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-between w-full">
          <h1 className="font-semibold md:text-[16px] text-[14px] uppercase py-4">
            Booking Overview
          </h1>
          <div className="space-x-2 flex text-[10px]">
            {["daily", "monthly", "yearly"].map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-4 py-1.5 rounded-full ${
                  period === p
                    ? "bg-black text-white"
                    : "bg-gray-200 text-gray-800"
                }`}
              >
                {p === "daily"
                  ? "Today"
                  : p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* card details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-1">
        {loading ? (
          <p>Loading...</p>
        ) : (
          cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-md shadow p-4 space-y-2 border border-transparent"
            >
              <div className="text-sm text-gray-500">{card.title}</div>
              <div className="text-2xl font-semibold">{card.value}</div>
              <div className={`text-xs ${card.color}`}>
                {card.change} last period
              </div>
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
          ))
        )}
      </div>
    </section>
  );
}

export default BookingOverView;
