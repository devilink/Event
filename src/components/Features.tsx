"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Features.module.css";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: "🎮",
    title: "Esports Tournaments",
    description:
      "End-to-end management for major gaming tournaments. We handle Krafton BGMI, College Rivals, FIFA, and Honor of Kings with high-octane production values and seamless execution.",
    gradient: "linear-gradient(135deg, rgba(165,125,62,0.1), rgba(165,125,62,0.6))",
    bgTint: "linear-gradient(145deg, rgba(165,125,62,0.2), rgba(165,125,62,0.05))",
    color: "var(--primary-light)",
  },
  {
    icon: "🎨",
    title: "Premade & Custom Themes",
    description:
      "Choose from our curated collection of luxury themes or fully customize every aspect of your event. From lighting concepts to physical stage design.",
    gradient: "linear-gradient(135deg, rgba(165,125,62,0.1), rgba(165,125,62,0.4))",
    bgTint: "linear-gradient(145deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))",
    color: "var(--primary)",
  },
  {
    icon: "🥂",
    title: "Corporate Parties",
    description:
      "Elevate your brand with premium corporate galas, award ceremonies, and holiday parties.",
    gradient: "linear-gradient(135deg, rgba(165,125,62,0.1), rgba(165,125,62,0.3))",
    bgTint: "linear-gradient(145deg, rgba(59,130,246,0.2), rgba(59,130,246,0.05))",
    color: "var(--primary)",
  },
  {
    icon: "🎂",
    title: "Private Birthdays",
    description:
      "Exclusive, custom private birthday experiences tailored to your wildest imaginations.",
    gradient: "linear-gradient(135deg, rgba(165,125,62,0.1), rgba(165,125,62,0.3))",
    bgTint: "linear-gradient(145deg, rgba(225,29,72,0.2), rgba(225,29,72,0.05))",
    color: "var(--primary)",
  },
  {
    icon: "🎟️",
    title: "Ticketing & RSVPs",
    description:
      "Built-in robust ticketing with VIP tiers, dynamic pricing, and intelligent RSVP tracking. Maximize your event's revenue while minimizing friction.",
    gradient: "linear-gradient(135deg, rgba(165,125,62,0.1), rgba(165,125,62,0.4))",
    bgTint: "linear-gradient(145deg, rgba(139,92,246,0.2), rgba(139,92,246,0.05))",
    color: "var(--primary-light)",
  },
  {
    icon: "🤝",
    title: "Elite Vendor Network",
    description:
      "Get exclusive access to our handpicked roster of elite vendors—from five-star caterers to award-winning photographers—ensuring your event is flawless.",
    gradient: "linear-gradient(135deg, rgba(165,125,62,0.1), rgba(165,125,62,0.5))",
    bgTint: "linear-gradient(145deg, rgba(6,182,212,0.2), rgba(6,182,212,0.05))",
    color: "var(--primary)",
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Cards staggered reveal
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={`section ${styles.features}`}>
      <div className="container">
        <div ref={headerRef} className={styles.header}>
          <span className="section-label">⚡ Features</span>
          <h2 className="section-title">
            Everything You Need to
            <span className="gradient-text"> Create Magic</span>
          </h2>
          <p className="section-subtitle">
            Our comprehensive suite of tools empowers you to plan, execute, and
            manage events of any scale with ease and confidence.
          </p>
        </div>

        <div ref={cardsRef} className={styles.grid}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={styles.card} 
              style={{ "--card-bg": feature.bgTint } as React.CSSProperties}
            >
              <div
                className={styles.cardGlow}
                style={{ background: feature.gradient }}
              />
              <div
                className={styles.cardIcon}
                style={{ background: feature.gradient }}
              >
                <span>{feature.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
              <div className={styles.cardLink} style={{ color: feature.color }}>
                Learn more
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
