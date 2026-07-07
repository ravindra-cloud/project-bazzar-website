"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";

export default function SeoDigitalMarketingPage() {
  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: "ease-out-quad" });
  }, []);

  // १. प्रिमियम मार्केटिंग टूल्स स्टॅक
  const premiumTools = [
    "Google Analytics",
    "Search Console",
    "SEMrush / Ahrefs",
    "Meta Ads Manager",
    "Google Ads"
  ];

  // २. मुख्य फीचर्स डेटा अरे
  const features = [
    { icon: "bi-arrow-up-right-square", title: "Advanced Keyword SEO", desc: "Targeting high-volume commercial keywords tailored to Pune & Nashik buyers." },
    { icon: "bi-geo-alt", title: "Local SEO & GMB", desc: "Complete Google Map business profiling to grab maximum regional map-pack leads." },
    { icon: "bi-megaphone", title: "Social Media Ads", desc: "Highly converting Facebook, Instagram, and LinkedIn promotional campaigns." },
    { icon: "bi-pen", title: "Content Marketing", desc: "Engaging ad-copies, blog write-ups, and structural graphics focused on user actions." },
    { icon: "bi-graph-up-arrow", title: "Competitor Audits", desc: "Deep tracking of backend strategies used by top ranking companies in your sector." },
    { icon: "bi-link-45deg", title: "Authority Link Building", desc: "White-hat link structures to boost domain trust and lock sustainable Google metrics." },
    { icon: "bi-bug", title: "Technical SEO Audits", desc: "Resolving indexing bugs, schema markups, and structural crawl paths smoothly." },
    { icon: "bi-pie-chart", title: "Transparent Reports", desc: "Detailed monthly reviews documenting rank jumps, click ratios, and live acquisition values." }
  ];

  // ३. डिजिटल कॅम्पेन व्हर्टिकल्स
  const verticals = [
    { icon: "bi-heart-pulse", title: "Healthcare & Clinics", desc: "Local patient appointments and medical service queries across Pune & Nashik maps." },
    { icon: "bi-briefcase", title: "B2B Lead Generation", desc: "Strategic LinkedIn outreach and high-performance Google search ads for corporations." },
    { icon: "bi-egg-fried", title: "Cafes & Restaurants", desc: "Hyper-local map visibility and Instagram influencer targeting for direct table check-ins." },
    { icon: "bi-house", title: "Real Estate Portals", desc: "Facebook lead ads optimization and high-intent keyword tracking for builders." },
    { icon: "bi-bricks", title: "Manufacturing Units", desc: "Industrial SEO deployments and global export inquiry capturing for factories." },
    { icon: "bi-mortarboard", title: "Coaching & Institutes", desc: "Local course admissions and student inquiry pipelines for centers in Pune & Nashik." },
    { icon: "bi-activity", title: "Fitness & Gyms", desc: "Targeted demographic advertising models to drive local monthly membership setups." },
    { icon: "bi-bag-shopping", title: "E-Commerce Stores", desc: "Google shopping campaign configurations and purchase conversion retargeting setups." }
  ];

  return (
    <main style={{ background: "var(--navy)", color: "var(--white)" }}>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== WEB BANNER ===== */}
      <section className="web-banner">
        <div className="container banner-content">
          <span className="section-tag section-label" style={{ display: "inline-block", background: "rgba(214,175,55,0.1)", border: "1px solid var(--border)", padding: "0.4rem 1rem", borderRadius: "50px", fontSize: "0.85rem", marginBottom: "1rem" }}>
            SEO & Marketing
          </span>
          <h1>Professional Digital Marketing & SEO Services in Pune & Nashik</h1>
          <p className="mt-3 text-muted-light">Result-Driven SEO, Social Media & Content Marketing Solutions — Built to Rank, Drive Traffic & Skyrocket Your Sales</p>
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
                alt="Digital Marketing and SEO Services" 
                width={500} 
                height={350}
                style={{ objectFit: "cover", borderRadius: "16px" }}
              />
              <div className="card-glass p-4 mt-4 d-flex align-items-start gap-3 w-100" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                <div className="feature-icon flex-shrink-0" style={{ fontSize: "2rem", color: "var(--gold)" }}>
                  <i className="bi bi-graph-up-arrow"></i>
                </div>
                <div>
                  <h5 className="fw-bold text-light mb-1">Our Integrated Strategy & Core Principles</h5>
                  <p className="text-muted-light mb-0" style={{ fontSize: "13px", lineHeight: "1.6" }}>
                    In the digital space, we believe visibility must translate into action. We integrate deep data analytics with creative strategies to construct powerful marketing campaigns. Our focus is strictly ROI-focused: we monitor organic traffic, conversions, and practical lead-generation metrics to Rank, Convert, and Grow your business. No vanity metrics, just real, measurable growth.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-7" data-aos="fade-left">
              <span className="section-tag section-label">About Digital Marketing & SEO</span>
              <h2 className="section-title mt-3">We Don't Just Get Clicks; We Dominate and Drive Real Revenue Growth</h2>
              <p className="text-muted-light mt-3" style={{ maxWidth: "600px" }}>
                Are you searching for an expert digital marketing agency or an SEO specialist in Pune or Nashik? Today, standing out on search engine results pages is paramount. An optimized digital footprint helps your brand unlock consistent customer discoveries, establishes profound industry authority, and channels organic buyers directly to your services. Our specialized approach moves beyond basic visibility to ensure your business grabs the absolute spotlight online.
              </p>
              <p className="text-muted-light mt-3" style={{ maxWidth: "600px" }}>
                We specialize in tailored Search Engine Optimization (SEO), Social Media Management, and Pay-Per-Click marketing architectures. By deploying structured on-page blueprints, clean link-building networks, and hyper-local target tags, we push your platforms to rank right at the top on Google for local Pune, Nashik, and global customer inquiries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREMIUM INFRASTRUCTURE TOOLS ===== */}
      <section className="tech-stack py-5 bg-dark-variant" style={{ background: "rgba(6,14,28,0.3)" }}>
        <div className="container text-center" data-aos="fade-up">
          <span className="section-tag section-label">Next-Gen Tools</span>
          <h2 className="section-title mt-3">Premium Marketing Stacks We Use</h2>
          <p className="text-muted-light mt-2 mb-5" style={{ maxWidth: "600px", margin: "auto" }}>We leverage advanced analytics and enterprise SEO toolsets to execute precise keyword tracking and competitor audits.</p>
          
          <div className="row g-4 justify-content-center">
            {premiumTools.map((tool, i) => (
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
            <h2 className="section-title ss">Key Features Included in Our Marketing Services</h2>
            <p className="text-muted-light seo mt-3 mb-5" style={{ maxWidth: "700px", margin: "auto" }}>Every digital campaign we design for Pune and Nashik brands delivers concrete performance upgrades — focusing on rankings, brand reach, and continuous tracking.</p>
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
            <h2 className="section-title">Our Digital Marketing & SEO Process</h2>
            <p className="text-muted-light mt-3 mb-5" style={{ maxWidth: "650px", margin: "auto" }}>We stick to a structured, audit-driven marketing routine to assure prompt traffic growth and clear visibility enhancements for your platforms.</p>
          </div>
          <div className="timeline-container d-flex flex-wrap justify-content-between text-center gap-4">
            {[
              "Website Audit",
              "Keyword Research",
              "On-Page Fixes",
              "Off-Page Setup",
              "Ad Management",
              "Rank Reporting"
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
            <h2 className="section-title ss">Tailored SEO & Digital Campaigns Across Verticals</h2>
            <p className="text-muted-light seo mt-3" style={{ maxWidth: "650px", margin: "auto" }}>We craft personalized online marketing funnels for diverse professional services across Pune, Nashik, and neighboring setups.</p>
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