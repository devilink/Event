"use client";

import Link from "next/link";
import styles from "./Footer.module.css";

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "Changelog", "API Docs"],
  Company: ["About Us", "Careers", "Blog", "Press Kit", "Partners"],
  Resources: ["Help Center", "Templates", "Tutorials", "Community", "Status"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <Link href="/" className={styles.logo}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <defs>
                  <linearGradient
                    id="footerLogoGrad"
                    x1="0"
                    y1="0"
                    x2="32"
                    y2="32"
                  >
                    <stop offset="0%" stopColor="#C5A059" />
                    <stop offset="100%" stopColor="#A57D3E" />
                  </linearGradient>
                </defs>
                <path
                  d="M16 2L28 8V24L16 30L4 24V8L16 2Z"
                  fill="url(#footerLogoGrad)"
                />
                <path
                  d="M16 8L22 11V21L16 24L10 21V11L16 8Z"
                  fill="white"
                  fillOpacity="0.3"
                />
              </svg>
              <span className={styles.logoText}>
                Event<span className={styles.logoAccent}>Craft</span>
              </span>
            </Link>
            <p className={styles.brandDesc}>
              Empowering event creators worldwide with cutting-edge tools to
              plan, manage, and deliver unforgettable experiences.
            </p>
            <div className={styles.social}>
              {["X", "In", "Fb", "Ig"].map((icon) => (
                <a key={icon} href="#" className={styles.socialLink}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          <div className={styles.footerLinks}>
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className={styles.linkColumn}>
                <h4 className={styles.linkTitle}>{category}</h4>
                <ul className={styles.linkList}>
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className={styles.link}>
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© 2026 EventCraft. All rights reserved.</p>
          <p className={styles.madeWith}>
            Made with <span className={styles.heart}>♥</span> for event creators
          </p>
        </div>
      </div>
    </footer>
  );
}
