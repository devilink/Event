"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./services.module.css";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: "🎪",
    title: "Corporate Events",
    description: "From product launches to annual galas, we craft corporate experiences that strengthen brands, engage stakeholders, and leave lasting impressions on every attendee.",
    features: ["Product Launches", "Team Building", "Annual Galas", "Board Retreats"],
    gradient: "linear-gradient(135deg, #7C3AED, #A78BFA)",
  },
  {
    icon: "💒",
    title: "Weddings & Celebrations",
    description: "Your dream wedding, perfectly executed. We handle every detail from venue selection to floral arrangements, creating magical moments that last a lifetime.",
    features: ["Venue Selection", "Décor Design", "Catering", "Photography"],
    gradient: "linear-gradient(135deg, #F43F5E, #FB7185)",
  },
  {
    icon: "🎵",
    title: "Concerts & Festivals",
    description: "Epic music events that move crowds. Full-scale production, sound engineering, artist management, and crowd logistics for events of any scale.",
    features: ["Sound & Lighting", "Artist Booking", "Stage Design", "Security"],
    gradient: "linear-gradient(135deg, #F59E0B, #FBBF24)",
  },
  {
    icon: "🎓",
    title: "Conferences & Summits",
    description: "Knowledge-sharing events that inspire. Multi-track scheduling, speaker management, hybrid streaming, and attendee engagement tools.",
    features: ["Speaker Management", "Hybrid Streaming", "Networking", "Workshops"],
    gradient: "linear-gradient(135deg, #06B6D4, #67E8F9)",
  },
  {
    icon: "🏆",
    title: "Award Ceremonies",
    description: "Glamorous ceremonies that celebrate excellence. Red carpet logistics, live entertainment, nominee management, and broadcast coordination.",
    features: ["Red Carpet Setup", "Live Production", "Nominee Management", "Broadcast"],
    gradient: "linear-gradient(135deg, #10B981, #34D399)",
  },
  {
    icon: "🎭",
    title: "Private Parties",
    description: "From milestone birthdays to exclusive soirées, we create personalized party experiences with unique themes, entertainment, and catering tailored to you.",
    features: ["Theme Design", "Entertainment", "Custom Menus", "Photo Booths"],
    gradient: "linear-gradient(135deg, #8B5CF6, #C084FC)",
  },
];

export default function ServicesPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 }
    );

    const cards = cardsRef.current?.children;
    if (cards) {
      gsap.fromTo(
        Array.from(cards),
        { y: 80, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <>
      <Navbar />
      <main className={styles.page}>
        <div className={styles.bgOrbs}>
          <div className={styles.orb1} />
          <div className={styles.orb2} />
        </div>

        <div className="container">
          <div ref={headerRef} className={styles.header}>
            <span className="section-label">🛠️ Services</span>
            <h1 className="section-title">
              Our <span className="gradient-text">Premium Services</span>
            </h1>
            <p className="section-subtitle" style={{ textAlign: "center" }}>
              End-to-end event management services tailored to create extraordinary experiences for every occasion.
            </p>
          </div>

          <div ref={cardsRef} className={styles.grid}>
            {services.map((service, i) => (
              <div key={i} className={styles.card}>
                <div className={styles.cardGlow} style={{ background: service.gradient }} />
                <div className={styles.cardIcon} style={{ background: service.gradient }}>
                  <span>{service.icon}</span>
                </div>
                <h3 className={styles.cardTitle}>{service.title}</h3>
                <p className={styles.cardDesc}>{service.description}</p>
                <div className={styles.features}>
                  {service.features.map((f, fi) => (
                    <span key={fi} className={styles.featureTag}>{f}</span>
                  ))}
                </div>
                <button className={styles.learnMore}>
                  Learn More
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
