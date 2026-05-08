'use client';

import { useEffect, useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
// import "./styles.css";

// Add the smooth behavior to go to top
export const goToTop = () => {
  document.documentElement.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

export default function ScrollToTop() {
  const [scrollPosition, setScrollPosition] = useState<number>(0);

  useEffect(() => {
    const updatePosition = () => {
      setScrollPosition(window.pageYOffset);
    };

    window.addEventListener("scroll", updatePosition);

    return () => window.removeEventListener("scroll", updatePosition);
  }, []);


  return (
    <>
      {scrollPosition > 100 && (
        <button
          onClick={goToTop}
          className="totop_btn"
        >
          <ArrowUp className="size-5" />
        </button>
      )}
    </>
  );
}
