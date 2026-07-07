"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AboutUs() {
  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: "ease-out-quad" });
  }, []);

  return (
    <main style={{ background: "var(--navy)", color: "var(--white)" }}>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== WEB BANNER ===== */}
   <section 
  className="web-banner" 
  style={{ backgroundImage: "url('/assets/images/banners.png') !important" } as React.CSSProperties}
>
  <div className="container banner-content">
    <span className="section-tag section-label">About ProjectBazzar</span>
    <h1>Helping Businesses Build Powerful Digital Solutions Since Day One</h1>
    <p className="mt-3">Innovative, High-Quality & Affordable Digital Engineering Tailored For Your Success</p>
  </div>
</section>

      {/* ===== WHO WE ARE ===== */}
      <section className="service-hero theme-light py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7" data-aos="fade-right">
              <span className="section-tag section-label">Who We Are</span>
              <h2 className="section-title mt-3">Architecting Next-Gen Platforms to Scale Your Vision</h2>
              <p className="text-muted-light mt-3">
                ProjectBazzar is a premier digital solutions enterprise specializing in professional website development, high-performance MERN stack applications, native Android app engineering, and result-driven digital marketing architectures.
              </p>
              <p className="text-muted-light mt-3">
                We eliminate corporate overheads and rigid dependencies to engineer lightweight, secure, and lightning-fast software frameworks. Whether you need a highly custom administrative portal or local search dominance, we compile solutions configured precisely around your growth matrices.
              </p>
            </div>
            <div className="col-lg-5" data-aos="fade-left">
              <div className="card-glass p-4 text-center border-neon" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                <div className="feature-icon mb-3" style={{ fontSize: "2.5rem" }}>
                  <i className="bi bi-laptop text-gradient"></i>
                </div>
                <h5 className="fw-bold text-light">Next-Gen Engineering</h5>
                <p className="text-muted-light mb-0" style={{ fontSize: "13px" }}>Built using ultra-clean, mobile-first code architectures designed for flawless user experience and elite loading performance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MISSION & VISION ===== */}
      <section className="why bg-dark-variant py-5" style={{ background: "rgba(6,14,28,0.5)" }}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7" data-aos="fade-right">
              <div className="card-glass p-4 mb-4 d-flex align-items-start gap-3 w-100" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                <div className="feature-icon flex-shrink-0" style={{ fontSize: "2rem", color: "var(--gold)" }}>
                  <i className="bi bi-rocket-takeoff"></i>
                </div>
                <div>
                  <h4 className="fw-bold  mb-2 ss">Our Mission</h4>
                  <p className="text-muted-light seo mb-0" style={{ fontSize: "14px" }}>To help businesses establish a powerful digital presence through highly innovative, pristine-quality, and completely affordable technology solutions that drive substantial real-world revenue.</p>
                </div>
              </div>

              <div className="card-glass p-4 d-flex align-items-start gap-3 w-100" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                <div className="feature-icon flex-shrink-0" style={{ fontSize: "2rem", color: "var(--gold)" }}>
                  <i className="bi bi-eye"></i>
                </div>
                <div>
                  <h4 className="fw-bold ss mb-2 ss">Our Vision</h4>
                  <p className="text-muted-light mb-0 seo" style={{ fontSize: "14px" }}>To become a trusted, globally recognized technology partner for modern scaling enterprises by continuously delivering creative, data-backed, and strictly result-driven digital capabilities.</p>
                </div>
              </div>
            </div>

            <div className="col-lg-5" data-aos="fade-left">
              <Image 
                src="/assets/images/vision-mission.webp" 
                className="img-fluid rounded-4 card-glass" 
                alt="ProjectBazzar Mission and Vision" 
                width={500} 
                height={350}
                style={{ objectFit: "cover", borderRadius: "16px" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHAT WE OFFER ===== */}
      <section id="services" className="py-5 position-relative overflow-hidden">
{/* ===== WHAT WE OFFER SECTION च्या आतमधील ORB DIV ===== */}
<div className="orb orb-gold" style={{ width: "400px", height: "400px", top: "50%", left: "-180px", transform: "translateY(-50%)", position: "absolute", pointerEvents: "none" }}></div>        
        <div className="container position-relative z-1">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label">What We Offer</span>
            <h2 className="section-title">Digital Solutions <span className="gold">Designed</span> For Growth</h2>
            <p className="text-muted-light mt-3" style={{ maxWidth: "650px", margin: "auto" }}>
              We provide professional website development, MERN stack applications, Android apps and digital marketing solutions to help businesses grow online.
            </p>
          </div>

          <div className="row g-4">
            {[
              { icon: "bi-globe", title: "Website Development", desc: "Professional, responsive and SEO-friendly websites designed to help businesses establish a strong online presence." },
              { icon: "bi-graph-up-arrow", title: "Digital Marketing & SEO", desc: "Improve your online visibility, generate leads and grow your business with strategic digital marketing." },
              { icon: "bi-wordpress", title: "WordPress Development", desc: "Custom WordPress websites with fast loading speed, modern design and easy content management." },
              { icon: "bi-phone", title: "Android App Development", desc: "Modern Android applications designed for speed, usability and seamless user experience." },
              { icon: "bi-gear", title: "Website Maintenance & Support", desc: "Regular updates, security monitoring and technical support to keep your website running smoothly." },
              { icon: "bi-stack", title: "MERN Stack Development", desc: "Custom web applications built using MongoDB, Express.js, React.js and Node.js for scalable performance." }
            ].map((srv, idx) => (
              <div key={idx} className="col-lg-4 col-sm-6" data-aos="fade-up" data-aos-delay={(idx + 1) * 80}>
                <div className="process-step card-glass p-4 h-100 d-flex flex-column justify-content-between" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                  <div>
                    <div className="feature-icon mb-3" style={{ fontSize: "1.8rem", color: "var(--gold)" }}><i className={`bi ${srv.icon}`}></i></div>
                    <h5 className="fw-bold text-light">{srv.title}</h5>
                    <p style={{ fontSize: "14px", color: "rgba(255, 255, 255, .55)" }} className="mt-2">
                      {srv.desc}
                    </p>
                  </div>
                  <div className="mt-3">
                    <Link href="#" className="gold fw-600 d-inline-flex align-items-center" style={{ fontSize: "0.85rem" }}>
                      Explore Service <i className="bi bi-arrow-right ms-2" style={{ fontSize: "0.75rem" }}></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VALUE PILLARS ===== */}
      <section className="why py-5">
        <div className="container">
          <div className="text-center" data-aos="fade-up">
            <span className="section-label ss">Value Pillars</span>
            <h2 className="section-title ss">Why Choose ProjectBazzar</h2>
            <p className="text-muted-light seo mt-3 mb-5" style={{ maxWidth: "700px", margin: "auto" }}>We prioritize extreme quality thresholds, technical flexibility, and transparent pipelines across every singular project milestone.</p>
          </div>

          <div className="row g-4">
            {[
              { icon: "bi-person-gear", title: "Experienced Expertise", desc: "Highly professional software development background providing clean full-stack coding metrics." },
              { icon: "bi-sliders", title: "Custom Solutions", desc: "No boilerplate layouts. Completely tailored architectural paths mapped to your commercial goals." },
              { icon: "bi-wallet2", title: "Affordable Pricing", desc: "Cost-efficient, enterprise-level design assets compiled seamlessly within budget limits." },
              { icon: "bi-lightning-charge", title: "Fast Delivery", desc: "Agile execution workflows assuring swift deployments under accurate staging timelines." },
              { icon: "bi-cpu", title: "Modern Technologies", desc: "Leveraging Kotlin, React, Spring Boot, and NoSQL engines for lightweight operations." },
              { icon: "bi-headset", title: "Dedicated Support", desc: "Active backend technical maintenance protecting runtime frameworks from failure anomalies." }
            ].map((pillar, idx) => (
              <div key={idx} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={(idx + 1) * 100}>
                <div className="feature-box p-4 card-glass text-center" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "16px" }}>
                  <div className="feature-icon mb-2" style={{ fontSize: "1.8rem", color: "var(--gold)" }}><i className={`bi ${pillar.icon}`}></i></div>
                  <h5 className="fw-bold">{pillar.title}</h5>
                  <p className="text-muted-light seo mb-0" style={{ fontSize: "13px" }}>{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WORKFLOW ===== */}
      <section className="service-hero bg-dark-variant py-5" style={{ background: "rgba(6,14,28,0.5)" }}>
        <div className="container">
          <div className="text-center" data-aos="fade-up">
            <span className="section-label">Workflow</span>
            <h2 className="section-title">Our Work Process</h2>
            <p className="text-muted-light mt-3 mb-5" style={{ maxWidth: "650px", margin: "auto" }}>We apply a tactical, structured roadmap to transform complex software logic into fluent user interfaces.</p>
          </div>
          <div className="timeline-container d-flex flex-wrap justify-content-between text-center gap-4">
            {["Discover", "Plan", "Design", "Develop", "Launch", "Support"].map((step, idx) => (
              <div key={idx} className="timeline-step flex-fill" data-aos="fade-up" data-aos-delay={(idx + 1) * 100}>
                <div className="step-number fw-bold gold" style={{ fontSize: "2rem" }}>0{idx + 1}</div>
                <h6 className="fw-600">{step}</h6>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section style={{ background: "transparent" }}>
        <div className="cta-section why text-center card-glass my-5 py-5 border-neon mx-auto" style={{ maxWidth: "90%", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "20px" }} data-aos="zoom-in">
          <div className="container">
            <h2 className="section-title ss">Ready To Start Your Project?</h2>
            <p className="text-muted-light seo mt-3 mb-4" style={{ maxWidth: "600px", margin: "auto" }}>
              Let's Build Something Amazing Together. Get in touch with us today to accelerate your business growth.
            </p>
            <Link href="/contact-us" className="btn btn-gold btn-lg px-5">Get Free Consultation <i className="bi bi-arrow-up-right ms-2"></i></Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}