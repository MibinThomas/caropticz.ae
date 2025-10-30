// src/hooks/useScrollFixed.js
import { useEffect } from "react";

const useScrollFixed = (modalOpen) => {
  useEffect(() => {
    if (modalOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [modalOpen]);

  const lockScroll = () => {
    document.body.classList.add("overflow-hidden");
  };

  const unlockScroll = () => {
    document.body.classList.remove("overflow-hidden");
  };

  return { lockScroll, unlockScroll };
};

export default useScrollFixed;
