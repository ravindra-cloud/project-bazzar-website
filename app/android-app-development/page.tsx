"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AndroidAppDevelopmentPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: "ease-out-quad" });
  }, []);

  // १. प्रिमियम मोबाईल टूल स्टॅक
  const mobileStacks = [
    "Kotlin / Java",
    "Android Studio",
    "Retrofit / REST APIs",
    "Firebase / SQLite",
    "Jetpack Compose"
  ];

  // २. मुख्य फीचर्स डेटा अरे
  const features = [
    { icon: "bi-phone", title: "Material UI/UX Design", desc: "Bespoke visual layouts built completely around Google's highly responsive dynamic guidelines." },
    { icon: "bi-lightning-charge", title: "Lag-Free Performance", desc: "Optimized rendering models and background worker controls to prevent strict battery or CPU drains." },
    { icon: "bi-bell", title: "Smart Push Notifications", desc: "Instant Firebase cloud messaging integration to keep your app users hooked with custom alerts." },
    { icon: "bi-shield-network", title: "Secure API Integration", desc: "Clean token architectures and encrypted request channels to exchange database payloads safely." },
    { icon: "bi-database", title: "Offline Support", desc: "Smart SQLite or Room caching logic allowing users to browse core elements without internet connectivity." },
    { icon: "bi-fingerprint", title: "Biometric Security", desc: "Integrating prompt fingerprint and face authentication filters to secure sensitive user profiles." },
    { icon: "bi-shop", title: "Play Store Publishing", desc: "End-to-end management from bundle generation up to final approval and optimization on the App Store." },
    { icon: "bi-pie-chart", title: "Crash Analytics Tracking", desc: "Real-time diagnostic report setups via Crashlytics to intercept and patch live app runtime bugs instantly." }
  ];

  // ३. मॅनेज्ड अँड्रॉइड ॲप्लिकेशन व्हर्टिकल्स
  const verticals = [
    { icon: "bi-heart-pulse", title: "Healthcare & Clinics", desc: "Doctor appointment slots, prescription access, and medical record synchronization." },
    { icon: "bi-briefcase", title: "Enterprise Operations", desc: "Custom fields, CRM synchronization, and direct task reporting models for corporate teams." },
    { icon: "bi-egg-fried", title: "Food Tech & Delivery", desc: "Interactive menu boards, cart flows, checkout options, and live location map setups." },
    { icon: "bi-house", title: "Real Estate Systems", desc: "Map-view listings, advanced image filters, and active callback chat pipelines." },
    { icon: "bi-truck", title: "Logistics & Supply", desc: "Inventory tracking models, delivery log captures, and background sync engines." },
    { icon: "bi-mortarboard", title: "E-Learning Systems", desc: "Video layouts, quiz architectures, and smooth tracking dashboards for learners." },
    { icon: "bi-activity", title: "Fitness Tracker Apps", desc: "Routine layouts, custom workout timers, and detailed progress charts for fitness hubs." },
    { icon: "bi-bag-shopping", title: "M-Commerce Outlets", desc: "Native payment gateways, lightning fast item list grids, and prompt checkout steps." }
  ];

  return (
    <main style={{ background: "var(--navy)", color: "var(--white)" }}>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== WEB BANNER ===== */}
      <section className="web-banner">
        <div className="container banner-content">
          <span className="section-tag section-label" style={{ display: "inline-block", background: "rgba(214,175,55,0.1)", border: "1px solid var(--border)", padding: "0.4rem 1rem", borderRadius: "50px", fontSize: "0.85rem", marginBottom: "1rem" }}>
            Mobile Engineering
          </span>
          <h1>Professional Android App Development Services in Pune & Nashik</h1>
          <p className="mt-3 text-muted-light">Custom Kotlin, Native UI/UX Designs & High-Performance Play Store Apps — Built to Engage, Scale & Grow Your Business</p>
        </div>
      </section>

      {/* ===== HERO INFO SECTION ===== */}
      <section className="service-hero theme-light py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-5" data-aos="fade-right">
              <Image 
                src="/assets/images/digital-marketing-seo.webp" 
                className="img-fluid rounded-4 card-glass w-100" 
                alt="Android App Development Services" 
                width={500} 
                height={350}
                style={{ objectFit: "cover", borderRadius: "16px" }}
              />
              <div className="card-glass p-4 mt-4 d-flex align-items-start gap-3 w-100" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                <div className="feature-icon flex-shrink-0" style={{ fontSize: "2rem", color: "var(--gold)" }}>
                  <i className="bi bi-android2"></i>
                </div>
                <div>
                  <h5 className="fw-bold text-light mb-1">Our Mobile Engineering Standards</h5>
                  <p className="text-muted-light mb-0" style={{ fontSize: "13px", lineHeight: "1.6" }}>
                    A stellar mobile application goes beyond responsive scaling. We design completely native Android ecosystems utilizing fluid UI layouts and strict background thread management. Our development focus is highly speed-centric: we optimize memory allocation, architect robust API routing, and build lightweight bundles ensuring fast deployment and rock-solid crash protection.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-7" data-aos="fade-left">
              <span className="section-tag section-label">About Android App Development</span>
              <h2 className="section-title mt-3">We Don't Just Code Layouts; We Engineer Fluid Mobile Solutions That Retain Users</h2>
              <p className="text-muted-light mt-3" style={{ maxWidth: "600px" }}>
                Are you searching for an expert Android app developer or a custom mobile application partner in Pune or Nashik? In modern ecosystems, your application functions as the central point of user retention. A properly built Android app gives your enterprise offline capabilities, handles real-time push notifications effortlessly, and lets you access deep hardware features seamlessly as your traffic scales without lagging.
              </p>
              <p className="text-muted-light mt-3" style={{ maxWidth: "600px" }}>
                We specialize in custom Android development, high-performance API integrations, and intuitive native designs. By deploying material design blueprints, secure data localizations, and optimized background synchronization engines, we push your Play Store deployments to rank high and perform flawlessly for local Pune, Nashik, and global user demographics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREMIUM MOBILE STACKS ===== */}
      <section className="tech-stack py-5 bg-dark-variant" style={{ background: "rgba(6,14,28,0.3)" }}>
        <div className="container text-center" data-aos="fade-up">
          <span className="section-tag section-label">Next-Gen Tools</span>
          <h2 className="section-title mt-3">Premium Mobile Stack We Use</h2>
          <p className="text-muted-light mt-2 mb-5" style={{ maxWidth: "600px", margin: "auto" }}>We leverage modern SDKs, robust structural logic, and clean architectures to deliver fast, bug-free Android platforms.</p>
          
          <div className="row g-4 justify-content-center">
            {mobileStacks.map((stack, i) => (
              <div key={i} className="col-lg-2 col-md-3 col-6">
                <div className="card-glass p-3" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "10px" }}>
                  <h6 className="mb-0 fw-bold" style={{ fontSize: "13px" }}>{stack}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VALUE PROPOSITION (FEATURES) ===== */}
      <section className="why py-5">
        <div className="container">
          <div className="text-center" data-aos="fade-up">
            <span className="section-tag section-label ss">Value Proposition</span>
            <h2 className="section-title ss">Key Features Included in Our Android Services</h2>
            <p className="text-muted-light seo mt-3 mb-5" style={{ maxWidth: "700px", margin: "auto" }}>Every application we compile for Pune and Nashik businesses delivers absolute performance — centering on smoothness, robust background operations, and modern UX guidelines.</p>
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

      {/* ===== WORKFLOW PROCESS ===== */}
      <section className="service-hero py-5" style={{ background: "rgba(6,14,28,0.3)" }}>
        <div className="container">
          <div className="text-center" data-aos="fade-up">
            <span className="section-tag section-label">Workflow</span>
            <h2 className="section-title">Our Android App Development Process</h2>
            <p className="text-muted-light mt-3 mb-5" style={{ maxWidth: "650px", margin: "auto" }}>We stick to a structured, agile mobile layout to guarantee fluid prototyping and prompt deployment routines for your applications.</p>
          </div>
          <div className="timeline-container d-flex flex-wrap justify-content-between text-center gap-4">
            {[
              "Architecture Layout",
              "UI/UX Prototyping",
              "Native Coding",
              "API Integration",
              "Device Testing",
              "Play Store Launch"
            ].map((step, idx) => (
              <div key={idx} className="timeline-step flex-fill" data-aos="fade-up" data-aos-delay={(idx + 1) * 80}>
                <div className="step-number fw-bold gold" style={{ fontSize: "2rem" }}>0{idx + 1}</div>
                <h6 className="fw-600">{step}</h6>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VERTICALS / INDUSTRIES COVERED ===== */}
      <section id="process" className="py-5" style={{ background: "rgba(6,14,28,0.5)" }}>
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label ss">Industries Covered</span>
            <h2 className="section-title ss">Tailored Android Applications Across Verticals</h2>
            <p className="text-muted-light seo mt-3" style={{ maxWidth: "650px", margin: "auto" }}>We compile custom Android architectures for diverse professional setups across Pune, Nashik, and neighboring zones.</p>
          </div>

          <div className="row g-4">
            {verticals.map((vert, idx) => (
              <div key={idx} className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay={idx * 50}>
                <div className="process-step card-glass p-4 text-center h-100" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "12px" }}>
                  <div className="feature-icon mb-3" style={{ fontSize: "1.8rem", color: "var(--gold)" }}>
                    <i className={`bi ${vert.icon}`}></i>
                  </div>
                  <h6 className="fw-bold ss">{vert.title}</h6>
                  <p style={{ fontSize: "13px" }} className="text-muted-light mb-0">{vert.desc}</p>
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