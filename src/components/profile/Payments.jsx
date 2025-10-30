import React from "react";
import { FaCcVisa } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosAddCircle } from "react-icons/io";
import { PiCurrencyCircleDollarLight } from "react-icons/pi";

function Payments() {
  return (
    <section className="py-10">
      <div className="container">
        <div className="w-[60%] mx-auto p-4 bg-white shadow-md rounded-md shadow-payment-custom ">
          <h1 className="text-sm font-medium text-gray-800 mb-1">
            Payment Methods
          </h1>
          <p className="text-sm text-gray-500 mb-4">
            For purchase and bills in Shopify
          </p>
          <div className="flex flex-col  border-gray-300 border rounded-md p-3">
            <div className="flex items-center justify-between ">
              <div className="left-side flex items-center gap-3">
                <FaCcVisa size={26} />
                <span className="font-medium">Visa •••• 0609</span>
              </div>
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1  rounded">
                Primary
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-gray-300  my-4">
              <button type="button" className="mt-4 flex items-center gap-1  text-sm">
                <IoIosAddCircle size={24}/>
                Add payment Method
              </button>
            </div>
          </div>
        </div>
        {/* address and currency */}
        <div className="w-[60%] mx-auto p-4 mt-10 bg-white shadow-md rounded-md shadow-payment-custom">
          <h1 className="text-sm font-medium text-gray-800 mb-1">
           Address and currency
          </h1>
          <p className="text-sm text-gray-500 mb-4">
            The options for your billing currency are determined by your billing address
          </p>
          <div className="border rounded-lg px-4 border-gray-300">
          {/* Store Address */}
          <div className="flex justify-between items-start p-4 ">
            <div className="flex items-start space-x-3 ">
            <FaLocationDot size={22} className="mt-4" />
              <div className="text-sm text-gray-800">
                <div className="font-medium">Store address</div>
                <p className="text-gray-500">
                  Arabian Smell Perfumes Trading LLC, Sheikh Khalifa Bin Zayed Al Nahyan Street, Counter No. 502, Sharjah Dubai, United Arab Emirates
                </p>
              </div>
            </div>
            <button type="button" className="text-sm mt-4 px-5 py-2  border rounded-md text-gray-700 hover:bg-gray-50">
              Manage
            </button>
            
          </div>
          {/* Currency */}
          <div className="p-4 flex items-start space-x-3 border-t border-gray-300  ">
          <PiCurrencyCircleDollarLight size={22} className="mt-2"/>
            <div className="text-sm text-gray-800">
              <div className="font-medium">Currency</div>
              <p className="text-gray-500">USD (US Dollar)</p>
            </div>
          </div>
        </div>
      
</div>
      </div>
      
      

    </section>
  );
}

export default Payments;
