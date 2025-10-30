//src/components/home/review/Reviews.jsx
"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { FaStar } from "react-icons/fa";

const reviewsData = [
  {
    id: 1,
    name: "Sophia Miller",
    role: "Web Designer",
    review:
      "Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Proin eget tortor risus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices.",
    rating: 5,
    image: "/assets/images/reviews/review5.jpg",
  },
  {
    id: 2,
    name: "Jacob Jones",
    role: "Web Developer",
    review:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Laborum ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    rating: 4,
    image: "/assets/images/reviews/review2.jpg",
  },
  {
    id: 3,
    name: "Earle Goodman",
    role: "UI/UX Designer",
    review:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Dolor sit amet, consectetur adipiscing elit.",
    rating: 5,
    image: "/assets/images/reviews/review1.jpg",
  },
  {
    id: 4,
    name: "Jayson Miller",
    role: "UI/UX Designer",
    review:
      "Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Proin eget tortor risus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices.",
    rating: 5,
    image: "/assets/images/reviews/review3.jpg",
  },
  {
    id: 5,
    name: "Ethan Brooks",
    role: "UI/UX Designer",
    review:
      "Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Proin eget tortor risus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices.",
    rating: 5,
    image: "/assets/images/reviews/review6.jpg",
  },
  {
    id: 6,
    name: "Neha Bennett",
    role: "UI/UX Designer",
    review:
      "Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Proin eget tortor risus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices.",
    rating: 5,
    image: "/assets/images/reviews/review7.jpg",
  },
  {
    id: 7,
    name: "Liam Carter",
    role: "UI/UX Designer",
    review:
      "Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Proin eget tortor risus. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices.",
    rating: 5,
    image: "/assets/images/reviews/review8.jpg",
  },
];

function Reviews() {
  const scrollRef = useRef(null);
  const animationFrameId = useRef(null);
  const isPaused = useRef(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollPosition = 0;
    const speed = 0.75;
    let maxScroll = scrollContainer.scrollWidth / 2;

    const resizeObserver = new ResizeObserver(() => {
      maxScroll = scrollContainer.scrollWidth / 2;
    });
    resizeObserver.observe(scrollContainer);

    function step() {
      if (!isPaused.current) {
        scrollPosition += speed;
        if (scrollPosition >= maxScroll) {
          scrollPosition = 0;
        }
        scrollContainer.scrollLeft = scrollPosition;
      }
      animationFrameId.current = requestAnimationFrame(step);
    }

    animationFrameId.current = requestAnimationFrame(step);

    return () => {
      resizeObserver.disconnect();
      if (animationFrameId.current)
        cancelAnimationFrame(animationFrameId.current);
    };
  }, []);

  const handleMouseEnter = () => {
    isPaused.current = true;
  };

  const handleMouseLeave = () => {
    isPaused.current = false;
  };

  return (
    <section className=" dark:bg-black overflow-hidden ">
      <div className="md:py-20 py-5">
        <div className="container mx-auto px-4">
          {/* Title */}
          <div className="text-center mb-[3.5rem]">
            <h2 className="text-[#ff330f] text-[18px] w-max m-auto font-medium">
              Clients About Us
            </h2>
            <h3 className="md:text-[55px] text-[30px] w-max m-auto text-black dark:text-white font-medium">
              What Our Clients Say
            </h3>
          </div>

          {/* Scroll Wrapper */}
          <div className="overflow-hidden w-full">
            <div
              ref={scrollRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="flex gap-6"
              style={{
                overflowX: "scroll",
                paddingBottom: "20px",
                marginBottom: "-20px",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                whiteSpace: "nowrap",
              }}
            >
              {[...reviewsData, ...reviewsData].map((review, index) => (
                <div
                  key={index}
                  className="relative w-[300px] shrink-0 group rounded-lg shadow-lg overflow-hidden"
                >
                  <Image
                    className="w-full h-[450px] object-cover object-top"
                    width={1000}
                    height={1000}
                    src={review.image}
                    alt={review.name}
                    title={review.name}
                  />
                  <div
                    className="absolute left-0 bottom-0 w-full p-4 bg-black text-white 
                    md:opacity-0 md:translate-y-full 
                    md:group-hover:translate-y-0 md:group-hover:opacity-100 
                    transition-all duration-500 ease-in-out min-h-[200px]"
                  >
                    <h2 className="font-bold text-[20px] text-primary">
                      {review.name}
                    </h2>
                    {/* <h5 className="text-md">{review.role}</h5> */}
                    <p className="text-sm leading-relaxed mt-1 mb-2 whitespace-normal">
                      "{review.review}"
                    </p>
                    <div className="flex gap-2">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <FaStar
                          key={idx}
                          className="text-[20px] text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Reviews;
