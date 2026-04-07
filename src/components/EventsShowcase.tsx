"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./EventsShowcase.module.css";

gsap.registerPlugin(ScrollTrigger);

const events = [
  {
    title: "Krafton BGMI Championship",
    category: "Esports",
    date: "Aug 15-17, 2026",
    location: "Mumbai Arena, IND",
    attendees: "25,000+",
    image: "🎮",
    gradient: "linear-gradient(135deg, rgba(165,125,62,0.6), rgba(165,125,62,0.1))",
    bgTint: "linear-gradient(145deg, rgba(6,182,212,0.2), rgba(6,182,212,0.05))",
  },
  {
    title: "College Rivals Regionals",
    category: "Varsity Gaming",
    date: "Sep 22-24, 2026",
    location: "Bengaluru, IND",
    attendees: "10,000+",
    image: "⚔️",
    gradient: "linear-gradient(135deg, rgba(165,125,62,0.1), rgba(165,125,62,0.4))",
    bgTint: "linear-gradient(145deg, rgba(225,29,72,0.2), rgba(225,29,72,0.05))",
  },
  {
    title: "Starlight Corporate Gala",
    category: "Corporate Party",
    date: "Oct 5, 2026",
    location: "Taj Palace, Mumbai",
    attendees: "500",
    image: "🥂",
    gradient: "linear-gradient(135deg, rgba(165,125,62,0.5), rgba(165,125,62,0.1))",
    bgTint: "linear-gradient(145deg, rgba(165,125,62,0.2), rgba(165,125,62,0.05))",
  },
  {
    title: "Midnight Custom Birthday",
    category: "Private Event",
    date: "Nov 10, 2026",
    location: "Goa Resort",
    attendees: "150",
    image: "🎂",
    gradient: "linear-gradient(135deg, rgba(165,125,62,0.1), rgba(165,125,62,0.7))",
    bgTint: "linear-gradient(145deg, rgba(139,92,246,0.2), rgba(139,92,246,0.05))",
  },
];

export default function EventsShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      const cards = cardsRef.current?.children;
      if (cards) {
        Array.from(cards).forEach((card, i) => {
          gsap.fromTo(
            card,
            {
              x: i % 2 === 0 ? -100 : 100,
              opacity: 0,
              rotateY: i % 2 === 0 ? -10 : 10,
            },
            {
              x: 0,
              opacity: 1,
              rotateY: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={`section ${styles.showcase}`}>
      <div className="container">
        <div ref={headerRef} className={styles.header}>
          <span className="section-label">🌟 Showcase</span>
          <h2 className="section-title">
            Upcoming <span className="gradient-text-sunset">Featured Events</span>
          </h2>
          <p className="section-subtitle">
            Discover extraordinary events crafted by our community. From
            electrifying festivals to intimate celebrations.
          </p>
        </div>

        <div ref={cardsRef} className={styles.eventGrid}>
          {events.map((event, index) => (
            <div 
              key={index} 
              className={styles.eventCard}
              style={{ "--card-bg": event.bgTint } as React.CSSProperties}
            >
              <div
                className={styles.eventImage}
                style={{ background: event.gradient }}
              >
                <span className={styles.eventEmoji}>{event.image}</span>
                <div className={styles.eventBadge}>{event.category}</div>
              </div>
              <div className={styles.eventContent}>
                <h3 className={styles.eventTitle}>{event.title}</h3>
                <div className={styles.eventMeta}>
                  <div className={styles.metaItem}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {event.date}
                  </div>
                  <div className={styles.metaItem}>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    {event.location}
                  </div>
                </div>
                <div className={styles.eventFooter}>
                  <div className={styles.attendees}>
                    <div className={styles.avatars}>
                      {[0, 1, 2].map((a) => (
                        <div
                          key={a}
                          className={styles.avatar}
                          style={{
                            background: `hsl(${a * 120 + index * 30}, 70%, 60%)`,
                          }}
                        />
                      ))}
                    </div>
                    <span>{event.attendees} attending</span>
                  </div>
                  <button className={styles.joinBtn}>Join</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.viewAll}>
          <button className="btn-primary">
            View All Events
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
