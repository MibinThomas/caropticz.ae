//src/components/about/Section.jsx
"use client";
import React from "react";

function Section() {
  const data = [
    {
      id: 1,
      no: "01",
      title: "Mission",
      desc: "Our mission is to deliver top-tier automotive customization through cutting-edge technology, premium-grade materials, and expert craftsmanship, ensuring every client we serve is equipped with standout quality and lasting performance.",
    },
    {
      id: 2,
      no: "02",
      title: "Vision",
      desc: "We envision a future where automotive personalization is both accessible and inspiring. Our goal is to lead by innovation, inspire through design, and build a legacy of trust and transformation in the automotive styling industry.",
    },
    {
      id: 3,
      no: "03",
      title: "Our Story",
      desc: "Founded in 2022, Caropticz began with a simple idea: to make automotive customization more accessible, stylish, and reliable. Over the years, we’ve grown into a dynamic team, built strong relationships with car enthusiasts, and consistently exceeded expectations with every project we take on.",
    },
  ];
  return (
    <section className="">
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 px-6 md:px-16 py-12 bg-white">
        {/* Left Images */}
        <div className="relative max-w-4xl mx-auto md:mt-10">
          {/* Background/Main Image */}
          <img
            src="/assets/images/about/about4.jpg"
            alt="Mechanic working on car"
            className="md:w-[70%] "
          />

          {/* Overlaid Image */}
          <div className="animate-slideX absolute bottom-22 right-10  border-t-8 border-l-8 border-b-8 border-white md:block hidden ">
            <img
              src="/assets/images/about/about2.jpg"
              alt="Mechanic with customer"
              className="md:w-[320px]"
            />
          </div>
        </div>

        {/* Right Content */}
        <div className="flex-1 md:space-y-6 space-y-4">
          <p className="text-orange-600 font-semibold uppercase">About Us</p>
          <h5 className="text-4xl font-bold leading-tight">
            Experience superior
            <br />
            car Services with us
          </h5>
          <p className="text-gray-600 text-lg">
            Enhance your car’s appearance and protection with our top-tier
            services: interior detailing, window tinting, PPF, and ceramic
            coating quality and precision you can trust. We use premium
            materials and advanced techniques to ensure lasting results and a
            flawless finish. Whether you're preserving your vehicle’s shine or
            upgrading its comfort and style, we deliver unmatched care every
            time.
          </p>

          {/* Features */}
          {/* <div className="space-y-6">
            <div className="flex items-start gap-4">
              <FaTrophy className="text-orange-600 text-3xl" />
              <div>
                <h4 className="text-lg font-bold">Award Winning Company</h4>
                <p className="text-gray-600">
                  Award-winning companies often excel in areas such as
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaPhoneAlt className="text-orange-600 text-3xl" />
              <div>
                <h4 className="text-lg font-bold">Friendly Support</h4>
                <p className="text-gray-600">
                  Award-winning companies often excel in areas such as
                </p>
              </div>
            </div>
          </div> */}
        </div>
      </div>

      {/* mission vision our story */}
      <div className="max-w-[80rem] mx-auto px-4 md:py-16 py-10 flex flex-col md:flex-row flex-wrap gap-10">
        {/* Left Content */}
        <div className="flex-1 min-w-0 sticky top-24 self-start">
          <p className="text-blue-700 font-semibold uppercase tracking-wider mb-2">
            Our Service Process
          </p>
          <h3 className="text-[38px] md:text-[50px] font-bold mb-6 leading-tight break-words">
            Style, Precision, Performance, Your Car Reimagined by{" "}
            <span className="text-[#ff330f]">Caropticz</span>
          </h3>
          <p className="text-gray-600 mb-6">
            At Caropticz, we're more than just an automotive customization
            company we're innovators, creators, and problem-solvers dedicated to
            delivering exceptional vehicle styling and enhancement experiences.
            With a passion for excellence and a focus on impact, we bring ideas
            to life and empower our clients to drive in style and confidence.
          </p>
          {/* <img
            src="/assets/images/about/brake.png"
            alt="Brake Icon"
            className="w-32 h-32 object-contain mt-4"
          /> */}
        </div>

        {/* Right Steps */}
        <div className="flex-1 min-w-0 space-y-6 w-full md:w-auto">
          {/* Step 1 */}
          {data.map((item) => (
            <div
              key={item.id}
              className="border rounded-lg p-6 shadow-sm flex items-start gap-4"
            >
              <span className="text-yellow-400 text-4xl font-bold">
                {item.no}
              </span>
              <div>
                <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
                <p className="text-gray-600 mb-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Section;
