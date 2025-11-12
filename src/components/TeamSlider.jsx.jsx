import { useState } from "react";
import styles from "./TeamSlider.module.css";

const teams = [
  {
    id: 1,
    name: "Design Dynamos",
    members: 5,
    description:
      "The artists behind the visuals. These design superheroes bring ideas to life, painting our projects with creativity and imagination.",
    image: "/images/team.png",
  },
  {
    id: 2,
    name: "Code Crusaders",
    members: 8,
    description:
      "The engineers who bring ideas to life through code. Turning caffeine into reliable software.",
    image: "/images/team.png",
  },
  {
    id: 3,
    name: "Marketing Mavericks",
    members: 6,
    description:
      "Creative minds driving our campaigns with energy, strategy, and a sprinkle of magic.",
    image: "/images/team.png",
  },
  {
    id: 4,
    name: "Support Squad",
    members: 7,
    description:
      "Our frontline heroes, ensuring every user interaction is smooth and problem-free.",
    image: "/images/team.png",
  },
  {
    id: 5,
    name: "Product Pioneers",
    members: 4,
    description:
      "Defining the vision and strategy, guiding the product from concept to launch.",
    image: "/images/team.png",
  },
  {
    id: 6,
    name: "Support Squad",
    members: 7,
    description:
      "Our frontline heroes, ensuring every user interaction is smooth and problem-free.",
    image: "/images/team.png",
  },
  {
    id: 7,
    name: "Product Pioneers",
    members: 4,
    description:
      "Defining the vision and strategy, guiding the product from concept to launch.",
    image: "/images/team.png",
  },
];

const totalTeams = teams.length;
const visiblePositions = [-2, -1, 0, 1, 2];

export default function TeamSlider() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % totalTeams);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + totalTeams) % totalTeams);
  };

  const activeTeamData = teams[current];

  return (
    <div className={styles.wrapper}>
      <div className={styles.sliderContainer}>
        <div className={styles.backgroundArc} />
        <h1 className={styles.mainTitle}>Meet our StarClinch Squads</h1>

        <div className={styles.arcContainer}>
          {teams.map((team, i) => {
            let relativeIndex = i - current;
            if (relativeIndex > totalTeams / 2) {
              relativeIndex -= totalTeams;
            } else if (relativeIndex < -totalTeams / 2) {
              relativeIndex += totalTeams;
            }

            const isVisible = visiblePositions.includes(relativeIndex);
            const isActive = relativeIndex === 0;

            if (!isVisible) return null;

            return (
              <div
                key={team.id}
                style={{ "--item-index": relativeIndex }}
                className={`${styles.teamItem} ${
                  isActive ? styles.activeCard : ""
                }`}
              >
                <div
                  className={styles.teamImage}
                  style={{
                    backgroundImage: `url(${team.image})`,
                  }}
                >
                  {isActive && (
                    <>
                      <button
                        className={`${styles.arrow} ${styles.left}`}
                        onClick={prevSlide}
                      >
                        &#10094;
                      </button>
                      <button
                        className={`${styles.arrow} ${styles.right}`}
                        onClick={nextSlide}
                      >
                        &#10095;
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className={styles.textSection}>
          <div className={styles.membersPill}>
            {activeTeamData.members} Members
          </div>
          <h2>{activeTeamData.name}</h2>
          <p>{activeTeamData.description}</p>
          <a href="#" className={styles.applyLink}>
            Our design team is growing. <span>Apply Now ▶</span>
          </a>
        </div>
      </div>
    </div>
  );
}
