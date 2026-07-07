"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";

export default function WebsiteDevelopmentPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: "ease-out-quad" });
  }, []);

  // १. Key Features चा डेटा अरे
  const features = [
    { icon: "bi-phone", title: "Responsive Design", desc: "Fully optimized for mobile, tablet, and desktop screens — ideal for Pune & Nashik customers browsing on the go." },
    { icon: "bi-graph-up-arrow", title: "SEO Friendly Structure", desc: "Clean code, proper heading tags, and local keyword optimization to rank higher on Google in Pune & Nashik." },
    { icon: "bi-speedometer2", title: "Fast Loading Speed", desc: "Optimized performance to reduce load time and improve user retention for local visitors." },
    { icon: "bi-whatsapp", title: "WhatsApp Integration", desc: "Instant WhatsApp chat button to connect with Pune & Nashik customers directly and instantly." },
    { icon: "bi-map", title: "Google Maps Integration", desc: "Help local Pune & Nashik customers find your business location easily with embedded Google Maps." },
    { icon: "bi-envelope-open", title: "Contact Forms", desc: "Smart lead capture forms to collect inquiries from Pune & Nashik customers directly from your website." },
    { icon: "bi-shield-check", title: "SSL Security", desc: "HTTPS-secured websites to protect your data and build trust with local visitors." },
    { icon: "bi-share", title: "Social Media Integration", desc: "Seamlessly connect your website with Instagram, Facebook, LinkedIn and grow your Pune & Nashik audience." }
  ];

  // २. Industries / Types of Websites चा डेटा अरे
  const industries = [
    { icon: "bi-heart-pulse", title: "Doctor Website", desc: "Appointment booking & patient-friendly websites for doctors in Pune & Nashik." },
    { icon: "bi-hospital", title: "Hospital Website", desc: "Departments, specialist listings & online appointment systems for hospitals in Pune & Nashik." },
    { icon: "bi-egg-fried", title: "Restaurant Website", desc: "Online menu, table reservations & food ordering for restaurants across Pune & Nashik." },
    { icon: "bi-house", title: "Real Estate Website", desc: "Property listings & inquiry forms for real estate agents & builders in Pune & Nashik." },
    { icon: "bi-bricks", title: "Construction Website", desc: "Project portfolios & service pages for construction companies in Pune & Nashik." },
    { icon: "bi-mortarboard", title: "School Website", desc: "Admissions, notices & parent portal for schools and educational institutes in Pune & Nashik." },
    { icon: "bi-activity", title: "Gym Website", desc: "Membership plans & class schedules for gyms and fitness centers in Pune & Nashik." },
    { icon: "bi-palette", title: "Portfolio Website", desc: "Showcase your work & skills with a stunning personal portfolio — perfect for Pune & Nashik freelancers." }
  ];

  return (
    <main style={{ background: "var(--navy)", color: "var(--white)" }}>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== WEB BANNER ===== */}
      <section className="web-banner d-flex align-items-center">
        <div className="container text-center py-5">
          <div className="row justify-content-center">
            <div className="col-lg-10 banner-content" data-aos="fade-up">
              <span className="section-tag section-label" style={{ display: "inline-block", background: "rgba(214,175,55,0.1)", border: "1px solid var(--border)", padding: "0.4rem 1rem", borderRadius: "50px", fontSize: "0.85rem", marginBottom: "1rem" }}>
                Our Services
              </span>
              <h1 className="display-4 fw-bold text-white mb-3" style={{ fontSize: "2.8rem" }}>
                Professional Website Development Services in Pune & Nashik
              </h1>
              <p className="lead text-white-50 fs-6 fs-md-5 px-md-5" style={{ color: "rgba(255,255,255,0.6) !important" }}>
                Modern, Responsive & SEO-Friendly Websites for Businesses in Pune, Nashik & Nearby Areas — Built to Rank, Convert & Grow
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ABOUT WEBSITE DEVELOPMENT ===== */}
      <section className="service-hero theme-light py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5" data-aos="fade-right">
              <Image 
                src="/assets/images/website-development.webp" 
                className="img-fluid rounded-4 card-glass" 
                alt="Professional Website Development Services" 
                width={500} 
                height={400}
                style={{ objectFit: "cover", borderRadius: "16px" }}
              />
            </div>

            <div className="col-lg-7" data-aos="fade-left">
              <span className="section-tag section-label">About Website Development</span>
              <h2 className="section-title mt-3">Build A Strong Online Presence for Your Pune & Nashik Business</h2>
              <p className="text-muted-light mt-3" style={{ maxWidth: "600px" }}>
                Are you looking for a professional website development company in Pune or Nashik? A well-designed website is more than just an online presence — it is the foundation of your digital identity. It represents your brand, builds customer trust, and helps convert visitors into paying customers. In today's highly competitive digital market in Pune and Nashik, having a fast, secure, and search engine optimized website is essential for attracting local customers, generating quality leads, and staying ahead of your competitors.
              </p>
              <p className="text-muted-light mt-3" style={{ maxWidth: "600px" }}>
                We are a trusted website development agency serving businesses across Pune, Nashik, Pimpri-Chinchwad, Hadapsar, Baner, Wakad, Nashik Road, Dwarka, and nearby areas. We specialize in creating responsive, SEO-friendly, and high-performance websites designed to help local businesses grow online. Our websites are built using modern technologies, mobile-first layouts, optimized loading speeds, and clean code structures — helping your business rank higher on Google for Pune and Nashik based searches.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== VALUE PROPOSITION (FEATURES) ===== */}
      <section className="why py-5" style={{ background: "rgba(6,14,28,0.3)" }}>
        <div className="container">
          <div className="text-center" data-aos="fade-up">
            <span className="section-tag section-label ss">Value Proposition</span>
            <h2 className="section-title ss">Key Features Included in Every Website We Build</h2>
            <p className="text-muted-light seo mt-3 mb-5" style={{ maxWidth: "700px", margin: "auto" }}>
              Every website we develop for Pune and Nashik businesses comes packed with essential features to ensure your business performs at its best online — from speed and security to seamless user experience.
            </p>
          </div>

          <div className="row g-4">
            {features.map((feat, idx) => (
              <div key={idx} className="col-lg-3 col-md-4 col-6" data-aos="fade-up" data-aos-delay={(idx + 1) * 50}>
                <div className="feature-box p-4 card-glass text-center h-100" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "12px" }}>
                  <div className="feature-icon mb-3" style={{ fontSize: "1.8rem", color: "var(--gold)" }}>
                    <i className={`bi ${feat.icon}`}></i>
                  </div>
                  <h5 className="fw-bold" style={{ fontSize: "1rem" }}>{feat.title}</h5>
                  <p className="text-muted-light seo mb-0" style={{ fontSize: "13px" }}>{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DEVELOPMENT PROCESS TIMELINE ===== */}
      <section className="service-hero py-5">
        <div className="container">
          <div className="text-center" data-aos="fade-up">
            <span className="section-tag section-label">Workflow</span>
            <h2 className="section-title">Our Website Development Process in Pune & Nashik</h2>
            <p className="text-muted-light mt-3 mb-5" style={{ maxWidth: "650px", margin: "auto" }}>
              We follow a structured, transparent, and results-driven development process to ensure your Pune or Nashik business website is delivered on time, within budget, and exceeds expectations.
            </p>
          </div>
          <div className="timeline-container d-flex flex-wrap justify-content-between text-center gap-4">
            {[
              "Requirement Analysis",
              "Planning & Wireframe",
              "UI Design",
              "Development",
              "Testing",
              "Deployment"
            ].map((step, idx) => (
              <div key={idx} className="timeline-step flex-fill" data-aos="fade-up" data-aos-delay={(idx + 1) * 80}>
                <div className="step-number fw-bold gold" style={{ fontSize: "2rem" }}>0{idx + 1}</div>
                <h6 className="fw-600">{step}</h6>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INDUSTRIES COVERED ===== */}
      <section id="process" className="py-5" style={{ background: "rgba(6,14,28,0.5)" }}>
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label ss">Industries Covered</span>
            <h2 className="section-title ss">Types Of Websites We Build for Pune & Nashik Businesses</h2>
            <p className="text-muted-light seo mt-3" style={{ maxWidth: "650px", margin: "auto" }}>
              We have expertise in designing and developing professional websites for businesses across Pune, Nashik, and nearby cities — each tailored to meet specific local business goals and target audiences.
            </p>
          </div>

          <div className="row g-4">
            {industries.map((ind, idx) => (
              <div key={idx} className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay={idx * 50}>
                <div className="process-step card-glass p-4 text-center h-100" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "12px" }}>
                  <div className="feature-icon mb-3" style={{ fontSize: "1.8rem", color: "var(--gold)" }}>
                    <i className={`bi ${ind.icon}`}></i>
                  </div>
                  <h6 className="fw-bold ss">{ind.title}</h6>
                  <p style={{ fontSize: "13px" }} className="text-muted-light mb-0">{ind.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMMON FOOTER ===== */}
      <Footer />
    </main>
  );
}