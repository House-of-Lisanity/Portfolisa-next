// src/components/Nav.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // Optional: click outside to close
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="nav">
      <div className="nav-logo">
        <Image src="/gold_logo_nobg.png" alt="Logo" width={50} height={50} />
        <span className="nav-title">House of Lisanity</span>
      </div>

      <div className="nav-toggle-wrapper" ref={menuRef}>
        <div
          className="nav-toggle"
          aria-label="Menu Toggle"
          onClick={toggleMenu}
        >
          ☰
        </div>

        <ul className={`nav-dropdown ${isOpen ? "open" : ""}`}>
          <li>
            <a href="#home" onClick={closeMenu}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={closeMenu}>
              About
            </a>
          </li>
          <li>
            <a href="#projects" onClick={closeMenu}>
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
