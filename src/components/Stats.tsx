"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Stats.module.css";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 10000, suffix: "+", label: "Events Hosted", icon: "🎪", bgTint: "linear-gradient(145deg, rgba(6,182,212,0.2), rgba(6,182,212,0.05))" },
  { value: 2, suffix: "M+", label: "Happy Attendees", icon: "😊", bgTint: "linear-gradient(145deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))" },
  { value: 150, suffix: "+", label: "Cities Worldwide", icon: "🌍", bgTint: "linear-gradient(145deg, rgba(225,29,72,0.2), rgba(225,29,72,0.05))" },
  { value: 98, suffix: "%", label: "Client Satisfaction", icon: "⭐", bgTint: "linear-gradient(145deg, rgba(165,125,62,0.2), rgba(165,125,62,0.05))" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const countRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate counters
      countRefs.current.forEach((ref, i) => {
        if (!ref) return;
        const target = stats[i].value;

        gsap.fromTo(
          { val: 0 },
          { val: target },
          {
            val: target,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ref,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            onUpdate: function () {
              if (ref) {
                ref.textContent = Math.floor(this.targets()[0].val).toLocaleString();
              }
            },
          }
        );
      });

      // Card stagger
      const cards = sectionRef.current?.querySelectorAll(`.${styles.statCard}`);
      if (cards) {
        gsap.fromTo(
          Array.from(cards),
          { y: 60, opacity: 0, scale: 0.8 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: sectionRef.current,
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
    <section ref={sectionRef} className={`section ${styles.stats}`}>
      <div className={styles.bgGlow} />
      <div className="container">
        <div className={styles.grid}>
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className={styles.statCard}
              style={{ "--card-bg": stat.bgTint } as React.CSSProperties}
            >
              <div className={styles.statIcon}>{stat.icon}</div>
              <div className={styles.statValue}>
                <span ref={(el) => { countRefs.current[index] = el; }}>0</span>
                <span className={styles.suffix}>{stat.suffix}</span>
              </div>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
