"use client";

import Link from "next/link";
import { useState } from "react";

function ModernNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: "#home", label: "Home" },
    { path: "#projects", label: "Projects" },
    { path: "#skills", label: "Skills" },
    { path: "#about", label: "About" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-ink/10 bg-cream/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-3.5">
        <div className="flex items-center justify-between">
          <Link href="#home" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-ink text-cream flex items-center justify-center font-bold text-sm">
              DT
            </div>
            <span className="text-ink font-medium text-[15px] hidden sm:block">
              Daniel Tadesse
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="px-3.5 py-2 rounded-lg text-sm text-ink/75 hover:text-ink hover:bg-ink/5 transition-colors duration-150"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <Link
            href="#contact"
            className="hidden md:inline-flex px-4 py-2 text-sm font-medium text-ink bg-ink/5 hover:bg-ink/10 border border-ink/15 rounded-lg transition-colors duration-150"
          >
            Contact
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-ink p-2 rounded-lg hover:bg-ink/5"
            aria-label="Toggle menu"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <div
                className={`w-full h-0.5 bg-ink transition-all duration-200 ${
                  isMenuOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <div
                className={`w-full h-0.5 bg-ink transition-all duration-200 ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <div
                className={`w-full h-0.5 bg-ink transition-all duration-200 ${
                  isMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </div>
          </button>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-200 ${
            isMenuOpen ? "max-h-72 mt-3" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-1 pb-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm text-ink/85 hover:bg-ink/5 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm text-teal-700 hover:bg-ink/5"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default ModernNav;
