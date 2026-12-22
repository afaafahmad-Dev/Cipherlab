import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { GITHUB_URL } from "../config.js";
import useGoToSection from "../lib/useGoToSection.js";

export default function Footer() {
  const goToSection = useGoToSection();
  const linkClass = "inline-flex min-h-[44px] items-center text-sm text-deep/70 hover:text-deep hover:underline";

  return (
    <footer className="mt-24 px-4 pb-8 md:px-8">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 border-t border-deep/15 pt-8 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <Logo className="h-7 w-7" />
            <span className="font-semibold">CipherLab</span>
          </div>
          <p className="mt-2 max-w-xl text-sm text-deep/65">
            © 2026 CIPHER LAB. All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6" aria-label="Footer">
          {GITHUB_URL && (
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className={linkClass}>
              GitHub
            </a>
          )}
          <button type="button" className={linkClass} onClick={() => goToSection("ciphers")}>
            Ciphers
          </button>
          <button type="button" className={linkClass} onClick={() => goToSection("team")}>
            Team
          </button>
          <Link to="/about" className={linkClass}>
            About
          </Link>
        </nav>
      </div>
    </footer>
  );
}
