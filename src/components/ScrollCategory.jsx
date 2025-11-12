import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { id: 1, title: "Comedians", img: "/images/img1.png" },
  { id: 2, title: "Singers", img: "/images/img2.png" },
  { id: 3, title: "Dancers", img: "/images/img8.png" },
];

const ScrollCategory = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleWheel = (e) => {
      if (scrolling) return;
      setScrolling(true);

      if (e.deltaY > 0) {
        setCurrentIndex((prev) =>
          prev === categories.length - 1 ? prev : prev + 1
        );
      } else {
        setCurrentIndex((prev) => (prev === 0 ? 0 : prev - 1));
      }
      setTimeout(() => setScrolling(false), 800);
    };

    window.addEventListener("wheel", handleWheel);
    return () => window.removeEventListener("wheel", handleWheel);
  }, [scrolling]);

  const current = categories[currentIndex];

  return (
    <div
      style={{
        height: "120vh",
        backgroundColor: "#080810",
        color: "white",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "80px",
              position: "relative",
            }}
          >
            <motion.h1
              key={current.title}
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.7 }}
              style={{
                fontSize: "7rem",
                fontWeight: "600",
                textTransform: "uppercase",
                lineHeight: "1",
                position: "absolute",
                left: "-4%",
                top: "74%",
                transform: "translateY(-50%)",
                zIndex: 3,
                background:
                  "linear-gradient(to right, #fff 50%, transparent 50%)",
                WebkitBackgroundClip: "text",
                color: "transparent",
                WebkitTextStroke: "2px #fff",
                whiteSpace: "nowrap",
              }}
            >
              {current.title}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.7 }}
              style={{
                width: "550px",
                height: "550px",
                borderRadius: "50%",
                border: "3px solid rgba(255,255,255,0.15)",
                overflow: "hidden",
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                boxShadow: "0 0 50px rgba(255,255,255,0.15)",
              }}
            >
              <img
                src={current.img}
                alt={current.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />

              <motion.div
                key={`overlay-${current.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.25 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "radial-gradient(circle, rgba(255,105,180,0.5) 0%, transparent 70%)",
                }}
              />

              <motion.div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  border: "2px dashed rgba(255, 105, 180, 0.4)",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.6 }}
              style={{
                maxWidth: "380px",
                lineHeight: "1.4",
                zIndex: 2,
              }}
            >
              <p
                style={{
                  fontSize: "3rem",
                  margin: 0,
                }}
              >
                <span style={{ color: "#cfcfcf" }}>Choose from </span>
                <span style={{ color: "#ffffff" }}>100+ Categories</span>
              </p>

              <a
                href="#"
                style={{
                  display: "inline-block",
                  color: "#ff80ab",
                  textDecoration: "none",
                  fontWeight: "500",
                  fontSize: "1.8rem",
                  marginTop: "10px",
                  transition: "color 0.3s ease",
                }}
                onMouseOver={(e) => (e.target.style.color = "#ffc1e3")}
                onMouseOut={(e) => (e.target.style.color = "#ff80ab")}
              >
                Explore all categories →
              </a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ScrollCategory;
