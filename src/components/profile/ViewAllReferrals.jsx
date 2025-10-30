"use client";
import React, { useState } from "react";
import { FaFacebook, FaWhatsapp } from "react-icons/fa";
import { LuLink } from "react-icons/lu";
import ViewAllEarningsPerUser from "../common/modal/ViewAllEarningsPerUser";
import useScrollFixed from "@/src/hooks/useScrollFix";

const socialMediaLinks = [
  {
    id: 1,
    name: "whatsapp",
    icon: <FaWhatsapp size={25} color="#25D366" />, // WhatsApp green
  },
  {
    id: 2,
    name: "facebook",
    icon: <FaFacebook size={25} color="#007AFF" />, // iMessage blue (Apple style)
  },
  {
    id: 3,
    name: "link",
    icon: <LuLink size={25} color="#777777" />, // LinkedIn blue (or you can choose neutral)
  },
];

function ViewAllReferrals() {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const onScrollFixed = useScrollFixed(modalIsOpen);
  const openModal = () => {
    setModalIsOpen(true);
    onScrollFixed();
  };
  const closeModal = () => setModalIsOpen(false);

  return (
    <section className="h-auto w-full flex items-center justify-start flex-col">
      <div className="h-100 lg:w-[70%] lg:px-15 pb-4">
        <div className="container px-2">
          {/* Referral Input */}
          <div className="my-4 flex items-center justify-start">
            <label
              style={{ fontFamily: "orbitron" }}
              className="text-[#ff330f] text-start md:text-[16px] text-[14px] font-medium me-2 uppercase"
            >
              My Referral Code :
            </label>
            <input
              type="text"
              readOnly
              value={"YOUR_REFERRAL_CODE"}
              className="border border-gray-300 rounded-md px-4 py-2 w-full max-w-[300px]"
            />
            <button
              onClick={() =>
                navigator.clipboard.writeText("YOUR_REFERRAL_CODE")
              }
              className="ml-2 bg-[#ff330f] text-white px-4 py-2 rounded-md hover:bg-[#c74329]"
            >
              Copy
            </button>
          </div>

          {/* Rewards Summary */}
          <div className="flex flex-wrap md:flex-nowrap items-center gap-4 justify-between w-full mt-10">
            <div
              onClick={openModal}
              className="md:w-1/3 hover:cursor-pointer flex flex-col border border-gray-300 rounded-md py-6 items-center justify-start gap-2"
            >
              <h4 className="text-[#ff330f] font-semibold text-[22px]">10</h4>
              <h2
                style={{ fontFamily: "orbitron" }}
                className="text-black font-semibold text-[24px]"
              >
                Total
              </h2>
            </div>
            <div className="md:w-1/3 flex flex-col border border-gray-300 rounded-md py-6 items-center justify-start gap-2">
              <h4 className="text-[#ff330f] font-semibold text-[22px]">10</h4>
              <h2
                style={{ fontFamily: "orbitron" }}
                className="text-black font-semibold text-[24px]"
              >
                Rewards
              </h2>
            </div>
            <div className="md:w-1/3 flex flex-col border border-gray-300 rounded-md py-6 items-center justify-start gap-2">
              <h4 className="text-[#ff330f] font-semibold text-[22px]">10</h4>
              <h2
                style={{ fontFamily: "orbitron" }}
                className="text-black font-semibold text-[24px]"
              >
                Total
              </h2>
            </div>
          </div>

          {/* Share icons */}
          <div className="flex justify-start py-6 gap-5">
            {socialMediaLinks.map((link) => (
              <button
                key={link.id}
                aria-label={link.name}
                className="p-2 rounded-full  bg-gray-200 flex items-center justify-center"
              >
                {link.icon}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ViewAllEarningsPerUser isOpen={modalIsOpen} onClose={closeModal} />
    </section>
  );
}

export default ViewAllReferrals;
