"use client";
import Link from "next/link";
import React, { useState } from "react";
import { IoIosNotifications } from "react-icons/io";
import { MdPayment } from "react-icons/md";

function Notifications() {
  const [mobileEnabled, setMobileEnabled] = useState(false);
  const [desktopEnabled, setDesktopEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "booking",
      date_time: "Just now",
      message:
        "Thank you! Your booking for Interior Cleaning on 12/2/2025 at 7.00 pm is confirmed! See you at our service center!",
      read: false,
    },
    {
      id: 2,
      type: "payment",
      date_time: "5 min ago",
      message: "Payment of $49.99 received successfully via credit card.",
      read: false,
    },
    {
      id: 3,
      type: "booking",
      date_time: "12/8/25",
      message:
        "Your car wrapping appointment is confirmed for 14/8/2025 at 3.00 pm.",
      read: true,
    },
  ]);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, read: true } : item))
    );
  };

  return (
    <section className="min-h-96 w-full p-10">
      <div className="container space-y-4">
        {notifications.map((item) => (
          <div
            key={item.id}
            onClick={() => markAsRead(item.id)}
            className={`w-full px-10 rounded-sm  shadow-md p-4 flex items-start justify-start gap-10 cursor-pointer ${
              item.read ? "bg-gray-100" : "bg-white"
            }`}
          >
            <div className="left flex items-center gap-2">
              <div className="icon">
                {item.type === "payment" ? (
                  <MdPayment size={22} color="green" />
                ) : (
                  <IoIosNotifications size={22} color="blue" />
                )}
              </div>
              <div className="status">
                <h5
                  className={`text-[14px] font-semibold ${
                    item.read ? "text-gray-500" : "text-black"
                  }`}
                >
                  {item.type === "payment"
                    ? "Payment Received"
                    : "Booking Confirmed"}
                </h5>
                <div className="text-xs text-gray-700 py-0.5">
                  <span>{item.date_time}</span>
                </div>
              </div>
            </div>
            <div className="right">
              <p
                className={`text-[14px] ${
                  item.read ? "text-gray-500" : "text-gray-700"
                }`}
              >
                {item.message}
              </p>
            </div>
          </div>
        ))}

         {/* About Notifications */}
      <div className="w-[60%]  bg-white shadow-md rounded-md shadow-payment-custom p-4 ">
        <div className="flex items-center justify-between">
          <h1 className="text-sm text-gray-800 font-medium">
            Notify me when....
          </h1>
          <Link href="#" className="text-blue-500 text-xs hover:underline">
            About notifications?
          </Link>
        </div>
        {/* checkbox */}
        <div className="checkbox py-3">
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="form-checkbox text-blue-500  " />
            <span className="text-sm text-gray-500">
              Daily productivity update
            </span>
          </label>
        </div>
        <div className="checkbox ">
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="form-checkbox text-blue-500  " />
            <span className="text-sm text-gray-500">New event created</span>
          </label>
        </div>
        <div className="checkbox py-3">
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="form-checkbox text-blue-500  " />
            <span className="text-sm text-gray-500">
              When added on new team
            </span>
          </label>
        </div>
        <div className="space-y-4">
          {/* Mobile Notification */}
          <div className="flex items-center justify-between py-4">
            <div>
              <h1 className="text-sm text-gray-800 font-medium">
                Mobile Notification
              </h1>
              <p className="text-sm text-gray-500">
                Receive push notification whenever your organization requires
                your attentions{" "}
              </p>
            </div>
            <button
              onClick={() => setMobileEnabled(!mobileEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                mobileEnabled ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  mobileEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Desktop Notification */}
          <div className="flex items-center justify-between py-4">
            <div>
              <h1 className="text-sm text-gray-800 font-medium">
                Desktop Notification
              </h1>
              <p className="text-sm text-gray-500">
                Receive desktop notification whenever your organization requires
                your attentions
              </p>
            </div>
            <button
              onClick={() => setDesktopEnabled(!desktopEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                desktopEnabled ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  desktopEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {/* Email Notification */}
          <div className="flex items-center justify-between py-4">
            <div>
              <h1 className="text-sm text-gray-800 font-medium">
                Email Notification
              </h1>
              <p className="text-sm text-gray-500">
                Receive email whenever your organization requires your
                attentions
              </p>
            </div>
            <button
              onClick={() => setEmailEnabled(!emailEnabled)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                emailEnabled ? "bg-blue-600" : "bg-gray-300"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  emailEnabled ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
      </div>

     
    </section>
  );
}

export default Notifications;
