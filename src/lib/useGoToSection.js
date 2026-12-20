import { useLocation, useNavigate } from "react-router-dom";

// Scrolls to a section of the landing page.
// If we are on another page, it goes home first.
export default function useGoToSection() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return function goToSection(id) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scroll = () =>
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });

    if (pathname === "/") {
      scroll();
    } else {
      navigate("/");
      setTimeout(scroll, 150);
    }
  };
}
