"use client";

import { useEffect, useState } from "react";
import ArrowDownIcon from "@/assets/icons/arrow-down.svg";

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-5 right-4 z-20 inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-gray-900/90 text-white/80 text-sm font-semibold backdrop-blur hover:text-white hover:bg-gray-800 transition duration-300 md:right-5 md:w-auto md:px-4"
      aria-label="Back to top"
    >
      <ArrowDownIcon className="size-4 rotate-180 md:hidden" />
      <span className="hidden md:inline">Back to Top</span>
    </button>
  );
};

export default BackToTopButton;
