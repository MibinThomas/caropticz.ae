import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ViewImageModal from "../common/modal/ViewImageModal";
import ReadMoreCursor from "../common/cursor/ReadMoreCursor";
import Link from "next/link";

function LatestNews() {
  const data = [
    {
      id: 1,
      img: "/assets/blog-1-1.jpg",
      date: "June 28 , 2024",
      title: "Nurturing creativity & collaboration",
      link: "/blog/nurtuing-creativity",
    },
    {
      id: 2,
      img: "/assets/blog-1-2.jpg",
      date: "Feb 15 , 2024",
      title: "How To Find Great Consulting Expert",
      link: "/blog/find-great-consulting-expert",
    },
    {
      id: 3,
      img: "/assets/blog-1-3.jpg",
      date: "July 25 , 2024",
      title: "Nurturing creativity & collaboration",
      link: "/blog/nurtuing-creativity",
    },
  ];
  return (
    <>
      <ReadMoreCursor />
      <section className="w-full my-10">
        <div className="text-left container">
          <div className="title-wrapper mb-10 text-center ">
            <span className="text-[14px] lg:text-[18px]  text-[#FD5B38]">
              Latest News
            </span>
            <h2 className="text-[26px] lg:text-[32px] text-[#101A24] font-[500]">
              Latest News From The <br />
              Digital World
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.map((item) => (
              <div
                key={item.id}
                className="h-auto rounded-sm"
              
              >
               <Link href={item.link}   >
                  <Image
                    data-readmore
                    className="w-full  hover:cursor-none h-auto"
                    height={1000}
                    width={1000}
                    alt={item.title}
                    src={item.img}
                  />
               </Link>
                <div className="blog flex flex-col gap-4">
                  <div className="py-2 px-2.5 flex flex-col gap-3">
                    <span className="text-[14px] text-[#747474]   ">
                      {item.date}
                    </span>
                    <h4 className="text-[14px] md:text-[16px] lg:text-[18px] text-[#101A24]">
                      <a href="" className="font-bold">
                        {item.title}
                      </a>
                    </h4>
                  </div>
                  <div className="flex items-center w-full justify-start gap-1 border-t">
                    <a className="  text-[#747474] p-2" href="">
                      Read More
                    </a>
                    <ArrowUpRight strokeWidth={1} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>

  );
}

export default LatestNews;
