//src/components/home/referral/ReferralCTA.jsx
"use client";
import Link from "next/link";
import React, { useState } from "react";
import CopyReferralCode from "../../common/modal/CopyReferralCode";
import useScrollFixed from "@/src/hooks/useScrollFix";

function ReferralCTA() {
  const [isOpen, setIsOpen] = useState(false);
  const onScrollFixed = useScrollFixed(isOpen);

  const onOpenModal = () => {
    setIsOpen(true);
    onScrollFixed();
  };
  const onCloseModal = () => setIsOpen(false);

  const data = {
    title: "Share & Earn With Caropticz",
    desc: "Invite your friends and earn rewards when they book a service.",
  };
  return (
    <section
      style={{ background: `url(/assets/images/pricing/pricing-bg.png)` }}
      className="w-screen lg:min-h-[50vh] md:py-10  shadow-lg  flex items-center justify-center h-auto"
    >
      <div className="container md:py-4 py-20">
        <h5 className="text-[#ff330f]  text-center md:text-[18px] text-[14px] font-bold">
          {data.title}
        </h5>
        <div className=" h-auto flex items-center justify-center flex-col gap-3">
          <p className="text-white lg:text-[30px] text-[16px] lg:!font-bold lg:leading-[50px]  text-center p-4 lg:max-w-[50%] max-w-[98%] mx-auto">
            {data.desc}
          </p>
          <div className="btn-container">
            <div className="btns flex items-center justify-center gap-4 flex-wrap">
              <button
                onClick={onOpenModal}
                className="bg-white hover:bg-[#ff330f] hover:text-white transition duration-300 px-6 py-3 rounded-md  text-[#ff330f]"
                href={"/referral-program"}
              >
                Refer Now
              </button>
              <Link
                href={"/referral-program"}
                className="hover:bg-white bg-[#ff330f] text-white transition duration-300 px-6 py-3 rounded-md  hover:text-[#ff330f]"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      <CopyReferralCode isOpen={isOpen} onClose={onCloseModal} />
    </section>
  );
}

export default ReferralCTA;
