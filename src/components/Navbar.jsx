import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import ciphers from "../data/ciphers.js";
import useGoToSection from "../lib/useGoToSection.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const inPlayground = pathname.startsWith("/cipher/");
  const onAbout = pathname === "/about";
  const goToSection = useGoToSection();

  function handleLink(id) {
    setOpen(false);
    goToSection(id);
  }

  const linkClass =
    "rounded-full px-4 py-2 text-sm font-medium text-deep/80 transition hover:bg-seafoam/50 hover:text-deep";

  return (
    <header className="sticky top-3 z-50 px-4 md:px-8">
      <nav
        className="mx-auto max-w-[1240px] rounded-[2rem] bg-surface/80 px-4 py-2.5 shadow-md shadow-shade/10 backdrop-blur-md md:rounded-full md:px-6"
        aria-label="Main"
      >
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5" aria-label="CipherLab home">
            <Logo />
            <span className="font-display text-lg tracking-wide">
              CIPHER<span className="text-sea">LAB</span>
            </span>
          </Link>

          {/* Links for bigger screens */}
          <div className="hidden items-center gap-1 md:flex">
            <button type="button" className={linkClass} onClick={() => handleLink("ciphers")}>
              Ciphers
            </button>
            <button type="button" className={linkClass} onClick={() => handleLink("team")}>
              Team
            </button>
            <Link
              to="/about"
              aria-current={onAbout ? "page" : undefined}
              className={`${linkClass} ${onAbout ? "bg-seafoam/60 text-deep" : ""}`}
            >
              About
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {inPlayground ? (
              <button
                type="button"
                disabled
                className="hidden min-h-[44px] items-center rounded-full bg-deep/15 px-5 text-sm font-semibold text-deep/45 sm:inline-flex"
              >
                Open Playground
              </button>
            ) : (
              <Link
                to={`/cipher/${ciphers[0].id}`}
                className="hidden min-h-[44px] items-center rounded-full bg-sea px-5 text-sm font-semibold text-white transition hover:bg-seaHover active:translate-y-px sm:inline-flex"
              >
                Open Playground
              </Link>
            )}

            {/* Menu button for phones */}
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-seafoam/50 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Dropdown for phones */}
        {open && (
          <div className="mt-2 flex flex-col gap-1 border-t border-deep/10 pt-2 md:hidden">
            <button type="button" className={`${linkClass} min-h-[44px] text-left`} onClick={() => handleLink("ciphers")}>
              Ciphers
            </button>
            <button type="button" className={`${linkClass} min-h-[44px] text-left`} onClick={() => handleLink("team")}>
              Team
            </button>
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              aria-current={onAbout ? "page" : undefined}
              className={`${linkClass} inline-flex min-h-[44px] items-center ${onAbout ? "bg-seafoam/60 text-deep" : ""}`}
            >
              About
            </Link>
            {inPlayground ? (
              <button
                type="button"
                disabled
                className="mt-1 inline-flex min-h-[44px] items-center justify-center rounded-full bg-deep/15 px-5 text-sm font-semibold text-deep/45"
              >
                Open Playground
              </button>
            ) : (
              <Link
                to={`/cipher/${ciphers[0].id}`}
                onClick={() => setOpen(false)}
                className="mt-1 inline-flex min-h-[44px] items-center justify-center rounded-full bg-sea px-5 text-sm font-semibold text-white"
              >
                Open Playground
              </Link>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
