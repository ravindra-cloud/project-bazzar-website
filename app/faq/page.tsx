"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../Navbar";
import Footer from "../Footer";
import AOS from "aos";
import "aos/dist/aos.css";

export default function FAQPage() {
  // प्रत्येक प्रश्नाचा ओपन/क्लोज स्टेट हँडल करण्यासाठी आयडी साठवणारी स्टेट
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    AOS.init({ once: true, duration: 700, easing: "ease-out-quad" });
  }, []);

  // क्लिक केल्यावर एकॉर्डियन उघडणे किंवा मिटवणे
  const toggleAccordion = (id: string) => {
    if (activeId === id) {
      setActiveId(null); // पुन्हा क्लिक केल्यास बंद होईल
    } else {
      setActiveId(id); // नवीन प्रश्न ओपन होईल
    }
  };

  // FAQ चा सर्व डेटा कॅटेगरीनुसार स्ट्रक्चर्ड ऑब्जेक्ट
  const faqCategories = [
    {
      title: "General Questions",
      icon: "bi-info-circle",
      items: [
        { id: "g1", q: "What services do you provide?", a: "We provide professional Website Development, MERN Stack Development, Android App Development, SEO Services and WordPress Solutions." },
        { id: "g2", q: "Do you work with clients outside India?", a: "Yes, we work with clients globally and have successfully delivered projects for international businesses." }
      ]
    },
    {
      title: "Website Development Questions",
      icon: "bi-code-slash",
      items: [
        { id: "w1", q: "How long does it take to build a website?", a: "Most business websites take 7–15 working days depending on requirements." },
        { id: "w2", q: "Will my website be mobile-friendly?", a: "Yes. Every website we develop is fully responsive and optimized for mobile, tablet and desktop devices." },
        { id: "w3", q: "Will my website be SEO-friendly?", a: "Yes. We follow SEO best practices to improve search engine visibility." }
      ]
    },
    {
      title: "Pricing Questions",
      icon: "bi-wallet2",
      items: [
        { id: "p1", q: "How much does a website cost?", a: "Pricing depends on project requirements, features and functionality." },
        { id: "p2", q: "Do you offer custom packages?", a: "Yes. We create custom solutions based on your business needs." }
      ]
    },
    {
      title: "Support Questions",
      icon: "bi-headset",
      items: [
        { id: "s1", q: "Do you provide maintenance?", a: "Yes. We offer website maintenance, updates and technical support." },
        { id: "s2", q: "Can I update content myself?", a: "Yes. We can provide an admin panel or CMS for easy content management." }
      ]
    }
  ];

  return (
    <main style={{ background: "var(--navy)", color: "var(--white)" }}>
      {/* ===== NAVBAR ===== */}
      <Navbar />

      {/* ===== WEB BANNER ===== */}
      <section className="web-banner">
        <div className="container banner-content">
          <span className="section-tag section-label" style={{ display: "inline-block", background: "rgba(214,175,55,0.1)", border: "1px solid var(--border)", padding: "0.4rem 1rem", borderRadius: "50px", fontSize: "0.85rem", marginBottom: "1rem" }}>
            FAQ
          </span>
          <h1>Frequently Asked Questions</h1>
          <p className="mt-3 text-muted-light">Find answers to common questions about our services and process.</p>
        </div>
      </section>

      {/* ===== FAQ ACCORDION SECTION ===== */}
      <section id="faq" className="py-5 section-hero theme-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              
              {faqCategories.map((category, catIdx) => (
                <div key={catIdx} className="faq-category-wrapper mb-5" data-aos="fade-up">
                  <h4 className="gold fw-bold mb-4 d-flex align-items-center gap-2">
                    <i className={`bi ${category.icon}`}></i> {category.title}
                  </h4>
                  
                  <div className="accordion">
                    {category.items.map((item) => {
                      const isOpen = activeId === item.id;
                      return (
                        <div key={item.id} className="accordion-item card-glass mb-3 border-neon" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: "12px", overflow: "hidden" }}>
                          <h2 className="accordion-header">
                            <button 
                              className={`accordion-button text-light fw-bold w-100 text-start d-flex justify-content-between align-items-center p-3 ${!isOpen ? "collapsed" : ""}`}
                              type="button"
                              onClick={() => toggleAccordion(item.id)}
                              style={{ 
                                background: isOpen ? "rgba(255,255,255,0.04)" : "transparent",
                                border: "none",
                                boxShadow: "none",
                                color: "var(--white) !important"
                              }}
                            >
                              {item.q}
                              <i className={`bi ${isOpen ? "bi-chevron-up" : "bi-chevron-down"} gold fs-sm transition-all`}></i>
                            </button>
                          </h2>
                          
                          {/* रिॲक्ट स्टेटनुसार दाखवणे / लपवणे */}
                          <div 
                            className={`accordion-collapse style-collapse ${isOpen ? "show" : ""}`}
                            style={{ 
                              display: isOpen ? "block" : "none",
                              borderTop: isOpen ? "1px solid var(--border)" : "none"
                            }}
                          >
                            <div className="accordion-body text-muted-light p-3" style={{ fontSize: "14px", lineHeight: "1.6" }}>
                              {item.a}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section style={{ background: "transparent" }}>
        <div className="cta-section why text-center card-glass my-5 py-5 border-neon mx-auto" style={{ maxWidth: "90%", background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: "20px" }} data-aos="zoom-in">
          <div className="container">
            <h2 className="section-title ss">Still Have Questions?</h2>
            <p className="text-muted-light seo mt-3 mb-4" style={{ maxWidth: "600px", margin: "auto" }}>
              Our team is ready to help you. Get in touch for direct technical assistance.
            </p>
            <Link href="/contact-us" className="btn btn-gold btn-lg px-5">
              Contact Us <i className="bi bi-envelope ms-2"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== COMMON FOOTER ===== */}
      <Footer />
    </main>
  );
}