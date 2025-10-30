// src/components/home/carBrand/CarBrands.jsx
"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const features = [
  {
    id: 1,
    title: "WINDOW TINTING",
    number: "01",
    description:
      "Enhance your car's appearance and comfort with professional window tinting services.",
    image: "/assets/images/services/services6.jpg",
    hoverDescription:
      "Enhance your car's appearance and comfort with professional window tinting services. Our high-quality tint films reduce UV rays, increase privacy, and help maintain a cooler interior — ensuring long-lasting protection for both you and your vehicle.",
    link: "/services/car-window-tinting",
  },
  {
    id: 2,
    title: "PPF PROTECTION ",
    number: "02",
    description:
      "Protect your vehicle's paint with our premium Paint Protection Film (PPF).",
    image: "/assets/images/services/services27.jpg",
    hoverDescription:
      "Protect your vehicle's paint with our premium Paint Protection Film (PPF). This invisible shield defends against scratches, chips, and road debris, while maintaining your car's original shine and finish. Ideal for long-lasting exterior protection.",
    link: "/services/paint-protection-film",
  },
  {
    id: 3,
    title: "WRAPPING",
    number: "03",
    description:
      "Transform your vehicle with our custom car wrapping services. ",
    image: "/assets/images/services/vinyl-wrapping.jpg",
    hoverDescription:
      "Transform your vehicle with our custom car wrapping services. Choose from a wide range of colors, finishes, and textures to give your car a fresh, unique look. Our wraps are durable, removable, and protect the original paintwork underneath.",
    link: "/services/vinyl-wrapping",
  },
  {
    id: 4,
    title: "CERAMIC COATING",
    number: "04",
    description:
      "Give your car a deep gloss and unbeatable protection with ceramic coating.",
    image: "/assets/images/services/services10.jpg",
    hoverDescription:
      "Give your car a deep gloss and unbeatable protection with ceramic coating. Our advanced formula bonds to the surface, offering hydrophobic effects, UV resistance, and protection from dirt, bird droppings, and oxidation—keeping your vehicle showroom fresh.",
    link: "/services/ceramic-coating",
  },
];

function CarBrands() {
  const [activeFeature, setActiveFeature] = useState(features[0]);

  return (
    <section className="min-h-[90vh] lg:mt-30">
      <div className="container">
        <div className="relative">
          <div className="flex flex-col lg:flex-row">
            {/* Left Content */}
            <div className="lg:px-10 px-4 lg:w-1/2 flex flex-col justify-between h-[300px] py-10">
              <h3 className="group md:text-[52px] text-[30px] w-full font-bold font-orbitron uppercase text-gray-900 leading-[1.25]">
                <span className="group-hover:text-[#ff330f] transition-all duration-300">
                  Reasons to visit
                </span>{" "}
                <span className="text-[#ff330f] group-hover:text-gray-900 transition-all duration-300">
                  {" "}
                  CAROPTICZ
                </span>
              </h3>
              <p className="text-gray-600 text-[16px] w-full ">
                {activeFeature.hoverDescription}
              </p>
            </div>

            {/* Right Image Updates on Hover */}
            <div className="lg:w-1/2 w-full lg:h-[400px] h-[300px] relative flex items-center justify-start gap-2 p-4 ">
              <Image
                src={activeFeature.image}
                alt={activeFeature.title}
                fill
                className="object-cover transition-all duration-500 ease-in-out  rounded-t-[25px]"
              />
            </div>
          </div>

          {/* Feature Cards */}
          <div className="w-full lg:absolute top-75 grid grid-cols-12 gap-8 items-center justify-between lg:px-10 py-10">
            {features.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                onMouseEnter={() => setActiveFeature(item)}
                className="lg:col-span-3 md:col-span-6 col-span-12 h-[300px] bg-white p-8 rounded-lg relative border border-[#000000]/40 hover:shadow-[0px_7px_8px_#a7a7a7] transition-all duration-300 cursor-pointer transform hover:-translate-y-3"
              >
                <div className="text-6xl font-bold text-[#ff330f] mb-4">
                  {item.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CarBrands;
