"use client";

import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailPosition, setTrailingPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    // १. माऊसची पोझिशन ट्रॅक करणे
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsHidden(false);
    };

    // २. कर्सर स्क्रीनच्या बाहेर गेल्यावर लपवणे
    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    // ३. लिंक्स आणि बटन्सवर गेल्यावर मॅग्नेटिक इफेक्ट (Hover) देणे
    const addHoverEvents = () => {
      const interactiveElements = document.querySelectorAll("a, button, .btn, .dropdown-item, .social-btn, .process-step");
      interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHovered(true));
        el.addEventListener("mouseleave", () => setIsHovered(false));
      });
    };

    // सुरवातीला आणि पेजेस बदलल्यावर एलिमेंट्सना इव्हेंट्स लावणे
    addHoverEvents();

    // डॅशबोर्ड किंवा पेजेस लोड होताना काही सेकंदाचा डिले असल्यास पुन्हा चेक करणे
    const interval = setInterval(addHoverEvents, 1000);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      clearInterval(interval);
    };
  }, []);

  // ४. मागून येणाऱ्या कर्सर ट्रेलला (Smooth Follow) देणे
  useEffect(() => {
    let animationFrameId: number;
    
    const updateTrail = () => {
      setTrailingPosition((prev) => {
        // Asynchronous interpolation (Lerp Logic) - ७5% गतीने कर्सरचा पाठलाग करेल
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.25,
          y: prev.y + dy * 0.25,
        };
      });
      animationFrameId = requestAnimationFrame(updateTrail);
    };

    animationFrameId = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(animationFrameId);
  }, [position]);

  if (isHidden) return null;

  return (
    <>
      {/* मुख्य कर्सर बिंदू (Dot) */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "8px",
          height: "8px",
          backgroundColor: "var(--gold)",
          borderRadius: "50%",
          transform: `translate3d(${position.x - 4}px, ${position.y - 4}px, 0)`,
          pointerEvents: "none",
          zIndex: 10000,
          transition: "transform 0.05s ease-out, width 0.2s, height 0.05s",
          opacity: isHovered ? 0 : 1, // हॉव्हर झाल्यावर मधला डॉट गायब होईल
        }}
      />

      {/* बाहेरील मॅग्नेटिक रिंग (Neon Ring) */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: isHovered ? "50px" : "30px",
          height: isHovered ? "50px" : "30px",
          border: "1px solid var(--gold)",
          boxShadow: isHovered ? "0 0 15px var(--gold)" : "none",
          backgroundColor: isHovered ? "rgba(214, 175, 55, 0.08)" : "transparent",
          borderRadius: "50%",
          transform: `translate3d(${trailPosition.x - (isHovered ? 25 : 15)}px, ${trailPosition.y - (isHovered ? 25 : 15)}px, 0)`,
          pointerEvents: "none",
          zIndex: 9999,
          transition: "width 0.3s ease, height 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease",
        }}
      />
    </>
  );
}