"use client";
import Image from "next/image";
import React from "react";

function Partners() {
  const partners = [
    { id: 1, src: "/assets/images/partners/partners1.webp" },
    { id: 2, src: "/assets/images/partners/partners2.webp" },
    { id: 3, src: "/assets/images/partners/partners3.webp" },
    { id: 4, src: "/assets/images/partners/partners4.webp" },
    { id: 5, src: "/assets/images/partners/partners5.webp" },
  ];

  return (
    <section className="w-screen lg:min-h-[50vh] flex items-center justify-center h-auto">
  <div className="container py-4 overflow-hidden">
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 place-items-center">
      {partners.map((partner) => (
        <div
          key={partner.id}
          className="partners__single max-h-[80px] opacity-75 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
        >
          <Image
            width={1000}
            height={1000}
            src={partner.src}
            alt={`Partner ${partner.id}`}
            className="w-full h-full object-contain max-w-[120px]"
          />
        </div>
      ))}
    </div>
  </div>
</section>

  );
}

export default Partners;
