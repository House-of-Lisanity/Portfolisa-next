// src/components/Nav.tsx
"use client";

import { useState } from "react";
import Image from "next/image";

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <nav className="nav">
      <div className="nav-logo">
        <Image src="/gold_logo_nobg.png" alt="Logo" width={36} height={36} />
        <span className="nav-title">Lisa Jorgensen</span>
      </div>

      <div className="nav-toggle" onClick={toggleMenu} aria-label="Menu Toggle">
        ☰
      </div>

      {isOpen && (
        <ul className="nav-dropdown">
          <li>
            <a href="#home" onClick={toggleMenu}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={toggleMenu}>
              About
            </a>
          </li>
          <li>
            <a href="#projects" onClick={toggleMenu}>
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" onClick={toggleMenu}>
              Contact
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}

// /gold_logo_nobg.png
