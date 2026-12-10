import React, { useState } from "react";
import "./Home.css";

const projects = [
  {
    id: 1,
    title: "CHROMAGEDDON",
    image: "rang.png",
    description:
      "Working on Topdown 2D 3v3 Multiplayer Shooter Game with Tile Painting Features. The Project Started as Codename Rang",
    technologies: ["Unity", "C#", "Netcode for GameObjects (NGO)", "Unity Gaming Services (UGS)"],
    github: null,
    play: null,
    download: null,
    status: "Ongoing Development",
  },
  {
    id: 2,
    title: "Parkomaly",
    image: "parkomaly.png",
    description:
      "A 3D Anomaly Horror Game Made in Unity 6 for Brackeys Game Jam 2026.2 which had the theme Trust No One",
    technologies: ["Unity 3D", "C#"],
    github: null,
    play: "https://tabuutks.itch.io/parkomaly",
    download: "https://tabuutks.itch.io/parkomaly",
    status: "Play Store Release Planned",
  },
  {
    id: 3,
    title: "Untitled Cookie Game",
    image: "cookie.png",
    description:
      "A 2D Risk-Based Platformer Created in Unity 6 for Brackeys Game Jam 2025.2 which had the theme Risk it For The Biscuit",
    technologies: ["Unity", "C#"],
    github: null,
    play: "https://tabuutks.itch.io/untitled-cookie-game",
    download: "https://tabuutks.itch.io/untitled-cookie-game",
  },
  {
    id: 4,
    title: "Stellarria: Asteroid Escape",
    image: "CodenameInfiniteSpace.jpg",
    description:
      "Codename Infinite Space is now Stellarria: Asteroid Escape — a 2.5D endless runner set in deep space. Note: if 3D graphics do not render on WebGL, WebGL2 or some components may not be supported on your device; download the native build to play.",
    technologies: ["Unity 3D", "C#"],
    github: "https://github.com/TabuuTKS/Codename-Infinite-Space",
    play: "https://tabuutks.github.io/Codename-Infinite-Space-by-TabuuTKS-v0.1-Builds",
    download: "https://github.com/TabuuTKS/Codename-Infinite-Space-by-TabuuTKS-v0.1-Builds",
    status: "Sequal Planned",
  },
  {
    id: 5,
    title: "Codename Alien",
    image: "https://github.com/TabuuTKS/Codename-Alien/raw/main/Docs/DemoLevel.jpg",
    description:
      "A 2D sci-fi platformer where an alien crash-lands on a hostile planet and must gather essential resources and missing spaceship parts to escape before it is too late.",
    technologies: ["Unity", "C#", "Tilemaps", "Platformer Physics"],
    github: "https://github.com/TabuuTKS/Codename-Alien",
    play: null,
    download: "https://github.com/TabuuTKS/Codename-Alien/releases",
  },
  {
    id: 6,
    title: "Pick The Lock",
    image: "PickTheLock.jpg",
    description:
      "A lock-picking game with 3 difficulty levels. A lockpicker rotates and you press Space at picking points to unlock it.",
    technologies: ["Unity", "C#"],
    github: "https://github.com/TabuuTKS/Pick-The-Lock",
    play: null,
    download: null,
  },
];

export function Projects() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(true);

  const changeSlide = (targetIndex) => {
    if (targetIndex === current) return;
    setVisible(false);
    setTimeout(() => {
      setCurrent(targetIndex);
      setVisible(true);
    }, 220);
  };

  const handlePrev = () => {
    changeSlide((current - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    changeSlide((current + 1) % projects.length);
  };

  const active = projects[current];

  const actions = [
    active.play && { key: "play", label: "Play", href: active.play },
    active.download && { key: "download", label: "Download", href: active.download },
    active.github && { key: "github", label: "View on GitHub", href: active.github },
  ].filter(Boolean);

  return (
    <section className="projects-section container py-3" style={{ minHeight: "70vh" }}>
      <h2 className="section-heading mb-4">Projects</h2>

      <div className="project-showcase">
        <button
          type="button"
          className="project-side-btn prev-btn"
          onClick={handlePrev}
          aria-label="Previous project"
        >
          &larr;
        </button>

        <div className={`project-showcase-card fade-card ${visible ? "show" : ""}`}>
          {active.status && (
            <div className="project-status-wrap">
              <span className="project-status-flag">{active.status}</span>
            </div>
          )}

          <div className="card themed-card">
            <img
              src={active.image}
              className="card-img-top"
              alt={active.title}
            />
            <div className="card-body p-4">
              <h4 className="card-title mb-2">{active.title}</h4>
              <p className="card-text mb-3">{active.description}</p>

              <div className="mb-3">
                {active.technologies.map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="d-flex flex-wrap gap-2">
                {actions.length > 0 && (
                  <div className="d-flex flex-wrap gap-2">
                    {actions.map((action, index) => (
                      <a
                        key={action.key}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn ${index === 0 ? "btn-primary" : "btn-theme-secondary"}`}
                      >
                        {action.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="project-side-btn next-btn"
          onClick={handleNext}
          aria-label="Next project"
        >
          &rarr;
        </button>
      </div>

      {/* Project Number at Bottom */}
      <div className="project-counter-wrap">
        <div className="project-counter" aria-live="polite">
          <span className="current-num">{current + 1}</span> / {projects.length}
        </div>
      </div>
    </section>
  );
}