"use client";
import React, { useEffect, useState } from "react"; 

import Link from "next/link";
import Image from "next/image";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Home() {
  // 🎯 या २ ओळी वर असणं खूप महत्त्वाचं आहे, तरच खालचा एरर निघून जाईल!
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Counter साठीचे स्टेट्स
  const [stats, setStats] = useState({
    projects: "0+",
    freelancers: "0+",
    satisfaction: "0%",
    paid: "₹0+",
  });
  // AOS ॲनिमेशन सुरू करण्यासाठी
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const sendMsg = () => {
    alert("Inquiry submitted successfully!");
  };

  return (
    <main style={{ background: "var(--navy)", color: "var(--white)" }}>
      {/* नॅव्हबार */}
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section id="hero">
        <div className="hero-overlay"></div>
        <div className="container position-relative z-2" style={{ paddingTop: "140px", paddingBottom: "80px" }}>
          <div className="row">
            <div className="col-lg-7">
              <div className="hero-badge section-label" >
                Websites • Apps • Digital Solutions
              </div>
              <h1 className="hero-title">
                Build Websites,<br />
                <span className="accent">Apps & Digital Solutions</span><br />
                That Drive Business Growth
              </h1>
              <p className="hero-sub">
                We create modern websites, MERN stack applications, Android apps and digital solutions designed to help businesses scale faster and achieve measurable results.
              </p>
              <div className="d-flex flex-wrap gap-3">
                {/* 🎯 href मधील पाथ बदलून /contact-us केला आहे */}
<Link href="/contact-us" className="btn btn-gold px-4 py-3 d-inline-flex align-items-center gap-2">
  Get Started <i className="bi bi-arrow-right"></i>
</Link>
                <Link href="/portfolio" className="btn btn-gold px-4 py-3" style={{ background:"#fff" }}>
                  View Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUSTED BY / STATS ===== */}
      <section id="trusted" data-aos="fade-up">
        <div className="container">
          <p className="text-center text-muted-light mb-4" style={{ fontSize: "0.82rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "black", fontWeight: 700 }}>
            Trusted by leading brands
          </p>
          <div className="row g-4">
            <div className="col-6 col-md-3" data-aos="zoom-in" data-aos-delay="0">
              <div className="stat-card">
                <h2>20+</h2>
                <p>Projects Completed</p>
              </div>
            </div>
            <div className="col-6 col-md-3" data-aos="zoom-in" data-aos-delay="100">
              <div className="stat-card">
                <h2>50+</h2>
                <p>Expert Freelancers</p>
              </div>
            </div>
            <div className="col-6 col-md-3" data-aos="zoom-in" data-aos-delay="200">
              <div className="stat-card">
                <h2>98%</h2>
                <p>Satisfaction Rate</p>
              </div>
            </div>
            <div className="col-6 col-md-3" data-aos="zoom-in" data-aos-delay="300">
              <div className="stat-card">
                <h2>₹2Cr+</h2>
                <p>Paid to Creators</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services">
        <div className="orb orb-gold" style={{ width: "400px", height: "400px", top: "50%", left: "-180px", transform: "translateY(-50%)" }}></div>
        <div className="container position-relative z-1">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label">What We Offer</span>
            <h2 className="section-title">
              Digital Solutions <span className="gold"> Designed </span> For Growth
            </h2>
            <p className="text-muted-light mt-2 mx-auto" style={{ maxWidth: "500px" }}>
              We provide professional website development, MERN stack applications, Android apps and digital marketing solutions to help businesses grow online.
            </p>
          </div>
          <div className="row g-4">
            {/* Service 1 */}
            <div className="col-sm-6 col-lg-4" data-aos="fade-up" data-aos-delay="80">
              <div className="service-card">
                <div className="service-icon"><i className="bi bi-window"></i></div>
                <h5>Website Development</h5>
                <p>Professional, responsive and SEO-friendly websites designed to help businesses establish a strong online presence.</p>
                <Link href="/website-development" className="gold style_link" style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                  Explore Service <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
            {/* Service 2 */}
            <div className="col-sm-6 col-lg-4" data-aos="fade-up" data-aos-delay="0">
              <div className="service-card">
                <div className="service-icon"><i className="bi bi-bar-chart-line"></i></div>
                <h5>Digital Marketing & SEO</h5>
                <p>Improve your online visibility, generate leads and grow your business with strategic digital marketing.</p>
                <Link href="/seo-digital-marketing" className="gold style_link" style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                  Explore Service <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
            {/* Service 3 */}
            <div className="col-sm-6 col-lg-4" data-aos="fade-up" data-aos-delay="0">
              <div className="service-card">
                <div className="service-icon"><i className="bi bi-wordpress"></i></div>
                <h5>WordPress Development</h5>
                <p>Custom WordPress websites with fast loading speed, modern design and easy content management.</p>
                <Link href="/wordpress-development" className="gold style_link" style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                  Explore Service <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
            {/* Service 4 */}
            <div className="col-sm-6 col-lg-4" data-aos="fade-up" data-aos-delay="160">
              <div className="service-card">
                <div className="service-icon"><i className="bi bi-phone-fill"></i></div>
                <h5>Android App Development</h5>
                <p>Modern Android applications designed for speed, usability and seamless user experience.</p>
                <Link href="/android-app-development" className="gold style_link" style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                  Explore Service <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
            {/* Service 5 */}
            <div className="col-sm-6 col-lg-4" data-aos="fade-up" data-aos-delay="80">
              <div className="service-card">
                <div className="service-icon"><i className="bi bi-gear"></i></div>
                <h5>Website Maintenance & Support</h5>
                <p>Regular updates, security monitoring and technical support to keep your website running smoothly.</p>
                <Link href="website-maintenance" className="gold style_link" style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                  Explore Service <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
            {/* Service 6 */}
            <div className="col-sm-6 col-lg-4" data-aos="fade-up" data-aos-delay="160">
              <div className="service-card">
                <div className="service-icon"><i className="bi bi-stack"></i></div>
                <h5>MERN Stack Development</h5>
                <p>Custom web applications built using MongoDB, Express.js, React.js and Node.js for scalable performance.</p>
                <Link href="mern-stack-development" className="gold style_link" style={{ fontSize: "0.85rem", fontWeight: 600 }}>
                  Explore Service <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE ===== */}
      <section id="why">
        <div className="orb orb-blue" style={{ width: "500px", height: "500px", top: "-100px", right: "-200px" }}></div>
        <div className="container position-relative z-1">
          <div className="row align-items-center gy-5">
            <div className="col-lg-5" data-aos="fade-right">
              <div style={{ position: "relative" }}>
                <Image src="/assets/images/why-project-bazzar.webp" className="why-img" alt="Why choose us" width={500} height={480} style={{ objectFit: "cover", borderRadius: "20px" }} />
                <div style={{ position: "absolute", bottom: "-20px", right: "-20px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "16px", padding: "1.2rem 1.6rem" }}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="fs-3 gold"><i className="bi bi-trophy-fill"></i></div>
                    <div>
                      <div className="fw-700">20+</div>
                      <div style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "0.8rem" }}>Projects Delivered Successfully</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 offset-lg-1" data-aos="fade-left">
              <span className="section-label ss ">WHY PROJECTBAZZAR</span>
              <h2 className="section-title mb-4 ss">Why Businesses Choose ProjectBazzar</h2>
              <div className="check-item">
                <div className="check-icon"><i className="bi bi-patch-check"></i></div>
                <div>
                  <h6 className="ss">Professional Quality Solutions</h6>
                  <p className="seo">We build modern websites, applications and digital solutions focused on performance, usability and business growth.</p>
                </div>
              </div>
              <div className="check-item">
                <div className="check-icon"><i className="bi bi-lightning-charge"></i></div>
                <div>
                  <h6 className="ss">Fast Project Delivery</h6>
                   <p className="seo">Our streamlined development process ensures quick turnaround times without compromising quality.</p>
                </div>
              </div>
              <div className="check-item">
                <div className="check-icon"><i className="bi bi-phone"></i></div>
                <div>
                  <h6 className="ss">Fully Responsive Design</h6>
                   <p className="seo">Every website and application is optimized for mobile, tablet and desktop devices.</p>
                </div>
              </div>
              <div className="check-item">
                <div className="check-icon"><i className="bi bi-headset"></i></div>
                <div>
                  <h6 className="ss">Dedicated Support</h6>
                   <p className="seo">We provide ongoing support and maintenance to keep your digital products running smoothly.</p>
                </div>
              </div>
              <Link href="/contact-us" className="btn btn-gold mt-2">Start Your Project <i className="bi bi-arrow-right ms-1"></i></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section id="projects">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label">Our Portfolio</span>
            <h2 className="section-title">Recent <span className="gold">Projects</span></h2>
            <p className="text-muted-light mt-3 mx-auto" style={{ maxWidth: "650px" }}>
              Explore some of our latest website, web application and mobile app projects crafted to help businesses grow online and achieve real results.
            </p>
          </div>
          <div className="row g-4">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <div key={num} className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay={num * 50}>
                <div className="project-card">
                  <Image src={`/assets/images/project-${num}.jpg`} alt={`Project ${num}`} width={400} height={240} style={{ objectFit: "cover" }} />
                  <div className="project-overlay">
                    <span className="project-tag">{num <= 3 ? "Healthcare" : num === 4 ? "MERN Stack" : "Web Application"}</span>
                    <h5>{num === 4 ? "ATM Management System" : num === 5 ? "Local Worker Finder" : "Business Solution"}</h5>
                    <p>Modern • Fully Responsive • Performance Optimized</p>
                  </div>
                  <Link className="project-link" href="#"><i className="bi bi-arrow-up-right"></i></Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-5" data-aos="fade-up">
            <Link href="/portfolio"  className="btn btn-gold px-5">Explore Our Portfolio <i className="bi bi-arrow-right ms-2"></i></Link>
          </div>
        </div>
      </section>

      {/* ===== WORK PROCESS ===== */}
      <section id="process">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label ss">Our Process</span>
            <h2 className="section-title ss">How We Work</h2>
            <p className="text-muted-light mt-3 mx-auto seo" >
              From idea to launch, we follow a proven process to deliver high-quality digital solutions.
            </p>
          </div>
          <div className="row g-4">
            {/* Steps templates */}
            <div className="col-sm-6 col-lg-3" data-aos="fade-up">
              <div className="process-step card-glass">
                <div className="process-num"><i className="bi bi-chat-dots"></i></div>
                <h5>Requirement Discussion</h5>
                <p className="seo">We understand your business goals and requirements before development begins.</p>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="100">
              <div className="process-step card-glass">
                <div className="process-num"><i className="bi bi-pencil-square"></i></div>
                <h5>Planning & Design</h5>
                <p className="seo">We create layouts and wireframes focused on usability and user experience.</p>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="200">
              <div className="process-step card-glass">
                <div className="process-num"><i className="bi bi-code-slash"></i></div>
                <h5>Development & Testing</h5>
                <p className="seo">Our team develops your project using modern tech stack with complete quality check.</p>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="300">
              <div className="process-step card-glass">
                <div className="process-num"><i className="bi bi-rocket-takeoff"></i></div>
                <h5>Launch & Support</h5>
                <p className="seo">After deployment, we provide ongoing maintenance and smooth support operations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section id="testimonials">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">What Our <span className="gold">Clients Say</span></h2>
          </div>
          <div className="row g-4">
            <div className="col-lg-4 col-md-6" data-aos="fade-up">
              <div className="testi-card">
                <div className="testi-stars"><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i></div>
                <p className="testi-text">ProjectBazzar developed a professional website for our clinic. The design and overall user experience exceeded our expectations.</p>
                <div className="d-flex align-items-center gap-3">
                  <div className="testi-avatar-icon"><i className="bi bi-person-fill"></i></div>
                  <div><p className="testi-name">Dr. Amit Patil</p><p className="testi-role">Healthcare Professional</p></div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
              <div className="testi-card">
                <div className="testi-stars"><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i></div>
                <p className="testi-text">Excellent communication and timely delivery. Our business website was completed exactly as required.</p>
                <div className="d-flex align-items-center gap-3">
                  <div className="testi-avatar-icon"><i className="bi bi-person-fill"></i></div>
                  <div><p className="testi-name">Rahul Sharma</p><p className="testi-role">Business Owner</p></div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
              <div className="testi-card">
                <div className="testi-stars"><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i><i className="bi bi-star-fill"></i></div>
                <p className="testi-text">We received a fast, SEO-friendly website with professional branding. Highly recommended.</p>
                <div className="d-flex align-items-center gap-3">
                  <div className="testi-avatar-icon"><i className="bi bi-person-fill"></i></div>
                  <div><p className="testi-name">Sneha Deshmukh</p><p className="testi-role">Marketing Consultant</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section id="cta">
        <div className="orb orb-blue" style={{ width: "600px", height: "600px", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}></div>
        <div className="container position-relative z-1">
          <div className="cta-inner" data-aos="zoom-in">
            <div className="orb orb-gold" style={{ width: "300px", height: "300px", top: "-100px", right: "-80px", position: "absolute" }}></div>
            <span className="section-label ss"> READY TO START? </span>
            <h2 className="ss">Let's Build Your Next Digital Project</h2>
            <p className="seo">Whether you need a professional website, MERN stack application, or SEO solutions, ProjectBazzar is ready to help.</p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link href="#contact" className="btn btn-gold btn-lg px-5">Get Free Consultation <i className="bi bi-arrow-right ms-2"></i></Link>
              <Link style={{ color: "black !important" }} href="#projects" className="btn btn-outline-gold btn-lg px-5">View Our Projects</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ SECTION (१००% अचूक मूळ डिझाईन) ===== */}
      <section id="faq">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label"> FAQ </span>
            <h2 className="section-title">
              Frequently Asked <span className="gold">Questions</span>
            </h2>
            <p className="text-muted-light mt-3 mx-auto" style={{ maxWidth: "600px" }}>
              Find answers to the most common questions about our website development, mobile app development and digital solutions.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8" data-aos="fade-up" data-aos-delay="100">
              <div className="accordion" id="faqAcc">
                
                {/* FAQ 1 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#f1">
                      How much does a website cost?
                    </button>
                  </h2>
                  <div id="f1" className="accordion-collapse collapse show" data-bs-parent="#faqAcc">
                    <div className="accordion-body">
                      Website pricing depends on the project requirements, features and design complexity. We offer affordable solutions tailored to your business needs.
                    </div>
                  </div>
                </div>

                {/* FAQ 2 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#f2">
                      How long does it take to complete a website?
                    </button>
                  </h2>
                  <div id="f2" className="accordion-collapse collapse" data-bs-parent="#faqAcc">
                    <div className="accordion-body">
                      Most business websites are completed within 4 to 7 days depending on the project scope and required features.
                    </div>
                  </div>
                </div>

                {/* FAQ 3 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#f3">
                      Do you provide mobile-friendly websites?
                    </button>
                  </h2>
                  <div id="f3" className="accordion-collapse collapse" data-bs-parent="#faqAcc">
                    <div className="accordion-body">
                      Yes. Every website we develop is fully responsive and optimized for mobile, tablet and desktop devices.
                    </div>
                  </div>
                </div>

                {/* FAQ 4 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#f4">
                      Do you provide SEO services?
                    </button>
                  </h2>
                  <div id="f4" className="accordion-collapse collapse" data-bs-parent="#faqAcc">
                    <div className="accordion-body">
                      Yes. We provide basic SEO setup, on-page optimization, Google Business Profile assistance and digital marketing services to improve your online visibility.
                    </div>
                  </div>
                </div>

                {/* FAQ 5 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#f5">
                      Do you provide website maintenance?
                    </button>
                  </h2>
                  <div id="f5" className="accordion-collapse collapse" data-bs-parent="#faqAcc">
                    <div className="accordion-body">
                      Yes. We offer ongoing maintenance, security updates, backups and technical support to keep your website running smoothly.
                    </div>
                  </div>
                </div>

                {/* FAQ 6 */}
                <div className="accordion-item">
                  <h2 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#f6">
                      How can I get started with ProjectBazzar?
                    </button>
                  </h2>
                  <div id="f6" className="accordion-collapse collapse" data-bs-parent="#faqAcc">
                    <div className="accordion-body">
                      Simply contact us through our website, WhatsApp or email. We will discuss your requirements and provide the best solution for your business.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CONTACT SECTION (१००% अचूक मूळ इनपुट फील्ड्स) ===== */}
      <section id="contact">
        <div className="orb orb-gold" style={{ width: "400px", height: "400px", top: "-100px", left: "-150px" }}></div>

        <div className="container position-relative z-1">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="section-label ss"> Contact Us </span>
            <h2 className="section-title ss">
              Let's Discuss Your Next Project
            </h2>
            <p className="text-muted-light mt-3 mx-auto" style={{ maxWidth: "600px", color: "black !important" }}>
              Have a project in mind? Get in touch with us today. We're here to help turn your ideas into powerful digital solutions.
            </p>
          </div>

          <div className="row g-4">
            {/* Contact Information */}
            <div className="col-lg-5" data-aos="fade-right">
              <div className="contact-card h-100">
                <h5 className="fw-bold mb-4">Contact Information</h5>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><i className="bi bi-geo-alt"></i></div>
                  <div>
                    <h6>Location</h6>
                    <p>Yeola, Nashik, Maharashtra</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><i className="bi bi-telephone"></i></div>
                  <div>
                    <h6>Phone Number</h6>
                    <p>+91 XXXXX XXXXX</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><i className="bi bi-envelope"></i></div>
                  <div>
                    <h6>Email Address</h6>
                    <p>info@projectbazzar.in</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><i className="bi bi-clock"></i></div>
                  <div>
                    <h6>Working Hours</h6>
                    <p>Monday - Saturday<br />9:00 AM - 7:00 PM</p>
                  </div>
                </div>

                <div className="d-flex gap-2 mt-4">
                  <Link href="#" className="social-btn"><i className="bi bi-whatsapp"></i></Link>
                  <Link href="#" className="social-btn"><i className="bi bi-instagram"></i></Link>
                  <Link href="#" className="social-btn"><i className="bi bi-linkedin"></i></Link>
                  <Link href="#" className="social-btn"><i className="bi bi-facebook"></i></Link>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-7" data-aos="fade-left">
              <div className="contact-card">
                <div className="row g-3">
                  <div className="col-sm-6">
                    <label className="form-label"> Full Name </label>
                    <input type="text" className="form-control" placeholder="Enter your name" />
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label"> Email Address </label>
                    <input type="email" className="form-control" placeholder="Enter your email" />
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label"> Phone Number </label>
                    <input type="tel" className="form-control" placeholder="Enter your phone number" />
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label"> Service Needed </label>
                    <select className="form-select">
                      <option>Select a Service</option>
                      <option>Website Development</option>
                      <option>MERN Stack Development</option>
                      <option>Android App Development</option>
                      <option>WordPress Development</option>
                      <option>SEO & Digital Marketing</option>
                      <option>Website Maintenance</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label"> Budget Range </label>
                    <select className="form-select">
                      <option>Select Budget</option>
                      <option>Under ₹5,000</option>
                      <option>₹5,000 - ₹15,000</option>
                      <option>₹15,000 - ₹30,000</option>
                      <option>₹30,000+</option>
                    </select>
                  </div>

                  <div className="col-12">
                    <label className="form-label"> Project Details </label>
                    <textarea className="form-control" rows={5} placeholder="Tell us about your project requirements..."></textarea>
                  </div>

                  <div className="col-12">
                    <button className="btn btn-gold w-100 py-3" onClick={sendMsg}>
                      Send Inquiry <i className="bi bi-send ms-2"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <Footer/>
    </main>
  );
}