// src/components/product/ProductDetails.jsx
"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { TiShoppingCart } from "react-icons/ti";

function ProductDetails() {
  const router = useRouter()
  const products = [
    { id: 1, img: "/assets/images/products/product1.jpg" },
    { id: 2, img: "/assets/images/products/product2.jpg" },
    { id: 3, img: "/assets/images/products/product3.jpg" },
    { id: 4, img: "/assets/images/products/product4.jpg" },
    { id: 5, img: "/assets/images/products/product5.jpg" },
    { id: 6, img: "/assets/images/products/product6.jpg" },
  ];

  const [count, setCount] = useState(1);
  const handleIncrement = () => setCount(count + 1);
  const handleDecrement = () => {
    if (count > 1) setCount(count - 1);
  };


const  handleNavigateToCart = () =>{
  router.push("/cart")
}


  const [selectedImage, setSelectedImage] = useState(products[0].img);

  return (
    <section className="py-6 sm:py-10 md:py-16 w-full">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white p-4 sm:p-6 md:p-8 rounded-xl shadow-md">
        {/* Left Column */}
        <div className="lg:col-span-6">
          <div className="left-image">
            <Image
              src={selectedImage}
              alt="Main Product"
              height={1000}
              width={1000}
              className="w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-[450px] object-cover rounded-lg"
            />
            <div className="mt-4 flex justify-between space-x-3 overflow-x-auto bg-gray-100 p-2 rounded-md">
              {products.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedImage(item.img)}
                  className={`min-w-[60px] h-[60px] rounded-md relative overflow-hidden border-2 cursor-pointer ${
                    selectedImage === item.img
                      ? "border-[#ff330f]"
                      : "border-transparent"
                  }`}
                >
                  <Image
                    src={item.img}
                    alt={`Thumbnail ${item.id}`}
                    layout="fill"
                    objectFit="cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          {/* Price and Description */}
          <div className="px-1 sm:px-2 md:px-4">
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-[#ff330f]">
              $72.00 – $85.00
            </h1>
            <p className="text-sm sm:text-base text-gray-600 mt-2">
              Snap-tight, soft-sealing eartips conform to individual ears for an
              excellent acoustic seal and comfortable fit.
            </p>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 px-1 sm:px-2 md:px-4">
            <div className="flex border rounded overflow-hidden">
              <button onClick={handleDecrement} className="px-3 py-1 text-lg">
                −
              </button>
              <span className="px-4 py-1">{count}</span>
              <button onClick={handleIncrement} className="px-3 py-1 text-lg">
                +
              </button>
            </div>
            <button onClick={handleNavigateToCart} className="bg-[#ff330f] text-white px-6 py-2 rounded flex items-center space-x-2 hover:bg-[#d83f26] transition">
              <TiShoppingCart className="text-xl" />
              <span>Add to Cart</span>
            </button>
          </div>

          {/* Product Info */}
          <div className="text-sm px-1 sm:px-2 md:px-4 flex flex-col gap-2">
            <p>
              <span className="font-semibold">SKU:</span> G35478-18
            </p>
            <p>
              <span className="font-semibold">Categories:</span> Lighting,
              Towing & Hitches
            </p>
            <p>
              <span className="font-semibold">Brand:</span> Westin
            </p>
          </div>

          {/* Highlights */}
          <div className="px-1 sm:px-2 md:px-4">
            <h4 className="font-semibold text-md mb-2">
              Highlight for Led Digital Product
            </h4>
            <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
              <li>All in-dash mounting hardware included</li>
              <li>Push-button calibration for external system changes</li>
            </ul>
          </div>

          {/* Shipping Info */}
          <div className="px-1 sm:px-2 md:px-4 pb-4">
            <h4 className="font-semibold text-md mb-2">
              Free worldwide shipping on all orders over $50
            </h4>
            <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2">
              <li>30 days easy returns</li>
              <li>Order yours before 2.30pm for same day dispatch</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
