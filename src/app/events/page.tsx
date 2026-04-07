"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./events.module.css";

gsap.registerPlugin(ScrollTrigger);

const categories = ["All", "Conference", "Music", "Wedding", "Corporate", "Workshop", "Festival"];

const allEvents = [
  { title: "Aurora Music Festival", category: "Music", date: "May 20-22, 2026", location: "Ibiza, Spain", attendees: "25,000+", emoji: "🎶", gradient: "linear-gradient(135deg, #7C3AED, #EC4899)", price: "$149" },
  { title: "TechForward Summit", category: "Conference", date: "Jun 8-10, 2026", location: "Austin, TX", attendees: "8,000+", emoji: "💡", gradient: "linear-gradient(135deg, #06B6D4, #3B82F6)", price: "$299" },
  { title: "Garden of Eden Wedding Expo", category: "Wedding", date: "Jul 15, 2026", location: "Bali, Indonesia", attendees: "500", emoji: "🌸", gradient: "linear-gradient(135deg, #F43F5E, #F59E0B)", price: "Free" },
  { title: "StartupGrind Networking Night", category: "Corporate", date: "Aug 3, 2026", location: "London, UK", attendees: "1,200+", emoji: "🚀", gradient: "linear-gradient(135deg, #10B981, #06B6D4)", price: "$49" },
  { title: "Design Systems Workshop", category: "Workshop", date: "Sep 12, 2026", location: "Berlin, Germany", attendees: "200", emoji: "🎨", gradient: "linear-gradient(135deg, #8B5CF6, #EC4899)", price: "$89" },
  { title: "Neon Nights EDM Festival", category: "Festival", date: "Oct 1-3, 2026", location: "Las Vegas, NV", attendees: "40,000+", emoji: "🌃", gradient: "linear-gradient(135deg, #F59E0B, #EF4444)", price: "$199" },
  { title: "AI & Future Conference", category: "Conference", date: "Nov 5-7, 2026", location: "Singapore", attendees: "6,000+", emoji: "🤖", gradient: "linear-gradient(135deg, #3B82F6, #7C3AED)", price: "$349" },
  { title: "Sunset Beach Wedding Showcase", category: "Wedding", date: "Nov 20, 2026", location: "Maldives", attendees: "300", emoji: "🌅", gradient: "linear-gradient(135deg, #F97316, #F43F5E)", price: "Free" },
  { title: "Corporate Leadership Summit", category: "Corporate", date: "Dec 1-2, 2026", location: "Dubai, UAE", attendees: "3,000+", emoji: "🏆", gradient: "linear-gradient(135deg, #F59E0B, #10B981)", price: "$499" },
];

export default function EventsPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredEvents = activeCategory === "All"
    ? allEvents
    : allEvents.filter((e) => e.category === activeCategory);

  useEffect(() => {
    gsap.fromTo(
      headerRef.current,
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 }
    );
  }, []);

  useEffect(() => {
    const cards = gridRef.current?.children;
    if (cards) {
      gsap.fromTo(
        Array.from(cards),
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    }
  }, [activeCategory]);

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
            <span className="section-label">🎪 Explore</span>
            <h1 className="section-title">
              Discover <span className="gradient-text">Amazing Events</span>
            </h1>
            <p className="section-subtitle" style={{ textAlign: "center" }}>
              Find your next unforgettable experience from our curated collection of events worldwide.
            </p>

            <div className={styles.filters}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`${styles.filterBtn} ${activeCategory === cat ? styles.active : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div ref={gridRef} className={styles.grid}>
            {filteredEvents.map((event, i) => (
              <div key={`${event.title}-${i}`} className={styles.card}>
                <div className={styles.cardImage} style={{ background: event.gradient }}>
                  <span className={styles.emoji}>{event.emoji}</span>
                  <div className={styles.cardBadge}>{event.category}</div>
                  <div className={styles.priceBadge}>{event.price}</div>
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>{event.title}</h3>
                  <div className={styles.meta}>
                    <span>📅 {event.date}</span>
                    <span>📍 {event.location}</span>
                    <span>👥 {event.attendees}</span>
                  </div>
                  <div className={styles.cardFooter}>
                    <button className={styles.registerBtn}>Register Now</button>
                    <button className={styles.detailsBtn}>Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
