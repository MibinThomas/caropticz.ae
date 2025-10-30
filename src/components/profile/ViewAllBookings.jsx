"use client";
import {
  getAllUserBookingsAPI,
  getPendingBookingsAPI,
} from "@/src/services/user/allAPI";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function ViewAllBookings() {
  const { isAuthenticated, user, token, isHydrated } = useSelector(
    (state) => state.auth
  );
  const [activeTab, setActiveTab] = useState("upcoming");
  const [bookings, setBookings] = useState([]);
  const [uncompletedBookings, setUnCompletedBookings] = useState([]);
  const router = useRouter();

  const handleFetchBookings = async () => {
    if (isHydrated && !isAuthenticated) {
      router.push("/auth");
      return;
    } else {
      try {
        const reqHeader = {
          Authorization: `Bearer ${token}`,
        };
        const result = await getAllUserBookingsAPI(user._id, reqHeader);
        console.log(result);
        if (result.status == "200") {
          setBookings(result.data.bookings);
        } else {
          toast.error(result.response.data.message);
        }
      } catch (error) {
        toast.error("Internal Server Error");
      }
    }
  };

  const handleGetPendingBookings = async () => {
    if (isHydrated && !isAuthenticated) {
      router.push("/auth");
      return;
    } else {
      try {
        const reqHeader = {
          Authorization: `Bearer ${token}`,
        };
        const result = await getAllUserBookingsAPI(user._id, reqHeader);
        const pendingBookings = result.data.bookings.filter(
          (booking) => booking.status === "pending"
        );
        setUnCompletedBookings(pendingBookings);
      } catch (error) {
        console.log(error);
        toast.error("Internal Server Error");
      }
    }
  };

  console.log(uncompletedBookings);

  // run only after hydration
  useEffect(() => {
    if (!isHydrated) return; // wait for hydration

    if (!isAuthenticated) {
      toast.error("Please login first");
      router.push("/auth");
      return;
    }

    // fetch only based on activeTab
    if (activeTab === "history") {
      handleFetchBookings();
    } else if (activeTab === "upcoming") {
      handleGetPendingBookings();
    }
  }, [isHydrated, isAuthenticated, activeTab]);

  return (
    <section className="h-auto w-full   flex items-center justify-start flex-col">
      <div className=" h-100 lg:w-[70%] lg:px-15 pb-4">
        <div className="container ">
          <div className="flex w-full gap-4 ">
            <button
              className={`text-sm px-4 py-2 w-1/2 rounded-full border transition-all duration-200 ${
                activeTab === "upcoming"
                  ? "bg-[#ff330f] text-white font-semibold"
                  : "border-gray-300 text-gray-600 hover:border-[#ff330f] hover:text-[#ff330f]"
              }`}
              onClick={() => setActiveTab("upcoming")}
            >
              Upcoming Bookings
            </button>
            <button
              className={`text-sm px-4 py-2 w-1/2 rounded-full border transition-all duration-200 ${
                activeTab === "history"
                  ? "bg-[#ff330f] text-white font-semibold"
                  : "border-gray-300 text-gray-600 hover:border-[#ff330f] hover:text-[#ff330f]"
              }`}
              onClick={() => setActiveTab("history")}
            >
              Booking History
            </button>
          </div>
          {activeTab === "upcoming" ? (
            <div className="relative overflow-x-auto">
              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 mt-6">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Name
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Service
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Date/Time
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Mobile
                    </th>
                    <th scope="col" className="px-6 py-3 text-center">
                      payment Status
                    </th>
                    <th scope="col" className="px-6 py-3 text-center">
                      Status
                    </th>
                    {/* <th scope="col" className="px-6 py-3 text-center">
                      Action
                    </th> */}
                  </tr>
                </thead>
                <tbody>
                  {uncompletedBookings.length > 0 ? (
                    uncompletedBookings.map((booking, index) => (
                      <tr
                        key={index + 1}
                        className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                      >
                        <th
                          scope="row"
                          className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                        >
                          {booking.fullName}
                        </th>
                        <td className="px-6 py-4">{booking?.service}</td>
                        <td className="px-6 py-4">{booking?.date}</td>
                        <td className="px-6 py-4">{booking?.mobile}</td>
                        <td className="px-6 py-4">{booking?.paymentStatus}</td>
                        <td className="px-6 py-4">{booking?.status}</td>
                        {/* <td className="px-6 py-4 flex gap-2">
                          <button className="text-[#ff330f] text-sm font-semibold border border-[#ff330f] rounded-full px-4 py-1 shadow-md hover:shadow-lg transition-all duration-200">
                            Download
                          </button>

                          <button className="text-[#ff330f] text-sm font-semibold border border-[#ff330f] rounded-full px-4 py-1 shadow-md hover:shadow-lg transition-all duration-200">
                            Re Order
                          </button>
                        </td> */}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-6 py-4 text-center">
                        No bookings found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="relative overflow-x-auto no-scrollbar">
              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 mt-6">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Name
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Service
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Date/Time
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Mobile
                    </th>
                    <th scope="col" className="px-6 py-3 text-center">
                      payment Status
                    </th>
                    <th scope="col" className="px-6 py-3 text-center">
                      Status
                    </th>
                    {/* <th scope="col" className="px-6 py-3 text-center">
                      Action
                    </th> */}
                  </tr>
                </thead>
                <tbody>
                  {bookings.length > 0 ? (
                    bookings.map((booking, index) => (
                      <tr
                        key={index + 1}
                        className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                      >
                        <th
                          scope="row"
                          className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                        >
                          {booking.fullName}
                        </th>
                        <td className="px-6 py-4">{booking?.service}</td>
                        <td className="px-6 py-4">{booking?.date}</td>
                        <td className="px-6 py-4">{booking?.mobile}</td>
                        <td className="px-6 py-4">{booking?.paymentStatus}</td>
                        <td className="px-6 py-4">{booking?.status}</td>
                        {/* <td className="px-6 py-4 flex gap-2">
                          <button className="text-[#ff330f] text-sm font-semibold border border-[#ff330f] rounded-full px-4 py-1 shadow-md hover:shadow-lg transition-all duration-200">
                            Download
                          </button>

                          <button className="text-[#ff330f] text-sm font-semibold border border-[#ff330f] rounded-full px-4 py-1 shadow-md hover:shadow-lg transition-all duration-200">
                            Re Order
                          </button>
                        </td> */}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="px-6 py-4 text-center">
                        No bookings found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default ViewAllBookings;
