//src/components/blog/latest/latestBlog.jsx
import Image from "next/image";
import Link from "next/link";
import React from "react";

function LatestBlog() {
  return (
    <section className="md:py-10 py-6   w-full dark:bg-black">
      <div className="container ">
        <div className="grid  grid-cols-7 items-start ">
          <div className="lg:col-span-3 order-2 lg:order-1 col-span-7 flex items-start justify-end ">
            <div className="latest-details container py-6 ">
              <p className="text-[18px] text-gray-600 dark:text-[#D3D3D3] font-sans">
                July 26, 2024
              </p>
              <Link
                title="blog"
                href={
                  "/blog/driving-with-confidence-the-crucial-role-of-routine-car-maintenance"
                }
                className="text-decoration-none "
              >
                <h4 className="text-[22px] text-black dark:text-[#ffffff] pb-3 font-bold lg:w-4/5 w-full ">
                  Driving with Confidence: The Crucial Role of Routine Car
                  Maintenance
                </h4>
              </Link>
              <p className="text-[18px] text-black dark:text-[#D3D3D3] font-sans lg:w-6/7">{`Your car is more than just a means of getting from  point A to point B; it's a reliable companion on your  daily journey. Just like any dependable friend, your car  requires regular care to ensure it remains in...`}</p>
              <div className="read-more-btn mt-4">
                <Link
                  title="blog"
                  href={
                    "/blog/driving-with-confidence-the-crucial-role-of-routine-car-maintenance"
                  }
                  className="font-sans block text-[15px] underline underline-offset-10  decoration-[#ff330f] decoration-2    text-black"
                >
                  READ MORE
                </Link>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 lg:order-2 order-1  col-span-7 items-center">
            <Link
              href={
                "/blog/driving-with-confidence-the-crucial-role-of-routine-car-maintenance"
              }
              title="blog"
              className="text-decoration-none"
            >
              <div className="latest-image ">
                <Image
                  src="/assets/images/blog/blog-show.jpg"
                  alt="latest-blog-img"
                  width={1000}
                  height={1000}
                  title="caropticz-latest-blog"
                  className="md:w-full object-contain"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LatestBlog;
