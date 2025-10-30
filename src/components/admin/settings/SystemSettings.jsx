//src/components/admin/settings/SystemSettings.jsx
"use client";
import React from "react";

function InputField({ label, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
      />
    </div>
  );
}

function SystemSettings() {
  return (
    <section>
      {/* SMTP settings for email notification */}
      <div>
        <h3 className="text-[20px] font-semibold text-gray-800 mb-4">
          SMTP Settings for Email Notifications
        </h3>
        <div className="mt-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="SMTP Host" placeholder="smtp.example.com" />
            <InputField label="SMTP Port" placeholder="587" />
            <InputField
              label="SMTP Username"
              placeholder="username@example.com"
            />
            <InputField
              label="SMTP Password"
              placeholder="••••••••"
              type="password"
            />
          </div>
        </div>
      </div>
      {/* payment gateway configuration */}
      <div className="mt-10">
        <h3 className="text-[20px] font-semibold text-gray-800 mb-4">
          Payment Gateway Configuration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="Stripe API Key" placeholder="sk_test_********" />
          <InputField
            label="Razorpay API Key"
            placeholder="rzp_test_********"
          />
        </div>
      </div>
      {/* service type and pricing */}
      <div className="mt-10">
        <h3 className="text-[20px] font-semibold text-gray-800 mb-4">
          Service types and Pricing
        </h3>
        {/* Service Availability */}
        <div>
          <label className="inline-flex items-center space-x-2">
            <input
              type="checkbox"
              className="form-checkbox h-4 w-4 text-blue-600"
            />
            <span className="text-gray-700">Service Availability</span>
          </label>
        </div>
        <div className="mt-5">
          <ul className="space-y-2">
            <div className="flex gap-2">
              <li className="w-full">
                <input
                  type="text"
                  placeholder="Standard"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                />
              </li>
              <button
                type="button"
                className="inline-flex items-center text-[14px] px-2 py-2 bg-white text-red-600 rounded-md"
              >
                Remove
              </button>
            </div>

            <div className="flex gap-2">
              <li className="w-full">
                <input
                  type="text"
                  placeholder="Premium"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                />
              </li>
              <button
                type="button"
                className="inline-flex items-center text-[14px] px-2 py-2 bg-white text-red-600 rounded-md"
              >
                Remove
              </button>
            </div>
          </ul>
        </div>
        <button
          type="button"
          className="inline-flex mt-5 items-center text-[14px] px-2 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Add Service Type
        </button>
      </div>
      {/* booking rules */}
      <div className="mt-10">
        <h3 className="text-[20px] font-semibold text-gray-800 mb-4">
          Booking Rules
        </h3>
        <div className="flex flex-col md:flex-row gap-5">
          <InputField label="Booking Lead Time (hours)" placeholder="24" />
          <InputField label="Minimum Service Time (minutes)" placeholder="30" />
          <InputField
            label="Maximum Service Time (minutes)"
            placeholder="180"
          />
        </div>
      </div>
      <div className="mt-8 flex justify-end">
        <button
          type="button"
          className="inline-flex items-center text-[14px] px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Save Changes
        </button>
      </div>
    </section>
  );
}

export default SystemSettings;
