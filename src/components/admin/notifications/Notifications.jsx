//src/components/admin/notifications/Notifications.jsx
"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { Bell, CheckCircle, Trash2 } from "lucide-react";
import { FaBell } from "react-icons/fa";
import { fetchAllNotification, markNotificationAsRead } from "@/src/services/adminApi/allAPI";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch notifications from API

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await fetchAllNotification();

        console.log(res);

        if (res.data.success) {
          setNotifications(res.data.notifications);
        }
      } catch (error) {
        console.error("Error fetching notifications", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, [notifications]);

  // const markAsRead = (id) => {
  //   const updated = notifications.map((n) =>
  //     n._id === id && !n.read ? { ...n, read: true } : n
  //   );
  //   setNotifications(updated);
  // };

  const markAsRead = async (id) => {
    try {
      const res = await markNotificationAsRead(id);
      if (res?.data?.success) {
        setNotifications((prev) =>
          prev.map((n) => (n._id === id ? { ...n, read: true } : n))
        );
      }
    } catch (error) {
      console.error("Error marking notification as read", error);
    }
  };

  const markAllAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <section className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <FaBell className="w-5 h-5 text-[#ff330f]" />
          Notifications
        </h2>
        <div className="flex gap-2">
          {notifications.length > 0 && (
            <>
              {notifications.some((n) => !n.read) && (
                <button
                  onClick={markAllAsRead}
                  className="flex items-center gap-1 text-sm px-3 py-1 border border-blue-600 text-blue-600 rounded hover:bg-blue-600 hover:text-white transition"
                >
                  <CheckCircle className="w-4 h-4" />
                  Mark All as Read
                </button>
              )}
              <button
                onClick={clearAll}
                className="flex items-center gap-1 text-sm px-3 py-1 border border-red-600 text-red-600 rounded hover:bg-red-600 hover:text-white transition"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
            </>
          )}
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-gray-500 text-center py-8">Loading...</p>
      ) : notifications.length === 0 ? (
        <p className="text-sm text-gray-500 text-center py-8">
          No notifications.
        </p>
      ) : (
        <ul className="space-y-3">
          {notifications.map((n) => (
            <li
              key={n._id}
              onClick={() => markAsRead(n._id)}
              className={`p-4 rounded-md shadow-sm cursor-pointer flex justify-between items-center transition ${
                n.read ? "bg-gray-100" : "bg-white"
              }`}
            >
              <div>
                <p className="text-sm font-medium">{n.message}</p>
                <p className="text-xs text-gray-500">
                  {new Date(n.createdAt).toLocaleDateString()}
                </p>
              </div>
              {!n.read && (
                <span className="w-2 h-2 bg-blue-600 rounded-full shrink-0"></span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
