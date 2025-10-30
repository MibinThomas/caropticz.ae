"use client";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

const socialLinks = [
  { icon: <FaFacebookF />, url: "#" },
  { icon: <FaInstagram />, url: "#" },
  { icon: <FaTwitter />, url: "#" },
  { icon: <FaYoutube />, url: "#" },
];

const descriptionParagraphs = [
  "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
  "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt aliquip deserunt reprehenderit elit laborum. Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.",
  "Laborum magna nulla duis ullamco cillum dolor. Voluptate exercitation incididunt aliquip deserunt reprehenderit elit laborum.",
];

function Details({ member, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    const timer = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="fixed -inset-4 bg-black/50 z-50 flex items-center justify-center p-4 md:mt-5 !mt-20">
      <div
        className={`relative no-scroll w-full max-w-6xl bg-white rounded-xl  shadow-md p-6 md:p-10 pt-25 grid grid-cols-1 md:grid-cols-2  gap-6 md:gap-10 overflow-y-auto max-h-[95vh]
        transform transition-all duration-500 ease-in-out
        ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        {/* Close Button */}
        <button
          className="absolute md:top-4 top-14 md:right-4 right-3 md:text-gray-400 md:hover:text-[#ff330f] border rounded-[45px] bg-"
          onClick={onClose}
        >
          <X />
        </button>

        {/* Image */}
        <div className="flex items-center justify-center">
          <img
            src={member.img}
            alt={member.name}
            className="rounded-xl w-full max-w-[400px] md:h-[30rem] object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center space-y-4">
          <h1 className="text-[36px] font-bold text-[#e54a2f] uppercase">{member.name}</h1>

          <div className="flex items-center flex-wrap gap-4 text-[14px] font-semibold">
            {/* <span className="text-blue-600">{member.title}</span> */}
            <span className="text-black font-normal">{member.exp}</span>

            <div className="flex space-x-4 text-[#ff330f] text-[18px]">
              {socialLinks.map((link, index) => (
                <a
                  href={link.url}
                  key={index}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          <hr className="border-gray-300" />

          <h2 className="text-[20px] font-semibold capitalize">
            {member.title}
          </h2>

          {descriptionParagraphs.map((text, index) => (
            <p className="text-gray-700" key={index}>
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Details;
