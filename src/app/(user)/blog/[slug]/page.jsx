"use client";
import Banner from "@/src/components/contact/Banner";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import React from "react";
import { FaCalendar, FaCaretLeft, FaFolder, FaUser } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";

function page() {
  const {slug} = useParams();
  console.log(slug);
  
  const data = [
    {
      tags: [
        "Automotive",
        "Auto",
        "Auto Repair",
        "Carlover",
        "Caropticz",
        "management",
        "Motor Sports",
        "Projects",
        "Latest",
        "Tinting",
        "Car",
        "Car Reviews",
        "New Releases",
        "Car News",
        "Car Reviews",
      ],
      related_posts: [
        {
          id: 1,
          img: "/assets/images/blog/blog_4.jpg",
          date: "17.10.2023",
          title: "The Importance of Regular Car Maintenance",
          path: "/blog/the-importance-of-regular-car-maintenance",
        },
        {
          id: 2,
          img: "/assets/images/blog/blog_5.jpg",
          date: "05.11.2023",
          title: "The Roadmap to Reliability: Essential Car Care Tips",
          path: "/blog/the-roadmap-to-reliability-essential-car-care-tips",
        },
        {
          id: 3,
          img: "/assets/images/blog/blog_6.jpg",
          date: "12.11.2023",
          title: "From Garage to Glory: Transform Your Vehicle's Health",
          path: "/blog/from-garage-to-glory-transform-your-vehicles-health",
        },
      ],
    },
  ];

  const subTitle =
    slug?.length > 50 ? slug?.split("-").join(" ").slice(0, 51) + "...." : slug?.split("-").join(" ");
  return (
    <section className="w-full h-auto flex flex-col items-center justify-center">
      <Banner
        title="Blog Details"
        src="/assets/images/banners/banner6.webp"
        path="/blog"
        subTitle={subTitle}
        subPath={`/blog/${slug}`} // Construct path from slug
      />
      <div className="container">
        <div className="grid lg:grid-cols-12 grid-cols-1 gap-4 py-4 items-start">
          {/* left-container */}
          <div className="lg:col-span-8 col-span-">
            <div className="img-container w-full h-full">
              <Image
                src={"/assets/images/blog/blog-details.jpg"}
                width={1000}
                height={1000}
                alt="blog-image"
                title="blog-image"
                className="w-full lg:h-[500px] object-cover"
              />
            </div>
            <div className="blog-details flex items-center justify-start lg:gap-4 gap-2 py-4 ">
              <div className="flex items-center justify-start gap-2 text-[12px] ">
                <FaCalendar color="#ff330f" />
                <span>September 26, 2022</span>
              </div>
              <div className="flex items-center justify-start gap-2 text-[12px]">
                <FaUser color="#e54a2f" />
                <span>John Doe</span>
              </div>
              <div className="flex items-center justify-start gap-2 text-[12px] ">
                <FaFolder color="#ff330f" />
                <span>Automotive,</span>
              </div>
            </div>

            <div className="blog-content flex flex-col gap-6">
              <p className="text-black/70">
                Employees, who have been retained throughout the suspension,
                will be offered assistance for re-employment, retraining and
                wellbeing, Toyota has confirmed, adding that they will all be
                given redundancy payouts. It didn’t confirm how many people were
                affected. Toyota will also retain aftersales services in Russia
                for both its and sibling brand Lexus’s vehicles.
              </p>
              <p className="text-black/70 ">
                VW said Thursday that moving production was one of the options
                available for it in the medium-term if gas shortages last much
                beyond this winter. VW has major factories in Germany, the Czech
                Republic and Slovakia, which are among the European countries
                most reliant on Russian gas.
              </p>

              <h4 className="text-black font-semibold text-[1.4em] uppercase">
                A network of suspended footbridges connects the towers
              </h4>
              <p className="text-black/70 ">
                VW operates car factories in Portugal, Spain and Belgium,
                countries that host LNG terminals. VW said it should be able to
                maintain production in the next 5 to 6 months if Germany
                continues to fill its gas reserves but rising energy prices and
                instability in supply chain networks present a risk to global
                production.
              </p>
              <div className="mt-4">
                <Image
                  src={"/assets/images/blog/benz.jpg"}
                  width={1000}
                  height={1000}
                  alt="blog-image"
                  title="blog-image"
                  className="w-full lg:h-[500px] object-cover"
                />
              </div>
              <h4 className="text-black font-semibold text-[1.4em] uppercase">
                The ability to expand new customers is still limited
              </h4>
              <p className="text-black/70 ">
                It is a fact that the ability to access and expand new customer
                groups and projects of many construction businesses is currently
                facing difficulties due to the way of searching, assessing, and
                approaching new opportunities in the market.
              </p>
              <ul className=" text-black/70 text-[16px]  font-normal flex flex-col gap-4 mt-4 ms-4">
                <li className="!list-disc italic">
                  The largest and most prestigious in Vietnam today
                </li>
                <li className="!list-disc italic">
                  The content of the email will update the fluctuations of the
                  industrial
                </li>
                <li className="!list-disc italic">
                  This is an effective information channel for businesses in the
                  industry to quickly find
                </li>
              </ul>
              <p className="text-black/70 ">
                Most construction enterprises have not yet paid attention and
                focused on researching how to do and invest in Marketing. While
                customers are foreign investors, it is difficult for them to
                find information and approach businesses early due to obstacles
                in terms of distance, language, culture…
              </p>
              <div className="grid grid-cols-12 gap-4">
                {Array(3)
                  .fill(0)
                  .map((_, index) => (
                    <div key={index + "abcd"} className="col-span-4">
                      <div className="w-full md:h-[200px] relative">
                        <Image
                          src={"/assets/images/blog/blog-details.jpg"}
                          width={1000}
                          height={1000}
                          alt="blog-image"
                          title="blog-image"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  ))}
              </div>
              <p className="text-black/70">
                Besides, the ability to convince customers to use products and
                services in the construction industry is still limited. Most
                businesses often only focus on reducing prices, promoting
                personal relationships, or using outside influences to influence
                to push products faster. These factors are becoming increasingly
                outdated, do not increase profits, and develop sustainably based
                on the capacity and value of the business.
              </p>
            </div>
            {/* related posts */}
            <div className="related-posts mt-10">
              <h4 className="text-black font-semibold text-[1.4em] mb-6 uppercase">
                Related Posts
              </h4>
              <div className="flex items-center justify-start md:flex-row flex-col gap-4 py-4">
                {data[0].related_posts.map((item, index) => (
                  <div
                    key={index + "abcd"}
                    className="w-[300px] bg-white  overflow-hidden"
                  >
                    <div className="relative w-full h-[180px]">
                      <Link
                        className="text-decoration-none w-full h-full"
                        href={item.path}
                        title={item.title}
                      >
                        <Image
                          src={item.img}
                          alt="related-post-img"
                          title="related-post-img"
                          fill
                          className="object-cover"
                        />
                      </Link>
                    </div>
                    <div>
                      <Link
                        href={item.path}
                        title={item.title}
                        className="text-decoration-none"
                      >
                        <h1 className="text-[14px] font-semibold uppercase my-2 line-clamp-2">
                          {item.title}
                        </h1>
                      </Link>
                      <p className="text-[#444444] text-sm">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* right-container */}
          <div className="lg:col-span-4 col-span-1 lg:ps-4 ">
            {/* search bar */}
            <div className="search-bar w-full h-[60px]  bg-white border border-gray-300 flex items-center justify-center mb-3">
              <input
                type="text"
                placeholder="Search..."
                className="w-full h-full border-none outline-none px-6"
              />
              <button className="bg-[#ff330f] text-white px-4 h-full">
                <FaMagnifyingGlass size={20} />
              </button>
            </div>
            <div className="flex flex-col gap-20">
              {/* categories */}
              <div className="categories lg:mt-20">
                <h1 className="text-black text-[18px] font-semibold uppercase text-left">
                  Categories
                </h1>
                <ul className="text-black text-[16px] flex flex-col gap-3 mt-4 ms-4  !list-disc font-normal">
                  {Array(5)
                    .fill(0)
                    .map((_, index) => (
                      <li
                        key={index + "absc"}
                        className="flex items-center justify-start gap-3"
                      >
                        <FaCaretLeft color="#ff330f" />
                        <Link
                          href={"#!"}
                          className="text-black text-[16px] font-normal hover:text-[#ff330f] hover:underline transition duration-300"
                        >
                          Automotive
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
              {/* gallery */}
              {/* <div className="gallery ">
                <h1 className='text-black text-[18px] font-semibold uppercase text-left'>
                  Gallery
                </h1>
                <div className="image-container">
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    {
                      Array(9).fill(0).map((_, index) => (
                        <div key={index} className="w-full h-[70px] relative">
                          <Image
                            src={"/assets/images/blog/blog-details.jpg"}
                            width={1000}
                            height={1000}
                            alt='blog-image'
                            title='blog-image'
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))
                    }

                  </div>
                </div>
              </div> */}

              {/* latest posts */}
              <div className="latest-posts">
                <h1 className="text-black text-[18px] font-semibold uppercase text-left">
                  Latest Posts
                </h1>
                {Array(3)
                  .fill(0)
                  .map((_, index) => (
                    <div
                      key={index + "abc"}
                      className="grid grid-cols-12 gap-4 mt-4"
                    >
                      <div className="col-span-3">
                        <Link
                          className="text-decoration-none"
                          href={"#!"}
                          title="blog"
                        >
                          <div className="w-full h-[70px] relative">
                            <Image
                              src={"/assets/images/blog/blog-details.jpg"}
                              width={1000}
                              height={1000}
                              alt="blog-image"
                              title="blog-image"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </Link>
                      </div>
                      <div className="col-span-9 flex flex-col items-start justify-between">
                        <Link
                          className="text-decoration-none"
                          href={"#!"}
                          title="blog"
                        >
                          <h5 className="text-black text-[15px] font-semibold uppercase ">
                            Lamborghini Aventador successor breaks down while
                            testing
                          </h5>
                        </Link>
                        <p className="text-gray-500 text-[13px]">
                          September 26, 2022
                        </p>
                      </div>
                    </div>
                  ))}
              </div>

              {/* tags */}
              <div className="blog-tags">
                <h1 className="text-black text-[18px] font-semibold uppercase text-left">
                  Tags
                </h1>
                <div className="flex items-center justify-start gap-3 flex-wrap mt-4">
                  {data[0].tags.map((tag, index) => (
                    <Link
                      key={index}
                      href={"#!"}
                      className="text-black text-[14px] font-normal hover:bg-[#ff330f] px-4 py-4 rounded-md bg-white hover:text-white transition duration-300"
                    >
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default page;
