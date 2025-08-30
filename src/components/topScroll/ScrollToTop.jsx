// ScrollToTop.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // كل ما يتغير الـ pathname يعمل scroll لأعلى
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth", // تقدر تخليها "auto" لو مش عايز سموث
    });
  }, [pathname]);

  return null;
};

export default ScrollToTop;

