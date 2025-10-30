import Image from 'next/image';
import React from 'react';

const ViewImageModal = ({ isOpen, imageUrl, onClose }) => {
  if (!isOpen || !imageUrl) return null;

  return (
    <div className="fixed bg-black  inset-0 z-50 flex items-center justify-center  bg-opacity-70">
      <div className="relative">
        <Image
            width={400}
            height={400}
          src={imageUrl}
          alt="Preview"
          className="max-w-[90vw] object-contain max-h-[90vh] rounded-lg"
        />
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-xl bg-black bg-opacity-50 px-3 py-1 rounded-full"
        >
            &times;
        </button>
      </div>
    </div>
  );
};

export default ViewImageModal
