import React from "react";
import styles from "./MetricCard.module.css";

export default function MetricCard({ label, value, color = "default" }) {
  return (
    <div className={`${styles.card} ${styles[color]}`}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}
