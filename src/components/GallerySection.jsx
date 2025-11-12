import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const GallerySection = () => {
  const [activeTab, setActiveTab] = useState("photos");

  // --- PHOTOS DATA ---
  const photos = [
    { id: 1, img: "/images/img4.png", shape: "square" },
    { id: 2, img: "/images/img5.png", shape: "circle" },
    { id: 3, img: "/images/img4.png", shape: "square" },
    { id: 4, img: "/images/img5.png", shape: "circle" },
    { id: 5, img: "/images/img3.png", shape: "square" },
    { id: 6, img: "/images/img1.png", shape: "circle" },
    { id: 7, img: "/images/img3.png", shape: "square" },
    { id: 8, img: "/images/img1.png", shape: "circle" },
  ];

  // --- VIDEOS DATA ---
  const videos = [
    { id: 1, video: "/images/img1.png", thumbnail: "/images/img1.png" },
    { id: 2, video: "/images/img1.png", thumbnail: "/images/img1.png" },
    { id: 3, video: "/images/img1.png", thumbnail: "/images/img1.png" },
  ];

  return (
    <div
      style={{
        position: "relative",
        background: "#080810",
        borderTopLeftRadius: "50% 85%",
        borderTopRightRadius: "50% 85%",
        padding: "100px 0 100px",
        color: "white",
        marginTop: "-100px",
        border: "0.1px solid #34345e",
        borderBottom: 'none'
      }}
    >
      {/* TABS */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "60px",
        }}
      >
        <div
          style={{
            backgroundColor: "#1b1b1b",
            borderRadius: "40px",
            padding: "6px",
            display: "flex",
            gap: "10px",
            boxShadow: "0px 5px 15px rgba(0,0,0,0.4)",
          }}
        >
          {["photos", "videos"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: "10px 28px",
                borderRadius: "30px",
                border: "none",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "500",
                background:
                  activeTab === tab
                    ? "linear-gradient(135deg, #ffffff, #f48fb1)"
                    : "transparent",
                color: activeTab === tab ? "#000" : "#aaa",
                transition: "all 0.3s ease",
              }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* GRID CONTENT */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "30px",
          justifyItems: "center",
          alignItems: "center",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <AnimatePresence mode="wait">
          {activeTab === "photos"
            ? photos.map((photo) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    width: "200px",
                    height: "200px",
                    border: "0.1px solid #c3c3c3",
                    borderRadius:
                      photo.shape === "circle" ? "50% 50% 0% 50%" : "16px",
                    overflow: "hidden",
                    filter: photo.gray ? "grayscale(100%)" : "none",
                    boxShadow: photo.gray
                      ? "0px 0px 10px rgba(255,255,255,0.05)"
                      : "0px 0px 25px rgba(244,143,177,0.3)",
                  }}
                >
                  <img
                    src={photo.img}
                    alt={photo.id}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </motion.div>
              ))
            : videos.map((vid) => (
                <motion.div
                  key={vid.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    position: "relative",
                    width: "260px",
                    height: "320px",
                    borderRadius: "16px",
                    overflow: "hidden",
                    boxShadow: "0px 0px 20px rgba(255,255,255,0.1)",
                    background: "#000",
                    border: "0.1px solid #c3c3c3",
                  }}
                >
                  <video
                    src={vid.video}
                    poster={vid.thumbnail}
                    muted
                    loop
                    preload="metadata"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      filter: "grayscale(100%) brightness(0.8)",
                      transition: "filter 0.4s ease",
                    }}
                    onMouseOver={(e) => {
                      e.target.play();
                      e.target.style.filter = "grayscale(0%) brightness(1)";
                    }}
                    onMouseOut={(e) => {
                      e.target.pause();
                      e.target.currentTime = 0;
                      e.target.style.filter = "grayscale(100%) brightness(0.8)";
                    }}
                  ></video>
                </motion.div>
              ))}
        </AnimatePresence>
      </div>

      {/* PAGINATION */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "50px",
          gap: "10px",
        }}
      >
        {[1, 2, 3].map((dot) => (
          <div
            key={dot}
            style={{
              width: dot === 2 ? "30px" : "12px",
              height: "10px",
              borderRadius: "20px",
              backgroundColor: dot === 2 ? "#f48fb1" : "#444",
              transition: "all 0.3s ease",
            }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default GallerySection;
