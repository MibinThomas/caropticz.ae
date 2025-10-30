//src/components/admin/allUsers/allUsers.jsx
"use client";
import { getAllUsersApi, toggleBlockUserApi } from "@/src/services/user/allAPI";
import React, { useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { FiUsers } from "react-icons/fi";
import { MdDashboard, MdDelete } from "react-icons/md";
function AllUsers() {
  // const users = [
  //   {
  //     name: "Salman Ahmed",
  //     email: "salman@gmail.com",
  //     bookings: "Confirmed",
  //     rating: "★★★★☆",
  //     loginDate: "12/10/2023",
  //     lastLogin: "15/10/2024",
  //   },
  //   {
  //     name: "Ayesha Khan",
  //     email: "ayesha@gmail.com",
  //     bookings: "Confirmed",
  //     rating: "★★★★★",
  //     loginDate: "05/11/2023",
  //     lastLogin: "06/05/2024",
  //   },
  // ];

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await getAllUsersApi();

      console.log("userData:", res);

      if (res?.data?.usersList) {
        setUsers(res.data.usersList);
      }
    } catch (error) {
      console.log("Error fetching users", error);
    } finally {
      setLoading(false);
    }
  };

  // Block/Unblock user
  const handleBlockToggle = async (userId) => {
    try {
      const res = await toggleBlockUserApi(userId);

      console.log("responseToggle", res)

      if (res?.data?.user) {
        setUsers((prev) =>
          prev.map((user) =>
            user._id === userId
              ? { ...user, isBlocked: res.user.isBlocked }
              : user
          )
        );
      }
    } catch (error) {
      console.error("Error blocking/unblocking user:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <section>
      <div className="flex items-center gap-4">
        <FiUsers size={22} />
        <h1 className="font-[600] text-[18px] uppercase">All users</h1>
      </div>
      <div className="users-view__container relative overflow-x-auto  shadow-md rounded-lg mt-6 ">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400  ">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Bookings</th>
              <th className="px-6 py-3">Rating</th>
              <th className="px-6 py-3">Login Date</th>
              <th className="px-6 py-3">Last Login</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user._id}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
              >
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                >
                  {user.name}
                </th>
                <td className="px-6 py-4">{user.email}</td>
                <td className="px-6 py-4">{user.bookings || "N/A"}</td>
                <td className="px-6 py-4">{user.rating || "N/A"}</td>
                <td className="px-6 py-4">{user.loginDate || "N/A"}</td>
                <td className="px-6 py-4">{user.lastLogin || "N/A"}</td>
                <td className="px-6 py-4 flex">
                  <button className="  text-blue-500 px-3 py-1 rounded text-xs">
                    <FaEdit size={22} />
                  </button>
                  <button className="text-red-500  px-3 py-1 rounded text-sm">
                    <MdDelete size={22} />
                  </button>

                  {/* <button className="text-blue-500 px-3 py-1 rounded text-xs">
                    <FaEdit size={22} />
                  </button>
                  <button
                    onClick={() => handleBlockToggle(user._id)}
                    className={`px-3 py-1 rounded text-xs ${
                      user.isBlocked ? "bg-green-500 text-white" : "bg-red-500 text-white"
                    }`}
                  >
                    {user.isBlocked ? "Unblock" : "Block"}
                  </button>
                  <button className="text-red-500 px-3 py-1 rounded text-sm">
                    <MdDelete size={22} />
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

export default AllUsers;
