import { motion } from "framer-motion";
import styles from "./LateNightSection.module.css";

const items = [
  {
    id: 1,
    title: "Late Night Maggie",
    subtitle: "Party for the boost",
    img: "/images/maggie.png",
    rotate: 8,
  },
  {
    id: 2,
    title: "Late Night Maggie",
    subtitle: "Party for the boost",
    img: "/images/maggie.png",
    rotate: -8,
  },
  {
    id: 3,
    title: "Late Night Maggie",
    subtitle: "Party for the boost",
    img: "/images/maggie.png",
    rotate: 8,
  },
  {
    id: 4,
    title: "Late Night Maggie",
    subtitle: "Party for the boost",
    img: "/images/maggie.png",
    rotate: -8,
  },
];

const LateNightSection = () => {
  return (
    <div className={styles.lateNightRoot}>
      <svg
        className={styles.verticalLine}
        viewBox="0 0 200 1200"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Gradient for white-gray glow */}
          <linearGradient id="glowLine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="50%" stopColor="#d9d9d9" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#a0a0a0" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* curve */}
        <path
          d="
      M100,0
      C160,150 40,300 100,450
      C160,600 40,750 100,900
      C160,1050 40,1200 100,1350
    "
          stroke="url(#glowLine)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* === Cards === */}
      <div className={styles.lateNightItems}>
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            className={`${styles.lateNightCard} ${
              index % 2 === 0 ? styles.leftAlign : styles.rightAlign
            }`}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            whileHover="hover"
          >
            <motion.div className={styles.cardContent}>
              <motion.div
                className={styles.lateNightImg}
                style={{ transform: `rotate(${item.rotate}deg)` }}
                variants={{
                  hover: {
                    rotate: -item.rotate,
                    scale: 1.1,
                    transition: { duration: 0.6, ease: "easeInOut" },
                  },
                }}
              >
                <img src={item.img} alt={item.title} />
              </motion.div>

              <motion.div
                className={styles.lateNightText}
                variants={{
                  hover: {
                    color: "#fff",
                    transition: { duration: 0.3 },
                  },
                }}
              >
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LateNightSection;
