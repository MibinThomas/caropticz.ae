"use client";
import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { FaLinkedin, FaLocationDot, FaPinterest } from "react-icons/fa6";
import Link from "next/link";

function SubHeader() {
  const data = [
    {
      email: [
        {
          name: "info@caropticz.com",
          icon: <IoIosMail size={18} />,
        },
      ],

      socialMediaLinks: [
        {
          id: 1,
          name: "facebook",
          path: "https://www.facebook.com/profile.php?id=61573576212117",
        },
        {
          id: 2,
          name: "linkedin",
          path: "https://www.linkedin.com/in/caropticz-ae-31139a358/",
        },
        {
          id: 3,
          name: "instagram",
          path: "https://www.instagram.com/caropticz.ae/",
        },
        {
          id: 4,
          name: "Pinterest",
          path: "https://in.pinterest.com/caropticz/",
        },
      ],
    },
  ];

  return (
    <div className="lg:flex hidden border-b border-[#ff330f10]">
      <div className="container">
        <div className="py-2 flex items-center justify-between w-full">
          <Link
            href="mailto:info@caropticz.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[14px]"
          >
            <span className="text-[#ff330f]">{data[0].email[0].icon}</span>
            <span>{data[0].email[0].name}</span>
          </Link>

          {/* Social Media Icons Section */}
          <div className="flex gap-3 items-center">
            {data[0].socialMediaLinks.map((link) => (
              <Link
                href={link.path}
                key={link.id}
                className="hover:text-[#ff330f] hover:underline capitalize text-[14px] border-r-2 border-transparent hover:border-[#ff330f] pr-3 rounded-[5px] transition-all duration-300 ease-in-out"
                title={link.name}
                aria-label={link.name}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SubHeader;
