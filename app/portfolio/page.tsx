"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";

// प्रोजेक्ट्सचा डेटा ऑब्जेक्ट
const projectsData = [
  {
    id: 1,
    category: "wp seo-proj",
    img: "/assets/images/portfolio/regrow-physio.webp",
    alt: "Regrow Physiotherapy Website",
    tagText: "WordPress / Healthcare",
    title: "Regrow Physiotherapy Clinic",
    desc: "Live deployed physiotherapy platform featured with automated scheduling tools and complete on-page speed optimization structures.",
    tech: "WordPress, Elementor, SEO"
  },
  {
    id: 2,
    category: "web-dev",
    img: "/assets/images/portfolio/aatreya-ayurveda.webp",
    alt: "Aatreya Ayurveda Website",
    tagText: "Web Development / Ayurveda",
    title: "Aatreya Ayurveda Practice",
    desc: "A clean, high-performance local business website built for Ayurvedic consulting services with custom banners and inquiry layouts.",
    tech: "HTML5, CSS3, Bootstrap"
  },
  {
    id: 3,
    category: "mern",
    img: "/assets/images/portfolio/atm-portal.webp",
    alt: "MERN ATM Portal",
    tagText: "MERN Stack / FinTech",
    title: "Advanced ATM Management Portal",
    desc: "A robust full-stack web application supporting dynamic session checks, role protections, and real-time ledger accounting logic.",
    tech: "MongoDB, React, Node.js"
  },
  {
    id: 4,
    category: "web-dev",
    img: "/assets/images/portfolio/sparsh-electronics.webp",
    alt: "Sparsh Electronics Web Portal",
    tagText: "Web Development / Manufacturing",
    title: "Sparsh Electronics",
    desc: "A futuristic landing page engineered for an electronics manufacturing house showcasing custom design aesthetics and quote captures.",
    tech: "Bootstrap 5, Glassmorphism"
  },
  {
    id: 5,
    category: "mern",
    img: "/assets/images/portfolio/career-discovery.webp",
    alt: "Career Discovery Platform",
    tagText: "MERN Stack / Phaser.js",
    title: "Kids Career Discovery System",
    desc: "An interactive assessment web application integrating Phaser mini-games and an analytical student progress logging dashboard.",
    tech: "React.js, Node, Phaser.js"
  },
  {
    id: 6,
    category: "web-dev seo-proj",
    img: "/assets/images/portfolio/doctor-website.webp",
    alt: "Doctor Website Project",
    tagText: "SEO / Healthcare",
    title: "Dr. Sanvedana Danej Platform",
    desc: "A responsive, search engine optimized clinic catalog featuring local map profiling and appointment booking funnels.",
    tech: "HTML, Bootstrap, SEO"
  }
];

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: "ease-out-quad" });
  }, []);

  // फिल्टर लॉजिकनुसार प्रोजेक्ट्स सॉर्ट करणे
  const filteredProjects = projectsData.filter((project) => {
    if (filter === "all") return true;
    return project.category.includes(filter);
  });

  return (
    <main style={{ background: "var(--navy)", color: "var(--white)" }}>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== WEB BANNER ===== */}
      <section className="web-banner">
        <div className="container banner-content">
          <span className="section-tag section-label" style={{ display: "inline-block", background: "rgba(214,175,55,0.1)", border: "1px solid var(--border)", padding: "0.4rem 1rem", borderRadius: "50px", fontSize: "0.85rem", marginBottom: "1rem" }}>
            Our Portfolio
          </span>
          <h1>Showcasing Next-Gen Digital Solutions Built to Perform</h1>
          <p className="mt-3 text-muted-light">Explore Our Recent Website Development, MERN Applications, and SEO Case Studies Across Pune & Nashik</p>
        </div>
      </section>

      {/* ===== PORTFOLIO GRID ===== */}
      <section className="services py-5 section-hero">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label">Our Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="text-muted-light mt-3" style={{ maxWidth: "650px", margin: "auto" }}>
              We engineer clean, pixel-perfect interfaces designed for exceptional speed, ranking, and business conversions.
            </p>
          </div>

          {/* Dynamic Filter Buttons */}
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5" data-aos="fade-up">
            <button className={`btn btn-gold btn-sm ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>All</button>
            <button className={`btn btn-gold btn-sm ${filter === "web-dev" ? "active" : ""}`} onClick={() => setFilter("web-dev")}>Website Development</button>
            <button className={`btn btn-gold btn-sm ${filter === "mern" ? "active" : ""}`} onClick={() => setFilter("mern")}>MERN Development</button>
            <button className={`btn btn-gold btn-sm ${filter === "wp" ? "active" : ""}`} onClick={() => setFilter("wp")}>WordPress</button>
            <button className={`btn btn-gold btn-sm ${filter === "seo-proj" ? "active" : ""}`} onClick={() => setFilter("seo-proj")}>SEO Projects</button>
          </div>

          {/* Project Cards Grid */}
          <div className="row g-4">
            {filteredProjects.map((project, idx) => (
              <div key={project.id} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={(idx + 1) * 50}>
                <div className="process-step card-glass h-100 d-flex flex-column justify-content-between p-3" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                  <div className="portfolio-img-wrapper mb-3 position-relative overflow-hidden rounded-4" style={{ height: "220px" }}>
                    <Image 
                      src={project.img} 
                      className="img-fluid rounded-4 transition-all w-100 h-100" 
                      alt={project.alt}
                      width={400}
                      height={220}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className="flex-grow-1">
                    <span className="gold fs-sm fw-600" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>{project.tagText}</span>
                    <h5 className="fw-bold text-light mt-1">{project.title}</h5>
                    <p style={{ fontSize: "14px", color: "rgba(255, 255, 255, .6)" }} className="mt-2">{project.desc}</p>
                  </div>
                  <div className="mt-3 d-flex flex-wrap gap-1 align-items-center justify-content-between" style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
                    <span className="badge bg-dark text-muted-light" style={{ fontSize: "11px", padding: "0.5rem 0.8rem" }}>{project.tech}</span>
                    <Link href="#" className="gold fw-600 d-inline-flex align-items-center" style={{ fontSize: "0.85rem" }}>
                      View Project <i className="bi bi-arrow-up-right ms-1" style={{ fontSize: "11px" }}></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CASE STUDY HIGHLIGHT ===== */}
      <section className="why bg-dark-variant py-5" style={{ background: "rgba(6,14,28,0.5)" }}>
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-tag section-label ss">Case Study Highlight</span>
            <h2 className="section-title ss">Recent Work Showcase</h2>
          </div>

          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <Image 
                src="/assets/images/image.png" 
                className="img-fluid rounded-4 card-glass w-100" 
                alt="ProjectBazzar Large Showcase"
                width={600}
                height={400}
                style={{ objectFit: "cover", borderRadius: "16px" }}
              />
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <span className="gold font-bold ss" style={{ fontSize: "14px", fontWeight: "600" }}>Featured Case Study</span>
              <h3 className="text-light mt-2 fw-bold ss" style={{ fontSize: "2rem" }}>Choose Career Spark</h3>
              <p className="text-muted-light seo mt-3">
                An international web infrastructure revamp deployed smoothly on WordPress. We structured custom user pathways, configured light layouts to resolve high bounce rates, and injected strict on-page local keyword target schema patterns.
              </p>
              <div className="mt-3 mb-4">
                <span className="fw-bold text-light d-block mb-2 ss">Technologies Used:</span>
                <div className="d-flex flex-wrap gap-2">
                  <span className="badge card-glass py-2 px-3 border-neon seo" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)" }}>WordPress</span>
                  <span className="badge card-glass py-2 px-3 border-neon seo" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)" }}>Core Web Vitals Tuning</span>
                  <span className="badge card-glass py-2 px-3 border-neon seo" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)" }}>RankMath Premium</span>
                </div>
              </div>
              <a href="https://careerspark-tau.vercel.app/login" target="_blank" rel="noopener noreferrer" className="btn btn-gold btn-lg px-4">
                Live Preview <i className="bi bi-box-arrow-up-right ms-2" style={{ fontSize: "14px" }}></i>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TECH STACK DOMAIN ===== */}
      <section className="tech-stack py-5 bg-dark-variant">
        <div className="container text-center" data-aos="fade-up">
          <span className="section-tag section-label">Tech Domain</span>
          <h2 className="section-title mt-3">Technologies We Leverage</h2>
          <p className="text-muted-light mt-2 mb-5" style={{ maxWidth: "600px", margin: "auto" }}>We deploy bleeding-edge technical stacks to guarantee modular scaling capabilities.</p>
          
          <div className="row g-3 justify-content-center">
            {["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "React.js", "Node.js", "MongoDB", "WordPress", "Java / Spring"].map((tech, i) => (
              <div key={i} className="col-lg-2 col-md-3 col-4">
                <div className="card-glass p-3" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "10px" }}>
                  <h6 className="mb-0 fw-bold" style={{ fontSize: "13px" }}>{tech}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CLIENT SUCCESS STORIES ===== */}
      <section className="why py-5">
        <div className="container">
          <div className="text-center" data-aos="fade-up">
            <span className="section-tag section-label ss">Testimonials</span>
            <h2 className="section-title ss">Client Success Stories</h2>
            <p className="text-muted-light seo mt-3 mb-5" style={{ maxWidth: "650px", margin: "auto" }}>See how we transformed operational outputs across various business channels.</p>
          </div>

          <div className="row g-4">
            {[
              { icon: "bi-heart-pulse", title: "Healthcare Sector transformation", desc: '"Our booking system automated completely with zero server lag configuration bugs."', result: "Increased Online Visibility" },
              { icon: "bi-mortarboard", title: "Education Portals setup", desc: '"The children discovery games load beautifully without memory bottleneck drops."', result: "Generated More Leads" },
              { icon: "bi-briefcase", title: "Business & Industrial ERP", desc: '"Landing visibility schemas directed consistent structural leads for our electronic firm."', result: "Improved User Experience" }
            ].map((testi, i) => (
              <div key={i} className="col-lg-4" data-aos="fade-up" data-aos-delay={(i + 1) * 100}>
                <div className="process-step card-glass p-4 h-100" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                  <div className="feature-icon mb-3" style={{ fontSize: "1.8rem", color: "var(--gold)" }}><i className={`bi ${testi.icon}`}></i></div>
                  <h5 className="fw-bold text-light ss">{testi.title}</h5>
                  <p className="text-muted-light seo" style={{ fontSize: "14px", fontStyle: "italic" }}>{testi.desc}</p>
                  <div className="border-top border-neon pt-3 mt-3" style={{ borderTop: "1px solid var(--border) !important" }}>
                    <span className="gold d-block fw-bold ss" style={{ fontSize: "14px" }}>{testi.result}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>  
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="cta-section text-center card-glass my-5 py-5 border-neon mx-auto" style={{ maxWidth: "90%", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "20px" }} data-aos="zoom-in">
        <div className="container">
          <h2 className="section-title">Ready To Start Your Project?</h2>
          <p className="text-muted-light mt-3 mb-4" style={{ maxWidth: "600px", margin: "auto" }}>
            Let's Build Something Amazing Together. Get in touch with us today for a completely free consultation.
          </p>
          <Link href="/contact-us" className="btn btn-gold btn-lg px-5">
            Get Free Consultation <i className="bi bi-arrow-up-right ms-2"></i>
          </Link>
        </div>
      </section>

      {/* ===== COMMON FOOTER ===== */}
      <Footer />
    </main>
  );
}