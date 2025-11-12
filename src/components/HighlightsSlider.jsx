import { useState } from "react";
import styles from "./HighlightsSlider.module.css";

const slides = [
  {
    id: 1,
    textContent: "Kapil Sharma hosted by XYZ performed at Pune.",
    name: "Kapil Sharma",
    location: "Pune.",
    date: "14 March 2023",
    image: "/images/img6.png",
  },
  {
    id: 2,
    textContent: "Zakir Khan for an event hosted by XYZ performed at Pune.",
    name: "Zakir Khan",
    location: "Pune.",
    date: "22 April 2023",
    image: "/images/img7.png",
  },
  {
    id: 3,
    textContent: "Nora Fatehi for an event hosted by XYZ performed at Pune.",
    name: "Nora Fatehi",
    location: "Pune.",
    date: "18 June 2023",
    image: "/images/img8.png",
  },
];

export default function HighlightsSlider() {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(false);

  const nextSlide = () => {
    setFade(true);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setFade(false);
    }, 400);
  };

  const prevSlide = () => {
    setFade(true);
    setTimeout(() => {
      setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
      setFade(false);
    }, 400);
  };

  const { textContent, name, location, date, image } = slides[current];

  const getFormattedText = () => {
    let formattedText = textContent;
    const locationRegex = new RegExp(`at ${location.replace(".", "\\.")}$`);

    formattedText = formattedText.replace(
      locationRegex,
      `<span class="${styles.highlightedLocation}">at ${location}</span>`
    );

    formattedText = formattedText.replace(
      name,
      `<span class="${styles.highlightedName}">${name}</span>`
    );
    return { __html: formattedText };
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.ribbonTop}>
        <span>
          ★ HEADLIGHTS OF TODAY ★ HEADLIGHTS OF TODAY ★ HEADLIGHTS OF TODAY ★
          HEADLIGHTS OF TODAY ★ HEADLIGHTS OF TODAY ★
        </span>
      </div>
      <div className={styles.ribbonBottom}>
        <span>
          ★ HEADLIGHTS OF TODAY ★ HEADLIGHTS OF TODAY ★ HEADLIGHTS OF TODAY ★
          HEADLIGHTS OF TODAY ★ HEADLIGHTS OF TODAY ★
        </span>
      </div>

      <h2 className={styles.heading}>
        <span>Recent shows made star-studded</span>
        <br />
        <span>via StarClinch</span>
      </h2>

      <div className={`${styles.slider} ${fade ? styles.fade : ""}`}>
        <button
          className={`${styles.arrow} ${styles.left}`}
          onClick={prevSlide}
        >
          &#10094;
        </button>

        <div className={styles.imageContainer}>
          <img src={image} alt={name} />
        </div>

        <div className={styles.text}>
          <p
            className={styles.fullTextContent}
            dangerouslySetInnerHTML={getFormattedText()}
          />

          <div className={styles.date}>
            <span>📅</span> {date}
          </div>
        </div>

        <button
          className={`${styles.arrow} ${styles.right}`}
          onClick={nextSlide}
        >
          &#10095;
        </button>
      </div>
    </div>
  );
}
