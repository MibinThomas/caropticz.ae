"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

function Services() {
  const services = [
    {
      id: 1,
      title: "Window Tinting",
      image: "/assets/images/services/services6.jpg",
      span: "row-span-1",
    },
    {
      id: 2,
      title: "Interior Cleaning",
      image: "/assets/images/services/services4.jpg",
      span: "row-span-2",
    },
    {
      id: 3,
      title: "Ceramic Coating",
      image: "/assets/images/services/services1.jpg",
      span: "row-span-1",
    },
    {
      id: 4,
      title: "Exterior Detailing",
      image: "/assets/images/services/services2.jpg",
      span: "row-span-1",
    },
    {
      id: 5,
      title: " Paint Protection Film",
      image: "/assets/images/services/services27.jpg",
      span: "row-span-1",
    },
    {
      id: 6,
      title: "Safety & Theft Protection Tinting",
      image: "/assets/images/services/services20.jpg",
      span: "row-span-1",
    },
    {
      id: 7,
      title: "Car Wrapping",
      image: "/assets/images/services/services26.jpg",
      span: "row-span-1",
    },
    {
      id: 8,
      title: "Polishing & Detailing",
      image: "/assets/images/services/services30.jpg",
      span: "row-span-2",
    },
    {
      id: 9,
      title: "Leather Protection",
      image: "/assets/images/services/services32.jpg",
      span: "row-span-1",
    },
    {
      id: 10,
      title: "Headlight Restoration",
      image: "/assets/images/services/services33.jpg",
      span: "row-span-1",
    },
    {
      id: 11,
      title: "Accessories",
      image: "/assets/images/services/services34.jpg",
      span: "row-span-2",
    },
    {
      id: 12,
      title: "Car Detailing",
      image: "/assets/images/services/services36.jpg",
      span: "col-span-2",
    },
    {
      id: 13,
      title: "Car Wrapping",
      image: "/assets/images/services/vinyl-wrapping.jpg",
      span: "row-span-1",
    },
    {
      id: 14,
      title: "Bullet Proof Glass",
      image: "/assets/images/services/services4.jpg",
      span: "row-span-1",
    },
    {
      id: 15,
      title: "Accessories",
      image: "/assets/images/services/services35.jpg",
      span: "col-span-2",
    },
  ];

  return (
    <section className="w-full md:py-10">
      <div className="container px-0 w-full lg:max-h-[600px] overflow-hidden relative">
        <h3 className="text-black lg:text-[55px] text-[36px] font-[500] text-center mb-10">
          Our Services
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 content-between auto-rows-[200px]">
          {services.map((service) => (
            <div
              key={service.id}
              className={`relative overflow-hidden rounded-2xl bg-gray-100 ${service.span}`}
            >
              <Link href="/services" className="absolute inset-0 z-10"></Link>
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300 ease-in-out"
              />
              <div className="absolute inset-0 bg-black/30 flex flex-col justify-end pb-3  rounded-2xl">
                <h3 className="text-white text-[16px] font-orbitron font-semibold text-center px-2">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Read More btn redirects to services page */}
        <div className="absolute bottom-0 flex left-1/2 transform -translate-x-1/2 w-full min-h-[20vh] z-[1] overlay-bg to-top">
          <button className="text-white m-auto mb-10 z-[3] bg-[#ff330f] px-4 py-2 text-[14px] rounded-md">
            Read More
          </button>
        </div>
      </div>
    </section>
  );
}

export default Services;
