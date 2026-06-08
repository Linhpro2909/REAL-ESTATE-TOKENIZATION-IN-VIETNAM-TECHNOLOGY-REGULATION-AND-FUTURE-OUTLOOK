import React from "react";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <div className={styles.logoMark}>
          <span>VT</span>
        </div>
        <div>
          <h1 className={styles.title}>VietToken AI</h1>
          <p className={styles.subtitle}>Real Estate Tokenization Agent · Vietnam</p>
        </div>
      </div>
      <div className={styles.badges}>
        <span className={styles.badge}>🇻🇳 Vietnam Market</span>
        <span className={`${styles.badge} ${styles.badgeAccent}`}>⚡ Claude AI</span>
      </div>
    </header>
  );
}
