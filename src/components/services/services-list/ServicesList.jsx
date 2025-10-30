// src/components/services/services-list/ServicesList.jsx
"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

function ServicesList() {
  const [activeFilter, setActiveFilter] = useState("All");
  const services = [
    {
      id: 1,
      title: "Car Window Tinting",
      image: "/assets/images/services/services6.jpg",
      span: "row-span-1",
      path: '/services/car-window-tinting',
      category: "Tinting Services",
    },
    {
      id: 2,
      title: "Interior Cleaning",
      image: "/assets/images/services/services4.jpg",
      span: "row-span-2",
      path: '/services/interior-cleaning',
      category: "Car Care"
    },
    {
      id: 3,
      title: "Ceramic Coating",
      image: "/assets/images/services/services1.jpg",
      span: "row-span-1",
      path: '/services/ceramic-coating',
      category: "Car Care",
    },
    {
      id: 4,
      title: "Exterior Detailing",
      image: "/assets/images/services/services2.jpg",
      span: "row-span-1",
      path: '/services/exterior-detailing',
      category: "Car Care",
    },
    {
      id: 5,
      title: " Paint Protection Film",
      image: "/assets/images/services/services27.jpg",
      span: "row-span-1",
      path: '/services/paint-protection-film',
      category: "PPF",
    },
    {
      id: 6,
      title: "Safety & Theft Protection Tinting",
      image: "/assets/images/services/services20.jpg",
      span: "row-span-1",
      path: '/services/safety-theft-protection-tinting',
      category: "Tinting Services",
    },
    {
      id: 7,
      title: "Vinyl Wrapping",
      image: "/assets/images/services/vinyl-wrapping.jpg",
      span: "row-span-1",
      path: '/services/vinyl-wrapping',
      category: "PPF",
    },
    {
      id: 8,
      title: "Polishing & Detailing",
      image: "/assets/images/services/services30.jpg",
      span: "row-span-2",
      path: '/services/polishing-detailing',
      category: "Car Care",
    },
    {
      id: 9,
      title: "Leather Protection",
      image: "/assets/images/services/services32.jpg",
      span: "col-span-2",
      path: '/services/leather-protection',
      category: "Car Care",
    },
    {
      id: 10,
      title: "Headlight Restoration",
      image: "/assets/images/services/services33.jpg",
      span: "row-span-1",
      path: '/services/headlight-restoration',
      category: "Car Care",
    },
    {
      id: 11,
      title: " Marine Window Tinting",
      image: "/assets/images/services/marine-window-tinting.png",
      span: "col-span-1",
      path: '/services/marine-window-tinting',
      category: "Tinting Services"
    },
    {
      id: 12,
      title: "Coloured Paint Protection Film",
      image: "/assets/images/services/color-ppf.webp",
      span: "row-span-1",
      path: '/services/coloured-paint-protection-film',
      category: "PPF",
    },
    {
      id: 13,
      title: "Car Detailing",
      image: "/assets/images/services/services36.jpg",
      span: "row-span-1",
      path: '/services/car-detailing',
      category: "Car Care"
    },
    {
      id: 14,
      title: "Commercial Window Tinting",
      image: "/assets/images/services/commercial-window-tinting.jpg",
      span: "col-span-1",
      path: '/services/commercial-window-tinting',
      category: "Tinting Services"
    },
    {
      id: 15,
      title: "Customized Wrapping",
      image: "/assets/images/services/customized-wrapping.jpg",
      span: "col-span-2",
      path: '/services/car-window-tinting',
      category: "PPF",
    },
    {
      id: 16,
      title: "Body Fence Protection Film",
      image: "/assets/images/services/body-fence.avif",
      span: "row-span-1",
      path: '/services/body-fence-protection-film',
      category: "PPF",
    },
  ];

  const filters = ['All', 'Tinting Services', 'Car Care', 'PPF']

  const filteredServices =
    activeFilter === 'All'
      ? services
      : services.filter((item) => item.category === activeFilter)



  return (

    <section className="w-full h-full py-10">
      <div className="container mx-auto w-full relative">
        {/* FILTER OPTIONS */}
        <div className="filter-options flex gap-4 justify-center mb-6 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 border rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === filter
                ? 'bg-black text-white'
                : 'border-black text-black hover:bg-black hover:text-white'
                }`}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 ps-2 lg:grid-cols-4 gap-2 content-between auto-rows-[200px]">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className={`relative overflow-hidden rounded-2xl bg-gray-100 group ${activeFilter === 'All' ? service.span : 'row-span-1'}`}
            >
              <Link href="/services" className="absolute inset-0 z-10" />
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
              />
              <div className="absolute inset-0 bg-black/50 z-10 transition-all duration-300 group-hover:bg-black/20 rounded-2xl" />
              <div className="absolute lg:bottom-[-50px] bottom-4 left-0 w-full z-20 text-center px-2 transition-all duration-300 lg:group-hover:bottom-4">
                <Link href={`${service.path}`} className="text-white text-[16px] font-orbitron font-semibold">
                  {service.title}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesList;
