// app/booking/page.tsx
"use client";
import { getAllServicesAPI } from "@/src/services/adminApi/allAPI";
import { bookingServiceAPI } from "@/src/services/user/allAPI";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaPinterest,
} from "react-icons/fa";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const BookingPage = () => {
  const [inputData, setInputData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    date: "",
    service: "",
    referral: "",
    payment: "",
    timeSlot: "",
    address: "",
  });
  const [serviceData, setServiceData] = useState([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [serviceDropdown, setServiceDropdown] = useState(false);
  const [selectedService, setSelectService] = useState("");
  const router = useRouter();
  const { isAuthenticated, token, isHydrated } = useSelector(
    (state) => state.auth
  );

  const serviceBackgrounds = {
    service1: "/assets/images/booking/car9.jpg",
    service2: "/assets/images/booking/hero2.jpeg",
    service3: "/assets/images/booking/hero5.jpg",
    service4: "/assets/images/booking/hero4.jpeg",
  };

  const paymentMethods = [
    "Credit Card",
    "UPI",
    "Cash on Delivery",
    "Net Banking",
  ];

  const handleGetAllServices = async () => {
    try {
      const result = await getAllServicesAPI();
      if (result.status === 200) {
        setServiceData(result.data.services);
      } else {
        toast.error(result.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch services");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputData({ ...inputData, [name]: value });
  };

  const isStep1Complete = () => {
    const { fullName, email, mobile, date, service } = inputData;
    return fullName && email && mobile && date && service;
  };

  const handleNext = () => {
    if (currentStep === 1 && !isStep1Complete()) {
      alert("Please fill all the fields");
      return;
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isHydrated && !isAuthenticated) {
      toast.success("Please log in to book a service");
      setTimeout(() => {
        router.push("/auth");
      }, 2000);
      return;
    } else {
      try {
        const reqHeader = {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        };
        const response = await bookingServiceAPI(inputData, reqHeader);
        if (response.status === 201) {
          toast.success("Booking Successful!");
          setTimeout(() => {
            router.push("/profile");
          }, 2000);
          console.log("Booking Data:", response.data);

          // Reset form
          setInputData({
            fullName: "",
            email: "",
            mobile: "",
            date: "",
            service: "",
            referral: "",
            payment: "",
            timeSlot: "",
            address: "",
          });
          setSelectService("");
          setCurrentStep(1);
        } else {
          toast.warning(response.data?.message || "Something went wrong!");
        }
      } catch (err) {
        console.error("Error submitting booking:", err);
        toast.error("An error occurred while booking.");
      }
    }
  };

  useEffect(() => {
    setSelectService("");
    handleGetAllServices();
  }, []);

  useEffect(() => {
    if (selectedService) {
      setInputData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const services = ["service1", "service2", "service3", "service4"];

  const handleSelectService = (service) => {
    setSelectService(service);
    setServiceDropdown(false);
  };

  console.log(inputData);

  const socialMediaLinks = [
    {
      id: 1,
      name: "facebook",
      path: "https://www.facebook.com/profile.php?id=61573576212117",
      icon: <FaFacebook color="#e54a2f" />,
    },
    {
      id: 2,
      name: "linkedin",
      path: "https://www.linkedin.com/in/caropticz-ae-31139a358/",
      icon: <FaLinkedin color="#e54a2f" />,
    },
    {
      id: 3,
      name: "instagram",
      path: "https://www.instagram.com/caropticz.ae/",
      icon: <FaInstagram color="#e54a2f" />,
    },
    {
      id: 4,
      name: "pinterest",
      path: "https://in.pinterest.com/caropticz/",
      icon: <FaPinterest color="#e54a2f" />,
    },
  ];

  return (
    <section>
      <div
        style={{
          backgroundImage: `url(${
            serviceBackgrounds[selectedService] ||
            "/assets/images/booking/hero1.jpeg"
          })`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className=" flex items-center justify-center shadow-lg md:p-6 p-3 w-full min-h-[100vh] transition-all duration-500"
      >
        <div className="container z-50 md:py-4 w-full grid lg:grid-cols-12 grid-cols-1 py-20  mt-10 ">
          {/* Left */}
          <div className="lg:col-span-7 relative col-span-1 p-2">
            <div className="social-media-links md:flex hidden gap-4 flex-col absolute top-1/3  left-0">
              {socialMediaLinks.map((link) => (
                <Link
                  href={link.path}
                  target="_blank"
                  title={link.name}
                  rel="noopener noreferrer"
                  key={link.id}
                  className="group flex items-start border border-[#e54a2f] rounded-full p-3 w-[45px] hover:w-[160px] overflow-hidden transition-all duration-300 ease-in-out bg-transparent hover:bg-white/10"
                >
                  <div className="text-xl">{link.icon}</div>
                  <span className="ml-3 text-white text-sm opacity-0 whitespace-nowrap group-hover:opacity-100 group-hover:ml-3 transition-all duration-300">
                    {link.name.charAt(0).toUpperCase() + link.name.slice(1)}
                  </span>
                </Link>
              ))}
            </div>
            <h1 className="text-white md:text-4xl text-2xl font-semibold font-orbitron max-w-screen w-max">
              Book Your Service Now
            </h1>
            <p className="text-white text-[13px] py-2 lg:w-3/4 leading-[24px]">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit...
            </p>
          </div>

          {/* right side */}
          <div className="lg:col-span-5 col-span-1   flex items-center justify-between">
            <form className="lg:w-[400px] w-full glassy-container rounded-3xl md:p-8 p-6">
              {/* step 1 */}
              {currentStep === 1 && (
                <div className="flex flex-col gap-6">
                  <h2 className="text-white text-center text-2xl  font-semibold mb-2">
                    What are you waiting for?
                  </h2>

                  {/* Full Name */}
                  <input
                    autoComplete="off"
                    name="fullName"
                    onChange={handleInputChange}
                    type="text"
                    placeholder="Full Name"
                    className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                  />

                  {/* Email */}
                  <input
                    autoComplete="off"
                    name="email"
                    onChange={handleInputChange}
                    type="email"
                    placeholder="Email"
                    required
                    className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                  />

                  {/* Phone */}
                  <input
                    autoComplete="off"
                    name="mobile"
                    onChange={handleInputChange}
                    type="tel"
                    placeholder="Phone Number"
                    required
                    className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                  />
                  {/* Date */}
                  <input
                    autoComplete="off"
                    name="date"
                    onChange={handleInputChange}
                    type="date"
                    required
                    className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg transition-all duration-300"
                  />

                  {/* Custom Dropdown - Choose Service */}
                  <div
                    className="relative w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg transition-all duration-300 cursor-pointer"
                    onClick={() => setServiceDropdown(!serviceDropdown)}
                  >
                    {selectedService || "Choose Service"}
                    <ChevronDown
                      className={`absolute right-4 top-4 text-white transition-transform ${
                        serviceDropdown ? "rotate-180" : ""
                      }`}
                    />
                    {serviceDropdown && (
                      <div className="absolute rounded-md py-4 overflow-y-scroll scroll-w h-[130px] z-50 glassy-container top-[100%] left-0 w-full flex flex-col gap-2 p-2 mt-2">
                        {serviceData.map((service, index) => (
                          <div
                            key={index}
                            onClick={() => handleSelectService(service.title)}
                            className="w-full px-4 py-3 text-white bg-transparent border border-white rounded cursor-pointer hover:bg-white/10 transition-all"
                          >
                            {service.title}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Book Now Button (Enable when all fields are filled - logic can be added later) */}
                  {selectedService && (
                    <button
                      onClick={handleNext}
                      className="w-full py-3 bg-[#e54a2f] text-white font-bold text-sm rounded hover:bg-red-500 transition duration-300"
                    >
                      Next
                    </button>
                  )}
                </div>
              )}

              {/* step 2 */}
              {currentStep === 2 && (
                <div className="flex flex-col gap-4">
                  <div>
                    <label htmlFor="" className="mb-1 p-0 text-white text-sm">
                      Referral code{" "}
                    </label>
                    <input
                      name="referral"
                      value={inputData.referral}
                      onChange={handleInputChange}
                      type="text"
                      placeholder="Referral Code (optional)"
                      className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                    />
                  </div>
                  <div className="flex flex-col gap-4">
                    <label htmlFor="" className="m-0 p-0 text-white text-sm">
                      Choose Payment Method
                    </label>
                    {paymentMethods.map((method, idx) => (
                      <label
                        key={idx}
                        className="flex items-center gap-2 text-white"
                      >
                        <input
                          className="form-radio h-5 w-5 text-[#e54a2f] border border-white focus:ring-[#e54a2f] focus:ring-opacity-50"
                          type="radio"
                          name="payment"
                          value={method}
                          checked={inputData.payment === method}
                          onChange={handleInputChange}
                        />
                        {method}
                      </label>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={!inputData.payment}
                    className="w-full py-3 bg-[#e54a2f] text-white font-bold text-sm rounded hover:bg-red-500 transition duration-300"
                  >
                    Submit
                  </button>
                </div>
              )}
            </form>
            <div className="hidden lg:block">
              <div className="w-full h-full bg-red-500 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingPage;
