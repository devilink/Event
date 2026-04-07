"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Testimonials.module.css";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CEO, Luxe Events",
    content:
      "EventCraft transformed how we plan corporate events. The analytics alone saved us 40% on our budget while doubling engagement. Simply phenomenal.",
    rating: 5,
    color: "#7C3AED",
    bgTint: "linear-gradient(145deg, rgba(124,58,237,0.2), rgba(124,58,237,0.05))"
  },
  {
    name: "James Rodriguez",
    role: "Wedding Planner",
    content:
      "I've planned hundreds of weddings, but EventCraft made even the most complex destination weddings feel effortless. My clients are always amazed.",
    rating: 5,
    color: "#F43F5E",
    bgTint: "linear-gradient(145deg, rgba(244,63,94,0.2), rgba(244,63,94,0.05))"
  },
  {
    name: "Priya Sharma",
    role: "Festival Director",
    content:
      "Managing a 50,000-person festival used to be a nightmare. With EventCraft's real-time dashboard and vendor tools, it's now our secret weapon.",
    rating: 5,
    color: "#06B6D4",
    bgTint: "linear-gradient(145deg, rgba(6,182,212,0.2), rgba(6,182,212,0.05))"
  },
  {
    name: "Michael Chen",
    role: "Tech Conference Host",
    content:
      "The ticketing system is genius — dynamic pricing boosted our revenue by 60%. Plus the check-in QR system handled 5000 attendees without a hitch.",
    rating: 5,
    color: "#F59E0B",
    bgTint: "linear-gradient(145deg, rgba(245,158,11,0.2), rgba(245,158,11,0.05))"
  },
  {
    name: "Olivia Martinez",
    role: "Non-Profit Organizer",
    content:
      "As a small non-profit, every dollar counts. EventCraft's free tier gave us professional-grade tools that made our fundraising gala a huge success.",
    rating: 5,
    color: "#10B981",
    bgTint: "linear-gradient(145deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))"
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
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

      gsap.fromTo(
        trackRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={sectionRef} className={`section ${styles.testimonials}`}>
      <div className="container">
        <div ref={headerRef} className={styles.header}>
          <span className="section-label">💬 Testimonials</span>
          <h2 className="section-title">
            Loved by <span className="gradient-text">Event Creators</span>
          </h2>
          <p className="section-subtitle">
            Join thousands of event professionals who trust EventCraft for their
            most important moments.
          </p>
        </div>

        <div ref={trackRef} className={styles.carousel}>
          <div
            className={styles.track}
            style={{
              transform: `translateX(-${activeIndex * 100}%)`,
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className={styles.slide}>
                <div 
                  className={styles.testimonialCard}
                  style={{ "--card-bg": testimonial.bgTint } as React.CSSProperties}
                >
                  <div className={styles.stars}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className={styles.star}>
                        ★
                      </span>
                    ))}
                  </div>
                  <p className={styles.quote}>
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className={styles.author}>
                    <div
                      className={styles.authorAvatar}
                      style={{ background: testimonial.color }}
                    >
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <h4 className={styles.authorName}>{testimonial.name}</h4>
                      <span className={styles.authorRole}>
                        {testimonial.role}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.dots}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ""}`}
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
