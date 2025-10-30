import { useState } from 'react';

const useImageModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);

  const openModal = (url) => {
    setImageUrl(url);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setImageUrl(null);
  };

  return { isOpen, imageUrl, openModal, closeModal };
};

export default useImageModal;
