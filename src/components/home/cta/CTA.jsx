//src/components/home/cta/CTA.jsx
"use client";
import Link from "next/link";
import React from "react";

function CTA() {
  const data = [
    {
      id: 1,
      img: "/assets/images/services/services6.jpg",
      title: "Looking for Expert Window Tinting?",
      description:
        "Block heat, enhance privacy, and upgrade your car’s look with Caropticz's window films, which are built to last.",
      link: "/",
    },
    {
      id: 2,
      img: "/assets/images/cta/ceramic-coating-cta1.jpg",
      title: "Protect Your Car with Custom PPF & Ceramic Coating",
      description:
        "Shield your vehicle from scratches, UV rays, and road wear. Our premium PPF and ceramic coatings are for long-term protection and shine.",
      link: "/",
    },
  ];
  return (
    <section className="w-full bg-white dark:bg-black text-white min-h-[50vh] py-5">
      <div className="container">
        <div className="grid grid-cols-2  gap-4">
          {data.map((item) => (
            <div className="lg:col-span-1 col-span-2" key={item.id}>
              <div
                style={{ backgroundImage: `url(${item.img})` }}
                className="relative w-full flex items-center justify-center cta_bg_container bg-center bg-no-repeat bg-cover min-h-[300px] p-[1.5rem]"
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 z-0"></div>

                {/* Content on top of overlay */}
                <div className="cta-content relative z-10 w-2/3 container flex flex-col gap-3 items-stretch">
                  <h5 className="cta-title lg:text-[34px] font-medium w-full text-white">
                    {item.title}
                  </h5>
                  <p className="cta-description text-[14px] lg:w-2/3 pb-4 text-white">
                    {item.description}
                  </p>
                  <div className="cta-btn">
                    <Link
                      style={{ fontFamily: "orbitron" }}
                      href={"/"}
                      className="bg-[#ff330f] hover:bg-red-500 transition duration-300 px-6 py-2 font-bold text-[14px] text-white"
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CTA;
