//src/components/checkout/Checkout.jsx
"use client";

import React, { useState } from "react";
import {
  CreditCard,
  Lock,
  User,
  Mail,
  Phone,
  MapPin,
  ShoppingCart,
  Check,
} from "lucide-react";
import Link from "next/link";
import StepsIndicator from "../cart/StepIndicator";

function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardInfo, setCardInfo] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });

  const [billingInfo, setBillingInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
  });

  const [cartItems, setCartItems] = useState([]);

  const appliedDiscount = true;
  const discountAmount = 0.0;
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const taxes = 0;
  const total = subtotal - (appliedDiscount ? discountAmount : 0) + taxes;

  const steps = [
    { id: "cart", label: "Cart", icon: ShoppingCart, active: false },
    { id: "checkout", label: "Checkout", icon: CreditCard, active: true },
    { id: "confirmation", label: "Confirmation", icon: Check, active: false },
  ];

  return (
    <section className="py-20 mt-20">
      <div className="container mx-auto px-4">
        <StepsIndicator steps={steps} />
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Checkout Form */}
          <div className="lg:w-2/3 space-y-8">
            {/* Payment Method */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h3 className="text-[24px] font-bold text-gray-800 mb-6">
                Payment Method
              </h3>
              <div className="flex flex-wrap gap-4 mb-6">
                {["card", "paypal", "apple"].map((method) => (
                  <button
                    key={method}
                    onClick={() => setPaymentMethod(method)}
                    className={`flex-1 min-w-[120px] p-4 border-2 rounded-xl flex flex-col items-center space-y-2 transition-all duration-200 ${
                      paymentMethod === method
                        ? "border-[#ff330f] bg-white text-[#ff330f]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <CreditCard className="w-6 h-6" />
                    <span className="font-medium">
                      {method === "card"
                        ? "Credit Card"
                        : method === "paypal"
                        ? "PayPal"
                        : "Apple Pay"}
                    </span>
                  </button>
                ))}
              </div>

              {/* Card Inputs */}
              {paymentMethod === "card" && (
                <div className="space-y-4 ">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 ">
                      Card Number
                    </label>
                    <div className="relative">
                      <CreditCard className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        value={cardInfo.number}
                        onChange={(e) =>
                          setCardInfo({ ...cardInfo, number: e.target.value })
                        }
                        placeholder="1234 5678 9012 3456"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={cardInfo.expiry}
                        onChange={(e) =>
                          setCardInfo({ ...cardInfo, expiry: e.target.value })
                        }
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        CVV
                      </label>
                      <div className="relative">
                        <Lock className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                        <input
                          type="text"
                          value={cardInfo.cvv}
                          onChange={(e) =>
                            setCardInfo({ ...cardInfo, cvv: e.target.value })
                          }
                          placeholder="123"
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Cardholder Name
                    </label>
                    <div className="relative">
                      <User className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                      <input
                        type="text"
                        value={cardInfo.name}
                        onChange={(e) =>
                          setCardInfo({ ...cardInfo, name: e.target.value })
                        }
                        placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Billing Information */}
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Billing Information
              </h3>

              <div className="flex flex-wrap gap-4 mb-4">
                <div className="w-full sm:w-[48%]">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      value={billingInfo.firstName}
                      onChange={(e) =>
                        setBillingInfo({
                          ...billingInfo,
                          firstName: e.target.value,
                        })
                      }
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                    />
                  </div>
                </div>
                <div className="w-full sm:w-[48%]">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={billingInfo.lastName}
                    onChange={(e) =>
                      setBillingInfo({
                        ...billingInfo,
                        lastName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mb-4">
                <div className="w-full sm:w-[48%]">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="email"
                      value={billingInfo.email}
                      onChange={(e) =>
                        setBillingInfo({
                          ...billingInfo,
                          email: e.target.value,
                        })
                      }
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                    />
                  </div>
                </div>
                <div className="w-full sm:w-[48%]">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone
                  </label>
                  <div className="relative">
                    <Phone className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                    <input
                      type="tel"
                      value={billingInfo.phone}
                      onChange={(e) =>
                        setBillingInfo({
                          ...billingInfo,
                          phone: e.target.value,
                        })
                      }
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Address
                </label>
                <div className="relative">
                  <MapPin className="w-5 h-5 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    value={billingInfo.address}
                    onChange={(e) =>
                      setBillingInfo({
                        ...billingInfo,
                        address: e.target.value,
                      })
                    }
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="w-full sm:w-[32%]">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={billingInfo.city}
                    onChange={(e) =>
                      setBillingInfo({ ...billingInfo, city: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                  />
                </div>
                <div className="w-full sm:w-[32%]">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    State
                  </label>
                  <input
                    type="text"
                    value={billingInfo.state}
                    onChange={(e) =>
                      setBillingInfo({
                        ...billingInfo,
                        state: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                  />
                </div>
                <div className="w-full sm:w-[32%]">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ZIP Code
                  </label>
                  <input
                    type="text"
                    value={billingInfo.zipCode}
                    onChange={(e) =>
                      setBillingInfo({
                        ...billingInfo,
                        zipCode: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-0 focus:border-[#ff330f] hover:border-[#ff330f]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-20">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Order Summary
              </h3>
              <div className="space-y-4 mb-6">
                {cartItems.length > 0 ? cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center"
                  >
                    <div>
                      <p className="font-medium text-gray-800">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        {item.quantity}x ${item.price}
                      </p>
                    </div>
                    <span className="font-semibold">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                )): (
                  <p className="text-gray-500">Your cart is empty</p>
                )}
              </div>

              <div className="border-t pt-4 space-y-2 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {appliedDiscount && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Taxes & Fees</span>
                  <span>${taxes.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-gray-800 pt-2 border-t">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              {/* buttons pay and back to cart */}
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  <span> Pay ${total.toFixed(2)}</span>
                </button>
                <div>
                  <Link href="/cart">
                    <button className="w-full py-3 border border-gray-300 text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-colors">
                      Back to Cart
                    </button>
                  </Link>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center text-sm text-gray-600">
                  <Lock className="w-4 h-4 mr-2" />
                  <span>Your payment information is secure and encrypted</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
