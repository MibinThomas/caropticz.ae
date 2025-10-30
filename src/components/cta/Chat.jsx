'use client';

import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const Chat = () => {
  const phone = "+971567466946";
  const message =
    "Hello there! I would like to know more about your services.";
  const whatsappLink = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <div className="w-11 h-11 rounded-full bg-[#4cb753] shadow-lg flex items-center justify-center z-[1000]">
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-full flex items-center justify-center text-white"
      >
        <FaWhatsapp className="text-white text-3xl" />
      </a>
    </div>
  );
};

export default Chat;
