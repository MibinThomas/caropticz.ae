// src/components/home/BookingFlow.jsx
"use client";

import Image from "next/image";

const BookingFlow = () => {
  return (
    <section className="relative py-12 sm:py-20">
      <div className="container mx-auto px-4 space-y-16 sm:space-y-20">
        {/* Section 1 */}
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-6 sm:gap-10 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-semibold text-black">
              Advanced Solutions
            </h2>
            <h3 className="text-xl sm:text-2xl text-gray-500 mt-2">
              with AI features
            </h3>
            <ul className="mt-6 space-y-2 text-gray-800 text-base !list-disc">
              <li>Personalized Recommendations</li>
              <li>Predictive Analytics</li>
              <li>Dynamic Personalization</li>
              <li>Automated Upselling and Cross-Selling</li>
            </ul>
            <button className="mt-6 bg-orange-600 text-white px-6 py-3 rounded-md hover:bg-orange-700">
              Request a demo
            </button>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full rounded-2xl flex items-center justify-center">
              <Image
                src="/assets/images/about/about1.jpeg"
                alt=""
                width={320}
                height={240}
                className="h-60 w-80 rounded-xl object-cover"
              />
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="flex flex-col lg:flex-row lg:grid lg:grid-cols-12 gap-6 sm:gap-10 items-center py-12 sm:py-20">
          <div className="lg:col-span-6 flex justify-start order-2 lg:order-1">
            <div className="w-full rounded-2xl flex items-center justify-center">
              <Image
                src="/assets/images/about/about1.jpeg"
                alt=""
                width={320}
                height={240}
                className="h-60 w-80 rounded-xl object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl font-semibold text-black">
              Effortless Booking with
            </h2>
            <h3 className="text-xl sm:text-2xl text-gray-500 mt-2">
              Real-Time Availability
            </h3>
            <ul className="mt-6 space-y-2 text-gray-800 text-base">
              <li>Automated Customer Scheduling</li>
              <li>Calendar Integration</li>
              <li>AI-Driven Schedule Optimization</li>
            </ul>
            <button className="mt-6 bg-orange-600 text-white px-6 py-3 rounded-md hover:bg-orange-700">
              Request a demo
            </button>
          </div>
        </div>

        {/* Section 3 */}
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-6 sm:gap-10 items-center">
          <div className="lg:col-span-6">
            <h2 className="text-2xl sm:text-3xl font-semibold text-black">
              Full Management for
            </h2>
            <h3 className="text-xl sm:text-2xl text-gray-500 mt-2">
              Optimal Platform Performance
            </h3>
            <ul className="mt-6 space-y-2 text-gray-800 text-base">
              <li>Platform Management</li>
              <li>Transaction Monitoring</li>
              <li>Analytics & Reporting</li>
              <li>Role-Based Access Control (RBAC)</li>
            </ul>
            <button className="mt-6 bg-orange-600 text-white px-6 py-3 rounded-md hover:bg-orange-700">
              Request a demo
            </button>
          </div>
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full rounded-2xl flex items-center justify-center">
              <Image
                src="/assets/images/about/about1.jpeg"
                alt=""
                width={320}
                height={240}
                className="h-60 w-80 rounded-xl object-cover"
              />
            </div>
          </div>
        </div>

        {/* Section 4 */}
        <div className="flex flex-col lg:flex-row lg:grid lg:grid-cols-12 gap-6 sm:gap-10 items-center py-12 sm:py-20">
          <div className="lg:col-span-6 flex justify-start order-2 lg:order-1">
            <div className="w-full rounded-2xl flex items-center justify-center">
              <Image
                src="/assets/images/about/about1.jpeg"
                alt=""
                width={320}
                height={240}
                className="h-60 w-80 rounded-xl object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <h2 className="text-2xl sm:text-3xl font-semibold text-black">
              Empowering Users with
            </h2>
            <h3 className="text-xl sm:text-2xl text-gray-500 mt-2">
              Tailored Profiles
            </h3>
            <ul className="mt-6 space-y-2 text-gray-800 text-base">
              <li>Profile Management</li>
              <li>Role-Based Access</li>
              <li>Customer Preferences & History</li>
              <li>Precise Dashboard</li>
            </ul>
            <button className="mt-6 bg-orange-600 text-white px-6 py-3 rounded-md hover:bg-orange-700">
              Request a demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingFlow;
