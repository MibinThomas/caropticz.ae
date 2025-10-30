//src/components/home/beforeAfter/BeforeAndAfter.jsx
"use client";
import Image from "next/image";
import React, { useState } from "react";
import { IoIosArrowRoundBack, IoIosArrowRoundForward } from "react-icons/io";

function BeforeAndAfter() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const data = [
    {
      id: 1,
      before: "/assets/images/before-after/before1.webp",
      after: "/assets/images/before-after/after1.webp",
      description:
        "Discover the transformation of the car's paintwork after a complete polish. The before image shows the dull and scratched surface, and the after image reveals the smooth, glossy finish.",
    },
    {
      id: 2,
      before: "/assets/images/before-after/before2.jpg",
      after: "/assets/images/before-after/after2.jpg",
      description:
        "Here we see a dramatic difference in the car's interior cleaning. The before image shows dirt accumulation, and the after image showcases the freshly cleaned seats and dashboard.",
    },
    {
      id: 3,
      before: "/assets/images/before-after/before3.jpg",
      after: "/assets/images/before-after/after3.jpg",
      description:
        "Discover the transformation of the car's paintwork after a complete polish. The before image shows the dull and scratched surface, and the after image reveals the smooth, glossy finish.",
    },
    {
      id: 4,
      before: "/assets/images/before-after/before4.jpg",
      after: "/assets/images/before-after/after4.jpg",
      description:
        "Here we see a dramatic difference in the car's interior cleaning. The before image shows dirt accumulation, and the after image showcases the freshly cleaned seats and dashboard.",
    },
    {
      id: 6,
      before: "/assets/images/before-after/before6.png",
      after: "/assets/images/before-after/after6.png",
      description:
        "Here we see a dramatic difference in the car's interior cleaning. The before image shows dirt accumulation, and the after image showcases the freshly cleaned seats and dashboard.",
    },
  ];

  const handleMouseMove = (e) => {
    const { offsetX, offsetY } = e.nativeEvent;
    setMousePos({ x: offsetX, y: offsetY });
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % data.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + data.length) % data.length);
  };

  return (
    <section className="bg-white w-full min-h-[100vh]">
      <div className="container mx-auto relative">
        <div className="text-center py-10">
          <h5 className="text-4xl md:text-[45px] font-medium">
            Before & After
          </h5>
          <p className="text-[#848484] py-5">
            {data[currentSlide].description}
          </p>
        </div>

        <div className="relative w-full flex items-center justify-center px-4">
          <div
            className="relative w-full max-w-[900px] h-[450px] overflow-hidden cursor-pointer group transition-all duration-100 ease-in-out"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onMouseMove={handleMouseMove}
          >
            {/* Before Image */}
            <Image
              src={data[currentSlide].before}
              fill
              alt="before image"
              className="object-cover"
            />

            {/* After Image with CSS Clip-Path reveal */}
            {isHovered && (
              <div
                className="absolute inset-0 z-10"
                style={{
                  maskImage: `radial-gradient(circle 280px at ${mousePos.x}px ${mousePos.y}px, black 60%, transparent 100%)`,
                  WebkitMaskImage: `radial-gradient(circle 300px at ${mousePos.x}px ${mousePos.y}px, black 80%, transparent 100%)`,
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                }}
              >
                <Image
                  src={data[currentSlide].after}
                  fill
                  alt="after image"
                  className="object-cover transition-all duration-300 ease-in-out"
                />
              </div>
            )}

            {/* Fancy Label */}
            <span className="absolute top-5 left-5 z-50 bg-white/20 backdrop-blur-lg px-4 py-2 rounded-lg font-semibold text-white shadow-md">
              {isHovered ? "After" : "Before"}
            </span>
          </div>
        </div>

        {/* Prev/Next Buttons */}
        <div className="absolute top-[60%] left-[8%] w-[85%] flex justify-between items-center">
          <button
            onClick={prevSlide}
            className="border border-black/30 hover:border-black transition duration-300 text-black px-4 py-4 rounded-full bg-white"
          >
            <IoIosArrowRoundBack className="w-6 h-6 text-black font-bold" />
          </button>
          <button
            onClick={nextSlide}
            className="border border-black/30 hover:border-black transition duration-300 text-black px-4 py-4 rounded-full bg-white"
          >
            <IoIosArrowRoundForward className="w-6 h-6 text-black font-bold" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default BeforeAndAfter;
