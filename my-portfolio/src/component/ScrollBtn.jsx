import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    isVisible && (
      <button
        className="btn btn-success rounded-circle shadow position-fixed"
        style={{
          bottom: "40px",
          right: "40px",
          width: "50px",
          height: "50px",
          zIndex: 1000,
        }}
        onClick={scrollToTop}
      >
        <FaArrowUp size={24} className="" />
      </button>
    )
  );
}

export default ScrollToTopButton;
