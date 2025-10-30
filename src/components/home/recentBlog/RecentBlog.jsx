import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaCalendar, FaUser } from "react-icons/fa";

function RecentBlog() {
  const data = [
    {
      id: 1,
      img: "/assets/pic1.jpg",
      date: "July 26 , 2022",
      author: "Stacy Poe",
      title: "Here's What No One Tells You  About Car Service.",
    },
    {
      id: 2,
      img: "/assets/pic2.jpg",
      date: "July 26 , 2022",
      author: "Stacy Poe",
      title: "Here's What No One Tells You  About Car Service.",
    },
    {
      id: 3,
      img: "/assets/pic3.jpg",
      date: "July 26 , 2022",
      author: "Stacy Poe",
      title: "Here's What No One Tells You  About Car Service.",
    },
  ];
  return (
    <section className="w-full min-h-screen  flex items-center justify-center">
      <div className=" container">
        <div className=" text-center ">
          <h1 className="text-[30px]  font-medium ">Recent Blogs</h1>
          <p className="py-5   text-[#848484]">
            There are many variations of passages of Lorem Ipsum typesetting
            industry has been the <br /> industry's standard dummy text ever
            since the been when an unknown printer.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-5 py-4">
          {data.map((item) => (
            <div className="lg:col-span-1 col-span-4 flex items-center justify-center">
              <div key={item.id} className="card w-[350px] card-shadow ">
                <div className="card_image">
                  <Image
                    src={item.img}
                    className="lg:w-[350px] object-contain"
                    width={350}
                    height={250}
                  />
                </div>

                <div className="blog_content px-4 py-10">
                  <div className="  border-b  flex items-center justify-start   text-[14px]  ">
                    <FaCalendar className="text-[#ff330f]" />
                    <h4 className="p-2 text-[#444444]">{item.date} / </h4>
                    <FaUser className="text-[#ff330f]" />
                    <h4 className="p-2 text-[#444444]">
                      By <span className="text-[#7f7f7f]">{item.author}</span>{" "}
                    </h4>
                  </div>
                  <Link
                    title="blog"
                    href={"#!"}
                    className="  block text-[18px] text-black  font-bold py-5"
                  >
                    {item.title}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RecentBlog;
