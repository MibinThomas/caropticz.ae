"use client";
import { getAllServicesAPI } from "@/src/services/adminApi/allAPI";
import { bookingServiceAPI } from "@/src/services/user/allAPI";
import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

function RegisterForm() {
  const [serviceDropdown, setServiceDropdown] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectService] = useState("");
  const [serviceData, setServiceData] = useState([]);
  const router = useRouter();

  const { isAuthenticated, token, isHydrated } = useSelector(
    (state) => state.auth
  );

  const [inputData, setInputData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    date: "",
    timeSlot: "",
    address: "",
    service: "",
    referral: "",
    payment: "",
  });

  const paymentMethods = [
    "Credit Card",
    "UPI",
    "Cash on Delivery",
    "Net Banking",
  ];

  // Fetch services
  const handleGetAllServices = async () => {
    try {
      const result = await getAllServicesAPI();
      if (result.status === 200) {
        setServiceData(result.data.services);
      } else {
        toast.error(
          result.response?.data?.message || "Failed to fetch services"
        );
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch services");
    }
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectService = (service) => {
    setSelectService(service);
    setInputData((prev) => ({ ...prev, service }));
    setServiceDropdown(false);
  };

  // Next step validation
  const handleNext = () => {
    const { fullName, email, mobile, date, service, timeSlot } = inputData;
    if (!fullName || !email || !mobile || !date || !service || !timeSlot) {
      toast.error("Please fill all required fields");
      return;
    }
    setCurrentStep(2);
  };

  // Submit booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isHydrated) return;

    if (!isAuthenticated) {
      toast.error("Please log in to book a service");
      setTimeout(() => router.push("/auth"), 1500);
      return;
    }
    try {
      const reqHeader = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };
      const response = await bookingServiceAPI(inputData, reqHeader);

      if (response.status === 201) {
        toast.success("Booking Successful!");
        setTimeout(() => router.push("/profile"), 1500);

        // Reset form
        setInputData({
          fullName: "",
          email: "",
          mobile: "",
          date: "",
          timeSlot: "",
          address: "",
          service: "",
          referral: "",
          payment: "",
        });
        setCurrentStep(1);
      } else {
        toast.warning(response.data?.message || "Something went wrong!");
      }
    } catch (err) {
      console.error("Error submitting booking:", err);
      toast.error("An error occurred while booking.");
    }
  };

  useEffect(() => {
    handleGetAllServices();
  }, []);

  return (
    <section className="bg-white w-full">
      <div className="bg-black">
        <div
          style={{
            backgroundImage: `url('/assets/images/services/registerform-bg.jpg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
          }}
          className="w-full"
        >
          <div className="bg-black/60 min-h-[90vh] flex items-center justify-center px-4">
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 py-10">
              {/* Left Info */}
              <div className="lg:col-span-6 text-white flex flex-col gap-4 max-w-2xl">
                <h5 className="text-lg font-bold text-[#ff330f]">
                  Get Started Now
                </h5>
                <h6 className="text-3xl lg:text-[50px] font-semibold leading-tight">
                  Book Your Service Instantly
                </h6>
                <p className="text-base font-medium">
                  Get premium car care services at your convenience. From
                  tinting to wrapping and detailing, book easily online.
                </p>
              </div>

              {/* Right Form */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="bg-white md:w-[400px] rounded-3xl p-6">
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {currentStep === 1 && (
                      <>
                        <h3 className="text-2xl font-bold text-center py-2">
                          Fill your Registration
                        </h3>
                        <input
                          name="fullName"
                          value={inputData.fullName}
                          onChange={handleInputChange}
                          placeholder="Name"
                          className="border p-3 rounded-md"
                        />
                        <input
                          name="mobile"
                          value={inputData.mobile}
                          onChange={handleInputChange}
                          placeholder="Phone Number"
                          className="border p-3 rounded-md"
                        />
                        <input
                          name="email"
                          value={inputData.email}
                          onChange={handleInputChange}
                          placeholder="Email"
                          className="border p-3 rounded-md"
                        />

                        {/* Service Dropdown */}
                        <div
                          onClick={() => setServiceDropdown(!serviceDropdown)}
                          className="relative border p-3 rounded-md cursor-pointer"
                        >
                          {selectedService || "Choose Service"}
                          <ChevronDown
                            size={14}
                            className={`absolute right-4 top-3 ${
                              serviceDropdown ? "rotate-180" : ""
                            }`}
                          />
                          {serviceDropdown && (
                            <div className="absolute left-0 top-[90%] bg-white shadow-md w-full rounded-md mt-2 max-h-[150px] overflow-y-scroll z-50">
                              {serviceData.map((svc, index) => (
                                <div
                                  key={index}
                                  onClick={() => handleSelectService(svc.title)}
                                  className="p-2 hover:bg-gray-100 cursor-pointer "
                                >
                                  {svc.title}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        <input
                          type="date"
                          name="date"
                          value={inputData.date}
                          onChange={handleInputChange}
                          className="border p-3 rounded-md"
                        />
                        <input
                          type="time"
                          name="timeSlot"
                          value={inputData.timeSlot}
                          onChange={handleInputChange}
                          className="border p-3 rounded-md"
                        />
                        <button
                          type="button"
                          onClick={handleNext}
                          className="bg-[#ff330f] text-white py-2 rounded-md"
                        >
                          Next
                        </button>
                      </>
                    )}

                    {currentStep === 2 && (
                      <>
                        <input
                          name="referral"
                          value={inputData.referral}
                          onChange={handleInputChange}
                          placeholder="Referral Code (optional)"
                          className="border p-3 rounded-md"
                        />
                        <div>
                          <label className="text-sm">Choose Payment</label>
                          {paymentMethods.map((method) => (
                            <label
                              key={method}
                              className="flex gap-2 items-center"
                            >
                              <input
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
                          type="submit"
                          disabled={!inputData.payment}
                          className="bg-[#ff330f] text-white py-2 rounded-md"
                        >
                          Submit
                        </button>
                      </>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RegisterForm;
