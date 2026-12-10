import React, { useState } from "react";
import "./Home.css";

const sideProjects = [
  {
    id: 1,
    title: "TicTacToe - JavaProject",
    image: "TicTacToe.jpg",
    description:
      "A Tic Tac Toe game built with Java and JavaFX. It started as a console app and evolved into a JavaFX application—marking the shift from college assignments to standalone projects.",
    technologies: ["Java 17", "JavaFX 21", "SceneBuilder", "CSS"],
    github: "https://github.com/TabuuTKS/TicTacToe-JavaProject",
  },
  {
    id: 2,
    title: "Data Structure Simulator",
    image: "DS-Simulator.jpg",
    description:
      "An interactive menu-driven simulator for core data structures, allowing users to test operations on Arrays, Linked Lists, Stacks, Queues, and more.",
    technologies: ["C", "DSA", "Visual Studio"],
    github: "https://github.com/TabuuTKS/DataStructure-Simulator",
    download: "https://github.com/TabuuTKS/DataStructure-Simulator/releases/download/Release/DataStructure.Simulator.exe",
  },
  {
    id: 3,
    title: "Flappy Bird Clone",
    image: "FlappyBirdClone.jpg",
    description:
      "My first Unity Engine project—where I learned Unity fundamentals from GameObjects and components to prefabs and gameplay loops.",
    technologies: ["Unity", "C#"],
    github: "https://github.com/TabuuTKS/Flappy-Bird-Clone",
    download: "https://github.com/TabuuTKS/Flappy-Bird-Clone/releases",
  },
];

export function SideProjects() {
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
    changeSlide((current - 1 + sideProjects.length) % sideProjects.length);
  };

  const handleNext = () => {
    changeSlide((current + 1) % sideProjects.length);
  };

  const active = sideProjects[current];

  const actions = [
    active.play && { key: "play", label: "Play", href: active.play },
    active.download && { key: "download", label: "Download", href: active.download },
    active.github && { key: "github", label: "View on GitHub", href: active.github },
  ].filter(Boolean);

  return (
    <section className="projects-section container py-3" style={{ minHeight: "70vh" }}>
      <h2 className="section-heading mb-4">Side Projects / Clones</h2>

      <div className="project-showcase">
        <button
          type="button"
          className="project-side-btn prev-btn"
          onClick={handlePrev}
          aria-label="Previous side project"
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
          aria-label="Next side project"
        >
          &rarr;
        </button>
      </div>

      {/* Project Number at Bottom */}
      <div className="project-counter-wrap">
        <div className="project-counter" aria-live="polite">
          <span className="current-num">{current + 1}</span> / {sideProjects.length}
        </div>
      </div>
    </section>
  );
}