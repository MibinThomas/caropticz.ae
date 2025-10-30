'use client';

import React from "react";
import { FaPhone } from "react-icons/fa";

const Call = () => {
  const phone = "+971567466946";
  const callLink = `tel:${phone}`;

  return (
    <div className="w-11 animate-pulse-phone h-11  rounded-full  bg-[#4cb753]  shadow-lg flex items-center justify-center cursor-pointer mb-3">
      <a
        href={callLink}
        className="w-full h-full flex items-center  justify-center text-white"
      >
        <FaPhone className="text-white  text-lg transform rotate-90" />
      </a>
    </div>
  );
};

export default Call;
