"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";


export default function Navbar() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <nav id="navbar" className="navbar navbar-expand-lg fixed-top">
      <div className="container">
        {/* लोगो */}
        <Link className="navbar-brand d-flex align-items-center" href="/" onClick={() => setIsNavOpen(false)}>
          <Image 
            src="/assets/images/logoss.png" 
            alt="Project Bazzar Logo" 
            width={180} 
            height={70} 
            className="navbar-logo"
            priority 
          />
        </Link>

        {/* मोबाईल टॉगलर बटण */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsNavOpen(!isNavOpen)}
          aria-expanded={isNavOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* मेन्यू लिंक्स */}
        <div className={`collapse navbar-collapse ${isNavOpen ? "show" : ""}`} id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1 py-3 py-lg-0">
            <li className="nav-item">
              <Link className="nav-link" href="/" onClick={() => setIsNavOpen(false)}>Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/about-us" onClick={() => setIsNavOpen(false)}>About</Link>
            </li>
            
            {/* सर्विसेस ड्रॉपडाउन (ॲरो काढलेला) */}
            <li className={`nav-item dropdown ${isDropdownOpen ? "show" : ""}`}>
              <a 
                className="nav-link" 
                href="#"
                role="button"
                onClick={(e) => {
                  e.preventDefault();
                  setIsDropdownOpen(!isDropdownOpen);
                }}
              >
                Services
              </a>
           <ul className={`dropdown-menu card-glass fade-up ${isDropdownOpen ? "show" : ""}`}>
  <li>
    <Link className="dropdown-item" href="/website-development" onClick={() => { setIsNavOpen(false); setIsDropdownOpen(false); }}>
      Website Development
    </Link>
  </li>
  <li>
    <Link className="dropdown-item" href="/mern-stack-development" onClick={() => { setIsNavOpen(false); setIsDropdownOpen(false); }}>
      MERN Stack Development
    </Link>
  </li>
  <li>
    <Link className="dropdown-item" href="/android-app-development" onClick={() => { setIsNavOpen(false); setIsDropdownOpen(false); }}>
      Android App Development
    </Link>
  </li>
  <li>
    <Link className="dropdown-item" href="/wordpress-development" onClick={() => { setIsNavOpen(false); setIsDropdownOpen(false); }}>
      WordPress Development
    </Link>
  </li>
  <li>
    {/* 🎯 SEO & Digital Marketing चं स्वतंत्र पेज अजून बनवायचं बाकी आहे, तोपर्यंत याला /#services वर ठेवलंय */}
    <Link className="dropdown-item" href="/#services" onClick={() => { setIsNavOpen(false); setIsDropdownOpen(false); }}>
      SEO & Digital Marketing
    </Link>
  </li>
  <li>
    <Link className="dropdown-item" href="/website-maintenance" onClick={() => { setIsNavOpen(false); setIsDropdownOpen(false); }}>
      Website Maintenance
    </Link>
  </li>
</ul>
            </li>

            <li className="nav-item">
              <Link className="nav-link" href="/portfolio" onClick={() => setIsNavOpen(false)}>Portfolio</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/faq" onClick={() => setIsNavOpen(false)}>Faq</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/contact-us" onClick={() => setIsNavOpen(false)}>Contact US</Link>
            </li>
            <li className="nav-item ms-lg-2">
              <Link className="btn btn-gold btn-sm" href="/contact-us" onClick={() => setIsNavOpen(false)}>Get Started</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}