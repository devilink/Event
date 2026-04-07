"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./contact.module.css";

export default function ContactPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    gsap.fromTo(heroRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 });
    gsap.fromTo(formRef.current, { x: -60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.5 });
    gsap.fromTo(infoRef.current, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.7 });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    gsap.fromTo(
      `.${styles.successMsg}`,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)" }
    );
  };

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
            <span className="section-label">📬 Contact</span>
            <h1 className="section-title">
              Get in <span className="gradient-text">Touch</span>
            </h1>
            <p className="section-subtitle" style={{ textAlign: "center" }}>
              Have a question or ready to start planning? We&apos;d love to hear from you.
            </p>
          </div>

          <div className={styles.contactGrid}>
            {!submitted ? (
              <form ref={formRef} className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formRow}>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>First Name</label>
                    <input type="text" className={styles.input} placeholder="John" required />
                  </div>
                  <div className={styles.inputGroup}>
                    <label className={styles.label}>Last Name</label>
                    <input type="text" className={styles.input} placeholder="Doe" required />
                  </div>
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Email</label>
                  <input type="email" className={styles.input} placeholder="john@example.com" required />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Event Type</label>
                  <select className={styles.select} required defaultValue="">
                    <option value="" disabled>Select event type</option>
                    <option>Corporate Event</option>
                    <option>Wedding</option>
                    <option>Conference</option>
                    <option>Festival</option>
                    <option>Private Party</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Message</label>
                  <textarea className={styles.textarea} rows={5} placeholder="Tell us about your event..." required />
                </div>
                <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                  Send Message
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </form>
            ) : (
              <div className={styles.successMsg}>
                <span className={styles.successIcon}>🎉</span>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <button className="btn-secondary" onClick={() => setSubmitted(false)}>
                  Send Another
                </button>
              </div>
            )}

            <div ref={infoRef} className={styles.infoCards}>
              <div className={styles.infoCard} style={{ "--card-bg": "linear-gradient(145deg, rgba(6,182,212,0.2), rgba(6,182,212,0.05))" } as React.CSSProperties}>
                <div className={styles.infoIcon}>📧</div>
                <h3>Email Us</h3>
                <p>hello@eventcraft.io</p>
                <p>support@eventcraft.io</p>
              </div>
              <div className={styles.infoCard} style={{ "--card-bg": "linear-gradient(145deg, rgba(16,185,129,0.2), rgba(16,185,129,0.05))" } as React.CSSProperties}>
                <div className={styles.infoIcon}>📞</div>
                <h3>Call Us</h3>
                <p>+1 (555) 123-4567</p>
                <p>Mon-Fri, 9am-6pm EST</p>
              </div>
              <div className={styles.infoCard} style={{ "--card-bg": "linear-gradient(145deg, rgba(225,29,72,0.2), rgba(225,29,72,0.05))" } as React.CSSProperties}>
                <div className={styles.infoIcon}>📍</div>
                <h3>Visit Us</h3>
                <p>123 Event Street</p>
                <p>San Francisco, CA 94107</p>
              </div>
              <div className={styles.infoCard} style={{ "--card-bg": "linear-gradient(145deg, rgba(165,125,62,0.2), rgba(165,125,62,0.05))" } as React.CSSProperties}>
                <div className={styles.infoIcon}>💬</div>
                <h3>Live Chat</h3>
                <p>Available 24/7</p>
                <p>Average response: 2 min</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
