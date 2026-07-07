"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";

export default function WebsiteMaintenancePage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: "ease-out-quad" });
  }, []);

  // १. प्रिमियम इन्फ्रास्ट्रक्चर टूल्स
  const infrastructureTools = [
    "Uptime Robot",
    "Git / GitHub",
    "Cloudflare DNS",
    "cPanel / WHM",
    "SSL Hardening"
  ];

  // २. मुख्य फीचर्स डेटा अरे
  const features = [
    { icon: "bi-clock-history", title: "Automated Backups", desc: "Daily cloud backups of databases and core structural assets to assure immediate recovery checkpoints." },
    { icon: "bi-shield-virus", title: "Malware Sweeps", desc: "Continuous security scans, malware cleanup deployments, and core firewalls to patch technical loopholes." },
    { icon: "bi-pencil-square", title: "Content & Text Updates", desc: "On-demand edits for textual data, recent gallery images, portfolio extensions, or emergency pricing modifications." },
    { icon: "bi-check-circle", title: "24/7 Uptime Auditing", desc: "Automated server monitoring alerts to ensure web servers process traffic smoothly without timing out." },
    { icon: "bi-link-45deg", title: "Broken Link Patches", desc: "Fixing technical 404 crawl pathways, dead links, and bad redirects to protect organic Google crawl rankings." },
    { icon: "bi-database-gear", title: "Database Optimization", desc: "Cleaning overhead logs, script fragments, and database post revisions to keep query execution blazing fast." },
    { icon: "bi-boxes", title: "Extension & Plugin Tuning", desc: "Executing calculated updates of system dependencies and node modules safely under secure staging layers." },
    { icon: "bi-headset", title: "Priority Bug Support", desc: "Direct professional assistance to resolve sudden user interface alignment crashes or contact form failures instantly." }
  ];

  // ३. मॅनेज्ड टेक्निकल सपोर्ट व्हर्टिकल्स
  const verticals = [
    { icon: "bi-heart-pulse", title: "Healthcare & Clinics", desc: "Ensuring secure encryption layers for online patient slots and data safety blueprints." },
    { icon: "bi-briefcase", title: "Corporate Platforms", desc: "Constant server monitoring and clean backup pathways for corporate informational sites." },
    { icon: "bi-egg-fried", title: "Cafes & Restaurants", desc: "Instant menu modifications, continuous hosting audits, and functional booking forms maintenance." },
    { icon: "bi-house", title: "Real Estate Portals", desc: "Database optimization loops to fetch extensive property search values without system lag." },
    { icon: "bi-bricks", title: "Manufacturing Units", desc: "Industrial catalog additions and secure file integration tracking for factory groups." },
    { icon: "bi-mortarboard", title: "Coaching & Institutes", desc: "Timely notifications tracking, admission forms validation, and image gallery uploads support." },
    { icon: "bi-activity", title: "Fitness & Gyms", desc: "Promotional banner swaps, seasonal plan updates, and direct map pin health auditing." },
    { icon: "bi-bag-shopping", title: "E-Commerce Networks", desc: "Advanced security audits, payment portal testing, and strict checkout data synchronization." }
  ];

  return (
    <main style={{ background: "var(--navy)", color: "var(--white)" }}>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== WEB BANNER ===== */}
      <section className="web-banner">
        <div className="container banner-content">
          <span className="section-tag section-label" style={{ display: "inline-block", background: "rgba(214,175,55,0.1)", border: "1px solid var(--border)", padding: "0.4rem 1rem", borderRadius: "50px", fontSize: "0.85rem", marginBottom: "1rem" }}>
            Technical Maintenance
          </span>
          <h1>Professional Website Maintenance & Support Services in Pune & Nashik</h1>
          <p className="mt-3 text-muted-light">24/7 Server Monitoring, Regular Core Updates, Malware Removals & Speed Optimization — Built to Keep Your Site Secure, Live & Growing</p>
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
                alt="Website Maintenance Services" 
                width={500} 
                height={350}
                style={{ objectFit: "cover", borderRadius: "16px" }}
              />
              <div className="card-glass p-4 mt-4 d-flex align-items-start gap-3 w-100" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                <div className="feature-icon flex-shrink-0" style={{ fontSize: "2rem", color: "var(--gold)" }}>
                  <i className="bi bi-wrench-adjustable-circle"></i>
                </div>
                <div>
                  <h5 className="fw-bold text-light mb-1">Our Technical Support Standards</h5>
                  <p className="text-muted-light mb-0" style={{ fontSize: "13px", lineHeight: "1.6" }}>
                    A successful platform requires continuous technical vigilance. We execute systematic system patches, routine plugin upgrades, and multi-layer database optimization routines. Our support infrastructure is heavily runtime-centric: we audit server traffic spikes, prevent configuration drift, and establish proactive threat monitoring to ensure zero down-time and perfect digital continuity.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-7" data-aos="fade-left">
              <span className="section-tag section-label">About Website Maintenance</span>
              <h2 className="section-title mt-3">We Don't Just Fix Broken Links; We Ensure Complete Digital Stability & Continuous Security</h2>
              <p className="text-muted-light mt-3" style={{ maxWidth: "600px" }}>
                Are you searching for a reliable website maintenance company or a technical web support specialist in Pune or Nashik? In modern corporate ecosystems, even an hour of unannounced downtime costs valuable customer leads and ruins domain authority. A structured maintenance blueprint provides your platform with automated daily backups, rapid bug resolution frameworks, and regular content asset updates to preserve user trust smoothly.
              </p>
              <p className="text-muted-light mt-3" style={{ maxWidth: "600px" }}>
                We specialize in tailored website maintenance, security hardening, and performance tune-ups across MERN, Java, and CMS-driven layouts. By applying strict version control checks, database cleaning methodologies, and constant site uptime sweeps, we keep your digital architecture operating at peak capability for local Pune, Nashik, and global visitors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREMIUM INFRASTRUCTURE TOOLS ===== */}
      <section className="tech-stack py-5 bg-dark-variant" style={{ background: "rgba(6,14,28,0.3)" }}>
        <div className="container text-center" data-aos="fade-up">
          <span className="section-tag section-label">Next-Gen Tools</span>
          <h2 className="section-title mt-3">Premium Infrastructure Tools We Use</h2>
          <p className="text-muted-light mt-2 mb-5" style={{ maxWidth: "600px", margin: "auto" }}>We leverage premium monitoring tools and automated scripts to maintain maximum server performance and absolute security pipelines.</p>
          
          <div className="row g-4 justify-content-center">
            {infrastructureTools.map((tool, i) => (
              <div key={i} className="col-lg-2 col-md-3 col-6">
                <div className="card-glass p-3" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "10px" }}>
                  <h6 className="mb-0 fw-bold" style={{ fontSize: "13px" }}>{tool}</h6>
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
            <h2 className="section-title ss">Key Features Included in Our Maintenance Plans</h2>
            <p className="text-muted-light seo mt-3 mb-5" style={{ maxWidth: "700px", margin: "auto" }}>Every technical maintenance cycle we implement for Pune and Nashik enterprises guarantees complete operations upkeep — prioritizing data safety, speed fixes, and design updates.</p>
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
            <h2 className="section-title">Our Website Maintenance Process</h2>
            <p className="text-muted-light mt-3 mb-4" style={{ maxWidth: "650px", margin: "auto" }}>We adhere to a thorough audit and optimization schedule to safeguard system data integrity and operational speeds seamlessly.</p>
          </div>
          <div className="timeline-container d-flex flex-wrap justify-content-between text-center gap-4">
            {[
              "Security Audit",
              "System Backup",
              "Dependency Updates",
              "DB Optimization",
              "Speed Testing",
              "Status Reporting"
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
            <h2 className="section-title ss">Managed Technical Support Across Diverse Channels</h2>
            <p className="text-muted-light seo mt-3" style={{ maxWidth: "650px", margin: "auto" }}>We deploy structured maintenance updates for distinct professional operations across Pune, Nashik, and neighboring hubs.</p>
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