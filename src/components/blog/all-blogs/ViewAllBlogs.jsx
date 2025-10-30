"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function ViewAllBlogs() {
  const data = [
    {
      id: 1,
      img: "/assets/images/blog/blog_4.jpg",
      date: "June 28 , 2024",
      title: "The Importance of Regular Car Maintenance",
      path: "/blog/the-importance-of-regular-car-maintenance",
    },
    {
      id: 2,
      img: "/assets/images/blog/blog_5.jpg",
      date: "December 10, 2023",
      title: "The Roadmap to Reliability: Essential Car Care Tips",
      path: "/blog/the-roadmap-to-reliability-essential-car-care-tips",
    },
    {
      id: 3,
      img: "/assets/images/blog/blog_6.jpg",
      date: "November 15, 2023",
      title: "From Garage to Glory: Transform Your Vehicle's Health",
      path: "/blog/from-garage-to-glory-transform-your-vehicles-health",
    },
    {
      id: 4,
      img: "/assets/images/blog/blog_7.jpg",
      date: "November 25, 2023",
      title: "Decoding the 'Check Engine' Light and Engine Diagnostics",
      path: "/blog/decoding-the-check-engine-light-and-engine-diagnostics",
    },
    {
      id: 5,
      img: "/assets/images/blog/blog_8.jpg",
      date: "October 20, 2023",
      title: "Unlocking the Secrets of Routine Car Maintenance",
      path: "/blog/unlocking-the-secrets-of-routine-car-maintenance",
    },
    {
      id: 6,
      img: "/assets/images/blog/blog_9.jpg",
      date: "September 5, 2023",
      title: "The Sound of Safety: Identifying and Resolving Common Car Noises",
      path: "/blog/the-sound-of-safety-identifying-and-resolving-common-car-noises",
    },
  ];

  return (
    <section className="w-full h-auto pb-10 ">
      <div className="container">
        <div className="flex flex-wrap justify-between gap-y-10">
          {data.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[100%] sm:w-[48%] lg:w-[32%] px-2"
            >
              <div className="card">
                <Link
                  href={item.path}
                  title={item.title}
                  className="text-decoration-none"
                >
                  <div className="card_image h-[250px] relative">
                    <Image
                      src={item.img}
                      alt={item.title}
                      title={item.title}
                      fill
                      className="object-cover rounded-md"
                    />
                  </div>
                </Link>

                <div className="blog_content pt-3">
                  <div className="flex flex-col items-start">
                    <h4 className="text-[#444444] font-sans pb-2">
                      {item.date}
                    </h4>
                    <Link
                      href={item.path}
                      title={item.title}
                      className="text-decoration-none"
                    >
                      <h1 className="text-[18px] font-bold">
                        {item.title.slice(0, 60)}...
                      </h1>
                    </Link>
                  </div>
                  <div className="read-more-btn mt-2">
                    <Link
                      title="blog"
                      href={item.path}
                      className="font-sans block text-[15px] underline underline-offset-8 decoration-[#ff330f] decoration-2 text-black"
                    >
                      READ MORE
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

export default ViewAllBlogs;
