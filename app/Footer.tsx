"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <div className="row g-5">
          {/* About */}
          <div className="col-lg-4" data-aos="fade-up">
            <div className="footer-logo">Project<span>Bazzar</span></div>
            <p className="footer-desc">
              ProjectBazzar is a digital solutions agency specializing in website development, MERN stack applications, Android apps and digital marketing services.
            </p>
            <div className="d-flex gap-2 mt-4">
              <Link href="#" className="social-btn"><i className="bi bi-whatsapp"></i></Link>
              <Link href="#" className="social-btn"><i className="bi bi-instagram"></i></Link>
              <Link href="#" className="social-btn"><i className="bi bi-linkedin"></i></Link>
              <Link href="#" className="social-btn"><i className="bi bi-facebook"></i></Link>
            </div>
          </div>

          {/* Services */}
          <div className="col-6 col-lg-2" data-aos="fade-up" data-aos-delay="100">
            <p className="footer-heading">Services</p>
            <ul className="footer-links">
              <li><Link href="/website-development">Website Development</Link></li>
              <li><Link href="/wordpress-development">WordPress Development</Link></li>
              <li><Link href="/mern-stack-development">MERN Stack Development</Link></li>
              <li><Link href="/android-app-development">Android App Development</Link></li>
              <li><Link href="/seo-digital-marketing">SEO Services</Link></li>
              <li><Link href="/website-maintenance">Website Maintenance</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
       {/* 🎯 Quick Links चा हा नवीन आणि सुधारित विभाग तुमच्या Footer.tsx मध्ये अपडेट करा */}
<div className="col-6 col-lg-2" data-aos="fade-up" data-aos-delay="150">
  <p className="footer-heading">Quick Links</p>
  <ul className="footer-links">
    <li><Link href="/">Home</Link></li>
    <li><Link href="/about-us">About Us</Link></li>
    
    <li><Link href="/portfolio">Portfolio</Link></li> {/* 🎯 स्वतंत्र पेजची लिंक दिली */}
    <li><Link href="/faq">FAQ</Link></li> {/* 🎯 स्वतंत्र पेजची लिंक दिली */}
    <li><Link href="/contact-us">Contact</Link></li> {/* 🎯 स्वतंत्र पेजची लिंक दिली */}
  </ul>
</div>

          {/* Support */}
          <div className="col-6 col-lg-2" data-aos="fade-up" data-aos-delay="200">
            <p className="footer-heading">Support</p>
            <ul className="footer-links">
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Terms & Conditions</Link></li>
              <li><Link href="#">Refund Policy</Link></li>
              <li><Link href="#">Contact Support</Link></li>
              <li><Link href="#">WhatsApp Support</Link></li>
            </ul>
          </div>

          {/* Get Started */}
          <div className="col-6 col-lg-2" data-aos="fade-up" data-aos-delay="250">
            <p className="footer-heading">Get Started</p>
            <ul className="footer-links">
              <li><Link href="/#contact">Request Quote</Link></li>
              <li><Link href="/#contact">Book Consultation</Link></li>
              <li><Link href="/#projects">View Projects</Link></li>
              <li><Link href="/#services">Explore Services</Link></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom d-flex flex-wrap justify-content-between align-items-center gap-2">
          <p>© 2026 ProjectBazzar. All Rights Reserved.</p>
          <p>Designed & Developed by <span className="gold">ProjectBazzar</span></p>
        </div>
      </div>
    </footer>
  );
}