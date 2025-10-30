// src/components/home/hero/HeroSlider.jsx

"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./heroSection.css";
import { FaInstagram, FaPause, FaPlay, FaTimes } from "react-icons/fa";
import {
  FaAngleDown,
  FaAngleUp,
  FaFacebookF,
  FaLinkedin,
  FaPinterest,
} from "react-icons/fa6";
import Image from "next/image";
import gsap from "gsap";
import navLinks from "../../header/nav-links/nav-links";
import { usePathname } from "next/navigation";

const HeroSlider = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [bgPosition, setBgPosition] = useState("50% 50%");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const sectionRef = useRef(null);
  const audioRef = useRef(null);
  const slideIntervalRef = useRef(null);
  const slides = ["slider-00", "slider-01", "slider-02"];

  const handleMenuClick = (e) => {
    e.preventDefault();
    setShowMenu(!showMenu);
  };

  const handleMouseMove = (e) => {
    const { clientX, clientY, currentTarget } = e;
    const { offsetWidth, offsetHeight } = currentTarget;

    // Calculate percentage of mouse position (0 to 1)
    const xPercent = clientX / offsetWidth;
    const yPercent = clientY / offsetHeight;

    // Calculate new bg position offsets - increase multiplier for stronger effect
    // We'll move background from 40% to 60% horizontally and vertically (center is 50%)
    const xPos = 40 + xPercent * 20; // from 40% to 60%
    const yPos = 40 + yPercent * 20; // from 40% to 60%

    // Animate backgroundPosition with GSAP for smooth movement
    gsap.to(sectionRef.current, {
      backgroundPosition: `${xPos}% ${yPos}%`,
      ease: "power3.out",
      duration: 0.5,
    });
  };

  const handleAudioButtonClick = () => {
    const audio = audioRef.current;
    audio.volume = 0.5;

    if (!audio) return;

    if (audio.paused) {
      audio.play();
      setIsAudioPlaying(true);
    } else {
      audio.pause();
      setIsAudioPlaying(false);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    // volume is 0.5
    audio.volume = 0.5;
    if (!audio) return;

    const handlePlay = () => {
      setIsAudioPlaying(true);
      slideIntervalRef.current = setInterval(() => {
        triggerSlide("next");
      }, 3500);
    };

    const handlePause = () => {
      setIsAudioPlaying(false);
      clearInterval(slideIntervalRef.current);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    return () => {
      if (audio) {
        audio.removeEventListener("play", handlePlay);
        audio.removeEventListener("pause", handlePause);
      }
      clearInterval(slideIntervalRef.current);
    };
  }, []);

  const slideContents = [
    {
      heading: "Window Tinting",
      subHeading: "Marine, Commercial, Residential, Car and More",
      subText:
        "From marine to residential and automotive, our premium window tinting in Dubai offers maximum UV protection, privacy, and style — installed with precision by Caropticz specialists.",
      buttonText: "Book Now",

      position:
        "top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-screen gap-4 lg:gap-8 items-center justify-center",
      headingStyle:
        "text-[2.5em] md:text-[3em] lg:text-[5em] xl:text-[7em] text-center text-white leading-none",
      subHeadingStyle:
        "text-[14px] lg:text-[22px] w-[80%] lg:w-[100%] !text-white/80 text-center",
      subTextPosition:
        "hidden lg:flex top-[80%] left-1/2 transform -translate-x-1/2 lg:max-w-[50%]",
      subTextStyle: "text-[16px] lg:text-[18px] w-[100%]",
      buttonStyle:
        "text-white/80 hover:text-white bg-[#ff330f] border border-white/10 hover:border-white text-[14px] px-6 py-2 lg:text-[18px] lg:px-8 lg:py-2.5 rounded-[50px] w-max",
    },
    {
      heading: "Premium Ceramic Coating",
      subHeading: "Protect Your Car from Scratches, Sun & Sand",
      subText:
        "Experience premium ceramic coating in Dubai that delivers unmatched shine and protection against UV rays, swirl marks, and desert sand — trusted by car enthusiasts across the UAE.",
      buttonText: "Get Ceramic Coating",

      position:
        "top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-screen gap-4 lg:gap-8 items-center justify-center",
      headingStyle:
        "text-[2em] md:text-[3em] lg:text-[5em] xl:text-[7em] text-center text-white/90 leading-none lg:w-[65%]",
      subHeadingStyle:
        "text-[14px] lg:text-[22px] w-[80%] lg:w-[100%] !text-white/80 text-center",
      subTextPosition:
        "hidden lg:flex top-[80%] left-1/2 transform -translate-x-1/2 lg:max-w-[50%]",
      subTextStyle: "text-[16px] lg:text-[18px] w-[100%]",
      buttonStyle:
        "text-white/80 hover:text-white bg-[#ff330f] border border-white/10 hover:border-white text-[14px] px-6 py-2 lg:text-[18px] lg:px-8 lg:py-2.5 rounded-[50px] w-max",
    },
    {
      heading: "Paint Protection Film",
      subHeading: "Invisible Shield for Scratch-Free Perfection",
      subText:
        "Safeguard your car’s paint with high-grade, self-healing PPF in Dubai — ideal for protecting against chips, road debris, and harsh weather. Installed with precision by Caropticz experts.",
      buttonText: "Get a Quote",

      position:
        "p-4 lg:p-0 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-screen gap-4 lg:gap-8 items-center lg:items-center justify-center",
      headingStyle:
        "text-[2em] md:text-[3em] lg:text-[5em] xl:text-[7em] text-center text-white/90 leading-none lg:w-[100%]",
      subHeadingStyle:
        "text-[14px] lg:text-[22px] w-[100%] !text-white/80 text-center",
      subTextPosition:
        "hidden lg:flex top-[80%] left-1/2 transform -translate-x-1/2 lg:max-w-[50%]",
      subTextStyle: "text-[16px] lg:text-[18px] w-[100%]",
      buttonStyle:
        "text-white/80 hover:text-white bg-[#ff330f] border border-white/10 hover:border-white text-[14px] px-6 py-2 lg:text-[18px] lg:px-8 lg:py-2.5 rounded-[50px] w-max",
    },
  ];

  const triggerSlide = (direction) => {
    if (isTransitioning) return;
    setIsTransitioning(true);

    const isNext = direction === "next";

    const slideOffsetX = isNext ? "100%" : "-100%";
    const incomingOffsetX = isNext ? "-100%" : "100%";
    const overlayStartX = isNext ? "100%" : "-100%";
    const overlayEndX = "0%";
    const overlayExitX = isNext ? "100%" : "-100%";
    const bgShift = isNext ? "60% 50%" : "40% 50%";

    const overlay = document.createElement("div");
    overlay.style.position = "absolute";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.backgroundColor = "#00000086";
    overlay.style.backdropFilter = "blur(10px)";
    overlay.style.zIndex = "999";
    overlay.style.pointerEvents = "none";
    overlay.style.transform = `translateX(${overlayStartX})`;
    sectionRef.current.appendChild(overlay);

    const timeline = gsap.timeline({
      onComplete: () => {
        setCurrentSlide((prev) =>
          isNext
            ? (prev + 1) % slides.length
            : (prev - 1 + slides.length) % slides.length
        );

        gsap.set(sectionRef.current, { x: incomingOffsetX });

        gsap
          .timeline({
            onComplete: () => {
              setIsTransitioning(false);
              sectionRef.current.removeChild(overlay);
            },
          })
          .to(sectionRef.current, {
            x: "0%",
            backgroundPosition: "50% 50%",
            duration: 1.25,
            ease: "power1.inOut",
          })
          .to(
            overlay,
            {
              x: overlayExitX,
              opacity: 0,
              duration: 0.85,
              ease: "power1.in",
            },
            "<"
          );
      },
    });

    // Bring overlay in
    timeline.to(overlay, {
      x: overlayEndX,
      duration: 0.5,
      ease: "power1.in",
    });

    // Move background
    timeline.to(
      sectionRef.current,
      {
        x: slideOffsetX,
        backgroundPosition: bgShift,
        delay: 0.35,
        duration: 1.5,
        ease: "power1.inOut",
      },
      "<"
    );
  };

  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCartItems = localStorage.getItem("cartItems");
      if (storedCartItems) {
        setCartItems(JSON.parse(storedCartItems));
      }
    }
  }, []);

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev);
    if (isOpen) {
      setMobileDropdownOpen(null);
    }
  };

  const handleMobileDropdownToggle = (id) => {
    setMobileDropdownOpen((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      const dropdowns = document.querySelectorAll(".nav-dropdown");
      let clickedInside = false;

      dropdowns.forEach((dropdown) => {
        if (dropdown.contains(e.target)) {
          clickedInside = true;
        }
      });
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleCall = () => {
    window.location.href = "tel:+971567466946";
  };

  return (
    <section
      className="w-full h-screen overflow-hidden relative z-[9998] flex flex-col"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.8)), url(/assets/images/hero/slider/chevrolet-caropticz-bg-bg.png)`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Audio Button to autoplay */}
      <div className="hidden lg:flex opacity-20 hover:opacity-100 absolute right-10 bottom-10 w-max z-10">
        <button
          className="bg-white p-2 rounded-full flex gap-2 items-center"
          onClick={handleAudioButtonClick}
          title="Play"
        >
          {isAudioPlaying ? <FaPause size={12} /> : <FaPlay size={12} />}
        </button>
        <audio
          ref={audioRef}
          src="/assets/audio/my-cool-car-audio.mp3"
          autoPlay={isAudioPlaying}
          loop
          className="audio"
        >
          <source src="/assets/audio/my-cool-car-audio.mp3" type="audio/mpeg" />
          <track kind="captions" />
        </audio>
      </div>

      {/* Background */}
      <div
        ref={sectionRef}
        className={`w-full h-screen animated-bg-hero absolute left-0 top-0 z-[-1] bg-black/10 ${slides[currentSlide]}`}
        style={{ backgroundPosition: bgPosition }}
        aria-label="Hero Slider"
        role="region"
        aria-live="polite"
        onMouseMove={handleMouseMove}
      ></div>

      {/* <div className="flex w-full justify-between lg:grid grid-cols-12 gap-0 relative z-10 pt-3 lg:p-0">
        <div className="col-span-3 lg:min-h-[120px] flex items-center justify-start pl-5 lg:pl-20">
          <div className="">
            <Link
              href="/"
              className="logo-container max-w-[80px] lg:max-w-max flex items-center justify-center relative text-[white]"
            >
              <Image
                className="object-contain"
                src="/assets/logo/caropticz-logo.png"
                alt="Logo"
                title="Caropticz Logo"
                width={150}
                height={150}
              />
            </Link>
          </div>
        </div>

        <div className="col-span-9 lg:min-h-[120px] flex items-center justify-end gap-6 relative pr-5 lg:pr-20">
          <div className="hidden lg:flex items-center lg:space-x-4">
            <Link
              href="https://www.linkedin.com/in/caropticz-ae-31139a358/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 p-2.5 flex rounded-full opacity-100 hover:opacity-100 hover:bg-[#fff] text-[#fff] hover:text-[#ff330f] hover:translate-y-[-5px]"
            >
              <FaLinkedin size={18} />
            </Link>
            <Link
              href="https://www.facebook.com/profile.php?id=61573576212117"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 p-2.5 flex rounded-full opacity-100 hover:opacity-100 hover:bg-[#fff] text-[#fff] hover:text-[#ff330f] hover:translate-y-[-5px]"
            >
              <FaFacebookF size={18} />
            </Link>
            <Link
              href="https://in.pinterest.com/caropticz/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 p-2.5 flex rounded-full opacity-100 hover:opacity-100 hover:bg-[#fff] text-[#fff] hover:text-[#ff330f] hover:translate-y-[-5px]"
            >
              <FaPinterest size={18} />
            </Link>
            <Link
              href="https://www.instagram.com/caropticz.ae/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/20 p-2.5 flex rounded-full opacity-100 hover:opacity-100 hover:bg-[#fff] text-[#fff] hover:text-[#ff330f] hover:translate-y-[-5px]"
            >
              <FaInstagram size={18} />
            </Link>
          </div>
          <button
            onClick={handleMenuClick}
            className="flex flex-col justify-between items-end w-8 h-5 group"
            aria-label="Toggle menu"
          >
            <span className="block h-[2px] w-full bg-[#ffffff80] group-hover:bg-[#ff330f]"></span>
            <span className="block h-[2px] w-[75%] bg-[#ffffff80] group-hover:bg-[#ff330f]"></span>
            <span className="block h-[2px] w-[50%] bg-[#ffffff80] group-hover:bg-[#ff330f]"></span>
          </button>
        </div>
      </div> */}

      {/* Navigation Menu */}
      <div
        className={`fixed lg:absolute top-0 right-0 bg-black/60 backdrop-blur-[20px]
                z-[9999] h-screen overflow-scroll no-scroll w-screen lg:w-[50vw] flex flex-col ${
                  showMenu
                    ? "translate-x-0 opacity-100"
                    : "translate-x-full opacity-0"
                } `}
      >
        {/* Close Button */}
        <button
          onClick={() => setShowMenu(false)}
          className="absolute top-8 right-8 flex items-center justify-center w-max h-max p-2 border border-[#ff330f] rounded-full"
          aria-label="Close menu"
        >
          <FaTimes size={20} className="text-[#ff330f] hover:text-red-500" />
        </button>

        <div className="flex flex-col w-full gap-0 text-[16px] text-white mt-6 lg:mt-10">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div
                key={link.id}
                className="flex flex-col h-max gap-2 px-8 py-4 lg:py-6 border-b border-[#ffffff10] w-full"
              >
                <button
                  onClick={() => handleMobileDropdownToggle(link.id)}
                  className="flex items-center gap-1.5"
                >
                  {link.name}
                  {mobileDropdownOpen === link.id ? (
                    <FaAngleUp size={12} />
                  ) : (
                    <FaAngleDown size={12} />
                  )}
                </button>
                {mobileDropdownOpen === link.id && (
                  <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 py-4">
                    {link.items.map((item) =>
                      item.group ? (
                        <div key={item.id} className="flex flex-col gap-3">
                          <span className="text-[16px] text-[#ff330f]">
                            {item.name}
                          </span>
                          {item.items.map((subItem) => (
                            <Link
                              key={subItem.id}
                              href={subItem.path}
                              onClick={toggleSidebar}
                              className={`transition-all text-[14px] ${
                                pathname === subItem.path
                                  ? "text-[#ff330f]"
                                  : "hover:text-[#ff330f] text-white hover:underline"
                              }`}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <Link
                          key={item.id}
                          href={item.path}
                          onClick={toggleSidebar}
                          className={`transition-all text-[14px] ${
                            pathname === item.path
                              ? "text-white font-semibold"
                              : "hover:text-[#ff330f] text-white"
                          }`}
                        >
                          {item.name}
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.id}
                href={link.path}
                onClick={toggleSidebar}
                className={`transition-all px-8 py-4 lg:py-6 border-b border-[#ffffff10] w-full ${
                  pathname === link.path
                    ? "text-white font-semibold"
                    : "hover:text-[#ff330f] text-white"
                }`}
              >
                {link.name}
              </Link>
            )
          )}
        </div>
        {/* Booking Button and User Account */}
        <div className="flex items-center justify-between gap-4 px-8 py-4 lg:py-6 border-b border-[#ffffff10] w-full">
          <div className="flex flex-col lg:flex-row gap-4 items-center w-max">
            <button
              onClick={handleCall}
              className="text-[#ff330f] hover:text-red-500 border border-white/50 text-[14px] px-6 py-2 rounded-[50px]"
            >
              Call Us Now
            </button>
          </div>
          <button
            onClick={toggleSidebar}
            className="text-[#ff330f] hover:text-red-500 border border-white/50 text-[14px] px-6 py-2 rounded-[50px]"
          >
            Sign In
          </button>
        </div>
      </div>

      {/* Slider Arrow Buttons */}
      <div className="absolute bottom-0 lg:bottom-[150px] right-[30px] lg:right-[120px] flex flex-col space-y-2 lg:space-y-4 z-[99]">
        <button
          type="button"
          className=" text-white/80 hover:text-white hover:bg-[#ff330f] border border-white/50 hover:border-[#ff330f] px-4 py-2 lg:px-6 lg:py-4 rounded-full"
          onClick={() => triggerSlide("prev")}
          aria-label="Previous Slide"
          tabIndex="0"
        >
          &lt;
        </button>
        <button
          type="button"
          className=" text-white/80 hover:text-white hover:bg-[#ff330f] border border-white/50 hover:border-[#ff330f] px-4 py-2 lg:px-6 lg:py-4 rounded-full"
          onClick={() => triggerSlide("next")}
          aria-label="Next Slide"
          tabIndex="0"
        >
          &gt;
        </button>
      </div>

      {/* Manual Button for each slide */}
      <div className="hidden lg:flex justify-center space-x-2 absolute bottom-10 w-full z-10">
        {slides.map((_, idx) => (
          <button
            type="button"
            aria-label={`Slide ${idx + 1}`}
            tabIndex="0"
            key={idx + 1}
            onClick={() => triggerSlide(currentSlide < idx ? "next" : "prev")}
            className={`w-3 h-1.5 rounded-full cursor-pointer transition-all duration-500 ${
              currentSlide === idx ? "bg-[#ff330f] w-5" : "bg-white/30"
            }`}
          ></button>
        ))}
      </div>

      {/* Content Placement in each slide */}
      <div
        className={`absolute flex flex-col transition-all duration-500 ease-in-out ${slideContents[currentSlide]?.position}`}
      >
        <h1
          className={`${slideContents[currentSlide]?.headingStyle} font-[700] leading-none`}
        >
          {slideContents[currentSlide]?.heading}
        </h1>
        <h2
          className={`${slideContents[currentSlide]?.subHeadingStyle} font-mono uppercase tracking-[1] font-[400] leading-[1.35]`}
        >
          {slideContents[currentSlide]?.subHeading}
        </h2>
        <button
          onClick={handleCall}
          className={`${slideContents[currentSlide]?.buttonStyle}`}
        >
          {slideContents[currentSlide]?.buttonText}
        </button>
      </div>

      <div
        className={`absolute ${slideContents[currentSlide]?.subTextPosition}`}
      >
        <p
          className={`${slideContents[currentSlide]?.subTextStyle} text-center italic text-[#c7c7c7] relative`}
        >
          {`"${slideContents[currentSlide]?.subText}"`}
        </p>
      </div>
    </section>
  );
};

export default HeroSlider;
