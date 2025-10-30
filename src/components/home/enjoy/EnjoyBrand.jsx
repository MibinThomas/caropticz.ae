//src/components/home/enjoy/EnjoyBrand.jsx
"use client";
import useImageModal from "@/src/hooks/useImageModal";
import Image from "next/image";
import React, { useEffect, useRef } from "react";
import ViewImageModal from "../../common/modal/ViewImageModal";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

function EnjoyBrand() {
  const { isOpen, imageUrl, openModal, closeModal } = useImageModal();
  const leftColRef = useRef(null); // Ref for image container (left section)
  const rightColRef = useRef(null); // Ref for content container (right section)
  const router = useRouter();

  const data = {
    title: "Driven by Passion. Defined by Precision.",
    desc: "Experience expert automotive enhancement and protection with premium tinting, ceramic coating, PPF, and detailing — all crafted to elevate and preserve your vehicle.",
    img: "/assets/images/enjoy_brand/car19.png",
  };

  // GSAP ScrollTrigger Animation
  // useEffect(() => {    const tl = gsap.timeline({
  //     scrollTrigger: {
  //       trigger: rightColRef.current,
  //       start: "top 85%",
  //       end: "bottom 20%",
  //       toggleActions: "play reverse play reverse", // Replay in both directions
  //       markers: false,
  //     },
  //   });

  //   // Initialize states
  //   gsap.set(leftColRef.current, { opacity: 0, x: -100 });
  //   gsap.set(rightColRef.current, { opacity: 0, x: 1000 });

  //   // Sequence animations
  //   tl.add('start')
  //     .to(leftColRef.current, {
  //       opacity: 1,
  //       x: 0,
  //       duration: 0.3,
  //       ease: "power2.out",
  //     }, 'start')
  //     .to(rightColRef.current, {
  //       opacity: 1,
  //       x: 0,
  //       duration: 1.5,
  //       ease: "power2.out",
  //     }, 'start');

  //   // Cleanup
  //   return () => {
  //     tl.kill();
  //     ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  //   };
  // }, []);

  const handleNaigatetoAbout = () => {
    router.push("/about");
  };

  return (
    <section className="flex flex-col items-center justify-center mb-[4rem]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div ref={leftColRef} className="lg:col-span-1 col-span-1 rounded-md">
            <Image
              onClick={() => openModal(data.img)}
              className="w-full h-[500px] object-cover"
              width={1000}
              height={1000}
              src={data.img}
              alt="car"
              title="car"
            />
          </div>
          <div
            ref={rightColRef}
            className="lg:col-span-1 col-span-1 bg-white flex items-center z-50"
          >
            <div className="enjoy_content lg:ps-[3.6rem] lg:py-[2.7rem] p-4 flex flex-col gap-4 custom-box-shadow bg-white transform lg:translate-x-[-10%] rounded-md">
              <h3 className="text-black font-medium lg:text-[45px] text-xl">
                {data.title}
              </h3>
              <p className="text-justify lg:w-3/4 leading-[30px] tracking-wide">
                {data.desc}
              </p>
              <div className="btn py-4">
                <button
                  onClick={handleNaigatetoAbout}
                  style={{ fontFamily: "orbitron" }}
                  className="bg-[#ff330f] hover:bg-red-500 transition duration-300 px-8 py-4 font-bold text-[15px] text-white"
                >
                  Choose a Sport Car
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ViewImageModal
        isOpen={isOpen}
        imageUrl={imageUrl}
        onClose={closeModal}
      />
    </section>
  );
}

export default EnjoyBrand;
