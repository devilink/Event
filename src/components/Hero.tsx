"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import styles from "./Hero.module.css";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        titleRef.current,
        { y: 100, opacity: 0, rotateX: 15 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1.2, delay: 0.5 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          ctaRef.current,
          { y: 30, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6 },
          "-=0.4"
        )
        .fromTo(
          floatingRef.current?.children ? Array.from(floatingRef.current.children) : [],
          { scale: 0, opacity: 0, rotation: -180 },
          {
            scale: 1,
            opacity: 1,
            rotation: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.7)",
          },
          "-=0.5"
        );

      // 3D cube rotation
      gsap.to(cubeRef.current, {
        rotateY: 360,
        rotateX: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
      });

      // Parallax on mouse move
      const hero = heroRef.current;
      if (!hero) return;

      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const x = (clientX / innerWidth - 0.5) * 30;
        const y = (clientY / innerHeight - 0.5) * 30;

        gsap.to(floatingRef.current, {
          x: x,
          y: y,
          duration: 1,
          ease: "power2.out",
        });
      };

      hero.addEventListener("mousemove", handleMouseMove);
      return () => hero.removeEventListener("mousemove", handleMouseMove);
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className={styles.hero}>
      <div className={styles.gridPattern} />

      {/* Animated background orbs */}
      <div className={styles.bgOrbs}>
        <div className={`${styles.orb} ${styles.orb1}`} />
        <div className={`${styles.orb} ${styles.orb2}`} />
        <div className={`${styles.orb} ${styles.orb3}`} />
      </div>

      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Next-Gen Event Platform
          </div>
          <h1 ref={titleRef} className={styles.title}>
            Craft
            <span className={styles.titleGradient}> Unforgettable </span>
            <br />
            Experiences
          </h1>
          <p ref={subtitleRef} className={styles.subtitle}>
            Transform your vision into extraordinary events. From intimate
            gatherings to grand celebrations — plan, manage, and experience
            every moment with precision and style.
          </p>
          <div ref={ctaRef} className={styles.ctaGroup}>
            <button className="btn-primary">
              <span>Start Planning</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <button className="btn-secondary">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              <span>Watch Demo</span>
            </button>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>10K+</span>
              <span className={styles.statLabel}>Events Hosted</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>98%</span>
              <span className={styles.statLabel}>Satisfaction</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.stat}>
              <span className={styles.statNum}>150+</span>
              <span className={styles.statLabel}>Venues</span>
            </div>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div ref={floatingRef} className={styles.floatingElements}>
            {/* 3D Cube */}
            <div ref={cubeRef} className={styles.cube}>
              <div className={`${styles.cubeFace} ${styles.front}`} />
              <div className={`${styles.cubeFace} ${styles.back}`} />
              <div className={`${styles.cubeFace} ${styles.right}`} />
              <div className={`${styles.cubeFace} ${styles.left}`} />
              <div className={`${styles.cubeFace} ${styles.top}`} />
              <div className={`${styles.cubeFace} ${styles.bottom}`} />
            </div>

            {/* Floating Cards */}
            <div className={`${styles.floatCard} ${styles.card1}`}>
              <div className={styles.floatCardIcon}>🎉</div>
              <span>Party</span>
            </div>
            <div className={`${styles.floatCard} ${styles.card2}`}>
              <div className={styles.floatCardIcon}>🎵</div>
              <span>Music</span>
            </div>
            <div className={`${styles.floatCard} ${styles.card3}`}>
              <div className={styles.floatCardIcon}>📍</div>
              <span>Venues</span>
            </div>
            <div className={`${styles.floatCard} ${styles.card4}`}>
              <div className={styles.floatCardIcon}>✨</div>
              <span>Magic</span>
            </div>

            {/* Orbiting Rings */}
            <div className={styles.orbitRing}>
              <div className={styles.orbitDot} />
            </div>
            <div className={`${styles.orbitRing} ${styles.orbitRing2}`}>
              <div className={styles.orbitDot} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollDot} />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
