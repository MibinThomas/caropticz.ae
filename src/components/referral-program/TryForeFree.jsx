//src/components/referral-program/TryFore.jsx
"use client";

import React, { useEffect, useState } from "react";
import { FaFacebook, FaWhatsapp } from "react-icons/fa";
import { LuLink } from "react-icons/lu";

function TryForeFree({ ref }) {
  const [referralCode, setReferralCode] = useState("");

  const socialMediaLinks = [
    {
      id: 1,
      name: "whatsapp",
      icon: <FaWhatsapp size={30} color="#25D366" />, // WhatsApp green
    },
    {
      id: 2,
      name: "facebook",
      icon: <FaFacebook size={30} color="#007AFF" />, // iMessage blue (Apple style)
    },
    {
      id: 3,
      name: "link",
      icon: <LuLink size={30} color="#777777" />, // LinkedIn blue (or you can choose neutral)
    },
  ];
  const generateReferralCode = (length = 8) => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    return Array.from({ length }, () =>
      chars.charAt(Math.floor(Math.random() * chars.length))
    ).join("");
  };
  useEffect(() => {
    const code = generateReferralCode();
    setReferralCode(code);
  }, []);

  return (
    <section className="py-10 " id="try-for-free">
      {/* Input and copy */}
      <div className="container bg-white shadow-md mt-26 py-8 rounded-md ">
        <div className="my-4 flex items-center justify-center ">
          <input
            type="text"
            readOnly
            value={referralCode}
            className="border border-gray-300 rounded-md px-4 py-2 w-full max-w-[300px]"
          />
          <button
            onClick={() => navigator.clipboard.writeText(referralCode)}
            className="ml-2 bg-[#ff330f] text-white px-4 py-2 rounded-md hover:bg-[#c74329]"
          >
            Copy
          </button>
        </div>

        {/* Share icons */}
        <div className="flex justify-center gap-5 mt-2">
          {socialMediaLinks.map((link) => (
            <button
              key={link.id}
              aria-label={link.name}
              className="p-4 rounded-full  bg-gray-200 flex items-center justify-center"
            >
              {link.icon}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TryForeFree;
