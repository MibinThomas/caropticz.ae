import Image from "next/image";
import React from "react";

function RelatedProducts() {
  const products = [
    {
      id: "1",
      title: "STUFF BRAKE PADS",
      price: "$59.00",
      category: "Lighting",
      img: "/assets/images/products/product1.jpg",
      hoverImg: "/assets/images/products/product6.jpg",
    },
    {
      id: "2",
      title: "CRYO BRAKE ROTORS",
      price: "$295.00",
      category: "Bike Racks",
      img: "/assets/images/products/product2.jpg",
      hoverImg: "/assets/images/products/product5.jpg",
    },
    {
      id: "3",
      title: "CABIN AIR FILTER",
      price: "$48.00 – $59.00",
      category: "Towing & Hitches",
      img: "/assets/images/products/product3.jpg",
      hoverImg: "/assets/images/products/product6.jpg",
    },
    {
      id: "4",
      title: "ELECTRIC RADIATOR FAN",
      price: "$90.00 – $92.00",
      category: "Lighting",
      img: "/assets/images/products/product4.jpg",
      hoverImg: "/assets/images/products/product1.jpg",
    },
    {
      id: "5",
      title: "CRYO BRAKE ROTORS",
      price: "$48.00 – $59.00",
      category: "Towing & Hitches",
      img: "/assets/images/products/product5.jpg",
      hoverImg: "/assets/images/products/product2.jpg",
    },
    {
      id: "6",
      title: "CABIN AIR FILTER",
      price: "$59.00",
      category: "Bike Racks",
      img: "/assets/images/products/product6.jpg",
      hoverImg: "/assets/images/products/product1.jpg",
    },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-2xl font-bold border-b-2 border-[#ff330f] inline-block mb-8">
          RELATED PRODUCTS
        </div>

        <div className="no-scrollbar overflow-x-auto  py-10 cursor-pointer ">
          <div className="flex gap-6 w-max">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white shadow-lg p-4 text-center group rounded-md flex-shrink-0 lg:w-1/4"
              >
                <div className="relative w-full aspect-square">
                  <Image
                    src={product.img}
                    alt=""
                    fill
                    className="object-contain transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <Image
                    src={product.hoverImg}
                    alt=""
                    fill
                    className="object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
                <p className="text-gray-500 text-sm mt-4">{product.category}</p>
                <h3 className="font-bold text-md mt-1">{product.title}</h3>
                <p className="text-[#ff330f] font-semibold mt-1">
                  {product.price}
                </p>
                <div className="flex justify-center gap-2 mt-3">
                  <button className="bg-gray-100 p-2 rounded hover:bg-gray-200">
                    🛒
                  </button>
                  <button className="bg-gray-100 p-2 rounded hover:bg-gray-200">
                    👁️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default RelatedProducts;
