"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";

export default function MernStackDevelopmentPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: "ease-out-quad" });
  }, []);

  // १. प्रिमियम जावास्क्रिप्ट टूल स्टॅक
  const jsStacks = [
    "MongoDB Atlas",
    "Express.js",
    "React.js / Redux",
    "Node.js Runtime",
    "RESTful APIs"
  ];

  // २. मुख्य फीचर्स डेटा अरे
  const features = [
    { icon: "bi-filetype-js", title: "SPA Architecture", desc: "Dynamic Single Page Applications that update content instantly without tedious full-page browser reloads." },
    { icon: "bi-cpu", title: "Robust Node.js Backend", desc: "Highly efficient, event-driven asynchronous architectures built to process concurrent requests seamlessly." },
    { icon: "bi-database", title: "Scalable NoSQL Database", desc: "MongoDB setups featuring flexible data schemas and optimized aggregations for fast object storage." },
    { icon: "bi-shield-lock", title: "Secure JWT Authentication", desc: "Robust Json Web Token authentication architectures and role-based route protections to defend data pipelines." },
    { icon: "bi-cloud-arrow-up", title: "RESTful API Routing", desc: "Highly optimized endpoints with clean CRUD operations to ensure fluent data transitions between clients and servers." },
    { icon: "bi-speedometer2", title: "Optimized Page Speed", desc: "Calculated asset compilation and server-side logic adjustments to achieve lightning fast loading speeds." },
    { icon: "bi-phone", title: "Responsive Layout Design", desc: "Fluid UI components scaling smoothly across mobile viewports, high-resolution screens, and tablets." },
    { icon: "bi-server", title: "Cloud Deployment Ready", desc: "Clean environment configuration systems built for fluid live deployments on AWS, Heroku, or VPS hosting setups." }
  ];

  // ३. मॅनेज्ड वेब ॲप्लिकेशन व्हर्टिकल्स
  const verticals = [
    { icon: "bi-heart-pulse", title: "Healthcare Management", desc: "Real-time scheduling portals, medical record databases, and multi-tenant billing dashboards." },
    { icon: "bi-briefcase", title: "Corporate B2B Portals", desc: "Custom CRM systems, inventory logging portals, and comprehensive analytics tracking workflows." },
    { icon: "bi-egg-fried", title: "On-Demand Food Tech", desc: "Live cart updates, vendor management panels, and asynchronous transaction processing systems." },
    { icon: "bi-house", title: "Real Estate Platforms", desc: "Fast location-based listing filters, dynamic property updates, and real-time query modules." },
    { icon: "bi-bricks", title: "Industrial ERP Systems", desc: "Production ledger databases, supply logistics tracking, and role-based factory management arrays." },
    { icon: "bi-mortarboard", title: "E-Learning Frameworks", desc: "Interactive video streaming architectures, dynamic quiz setups, and progress tracking cards." },
    { icon: "bi-activity", title: "Fitness Analytics Hubs", desc: "Dynamic calorie tracker logs, routine schedulers, and rich graphical data visualization setups." },
    { icon: "bi-bag-shopping", title: "Next-Gen E-Commerce", desc: "High-speed catalog queries, payment flow modules, secure cart controls, and session trackers." }
  ];

  return (
    <main style={{ background: "var(--navy)", color: "var(--white)" }}>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== WEB BANNER ===== */}
      <section className="web-banner">
        <div className="container banner-content">
          <span className="section-tag section-label" style={{ display: "inline-block", background: "rgba(214,175,55,0.1)", border: "1px solid var(--border)", padding: "0.4rem 1rem", borderRadius: "50px", fontSize: "0.85rem", marginBottom: "1rem" }}>
            Full-Stack Engineering
          </span>
          <h1>Professional MERN Stack Development Services in Pune & Nashik</h1>
          <p className="mt-3 text-muted-light">High-Performance React.js Frontends, Scalable Node.js APIs & Secure MongoDB Databases — Built to Rank, Convert & Grow</p>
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
                alt="MERN Stack Development Services" 
                width={500} 
                height={350}
                style={{ objectFit: "cover", borderRadius: "16px" }}
              />
              <div className="card-glass p-4 mt-4 data-flex d-flex align-items-start gap-3 w-100" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                <div className="feature-icon flex-shrink-0" style={{ fontSize: "2rem", color: "var(--gold)" }}>
                  <i className="bi bi-react"></i>
                </div>
                <div>
                  <h5 className="fw-bold text-light mb-1">Our Full-Stack Engineering Standards</h5>
                  <p className="text-muted-light mb-0" style={{ fontSize: "13px", lineHeight: "1.6" }}>
                    A premium web application demands modern architecture. We design robust Single Page Applications (SPAs) using clean component architecture and highly scalable RESTful API ecosystems. Our development focus is heavily runtime-centric: we engineer non-blocking asynchronous architectures, optimize database query indexing, and configure secure server environments to deliver flawless performance and high speed.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-7" data-aos="fade-left">
              <span className="section-tag section-label">About MERN Stack Development</span>
              <h2 className="section-title mt-3">We Don't Just Build Basic Frameworks; We Engineer Fast, Scalable Web Applications</h2>
              <p className="text-muted-light mt-3" style={{ maxWidth: "600px" }}>
                Are you searching for an expert MERN Stack developer or a full-stack JavaScript engineer in Pune or Nashik? In modern business ecosystems, application speed and seamless data rendering determine user retention. A custom-built MERN application provides your enterprise with dynamic UI responsiveness, smooth asynchronous data processing, and highly scalable cloud architectures that grow with your user traffic without structural bottlenecks.
              </p>
              <p className="text-muted-light mt-3" style={{ maxWidth: "600px" }}>
                We specialize in tailored full-stack development using MongoDB, Express.js, React.js, and Node.js. By applying structured JWT authentications, optimized loading states, and mobile-first responsive wireframes, we ensure your business management portals and high-performance web systems rank high and perform flawlessly for local Pune, Nashik, and global users.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREMIUM JAVASCRIPT STACKS ===== */}
      <section className="tech-stack py-5 bg-dark-variant" style={{ background: "rgba(6,14,28,0.3)" }}>
        <div className="container text-center" data-aos="fade-up">
          <span className="section-tag section-label">Next-Gen Tools</span>
          <h2 className="section-title mt-3">Premium JavaScript Stacks We Use</h2>
          <p className="text-muted-light mt-2 mb-5" style={{ maxWidth: "600px", margin: "auto" }}>We leverage high-performance backend systems and dynamic client frameworks to compile fast, database-driven systems.</p>
          
          <div className="row g-4 justify-content-center">
            {jsStacks.map((stack, i) => (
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
            <h2 className="section-title ss">Key Features Included in Our MERN Applications</h2>
            <p className="text-muted-light seo mt-3 mb-5" style={{ maxWidth: "700px", margin: "auto" }}>Every web application we compile for Pune and Nashik enterprises guarantees high performance — centering on dynamic layouts, fast routing, and modern API security protocols.</p>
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
            <h2 className="section-title">Our MERN Stack Development Process</h2>
            <p className="text-muted-light mt-3 mb-5" style={{ maxWidth: "650px", margin: "auto" }}>We adhere to a thorough architectural blueprint and agile iteration routine to safeguard system scalability and deployment timelines.</p>
          </div>
          <div className="timeline-container d-flex flex-wrap justify-content-between text-center gap-4">
            {[
              "DB Schema Layout",
              "API Architecture",
              "React UI Design",
              "State Integration",
              "Endpoint Testing",
              "Cloud Launch"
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
            <h2 className="section-title ss">Managed Web Application Verticals</h2>
            <p className="text-muted-light seo mt-3" style={{ maxWidth: "650px", margin: "auto" }}>We deploy structured full-stack MERN applications for distinct professional operations across Pune, Nashik, and neighboring setups.</p>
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