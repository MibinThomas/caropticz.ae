"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { FaFacebook, FaWhatsapp } from "react-icons/fa";
import { LuLink } from "react-icons/lu";

function CopyReferralCode({ isOpen, onClose }) {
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
    if (isOpen) {
      const code = generateReferralCode();
      setReferralCode(code);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity">
      <div className="relative bg-white rounded-xl p-6 max-w-md w-full shadow-xl animate-fadeIn">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-[28px]  text-gray-400 hover:text-gray-800"
        >
          &times;
        </button>

        {/* Heading */}
        <div className="mb-4 text-center">
          <h2 className="text-2xl font-bold text-[#ff330f]">Refer a Friend</h2>
          <p className="text-sm text-gray-600 mt-1">
            Share your referral code and earn rewards!
          </p>
        </div>

        {/* Referral image */}
        <div className="flex items-center justify-center mb-4">
          <Image
            width={200}
            height={200}
            src="/assets/svg/refer-a-friend.svg"
            alt="Referral Program"
            className="w-[300px]"
          />
        </div>

        {/* Input and copy */}
        <div className="my-4 flex items-center justify-center">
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
    </div>
  );
}

export default CopyReferralCode;
