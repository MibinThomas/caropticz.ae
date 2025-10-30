"use client";
import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import navLinks from "./nav-links/nav-links";
import Link from "next/link";
import Image from "next/image";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";
import { FaAngleDown, FaAngleUp, FaCartPlus, FaUser } from "react-icons/fa";
import SubHeader from "./SubHeader";
import { useSelector } from "react-redux";
import LogoutBtn from "../common/buttons/LogoutBtn";

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);
  const [cartItems, setCartItems] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const handleMouseEnter = (id) => setActiveDropdown(id);
  const { role, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCartItems = localStorage.getItem("cartItems");
      if (storedCartItems) {
        setCartItems(JSON.parse(storedCartItems));
      }
    }
  }, []);

  // useEffect(() => {
  //   const handleScroll = () => setIsScrolled(window.scrollY > 100);
  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev);
    if (isOpen) {
      setMobileDropdownOpen(null); // Reset mobile dropdowns when closing sidebar
    }
  };

  const handleNavigateBooking = () => {
    router.push("/booking");
  };

  const handleAuthRedirect = () => {
    router.push("/auth");
  };

  const handleProfileRedirect = () => {
    router.push("/profile");
  };

  const handleCartRedirect = () => {
    router.push("/cart");
  };

  const handleDropdownToggle = (id) => {
    setActiveDropdown((prev) => (prev === id ? null : id));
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

      if (!clickedInside) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <SubHeader />
      <header
        style={{ zIndex: "9999" }}
        className={`w-full sticky top-[0px] left-0 z-[9999] transition duration-300 ease bg-white shadow-2xl text-black`}
      >
        <nav className="py-4">
          <div className="container mx-auto flex items-center justify-between sm:px-8 md:px-16 w-full h-full">
            {/* Logo */}
            <Link
              href="/"
              className="logo-container flex items-center justify-center w-[100px] h-[50px] p-2"
            >
              <Image
                src="/assets/logo/caropticz-logo.png"
                alt="caropticz-logo"
                title="caropticz-logo"
                width={500}
                height={500}
              />
            </Link>

            {/* Desktop Nav */}
            <div
              className="links-container md:hidden lg:flex hidden gap-10 relative"
              style={{
                fontFamily: "poppins, sans-serif",
              }}
            >
              {navLinks.map((link) =>
                link.dropdown ? (
                  <div
                    key={link.id}
                    className="nav-dropdown relative"
                    onMouseEnter={() => handleMouseEnter(link.id)}
                    onClick={() => handleDropdownToggle(link.id)}
                  >
                    <button
                      className={`flex items-center gap-1 text-[14px] cursor-pointer hover:text-[#ff330f] transition flip-link ${
                        link.featured ? "text-[#ff330f] font-bold" : ""
                      }`}
                      title={link.tooltip || ""}
                      data-replace={link.name}
                    >
                      <span className="flip-link__text">{link.name}</span>
                      {activeDropdown === link.id ? (
                        <FaAngleUp size={12} />
                      ) : (
                        <FaAngleDown size={12} />
                      )}
                    </button>

                    {activeDropdown === link.id && (
                      <div
                        className={`absolute font-poppins left-0 top-[55px] bg-white text-black rounded-[5px] p-4 shadow-md flex gap-4 w-max ${
                          (activeDropdown === link.id && link.name) ===
                          "Company"
                            ? "flex-col"
                            : ""
                        }`}
                      >
                        {link.items.map((item) =>
                          item.group ? (
                            <div key={item.id} className="flex flex-col gap-4">
                              <span className="text-[14px] font-bold">
                                {item.name}
                              </span>
                              {item.items.map((subItem) => (
                                <Link
                                  key={subItem.id}
                                  href={subItem.path}
                                  target={
                                    subItem.targetBlank ? "_blank" : "_self"
                                  }
                                  rel={
                                    subItem.targetBlank
                                      ? "noopener noreferrer"
                                      : ""
                                  }
                                  className={`text-[14px] ${
                                    pathname === subItem.path
                                      ? "text-[#ff330f] font-bold"
                                      : "hover:text-[#ff330f] font-normal"
                                  }`}
                                  title={subItem.tooltip || ""}
                                >
                                  {subItem.name}
                                </Link>
                              ))}
                            </div>
                          ) : (
                            <Link
                              key={item.id}
                              href={item.path}
                              target={item.targetBlank ? "_blank" : "_self"}
                              rel={
                                item.targetBlank ? "noopener noreferrer" : ""
                              }
                              className={`text-[14px] ${
                                pathname === item.path
                                  ? "text-[#ff330f] font-bold"
                                  : "hover:text-[#ff330f]"
                              }`}
                              title={item.tooltip || ""}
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
                    target={link.targetBlank ? "_blank" : "_self"}
                    rel={link.targetBlank ? "noopener noreferrer" : ""}
                    className={`text-[14px] ${
                      pathname === link.path
                        ? "text-[#ff330f] font-bold"
                        : "hover:text-[#ff330f]"
                    } flip-link ${
                      link.featured ? "text-[#ff330f] font-bold" : ""
                    }`}
                    title={link.tooltip || ""}
                    data-replace={link.name}
                  >
                    <span className="flip-link__text">{link.name}</span>
                  </Link>
                )
              )}
            </div>

            {/* Desktop Right Actions */}
            <div className="call-btn hidden lg:flex items-center">
              <button
                onClick={handleNavigateBooking}
                className="bg-[#ff330f] text-white px-6 py-2.5 rounded-md text-[12px]"
              >
                Book Now
              </button>

              {/* Auth/Profile Button */}
              <button
                onClick={
                  isAuthenticated && role === "user"
                    ? handleProfileRedirect
                    : handleAuthRedirect
                }
                className={`ml-4 p-2 border rounded-full hover:text-[#ff330f] hover:border-[#ff330f] ${
                  isScrolled ? "border-black" : "border-black"
                }`}
              >
                <FaUser size={14} />
              </button>

              {/* Cart Button - Always Visible */}
              <button
                onClick={handleCartRedirect}
                className={`mx-4 p-2 border rounded-full relative hover:text-[#ff330f] hover:border-[#ff330f] border-black
                `}
              >
                <FaCartPlus size={14} />
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#ff330f] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                    {cartItems}
                  </span>
                )}
              </button>

              {/* Logout Button : Desktop View */}
              {isAuthenticated && role === "user" && (
                <span>
                  <LogoutBtn />
                </span>
              )}
            </div>

            {/* Mobile Icons */}
            <div className="flex items-center gap-4 lg:hidden">
              <button
                onClick={handleAuthRedirect}
                className={`p-2 border rounded-full hover:text-[#ff330f] hover:border-[#ff330f] border-black
                `}
              >
                <FaUser size={14} />
              </button>
              <button
                onClick={handleCartRedirect}
                className={`p-2 border border-black rounded-full relative hover:text-[#ff330f] hover:border-[#ff330f] `}
              >
                <FaCartPlus size={14} />
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#ff330f] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full">
                    {cartItems}
                  </span>
                )}
              </button>
              <button
                onClick={toggleSidebar}
                className="text-2xl hover:text-[#ff330f]"
              >
                <GiHamburgerMenu />
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Sidebar */}
        {isOpen && (
          <div className={`fixed top-0 overflow-scroll  left-0 md:w-[45%] w-full h-full bg-white z-[9998] ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
            <div className="relative h-full w-full  bg-white  p-5">
              <button
                onClick={toggleSidebar}
                className="text-2xl text-[#ff330f] absolute top-4 right-4"
              >
                <IoMdClose />
              </button>
              <div className="mb-6">
                <Image
                  src="/assets/logo/caropticz-logo.png"
                  width={80}
                  height={50}
                  alt="caropticz-logo"
                />
              </div>
              <div className="flex flex-col gap-5 text-[14px]">
                {navLinks.map((link) =>
                  link.dropdown ? (
                    <div key={link.id} className="flex flex-col gap-2">
                      <button
                        onClick={() => handleMobileDropdownToggle(link.id)}
                        className="font-bold flex items-center gap-1 text-left"
                      >
                        {link.name}
                        {mobileDropdownOpen === link.id ? (
                          <FaAngleUp size={12} />
                        ) : (
                          <FaAngleDown size={12} />
                        )}
                      </button>
                      {mobileDropdownOpen === link.id && (
                        <div className="flex flex-col gap-2">
                          {link.items.map((item) =>
                            item.group ? (
                              <div
                                key={item.id}
                                className="flex flex-col gap-2 px-4"
                              >
                                <span className="font-semibold">
                                  {item.name}
                                </span>
                                {item.items.map((subItem) => (
                                  <Link
                                    key={subItem.id}
                                    href={subItem.path}
                                    onClick={toggleSidebar}
                                    className={`block transition-all ${
                                      pathname === subItem.path
                                        ? "text-[#ff330f] font-bold"
                                        : "hover:text-[#ff330f] text-black"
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
                                className={`px-4 py-2 block transition-all ${
                                  pathname === item.path
                                    ? "text-[#ff330f] font-bold"
                                    : "hover:text-[#ff330f] text-black"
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
                      className={`px-4 py-2 block transition-all ${
                        pathname === link.path
                          ? "text-[#ff330f] font-bold"
                          : "hover:text-[#ff330f] text-black"
                      }`}
                    >
                      {link.name}
                    </Link>
                  )
                )}
              </div>
              <div className="mt-6">
                <button
                  onClick={() => {
                    toggleSidebar();
                    handleNavigateBooking();
                  }}
                  className="w-full bg-[#ff330f] text-white py-3 rounded-md"
                >
                  Book Now
                </button>
              </div>
              {/* Logout Button */}
              {isAuthenticated && role === "user" && (
                <div className="w-full bg-[#ff330f] text-white rounded-md mt-4">
                  <LogoutBtn />
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
