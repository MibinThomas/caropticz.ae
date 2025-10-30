// src/components/admin/bookings/bookings.jsx

"use client";
import { getAllUserBookings } from "@/src/services/adminApi/allAPI";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";
import { SlCalender } from "react-icons/sl";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function Bookings() {
  const { isAuthenticated, role, token, isHydrated } = useSelector((state) => state.auth);
  const [bookingsData, setBookingsData] = useState([]);
  
  const router = useRouter();


  const handleGetBookings = async () => {
    if (isHydrated && !isAuthenticated) {
      router.push("/auth");
    } else {
      try {
        const reqHeader = {
          Authorization: `Bearer ${token}`,
        };
        const result = await getAllUserBookings(reqHeader);
        console.log(result);

        if (result.status === 200) {
          setBookingsData(result.data.bookings);
        } else {
          toast.error(result.response.data.message);
        }
      } catch (error) {
        toast.error("Internal Server Error");
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "received":
        return "bg-yellow-100 text-yellow-700";
      case "completed":
        return "bg-green-100 text-green-700";
      case "pending":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  useEffect(() => {
    handleGetBookings();
  }, []);

  return (
    <section>
      <div className="flex items-center gap-4">
        <SlCalender size={22} />
        <h1 className="font-[600] text-[18px] uppercase">Bookings</h1>
      </div>
      <div className="relative overflow-x-auto max-h-[80vh]  shadow-md rounded-lg mt-6">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 ">
          <thead className="text-xs sticky top-0 text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Phone</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Services</th>
              <th className="px-6 py-3">Payment</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {bookingsData.map((user, index) => (
              <tr
                key={index}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
              >
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                >
                  {user?.fullName}
                </th>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">{user.mobile}</td>
                <td className="px-6 py-4">{user.date}</td>
                <td className="px-6 py-4">{user.service}</td>
                <td
                  className={`px-6 py-4 font-semibold ${
                    user.paymentStatus.toLowerCase() === "success"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {user.paymentStatus}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      user.status
                    )}`}
                  >
                    {user.status.charAt(0).toUpperCase() +
                      user.status.slice(1).toLowerCase()}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <button className="text-blue-500 px-2 py-1 rounded">
                    <FaEye size={20} />
                  </button>
                  {/* <button className="text-red-500 px-2 py-1 rounded">
                    <MdDelete size={20} />
                  </button> */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Bookings;
