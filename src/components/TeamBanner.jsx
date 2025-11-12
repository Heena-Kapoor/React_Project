import { useState } from "react";
import styles from "./TeamBanner.module.css";

export default function TeamBanner() {
  const [hovered, setHovered] = useState(false);

  const tags = [
    "Fun",
    "Inclusive",
    "Focused",
    "Collaborative",
    "United",
    "Vibrant",
    "Dynamic",
    "Motivated",
  ];

  return (
    <div className={styles.wrapper}>
      <div className={styles.banner}>
        <p className={styles.handText}>
          we are the team of <span className={styles.arrow}>↗</span>
        </p>

        <h1 className={styles.title}>
          20+ Talented Folks
        </h1>

        {/* Floating tags */}
        {tags.map((tag, i) => (
          <span
            key={i}
            className={`${styles.tag} ${hovered ? styles.activeTag : ""} ${
              styles[`tag${i}`]
            }`}
          >
            {tag}
          </span>
        ))}

        <p className={styles.desc}>
          From passion-driven dedication to impactful contribution,
          <br /> we do it all here. We are growing and will be excited to hear
          from you!
        </p>

        <button
          className={styles.joinBtn}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          Join our team →
        </button>
      </div>
    </div>
  );
}