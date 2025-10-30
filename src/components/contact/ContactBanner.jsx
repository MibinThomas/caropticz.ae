// src/components/contact/Banner.jsx
"use client";

import Image from "next/image";
import React from "react";

function Banner() {
  return (
    <section className="w-full flex items-center justify-center pt-30 pb-10 lg:pt-40 ">
      <div className="container h-full">
        <div className="overflow-hidden w-full h-full flex items-center gap-4 lg:flex-row flex-col">
          <div className="w-full lg:w-6/12 lg:order-1 order-2">
            <div className="content">
              <h1 className="md:text-[36px] text-[28px] text-[#ff330f] leading-[1.2] font-semibold py-3">
                Let Your Car Speak Style
              </h1>
              <p className="lg:max-w-[80%] max-w-full text-left md:text-[16px] text-[14px] text-black leading-[1.6]">
                Looking to upgrade, protect, or personalize your ride? You’re in
                the right place. From sleek tinting solutions and durable PPF to
                premium car care, stylish accessories, and smart upgrades,we do
                it all with precision and passion. Have a question? Need a
                recommendation? Want that flawless finish? Let’s connect and
                bring your vision to life. We’re just one message away.
              </p>
            </div>
          </div>
          <div className="lg:w-1/12 lg:block hidden lg:order-2"></div>
          <div className="lg:w-5/12 w-full lg:order-3 order-1 flex items-center justify-start ">
            <Image
              className="w-full h-full object-contain lg:scale-[1.4] scale-[1.12] lg:translate-x-[-100px]"
              src="/assets/images/contact/rangerover.png"
              alt="banner"
              width={1000}
              height={1000}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
