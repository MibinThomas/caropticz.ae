//src/components/cart/Cart.jsx
"use client";
import React from "react";
import {
  ShoppingCart,
  CreditCard,
  Check,
  Trash2,
  Plus,
  Minus,
  Tag,
  Gift,
} from "lucide-react";
import Link from "next/link";
import StepsIndicator from "./StepIndicator";

export default function Cart() {
  const cartItems = [
    {
      id: 1,
      name: "Full Interior Detailing",
      serviceType: "Cleaning",
      duration: "2-3 hours",
      carType: "Sedan",
      price: 149,
      quantity: 1,
      image: "/assets/images/cart/interior-cleaning.jpg",
    },
    {
      id: 2,
      name: "Ceramic Coating Service Kit",
      serviceType: "Protection",
      duration: "1 Day",
      carType: "SUV",
      price: 699,
      quantity: 1,
      image: "/assets/images/cart/ceramic-coating-kits.jpg",
    },
    {
      id: 3,
      name: "Paint Protection Film ",
      serviceType: "PPF",
      duration: "4-5 hours",
      carType: "Coupe",
      price: 399,
      quantity: 1,
      image: "/assets/images/cart/ppf.jpg",
    },
    {
      id: 4,
      name: "Custom Number Plate Cover",
      serviceType: "Accessory",
      carType: "Universal",
      price: 49,
      quantity: 2,
      image: "/assets/images/cart/number-plate-cover.jpg",
    },
    {
      id: 5,
      name: "Dash Camera Installation",
      serviceType: "Accessory Installation",
      carType: "Hatchback",
      price: 199,
      quantity: 1,
      image: "/assets/images/cart/dash-camera.jpg",
    },
  ];

  const subtotal = 0;
  const discountAmount = 0;
  const taxes = 0;
  const total = 0;

  const steps = [
    { id: "cart", label: "Cart", icon: ShoppingCart, active: true },
    { id: "checkout", label: "Checkout", icon: CreditCard, active: false },
    { id: "confirmation", label: "Confirmation", icon: Check, active: false },
  ];

  return (
    <section className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="mt-26 ">
          <StepsIndicator steps={steps} />
        </div>
        <div className="max-w-full mx-auto">
          {/* CART VIEW */}
          <div className="flex flex-col md:flex-row gap-8">
            {/* Cart Items */}
            <div className="flex-1 md:flex-[2]">
              <div className="bg-white rounded-3xl shadow-xl md:p-8">
                <h2 className="md:text-3xl text-[24px] font-bold text-gray-800 mb-8 flex items-center">
                  <ShoppingCart className="w-8 h-8 mr-3 text-indigo-600" />
                  Your Bookings (0)
                </h2>

                {/* <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="md:flex items-center space-x-6 p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-200"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="md:w-24 md:h-24 rounded-xl object-cover"
                      />
                      <div className="md:flex-1 mt-5 md:mt-0">
                        <h3 className="font-bold text-lg text-gray-800">
                          {item.name}
                        </h3>
                        <p className="text-gray-600 mt-1">
                          <span className="font-medium">Type:</span>{" "}
                          {item.serviceType}
                        </p>
                        <p className="text-[12px] text-gray-500 mt-1">
                          <span className="font-medium">Car Type:</span>{" "}
                          {item.carType} •{" "}
                          <span className="font-medium">Duration:</span>{" "}
                          {item.duration}
                        </p>
                      </div>
                      <div className="flex items-center space-x-3 mt-4 md:mt-0">
                        <button className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors">
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-semibold text-gray-800 w-8 text-center">
                          {item.quantity}
                        </span>
                        <button className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[20px] text-gray-800">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-[12px] text-gray-500">
                          ${item.price} / service
                        </p>
                      </div>
                      <button className="text-red-500 hover:text-red-700 transition-colors p-2">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div> */}
              </div>
            </div>
            {/* Cart Summary */}
            <div className="flex-1 md:flex-[1] ">
              <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-0">
                <h3 className="text-[22px] font-bold text-gray-800 mb-6">
                  Order Summary
                </h3>
                {/* Discount Code */}
                <div className="mb-6">
                  <label className="block font-medium text-gray-700 mb-2">
                    Discount Code
                  </label>
                  <div className="flex space-x-2">
                    <div className="flex-1 relative ">
                      <Tag className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Enter code"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                      />
                    </div>
                    <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium">
                      Apply
                    </button>
                  </div>
                  {/* Applied Discount Display */}
                  <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-[14px] text-green-800 flex items-center">
                      <Gift className="w-4 h-4 mr-2" />
                      20% off your booking
                    </p>
                  </div>
                </div>
                {/* Price Breakdown */}
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-green-600">
                    <span>Discount (20%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Taxes & Fees</span>
                    <span>${taxes.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-4">
                    <div className="flex justify-between text-xl font-bold text-gray-800">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <Link href="/checkout">
                  <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                    Proceed to Checkout
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
