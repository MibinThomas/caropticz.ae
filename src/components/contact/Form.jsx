"use client";

import React, { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import { submitContactForm } from "@/src/services/user/allAPI";

function Form() {
  const [selectedServices, setSelectedServices] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    services: "",
  });

  const services = [
    "Tinting Services",
    "Car Care",
    "Paint Protection Film(PPF)",
    "Vinyl Wrapping",
    "Accessories",
    "Other",
  ];

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleService = (service) => {
    const updated = selectedServices.includes(service)
      ? selectedServices.filter((item) => item !== service)
      : [...selectedServices, service];

    setSelectedServices(updated);
    setFormData((prev) => ({
      ...prev,
      services: updated.join(", "),
    }));
  };

  const handleDropdownToggle = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleMessageChange = (e) => {
    setIsDropdownOpen(false);
    setFormData({ ...formData, message: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, phone, message, services } = formData;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!name || !email || !phone || !message || !services) {
      toast.info("Please fill all the fields");
      return;
    }
    if (!emailRegex.test(email)) {
      toast.info("Please enter a valid email address");
      return;
    }

    try {

      const response = await submitContactForm(formData);
      console.log("Response:", response.data);

      if (response.status === 200) {
        toast.success(response.data.message || "Form submitted successfully");
      } else {
        toast.error("Submission failed");
      }
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        services: "",
      });
      setSelectedServices([]);
      setIsDropdownOpen(false);

      // const url = new URL(window.location);
      // url.searchParams.set("book-appointment", "true");
      // window.history.pushState({}, "", url);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="w-full pb-10">
      <div className="container mx-auto lg:flex gap-[1rems] items-start justify-start relative z-10">
        <div className="w-full lg:w-[75%]">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-2"
          >
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Name"
              className="p-3 border border-gray-300 rounded-sm shadow-sm hover:border-red-600 transition duration-200 w-full"
            />

            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="Phone"
              className="p-3 border border-gray-300 rounded-sm shadow-sm hover:border-red-600 transition duration-200 w-full"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="Email Address"
              className="p-3 border border-gray-300 rounded-sm shadow-sm hover:border-red-600 transition duration-200 w-full"
            />

            {/* Services Multi-select */}
            <div className="relative md:col-span-1" ref={dropdownRef}>
              <div
                onClick={handleDropdownToggle}
                className="cursor-pointer border border-gray-300 rounded-sm p-3 bg-white shadow-sm hover:border-red-600 transition"
              >
                {selectedServices.length > 0
                  ? selectedServices.join(", ")
                  : "Select services"}
              </div>

              {isDropdownOpen && (
                <div className="absolute top-full mt-1 z-10 w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {services.map((service, index) => (
                    <label
                      key={index}
                      className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service)}
                        onChange={() => toggleService(service)}
                        className="mr-2"
                      />
                      {service}
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Message */}
            <div className="md:col-span-2">
              <textarea
                rows={4}
                name="message"
                value={formData.message}
                onChange={handleMessageChange}
                placeholder="Message"
                className="w-full p-3 border border-gray-300 rounded-sm shadow-sm hover:border-red-600 transition duration-200"
              ></textarea>
            </div>

            {/* Submit Button */}
            <div className="md:col-span-">
              <button
                type="submit"
                disabled={loading}
                className={`bg-[#ff330f] text-white px-6 py-3 rounded-sm transition w-full sm:w-auto ${
                  loading
                    ? "opacity-50 cursor-not-allowed"
                    : "hover:bg-[#c83c24]"
                }`}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </div>
          </form>
        </div>
        {/* Contact Details Container */}
        <div className="w-full lg:w-[25%]">
          <div className="flex flex-col gap-2 justify-start items-start">
            <div className="flex"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Form;
