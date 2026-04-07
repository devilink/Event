"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useTheme } from "next-themes";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    gsap.fromTo(
      nav,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
    );

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}
    >
      <div className={styles.navInner}>
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
                  <stop offset="0%" stopColor="#C5A059" />
                  <stop offset="100%" stopColor="#A57D3E" />
                </linearGradient>
              </defs>
              <path
                d="M16 2L28 8V24L16 30L4 24V8L16 2Z"
                fill="url(#logoGrad)"
              />
              <path
                d="M16 8L22 11V21L16 24L10 21V11L16 8Z"
                fill="currentColor"
                fillOpacity="0.3"
              />
            </svg>
          </div>
          <span className={styles.logoText}>
            Event<span className={styles.logoAccent}>Craft</span>
          </span>
        </Link>

        <div className={`${styles.navLinks} ${menuOpen ? styles.open : ""}`}>
          <Link href="/" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Home
          </Link>
          <Link href="/events" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Events
          </Link>
          <Link href="/services" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Services
          </Link>
          <Link href="/about" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link href="/contact" className={styles.navLink} onClick={() => setMenuOpen(false)}>
            Contact
          </Link>
        </div>

        <div className={styles.navActions}>
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={styles.themeToggle}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          )}
          <Link href="/events" className={styles.btnNav}>
            Get Started
          </Link>
          <button
            className={`${styles.menuToggle} ${menuOpen ? styles.active : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
             <span />
             <span />
             <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
