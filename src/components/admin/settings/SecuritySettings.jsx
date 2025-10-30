//src/components/admin/settings/securitySettings.jsx
"use client";
import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

function InputField({ label, placeholder }) {
  const [show, setShow] = useState(false);

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          placeholder={placeholder}
          className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
        />
        <span
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
        >
          {show ? <FaRegEye /> : <FaRegEyeSlash />}
        </span>
      </div>
    </div>
  );
}

function SecuritySettings() {
  const [twoStepEnabled, setTwoStepEnabled] = useState(true); //
  return (
    <section>
      {/* Admin Password Change */}
      <div>
        <h3 className="text-[20px] font-semibold text-gray-800 mb-4">
          Admin Password Change
        </h3>
        <div className="flex flex-col md:flex-row md:flex-wrap gap-4">
          <InputField label="Current Password" placeholder="••••••••" />
          <InputField label="New Password" placeholder="••••••••" />
          <InputField label="Confirm New Password" placeholder="••••••••" />
        </div>
        <div className="mt-5 flex justify-start">
          <button
            type="button"
            className="inline-flex items-center text-[14px] px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Change Password
          </button>
        </div>
      </div>

      {/* Two-Factor Authentication */}
      <div className="mt-10">
        <h4 className="text-[20px] font-semibold text-gray-700 mb-3">
          Two-Factor Authentication
        </h4>
        <div className="mb-4 flex items-center">
          <button
            onClick={() => setTwoStepEnabled(!twoStepEnabled)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              twoStepEnabled ? "bg-blue-600" : "bg-gray-300"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                twoStepEnabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
          <span className="text-[14px] ms-2 text-gray-700">
            Enable two-factor authentication for admin login
          </span>
        </div>
      </div>
      {/* System security logs */}
      {/* table */}
      <div className="mt-10">
        <h4 className="text-[20px] font-semibold text-gray-700 mb-3">
          System Security Logs
        </h4>{" "}
        <div className="overflow-x-auto border border-none ">
          <table className="min-w-full text-[14px]">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 text-left">Date</th>
                <th className="p-2 text-left">Action</th>
                <th className="p-2 text-left">IP Address</th>
                <th className="p-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2">2025-05-12</td>
                <td className="p-2">Login Attempt</td>
                <td className="p-2">192.168.0.1</td>
                <td className="p-2 text-green-600">Success</td>
              </tr>
              <tr>
                <td className="p-2">2025-05-12</td>
                <td className="p-2">Login Attempt</td>
                <td className="p-2">192.168.0.1</td>
                <td className="p-2 text-green-600">Success</td>
              </tr>
            </tbody>
          </table>
        </div>
        {/* view all logs */}
        <div className="bg-gray-50 p-4 rounded-md border border-gray-200 mt-10">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-600">
              Review recent security-related activities in your system.
            </p>
            <button
              type="button"
              className="px-3 py-1 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
            >
              View All Logs
            </button>
          </div>
          <div className="text-sm text-gray-500">
            <p>No security events in the last 24 hours.</p>
          </div>
        </div>
      </div>
      {/* Api keys management */}
      <div className="mt-10">
        <h4 className="text-[20px] font-semibold text-gray-700 mb-3">
          API Keys & Integrations
        </h4>
        <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <p className="text-sm text-gray-600">
              Manage API keys for external integrations.
            </p>
            <button
              type="button"
              className="px-3 py-2 text-[14px] bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Generate New API Key
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Key Name
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Last Used
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">
                    Mobile App Integration
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                    1 hour ago
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Active
                    </span>
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap text-[14px]  text-gray-500">
                    <button className="text-red-500 hover:text-red-600 mr-2">
                      Revoke
                    </button>
                    <button className="text-blue-600 hover:text-blue-800 ps-2">
                      View
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="mt-10 flex justify-end">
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

export default SecuritySettings;
