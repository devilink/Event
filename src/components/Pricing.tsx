"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Pricing.module.css";

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Perfect for personal events and small gatherings",
    features: [
      "Up to 3 events/month",
      "50 guests per event",
      "Basic templates",
      "Email invitations",
      "RSVP tracking",
    ],
    cta: "Get Started Free",
    popular: false,
    gradient: "linear-gradient(135deg, rgba(6,182,212,1), rgba(59,130,246,1))",
    bgTint: "linear-gradient(145deg, rgba(6,182,212,0.15), rgba(6,182,212,0.05))",
  },
  {
    name: "Professional",
    price: "$29",
    period: "/month",
    description: "For growing event planners and small businesses",
    features: [
      "Unlimited events",
      "500 guests per event",
      "Premium templates",
      "Custom branding",
      "Analytics dashboard",
      "Vendor management",
      "Priority support",
    ],
    cta: "Start Free Trial",
    popular: true,
    gradient: "linear-gradient(135deg, rgba(165,125,62,1), rgba(165,125,62,0.6))",
    bgTint: "linear-gradient(145deg, rgba(165,125,62,0.2), rgba(165,125,62,0.05))",
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "/month",
    description: "For agencies and large-scale event management",
    features: [
      "Everything in Pro",
      "Unlimited guests",
      "White-label solution",
      "API access",
      "Dedicated manager",
      "Custom integrations",
      "SLA guarantee",
      "Team collaboration",
    ],
    cta: "Contact Sales",
    popular: false,
    gradient: "linear-gradient(135deg, rgba(225,29,72,1), rgba(244,63,94,1))",
    bgTint: "linear-gradient(145deg, rgba(225,29,72,0.15), rgba(225,29,72,0.05))",
  },
];

export default function Pricing() {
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
        gsap.fromTo(
          Array.from(cards),
          { y: 80, opacity: 0, rotateX: 10 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.15,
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
    <section ref={sectionRef} className={`section ${styles.pricing}`}>
      <div className="container">
        <div ref={headerRef} className={styles.header}>
          <span className="section-label">💎 Pricing</span>
          <h2 className="section-title">
            Simple, <span className="gradient-text">Transparent Pricing</span>
          </h2>
          <p className="section-subtitle">
            Choose the perfect plan for your event ambitions. Upgrade or
            downgrade anytime.
          </p>
        </div>

        <div ref={cardsRef} className={styles.grid}>
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`${styles.card} ${plan.popular ? styles.popular : ""}`}
              style={{ "--card-bg": plan.bgTint } as React.CSSProperties}
            >
              {plan.popular && (
                <div className={styles.popularBadge}>Most Popular</div>
              )}
              <div
                className={styles.cardTop}
                style={plan.popular ? { background: plan.gradient } : {}}
              >
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.priceRow}>
                  <span className={styles.price}>{plan.price}</span>
                  <span className={styles.period}>{plan.period}</span>
                </div>
                <p className={styles.planDesc}>{plan.description}</p>
              </div>
              <div className={styles.cardBody}>
                <ul className={styles.featureList}>
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className={styles.feature}>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={plan.popular ? "#7C3AED" : "#10B981"}
                        strokeWidth="2.5"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={styles.planBtn}
                  style={
                    plan.popular
                      ? { background: plan.gradient, color: "white" }
                      : {}
                  }
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
