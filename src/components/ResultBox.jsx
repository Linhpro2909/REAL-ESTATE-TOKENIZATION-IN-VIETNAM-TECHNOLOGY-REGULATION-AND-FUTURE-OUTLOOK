import React from "react";
import styles from "./ResultBox.module.css";

export default function ResultBox({ title, icon, content, isLoading }) {
  if (!content && !isLoading) return null;
  return (
    <div className={styles.box}>
      <div className={styles.header}>
        <span className={styles.icon}>{icon}</span>
        <h3 className={styles.title}>{title}</h3>
        {isLoading && <span className={styles.loader} />}
      </div>
      {isLoading ? (
        <div className={styles.skeleton}>
          <div className={styles.line} style={{ width: "90%" }} />
          <div className={styles.line} style={{ width: "75%" }} />
          <div className={styles.line} style={{ width: "85%" }} />
          <div className={styles.line} style={{ width: "60%" }} />
          <div className={styles.line} style={{ width: "80%" }} />
        </div>
      ) : (
        <pre className={styles.content}>{content}</pre>
      )}
    </div>
  );
}
