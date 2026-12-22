import { useEffect } from "react";
import { HashRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Landing from "./pages/Landing.jsx";
import CipherPage from "./pages/CipherPage.jsx";
import About from "./pages/About.jsx";
import CustomCursor from "./components/CustomCursor.jsx";

// When we open a new page, start from the top.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// HashRouter keeps routes after a "#", which works on GitHub Pages without extra setup.
export default function App() {
  return (
    <HashRouter>
      <CustomCursor />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/cipher/:id" element={<CipherPage />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
