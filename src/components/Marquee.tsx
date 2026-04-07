"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Marquee.module.css";

gsap.registerPlugin(ScrollTrigger);

const partners = [
  "Google", "Spotify", "Airbnb", "Stripe", "Netflix",
  "Slack", "Figma", "Adobe", "Shopify", "Uber",
];

export default function Marquee() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.marquee}>
      <div className="container">
        <p className={styles.label}>Trusted by innovative teams worldwide</p>
      </div>
      <div className={styles.track}>
        <div className={styles.slide}>
          {[...partners, ...partners].map((name, i) => (
            <span key={i} className={styles.partner}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
