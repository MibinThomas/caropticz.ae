"use client";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
const BookingModal = ({ isOpen, onClose }) => {
  const [inputData, setInputData] = useState({
    fullName: "",
    email: "",
    phone: "",
    date: "",
    service: "",
    referral: "",
    payment: "",
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [serviceDropdown, setServiceDropdown] = useState(false);
  const [selectedService, setSelectService] = useState("");
  const [showBtn, setShowBtn] = useState(false);

  const serviceBackgrounds = {
    service1: "/assets/images/booking/car9.jpg",
    service2: "/assets/images/booking/hero2.jpeg",
    service3: "/assets/images/booking/hero5.jpg",
    service4: "/assets/images/booking/hero4.jpeg",
  };

  const paymentMethods = ["Credit Card", "UPI", "Cash", "Net Banking"];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputData({ ...inputData, [name]: value });
  };

  console.log(inputData);

  const isStep1Complete = () => {
    const { fullName, email, phone, date, service } = inputData;
    return fullName && email && phone && date && service;
  };

  const handleNext = () => {
    if (currentStep === 1 && !isStep1Complete()) {
      alert("Please fill all the fields");
      return;
    }
    setCurrentStep((prev) => prev + 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onClose();
    alert("Form submitted successfully!");
  };

  useEffect(() => {
    setSelectService("");
  }, []);

  useEffect(() => {
    if (selectedService) {
      setInputData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const data = [
    {
      socialMediaLinks: [
        {
          id: 1,
          name: "facebook",
          path: "/",
          icon: <FaFacebook color="#ff330f" />,
        },
        {
          id: 2,
          name: "twitter",
          path: "/",
          icon: <FaTwitter color="#ff330f" />,
        },
        {
          id: 3,
          name: "instagram",
          path: "/",
          icon: <FaInstagram color="#ff330f" />,
        },
        {
          id: 4,
          name: "youtube",
          path: "/",
          icon: <FaYoutube color="#ff330f" />,
        },
      ],
    },
  ];

  const services = ["service1", "service2", "service3", "service4"];

  const handleSelectService = (service) => {
    setSelectService(service);
    setServiceDropdown(false);
  };

  if (!isOpen) return null;

  return (
    <section>
      <div className="fixed w-full inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm">
        <div className="container">
          {/* Social Media Icons Section */}

          <div
            style={{
              backgroundImage: `url(${
                serviceBackgrounds[selectedService] || "/assets/hero/hero1.jpeg"
              })`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
            className="rounded-xl flex items-center justify-center shadow-lg p-6 w-full min-h-[90vh] relative transition-all duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-[#ff330f] text-4xl transition duration-200"
            >
              <IoIosCloseCircleOutline color="#ff330f" />
            </button>

            <div className="modal-content container z-50 py-2 w-full grid lg:grid-cols-12 grid-cols-1">
              <div className="lg:col-span-7 relative col-span-1  p-2">
                <div className="social-media-links flex gap-4  flex-col absolute top-1/2  left-0">
                  {data[0].socialMediaLinks.map((link) => (
                    <Link
                      href={link.path}
                      key={link.id}
                      className="group flex items-start border border-[#ff330f] rounded-full p-3 w-[45px] hover:w-[160px] overflow-hidden transition-all duration-300 ease-in-out bg-transparent hover:bg-white/10"
                    >
                      <div className="text-xl">{link.icon}</div>
                      <span className="ml-3 text-white text-sm opacity-0 whitespace-nowrap group-hover:opacity-100 group-hover:ml-3 transition-all duration-300">
                        {link.name.charAt(0).toUpperCase() + link.name.slice(1)}
                      </span>
                    </Link>
                  ))}
                </div>
                <h1 className="text-white text-4xl">Book Your Service Now</h1>
                <p className="text-white text-[13px] py-2 lg:w-3/4 leading-[24px]">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Iure
                  cumque eveniet maxime consectetur illum, nulla ipsum placeat
                  hic aspernatur odio eos recusandae officia molestiae, ea ad
                  accusamus sapiente vitae? Tempore.
                </p>
              </div>
              {/* right side */}
              <div className="lg:col-span-5 col-span-1 flex items-center justify-between">
                <form className="lg:w-[400px] w-full glassy-container rounded-3xl p-8">
                  {/* step 1 */}
                  {currentStep === 1 && (
                    <div className="flex flex-col gap-6">
                      <h2 className="text-white text-center text-2xl font-semibold mb-2">
                        What are you waiting for?
                      </h2>

                      {/* Full Name */}
                      <input
                        name="fullName"
                        onChange={handleInputChange}
                        type="text"
                        placeholder="Full Name"
                        className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                      />
                      {/* Email */}
                      <input
                        name="email"
                        onChange={handleInputChange}
                        type="email"
                        placeholder="Email"
                        required
                        className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                      />

                      {/* Phone */}
                      <input
                        name="phone"
                        onChange={handleInputChange}
                        type="text"
                        placeholder="Phone Number"
                        required
                        className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                      />

                      {/* Date */}
                      <input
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
                            {services.map((service, index) => (
                              <div
                                key={index}
                                onClick={() => handleSelectService(service)}
                                className="w-full px-4 py-3 text-white bg-transparent border border-white rounded cursor-pointer hover:bg-white/10 transition-all"
                              >
                                {service}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Book Now Button (Enable when all fields are filled - logic can be added later) */}
                      {selectedService && (
                        <button
                          onClick={handleNext}
                          className="w-full py-3 bg-[#ff330f] text-white font-bold text-sm rounded hover:bg-red-500 transition duration-300"
                        >
                          Next
                        </button>
                      )}
                    </div>
                  )}
                  {/* step 2 */}
                  {currentStep === 2 && (
                    <div className="flex flex-col gap-4">
                      <input
                        name="referral"
                        value={inputData.referral}
                        onChange={handleInputChange}
                        type="text"
                        placeholder="Referral Code (optional)"
                        className="w-full px-4 py-3 text-white bg-transparent border border-white/20 rounded placeholder:text-white/50 placeholder:text-sm focus:outline-none focus:border-white focus:scale-[1.02] focus:shadow-lg focus:placeholder:text-white transition-all duration-300"
                      />
                      <div className="flex flex-col gap-4">
                        {paymentMethods.map((method, idx) => (
                          <label
                            key={idx}
                            className="flex items-center gap-2 text-white"
                          >
                            <input
                              className="form-radio h-5 w-5 text-[#ff330f] border border-white focus:ring-[#ff330f] focus:ring-opacity-50"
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
                        className="w-full py-3 bg-[#ff330f] text-white font-bold text-sm rounded hover:bg-red-500 transition duration-300"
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
        </div>
      </div>
    </section>
  );
};

export default BookingModal;
