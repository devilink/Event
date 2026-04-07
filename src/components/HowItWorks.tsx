"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HowItWorks.module.css";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Create Your Event",
    description:
      "Set up your event in minutes with our intuitive builder. Choose a template, set the date, and customize every detail.",
    icon: "✏️",
  },
  {
    number: "02",
    title: "Customize & Design",
    description:
      "Pick themes, layouts, and branding. Our AI assistant suggests the perfect combinations for your event type.",
    icon: "🎨",
  },
  {
    number: "03",
    title: "Invite & Manage",
    description:
      "Send beautiful invitations, manage RSVPs, and coordinate with vendors — all from one powerful dashboard.",
    icon: "📬",
  },
  {
    number: "04",
    title: "Experience the Magic",
    description:
      "Go live with confidence. Real-time tools, check-ins, and analytics ensure your event runs flawlessly.",
    icon: "🎆",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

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

      // Animate the progress line
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power2.inOut",
          transformOrigin: "top",
          scrollTrigger: {
            trigger: stepsRef.current,
            start: "top 75%",
            end: "bottom 50%",
            scrub: 1,
          },
        }
      );

      // Animate steps
      const stepCards = stepsRef.current?.querySelectorAll(`.${styles.step}`);
      if (stepCards) {
        Array.from(stepCards).forEach((card, i) => {
          gsap.fromTo(
            card,
            { x: i % 2 === 0 ? -80 : 80, opacity: 0 },
            {
              x: 0,
              opacity: 1,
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
    <section ref={sectionRef} className={`section ${styles.howItWorks}`}>
      <div className="container">
        <div ref={headerRef} className={styles.header}>
          <span className="section-label">🔮 Process</span>
          <h2 className="section-title">
            How <span className="gradient-text-ocean">It Works</span>
          </h2>
          <p className="section-subtitle">
            Four simple steps to transform your ideas into spectacular events
          </p>
        </div>

        <div ref={stepsRef} className={styles.stepsContainer}>
          <div ref={lineRef} className={styles.progressLine} />
          {steps.map((step, index) => (
            <div
              key={index}
              className={`${styles.step} ${index % 2 === 1 ? styles.stepRight : ""}`}
            >
              <div className={styles.stepNumber}>{step.number}</div>
              <div className={styles.stepCard}>
                <div className={styles.stepIcon}>{step.icon}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
