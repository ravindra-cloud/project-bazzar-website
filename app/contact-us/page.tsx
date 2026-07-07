"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";

export default function ContactUsPage() {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: "ease-out-quad" });
  }, []);

  // फॉर्म सबमिट झाल्यावर टोस्ट नोटिफिकेशन दाखवण्यासाठीचे फंक्शन
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000); // ४ सेकंदानंतर मेसेज आपोआप गायब होईल
  };

  return (
    <main style={{ background: "var(--navy)", color: "var(--white)" }}>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== WEB BANNER ===== */}
      <section className="web-banner">
        <div className="container banner-content">
          <span className="section-tag section-label" style={{ display: "inline-block", background: "rgba(214,175,55,0.1)", border: "1px solid var(--border)", padding: "0.4rem 1rem", borderRadius: "50px", fontSize: "0.85rem", marginBottom: "1rem" }}>
            Get In Touch
          </span>
          <h1>Connect with Expert Developers in Pune & Nashik</h1>
          <p className="mt-3 text-muted-light">Let's build high-performance MERN apps, WordPress sites, and custom software engineered for your business growth.</p>
        </div>
      </section>

      {/* ===== CONTACT MAIN SECTION ===== */}
      <section id="contact" style={{ position: "relative", overflow: "hidden" }} className="py-5">
        <div 
          className="orb orb-gold" 
          style={{ width: "400px", height: "400px", top: "-100px", left: "-150px", position: "absolute", pointerEvents: "none" }}
        ></div>

        <div className="container position-relative z-1">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label ss"> Contact Us </span>
            <h2 className="section-title ss">Let's Discuss Your Next Project</h2>
            <p className="text-muted-light mt-3 mx-auto" style={{ maxWidth: "600px" }}>
              Have a project in mind? Get in touch with us today. We're here to help turn your ideas into powerful, search-optimized digital solutions.
            </p>
          </div>

          <div className="row g-4">
            {/* Left Side: Contact Information */}
            <div className="col-lg-5" data-aos="fade-right">
              <div className="contact-card h-100" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "16px", padding: "2rem" }}>
                <h5 className="fw-bold mb-4">Contact Information</h5>

                <div className="contact-info-item d-flex align-items-center gap-3 mb-4">
                  <div className="contact-info-icon fs-4 gold"><i className="bi bi-geo-alt"></i></div>
                  <div>
                    <h6 className="mb-0 fw-bold">Location</h6>
                    <p className="mb-0 text-muted-light">Yeola, Nashik, Maharashtra</p>
                  </div>
                </div>

                <div className="contact-info-item d-flex align-items-center gap-3 mb-4">
                  <div className="contact-info-icon fs-4 gold"><i className="bi bi-telephone"></i></div>
                  <div>
                    <h6 className="mb-0 fw-bold">Phone Number</h6>
                    <p className="mb-0 text-muted-light">+91 XXXXX XXXXX</p>
                  </div>
                </div>

                <div className="contact-info-item d-flex align-items-center gap-3 mb-4">
                  <div className="contact-info-icon fs-4 gold"><i className="bi bi-envelope"></i></div>
                  <div>
                    <h6 className="mb-0 fw-bold">Email Address</h6>
                    <p className="mb-0 text-muted-light">info@projectbazzar.in</p>
                  </div>
                </div>

                <div className="contact-info-item d-flex align-items-center gap-3 mb-4">
                  <div className="contact-info-icon fs-4 gold"><i className="bi bi-clock"></i></div>
                  <div>
                    <h6 className="mb-0 fw-bold">Working Hours</h6>
                    <p className="mb-0 text-muted-light">Monday - Saturday<br />9:00 AM - 7:00 PM</p>
                  </div>
                </div>

                {/* Social Buttons */}
                <div className="d-flex gap-2 mt-4">
                  <Link href="#" className="social-btn"><i className="bi bi-whatsapp"></i></Link>
                  <Link href="#" className="social-btn"><i className="bi bi-instagram"></i></Link>
                  <Link href="#" className="social-btn"><i className="bi bi-linkedin"></i></Link>
                  <Link href="#" className="social-btn"><i className="bi bi-facebook"></i></Link>
                </div>
              </div>
            </div>

            {/* Right Side: Contact Form */}
            <div className="col-lg-7" data-aos="fade-left">
              <div className="contact-card" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "16px", padding: "2rem" }}>
                <form onSubmit={handleFormSubmit} className="row g-3">
                  <div className="col-sm-6">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-control" placeholder="Enter your name" required />
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label">Email Address</label>
                    <input type="email" className="form-control" placeholder="Enter your email" required />
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label">Phone Number</label>
                    <input type="tel" className="form-control" placeholder="Enter your phone number" required />
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label">Service Needed</label>
                    <select className="form-select" defaultValue="Select a Service" required>
                      <option disabled>Select a Service</option>
                      <option>Website Development</option>
                      <option>MERN Stack Development</option>
                      <option>Android App Development</option>
                      <option>WordPress Development</option>
                      <option>SEO & Digital Marketing</option>
                      <option>Website Maintenance</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Budget Range</label>
                    <select className="form-select" defaultValue="Select Budget" required>
                      <option disabled>Select Budget</option>
                      <option>Under ₹5,000</option>
                      <option>₹5,000 - ₹15,000</option>
                      <option>₹15,000 - ₹30,000</option>
                      <option>₹30,000+</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label">Project Details</label>
                    <textarea className="form-control" rows={5} placeholder="Tell us about your project requirements..." required></textarea>
                  </div>

                  <div className="col-12">
                    <button type="submit" className="btn btn-gold w-100 py-3">
                      Send Inquiry <i className="bi bi-send ms-2"></i>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== COMMON FOOTER ===== */}
      <Footer />

      {/* ===== Toast Notification ===== */}
      <div
        id="toast"
        style={{
          position: "fixed",
          bottom: "40px",
          left: "50%",
          transform: showToast ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(20px)",
          background: "linear-gradient(135deg, #1e4d2b, #166534)",
          border: "1px solid rgba(74, 222, 128, 0.3)",
          color: "#fff",
          padding: "0.8rem 1.8rem",
          borderRadius: "50px",
          fontSize: "0.9rem",
          fontWeight: 600,
          opacity: showToast ? 1 : 0,
          transition: "all 0.4s",
          zIndex: 9999,
          pointerEvents: "none",
        }}
      >
        <i className="bi bi-check-circle-fill me-2 text-success"></i>Message sent! We'll reply within 2 hours.
      </div>
    </main>
  );
}