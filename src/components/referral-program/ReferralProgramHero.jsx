//src/app/referral-program/ReferralProgramHero.jsx
"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import CopyReferralCode from "../common/modal/CopyReferralCode";
// import useScrollFixed from '@/src/hooks/useScrollFix';
// import CopyReferralCode from "../common/modal/CopyReferralCode";

function ReferralProgramHero() {
  // const [isOpen, setIsOpen] = useState(false);
  // const onScrollFixed = useScrollFixed(isOpen);

  // const onOpenModal = () => {
  //   setIsOpen(true)
  //   onScrollFixed
  // }
  // const onCloseModal = () => setIsOpen(false);

  return (
    <section className="w-full pt-20 ">
      <div className="container">
        <div className="grid grid-cols-2 gap-4 py-4">
          <div className="left-container lg:col-span-1 col-span-2 lg:order-1 order-2">
            <div className="referral-program__container p-4 flex flex-col items-start justify-center gap-3 h-full">
              <div className="sub-title">
                <h5 className="text-[#ff330f] capitalize  text-[16px]">
                  Referral Program
                </h5>
              </div>
              <div className="main-title mb-4">
                <div className="text-black lg:text-[40px] text-[25px]">
                  <span className="!font-bold mr-2">
                    Get More Subscribers referrals
                  </span>
                  <span className="!font-[400]">
                    with an email referral program
                  </span>
                </div>
              </div>

              <div className="btn-container">
                <div className="btns flex items-center justify-center gap-4 flex-wrap">
                  <Link
                    href="/referral-program#try-for-free"
                    className="border border-[#ff330f] hover:bg-[#ff330f] hover:text-white transition duration-300 px-6 py-3 rounded-md  text-[#ff330f]"
                  >
                    Try for Free
                  </Link>
                  <Link
                    className="hover:bg-white bg-[#ff330f] text-white transition duration-300 px-6 py-3 rounded-md  hover:text-[#ff330f]"
                    href={"/booking"}
                  >
                    Book a Demo
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="right-container lg:col-span-1 col-span-2  flex items-center justify-center lg:order-2 order-1">
            <Image
              src={"/assets/svg/refer-a-friend.svg"}
              width={1000}
              height={1000}
              alt={"Referral Program"}
              title={"Referral Program"}
              className="w-[500px] object-contain"
            />
          </div>
        </div>
      </div>
      {/* <CopyReferralCode isOpen={isOpen} onClose={onCloseModal} /> */}
    </section>
  );
}

export default ReferralProgramHero;
