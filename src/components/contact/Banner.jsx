//src/components/contact/Banner.jsx
"use client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import React from "react";
function Banner({ title, src, path, subTitle, subPath }) {
  return (
    <section style={{ fontFamily: "orbitron" }} className="w-full text-white">
      <div className="banner-image">
        <div
          className="contact-banner  lg:h-[60vh] h-[50vh] md:h-[30vh] w-full bg-cover bg-center object-contain flex items-center "
          style={{
            backgroundImage: `url(${src})`,
            backgroundAttachment: "fixed",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="container lg:text-[58px] text-[30px] md:pt-0 pt-10 md:text-[65px] lg:text-start text-center">
            <h2 className="text-white font-bold">{title}</h2>
            <div className="flex items-center lg:justify-start justify-center py-3 text-white md:text-[18px] text-[14px]">
              <Link
                className="hover:text-[#ff330f] transition duration-300"
                href="/"
              >
                Home
              </Link>
              <ChevronRight />
              <Link
                className="hover:text-[#ff330f] transition duration-300"
                href={path}
              >
                {title}
              </Link>
              {subTitle && (
                <div className="flex items-center">
                  <ChevronRight />
                  <Link
                    className="hover:text-[#ff330f] transition duration-300 capitalize"
                    href={subPath}
                  >
                    {subTitle}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
