import React, { useState } from "react";
import { MdDelete, MdOutlineVerifiedUser } from "react-icons/md";

function SettingsAndSecurity() {
  const [twoStepEnabled, setTwoStepEnabled] = useState(true);
  const devices = [
    {
      id: 1,
      name: "Brave on Mac OS X",
      location: "Ninh Binh, Vietnam",
      status: "Current session",
      flag: "🇻🇳",
    },
    {
      id: 2,
      name: "Olive's MacBook Pro",
      location: "Ninh Binh, Vietnam",
      status: "Current session",
      flag: "🇻🇳",
    },
    {
      id: 3,
      name: "Brave on Mac OS X",
      location: "Mexico City, Mexico",
      status: "1 month ago",
      flag: "🇲🇽",
    },
    {
      id: 4,
      name: "Olive's MacBook Pro",
      location: "Mexico City, Mexico",
      status: "1 month ago",
      flag: "🇲🇽",
      
    },
  ];
  return (
    <section className="py-10">
      <div className="container">
        <div className="w-[70%] mx-auto p-5 bg-white shadow-md rounded-md shadow-payment-custom">
          <h1 className="text-2xl font-bold">Security Settings</h1>

          {/* Password Section */}
          <div className="flex justify-between items-center p-4 border rounded-lg shadow-sm bg-white mt-5 ">  
            {/* Left side */}
            <div className="">
              <h2 className="font-semibold">Password</h2>
              <p className="text-sm text-gray-500">
                Set a password to protect your account.
              </p>
            </div>

            {/* Middle part - masked password and status */}
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xl">••••••••••••••••</span>
              <span className="text-green-600 font-medium flex items-center p-2">
              <MdOutlineVerifiedUser /> Very secure
              </span>
            </div>

            {/* Edit button */}
            <button className="border px-4 py-1 rounded-md text-sm hover:bg-gray-100">
              Edit
            </button>
          </div>

          {/* Two-Step Verification */}
          <div className="flex justify-between items-center p-4 border rounded-lg shadow-sm bg-white mt-5 ">
            {/* Left side */}
            <div className="">
              <h2 className="font-semibold">Two-step verification</h2>
              <p className="text-sm text-gray-500 max-w-4/7">
                We recommend requiring a verification  code in addition to your password.
              </p>
            </div>

            {/* Middle part - masked password and status */}
            <div className="flex items-center space-x-3">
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
              </button>{" "}  
              <span className="text-sm font-medium">Two-step verification</span>{" "}
            </div>

            {/* Edit button */}
            <button className="border px-4 py-1 rounded-md text-sm hover:bg-gray-100">
              Edit
            </button>
          </div>

          {/* Devices */}
          <div className="space-y-2 mt-5 ">
            <h2 className="font-semibold">Browsers and devices</h2>
            <p>
              These devices are currently signed in to your account. Remove any
              unauthorized devices.
            </p>

            <ul className="divide-y border rounded-lg">
            
            {devices.map((device) => (
              
              <li
                key={device.id}
                className="flex justify-between items-center p-4"
              >
              
                <div className="flex items-center gap-10">
                  <p className="font-medium">{device.name}</p>
                  <p className="text-sm text-gray-500">
                    {device.flag} {device.location} &middot; {device.status}
                  </p>
                </div>
                <button type="button" className="text-red-500 ">
                <MdDelete size={24} />
                </button>
              </li>
            ))}
          </ul>            
          </div>

          
          
        </div>
      </div>
    </section>
  );
}

export default SettingsAndSecurity;
