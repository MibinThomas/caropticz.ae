"use client";

import React from "react";
import Image from "next/image";
import useImageModal from "@/src/hooks/useImageModal";
import ViewImageModal from "../common/modal/ViewImageModal";

function ImageSlider() {
  const { isOpen, imageUrl, openModal, closeModal } = useImageModal();

  const data = [
    "/assets/gallery-1-1.jpg",
    "/assets/gallery-1-2.jpg",
    "/assets/gallery-1-3.jpg",
    "/assets/gallery-1-4.jpg",
    "/assets/gallery-1-5.jpg",
    "/assets/gallery-1-6.jpg",
    
    "/assets/gallery-1-1.jpg",
    "/assets/gallery-1-2.jpg",
    "/assets/gallery-1-3.jpg",
    "/assets/gallery-1-4.jpg",
    "/assets/gallery-1-5.jpg",
    "/assets/gallery-1-6.jpg",
    
  ];

  return (
    <section className="w-full overflow-x-auto scrollbar-hide">
      <div className="flex w-max ">
        {data.map((img, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[calc(100%/6)] max-w-[200px] h-auto shadow overflow-hidden cursor-pointer"
          >
            <Image
              onClick={() => openModal(img)}
              className="w-full h-full object-cover"
              height={200}
              width={200}
              src={img}
              alt={`gallery-${index}`}
              title={`gallery-${index}`}
            />
          </div>
        ))}
      </div>

      <ViewImageModal
        isOpen={isOpen}
        imageUrl={imageUrl}
        onClose={closeModal}
      />
    </section>
  );
}

export default ImageSlider;