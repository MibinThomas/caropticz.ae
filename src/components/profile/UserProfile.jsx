"use client";
import { getMeAPI, updateMeAPI } from "@/src/services/auth/allAPI";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { FaPencil } from "react-icons/fa6";
import { TbCameraPlus } from "react-icons/tb";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function UserProfile() {
  const { isAuthenticated, token, user, isHydrated } = useSelector(
    (state) => state.auth
  );
  const [isEditing, setIsEditing] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState(
    "/assets/images/profile/avatar_3.jpg"
  );
  const [showAvatars, setShowAvatars] = useState(false);
  const firstInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: [
      {
        buildingName: "",
        street: "",
        area: "",
        city: "",
        emirate: "",
        poBox: "",
      },
    ],
  });

  const profile = [
    { id: 1, img: "/assets/images/profile/avatar_1.jpg" },
    { id: 2, img: "/assets/images/profile/avatar_2.jpg" },
    { id: 3, img: "/assets/images/profile/avatar_3.jpg" },
    { id: 4, img: "/assets/images/profile/avatar_4.png" },
    { id: 5, img: "/assets/images/profile/avatar_5.png" },
  ];

  const emiratesList = [
    "Abu Dhabi",
    "Dubai",
    "Sharjah",
    "Ajman",
    "Fujairah",
    "Ras Al Khaimah",
    "Umm Al Quwain",
  ];

  // ✅ generic change handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (
      ["buildingName", "street", "area", "city", "emirate", "poBox"].includes(
        name
      )
    ) {
      setFormData((prev) => ({
        ...prev,
        address: [
          {
            ...prev.address[0],
            [name]: value,
          },
        ],
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleGetUserDetails = async () => {
    if (isHydrated && !isAuthenticated) {
      toast.error("Please Login !!!");
    } else {
      try {
        const reqHeader = {
          Authorization: `Bearer ${token}`,
        };
        const result = await getMeAPI(user._id, reqHeader);
        // console.log(result.data);
        if (result.status === 200) {
          setFormData({
            name: result.data.user.name,
            email: result.data.user.email || "",
            phone: result.data.user.phone || "",
            address: [
              {
                buildingName: result.data.user.address[0]?.buildingName || "",
                street: result.data.user.address[0]?.street || "",
                area: result.data.user.address[0]?.area || "",
                city: result.data.user.address[0]?.city || "",
                emirate: result.data.user.address[0]?.emirate || "",
                poBox: result.data.user.address[0]?.poBox || "",
              },
            ],
          });
        } else {
          toast.error(result.response.data.message);
        }
      } catch (error) {
        toast.error("Error fetching user details");
      }
    }
  };

  const handleUpdateProfile = async () => {
    if (isHydrated && !isAuthenticated) {
      toast.error("Please Login !!!");
      return;
    }
    try {
      const reqHeader = {
        Authorization: `Bearer ${token}`,
      };
      const { name, phone, address } = formData;
      const result = await updateMeAPI(
        user._id,
        { name, phone: Number(phone), address },
        reqHeader
      );
      if (result.status === 200) {
        toast.success("Profile updated successfully");
        setIsEditing(false);
        handleGetUserDetails(); // refresh profile
      } else {
        toast.error(result.response.data.message || "Error updating profile");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error updating profile");
    }
  };

  const handleEditClick = () => {
    if (isEditing) {
      handleUpdateProfile();
    } else {
      setIsEditing(true);
      setTimeout(() => {
        if (firstInputRef.current) {
          firstInputRef.current.focus();
        }
      }, 100);
    }
  };

  const handleAvatarClick = () => {
    setShowAvatars((prev) => !prev);
  };

  useEffect(() => {
    if (!isHydrated) return; // wait for hydration
    handleGetUserDetails();
  }, [isAuthenticated]);

  return (
    <section className="h-auto py-5 flex items-center justify-start flex-col">
      <div className="shadow-xl h-full lg:w-[70%] lg:px-20 pb-4">
        <div className="profile_container flex items-center justify-start gap-5 relative">
          <div
            className="relative avatar border-2 border-[#ff330f] w-[100px] h-[100px] md:w-[80px] md:h-[80px] rounded-full overflow-hidden cursor-pointer"
            onClick={handleAvatarClick}
          >
            <Image
              src={selectedAvatar}
              alt="avatar"
              width={100}
              height={100}
              className="w-full h-full object-cover object-center"
            />
            <button className="absolute z-50 hover:bg-[#ff330f] hover:scale-110 bottom-1 right-2 bg-black/40 rounded-full p-1 shadow-md hover:shadow-lg transition-all duration-200">
              <TbCameraPlus className="text-md text-white" />
            </button>
          </div>

          {showAvatars && (
            <div className="absolute top-[10px] right-[200px] z-50 flex gap-2 bg-white p-2 rounded-lg shadow-lg border border-[#ff330f]">
              {profile.map((p) => (
                <Image
                  key={p.id}
                  src={p.img}
                  alt={`avatar_${p.id}`}
                  width={50}
                  height={50}
                  className={`rounded-full border-2 cursor-pointer hover:scale-105 transition ${
                    selectedAvatar === p.img
                      ? "border-[#ff330f]"
                      : "border-transparent"
                  }`}
                  onClick={() => {
                    setSelectedAvatar(p.img);
                    setShowAvatars(false);
                  }}
                />
              ))}
            </div>
          )}

          <div className="profile_info flex flex-col gap-1">
            <h1 className="text-xl font-semibold">{formData.name}</h1>
            <button
              onClick={handleEditClick}
              className={`${
                isEditing ? "w-[160px]" : "w-auto"
              } flex items-center justify-between gap-1 mt-2 bg-white border border-[#ff330f] rounded-full px-4 py-1 shadow-md hover:shadow-lg transition-all duration-200`}
            >
              <span className="text-[#ff330f] text-sm font-semibold">
                {isEditing ? "Save Changes" : "Edit"}
              </span>
              <FaPencil className="text-[#ff330f] text-sm font-semibold" />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 grid-cols-1 mt-8 gap-4">
          {/* Name */}
          <div className="col-span-1">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-black">
                Full Name
              </label>
              <input
                ref={firstInputRef}
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={!isEditing}
                className={`border border-black/30  ${
                  isEditing
                    ? "focus:border-[#ff330f]"
                    : "bg-gray-100 cursor-not-allowed"
                } transition-all duration-300 rounded-md px-4 py-2`}
              />
            </div>
          </div>
          {/* email */}
          <div className="col-span-1">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-black">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                disabled
                className={`border border-black/30  ${
                  isEditing
                    ? "focus:border-[#ff330f]"
                    : "bg-gray-100 cursor-not-allowed"
                } transition-all duration-300 rounded-md px-4 py-2`}
              />
            </div>
          </div>
          {/* phone Number */}
          <div className="col-span-1">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-black">
                Phone Number
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                disabled={!isEditing}
                className={`border border-black/30  ${
                  isEditing
                    ? "focus:border-[#ff330f]"
                    : "bg-gray-100 cursor-not-allowed"
                } transition-all duration-300 rounded-md px-4 py-2`}
              />
            </div>
          </div>
          {/* Building Name */}
          <div className="col-span-1">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-black">
                Building Name
              </label>
              <input
                type="text"
                name="buildingName"
                value={formData.address[0].buildingName}
                onChange={handleChange}
                disabled={!isEditing}
                className={`border border-black/30  ${
                  isEditing
                    ? "focus:border-[#ff330f]"
                    : "bg-gray-100 cursor-not-allowed"
                } transition-all duration-300 rounded-md px-4 py-2`}
              />
            </div>
          </div>
          {/* Street */}
          <div className="col-span-1">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-black">Street</label>
              <input
                type="text"
                name="street"
                value={formData.address[0].street}
                onChange={handleChange}
                disabled={!isEditing}
                className={`border border-black/30  ${
                  isEditing
                    ? "focus:border-[#ff330f]"
                    : "bg-gray-100 cursor-not-allowed"
                } transition-all duration-300 rounded-md px-4 py-2`}
              />
            </div>
          </div>
          {/* City */}
          <div className="col-span-1">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-black">City</label>
              <input
                type="text"
                name="city"
                value={formData.address[0].city}
                onChange={handleChange}
                disabled={!isEditing}
                className={`border border-black/30  ${
                  isEditing
                    ? "focus:border-[#ff330f]"
                    : "bg-gray-100 cursor-not-allowed"
                } transition-all duration-300 rounded-md px-4 py-2`}
              />
            </div>
          </div>
          {/* Emirates */}
          <div className="col-span-1">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-black">
                Emirates
              </label>
              <select
                name="emirate"
                value={formData.address[0].emirate}
                onChange={handleChange}
                disabled={!isEditing}
                className="w-full border border-black/30 px-4 py-2 rounded"
              >
                <option value="">Select Emirates</option>
                {emiratesList.map((em) => (
                  <option key={em} value={em}>
                    {em}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {/* Postal Code */}
          <div className="col-span-1">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-black">
                Postal Code
              </label>
              <input
                type="text"
                name="poBox"
                value={formData.address[0].poBox}
                onChange={handleChange}
                disabled={!isEditing}
                className={`border border-black/30  ${
                  isEditing
                    ? "focus:border-[#ff330f]"
                    : "bg-gray-100 cursor-not-allowed"
                } transition-all duration-300 rounded-md px-4 py-2`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UserProfile;
