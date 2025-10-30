// src/components/footer/page.jsx
"use client";
import { Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaPinterest,
} from "react-icons/fa";
import { FaEnvelope, FaMapLocation, FaPhone } from "react-icons/fa6";

export default function Footer() {
  const data = [
    {
      quickLinks: [
        { id: 1, title: "Home", path: "/" },
        { id: 2, title: "Our Services", path: "/services" },
        { id: 3, title: "Works", path: "/our-projects" },
        { id: 4, title: "Gallery", path: "/gallery" },
        { id: 5, title: "Blog", path: "/blog" },
        { id: 6, title: "About Us", path: "/about" },
        { id: 7, title: "Our Experts", path: "/team" },
        { id: 8, title: "Pricing", path: "/pricing" },
        { id: 9, title: "Contact Us", path: "/contact" },
      ],
      services: [
        { id: 1, title: "PPF", path: "/services/paint-protection-film" },
        {
          id: 2,
          title: "Window Tinting",
          path: "/services/car-window-tinting",
        },
        { id: 3, title: "Ceramic Coating", path: "/services/ceramic-coating" },
        { id: 4, title: "Car Detailing", path: "/services/car-detailing" },
      ],
      address: (
        <>
          Al BarshaAl, 9394 Avenue <br />
          Al Barshamall Basement 2nd Level <br />
          Parking Pillar No: 1 - near to the exit <br />
          Dubai - United Arab Emirates
        </>
      ),
      socialMediaLinks: [
        {
          id: 1,
          name: "facebook",
          path: "https://www.facebook.com/profile.php?id=61573576212117",
          icon: (
            <FaFacebook size={24} className="text-white hover:text-[#ff330f]" />
          ),
        },
        {
          id: 2,
          name: "linkedin",
          path: "https://www.linkedin.com/in/caropticz-ae-31139a358/",
          icon: (
            <FaLinkedin size={24} className="text-white hover:text-[#ff330f]" />
          ),
        },
        {
          id: 3,
          name: "instagram",
          path: "https://www.instagram.com/caropticz.ae/",
          icon: (
            <FaInstagram
              size={24}
              className="text-white hover:text-[#ff330f]"
            />
          ),
        },
        {
          id: 4,
          name: "Pinterest",
          path: "https://in.pinterest.com/caropticz/",
          icon: (
            <FaPinterest
              size={24}
              className="text-white hover:text-[#ff330f]"
            />
          ),
        },
      ],
    },
  ];

  return (
    <footer className="relative h-max w-full bg-[url('/assets/images/footer/car5.jpg')] bg-cover bg-no-repeat bg-center">
      {/* Dark overlay + blur for glassmorphism */}
      <div className="absolute top-0 inset-0 bg-black/50 backdrop-blur-[5px]"></div>

      {/* Content wrapper */}
      <div className="relative z-10 container mx-auto py-12 text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 rounded-2xl">
          {/* Logo Section */}
          <div className="logo">
            <Link
              href="/"
              className="logo-container flex items-center justify-center w-[120px] h-[50px]"
              title="caropticz-logo"
              aria-label="caropticz-logo"
            >
              <Image
                src="/assets/logo/caropticz-logo.png"
                alt="caropticz-logo"
                title="caropticz-logo"
                width={500}
                height={500}
              />
            </Link>
          </div>

          {/* Useful Links */}
          <div>
            <h2 className="text-lg font-semibold text-[#ff330f] mb-4">
              Useful Links
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-white/80">
              {data[0].quickLinks.map((link) => (
                <Link
                  key={link.id}
                  href={link.path}
                  className="hover:underline"
                >
                  {link.title}
                </Link>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="text-lg font-semibold text-[#ff330f] mb-4">
              Our Services
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-white/80">
              {data[0].services.map((service) => (
                <Link
                  key={service.id}
                  href={service.path}
                  className="hover:underline"
                >
                  {service.title}
                </Link>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-lg font-semibold text-[#ff330f] mb-4">
              Contact
            </h2>
            <div className="flex flex-col gap-4 text-sm text-white/80">
              <div className="flex items-center gap-4">
                <FaEnvelope
                  size={16}
                  className="text-white hover:text-[#ff330f]"
                />
                <Link
                  href="mailto:caropticz.ae@gmail.com"
                  className="hover:underline"
                  title="Email us at caropticz.ae@gmail.com"
                  aria-label="Email us at caropticz.ae@gmail.com"
                >
                  caropticz.ae@gmail.com
                </Link>
              </div>
              <div className="flex items-center gap-4">
                <FaPhone
                  size={16}
                  className="text-white hover:text-[#ff330f]"
                />
                <Link href="tel:+971567466946" className="hover:underline">
                  +971 56 746 6946
                </Link>
              </div>
              {/* Address */}
              <div className="flex items-center gap-4">
                <FaMapLocation
                  size={16}
                  className="text-white hover:text-[#ff330f]"
                />
                <Link
                  href="https://maps.app.goo.gl/SCwkn893LBg1LgVy7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:underline text-white/80"
                >
                  {data[0].address}
                </Link>
              </div>
              <div className="flex gap-6 my-4">
                {data[0].socialMediaLinks.map((link) => (
                  <Link
                    key={link.id}
                    href={link.path}
                    target="_blank"
                    title={link.name}
                    className="hover:scale-[1.25] transition-transform"
                  >
                    {link.icon}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="w-full flex items-center justify-between gap-4 my-4">
          <div className="flex items-center gap-2">
            {/* Clock Icon */}
            <Clock size={16} className="text-white/50" />
            <span className="text-[12px] text-white/50">
              Working Hours: 9:30 AM - 10:30 PM
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Language Selector */}
            <select
              id="language-select"
              name="language"
              className="bg-[#ff330f] text-white py-1.5 px-3 rounded-md text-[12px] focus:outline-none focus:ring-none"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
            </select>
          </div>
        </div>

        {/* Bottom Legal */}
        <div className="text-center text-gray-500 text-xs border-t pt-5">
          Copyright © {new Date().getFullYear()}{" "}
          <span className="text-[#ff330f] cursor-pointer">Caropticz</span>. All
          rights reserved.
        </div>
      </div>
    </footer>
  );
}
