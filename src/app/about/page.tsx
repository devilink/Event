"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./about.module.css";

gsap.registerPlugin(ScrollTrigger);

const team = [
  { name: "Alexandra Pierce", role: "Founder & CEO", color: "#7C3AED", emoji: "👩‍💼" },
  { name: "Marcus Chen", role: "CTO", color: "#06B6D4", emoji: "👨‍💻" },
  { name: "Sofia Rodriguez", role: "Head of Design", color: "#F43F5E", emoji: "👩‍🎨" },
  { name: "David Kim", role: "VP Operations", color: "#F59E0B", emoji: "👨‍💼" },
];

const values = [
  { icon: "💡", title: "Innovation", desc: "Pushing boundaries with cutting-edge event technology" },
  { icon: "🤝", title: "Collaboration", desc: "Building together with our clients and partners" },
  { icon: "✨", title: "Excellence", desc: "Delivering nothing less than extraordinary experiences" },
  { icon: "🌍", title: "Impact", desc: "Creating meaningful connections that matter globally" },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(heroRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 });

    gsap.fromTo(storyRef.current, { y: 60, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8,
      scrollTrigger: { trigger: storyRef.current, start: "top 85%", toggleActions: "play none none reverse" },
    });

    const valueCards = valuesRef.current?.children;
    if (valueCards) {
      gsap.fromTo(Array.from(valueCards), { y: 50, opacity: 0, scale: 0.9 }, {
        y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.7)",
        scrollTrigger: { trigger: valuesRef.current, start: "top 80%", toggleActions: "play none none reverse" },
      });
    }

    const teamCards = teamRef.current?.children;
    if (teamCards) {
      gsap.fromTo(Array.from(teamCards), { y: 50, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.12,
        scrollTrigger: { trigger: teamRef.current, start: "top 80%", toggleActions: "play none none reverse" },
      });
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
          <div ref={heroRef} className={styles.hero}>
            <span className="section-label">✦ Our Story</span>
            <h1 className="section-title">
              Redefining the <span className="gradient-text">Art of Events</span>
            </h1>
            <p className={styles.heroDesc}>
              Born from a passion for creating extraordinary moments, EventCraft has
              grown from a small dream into the world&apos;s most innovative event platform.
            </p>
          </div>

          <div ref={storyRef} className={styles.story}>
            <div className={styles.storyContent}>
              <h2 className={styles.storyTitle}>Our Mission</h2>
              <p className={styles.storyText}>
                We believe every event has the power to transform lives. Our mission is to
                democratize event planning, making world-class tools accessible to everyone —
                from first-time hosts to seasoned professionals.
              </p>
              <p className={styles.storyText}>
                Founded in 2023, EventCraft has already helped over 10,000 event creators
                deliver unforgettable experiences across 150+ cities worldwide. Our AI-powered
                platform combines intuitive design with powerful analytics to make event
                planning not just easier, but extraordinary.
              </p>
            </div>
            <div className={styles.storyVisual}>
              <div className={styles.cube3d}>
                <div className={`${styles.cubeFace} ${styles.cubeFront}`}>
                  <span>🎉</span>
                </div>
                <div className={`${styles.cubeFace} ${styles.cubeBack}`}>
                  <span>🌟</span>
                </div>
                <div className={`${styles.cubeFace} ${styles.cubeLeft}`}>
                  <span>🎪</span>
                </div>
                <div className={`${styles.cubeFace} ${styles.cubeRight}`}>
                  <span>✨</span>
                </div>
                <div className={`${styles.cubeFace} ${styles.cubeTop}`}>
                  <span>🎯</span>
                </div>
                <div className={`${styles.cubeFace} ${styles.cubeBottom}`}>
                  <span>💎</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.valuesSection}>
            <h2 className={`section-title ${styles.centeredTitle}`}>
              Our <span className="gradient-text-ocean">Core Values</span>
            </h2>
            <div ref={valuesRef} className={styles.valuesGrid}>
              {values.map((v, i) => (
                <div key={i} className={styles.valueCard}>
                  <span className={styles.valueIcon}>{v.icon}</span>
                  <h3 className={styles.valueTitle}>{v.title}</h3>
                  <p className={styles.valueDesc}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.teamSection}>
            <h2 className={`section-title ${styles.centeredTitle}`}>
              Meet the <span className="gradient-text-sunset">Team</span>
            </h2>
            <div ref={teamRef} className={styles.teamGrid}>
              {team.map((member, i) => (
                <div key={i} className={styles.teamCard}>
                  <div className={styles.teamAvatar} style={{ background: member.color }}>
                    <span>{member.emoji}</span>
                  </div>
                  <h3 className={styles.teamName}>{member.name}</h3>
                  <p className={styles.teamRole}>{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
