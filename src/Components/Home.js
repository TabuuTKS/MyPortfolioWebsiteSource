import React, { useState, useEffect } from "react";
import "./Home.css";

const cards = [
    {
    id: 1,
    title: "Parkomaly",
    content:
      "A 3D Anomaly Horror Game Made in Unity 6 for Brackeys Game Jam 2026.2 which had the theme Trust No One",
    image: "parkomaly.png",
    link: "https://tabuutks.itch.io/parkomaly",
  },
    {
    id: 2,
    title: "Untitled Cookie Game",
    content:
      "A 2D Risk-Based Platformer Created in Unity 6 for Brackeys Game Jam 2025.2 which had the theme Risk it For The Biscuit",
    image: "cookie.png",
    link: "https://tabuutks.itch.io/untitled-cookie-game",
  },
  {
    id: 3,
    title: "Stellarria: Asteroid Escape",
    content:
      "Codename Infinite Space is now Stellarria: Asteroid Escape — a 2.5D endless runner set in deep space.",
    image: "CodenameInfiniteSpace.jpg",
    link: "https://github.com/TabuuTKS/Codename-Infinite-Space",
  },
];

export function Home({ onNavigate }) {
  const [currentCard, setCurrentCard] = useState(0);
  const [visible, setVisible] = useState(true);

  const changeCard = (targetIndex) => {
    setVisible(false);
    setTimeout(() => {
      setCurrentCard(targetIndex);
      setVisible(true);
    }, 220);
  };

  // Auto-rotate every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentCard((prev) => (prev + 1) % cards.length);
        setVisible(true);
      }, 220);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handlePrev = () => {
    changeCard((currentCard - 1 + cards.length) % cards.length);
  };

  const handleNext = () => {
    changeCard((currentCard + 1) % cards.length);
  };

  return (
    <section className="home-section container">
      <div className="row align-items-center g-4">
        {/* Left intro */}
        <div className="col-lg-6 left-card">
          <span className="hero-badge">Unity &amp; C# Game Developer</span>
          <h1>Hi, I am Maanas Menghani</h1>
          <h5>also known as Tabuu TKS</h5>
          <p>
            Passionate Unity developer skilled in creating engaging 2D and 3D experiences using C#. Experienced in implementing core gameplay mechanics, UI systems, and performance optimization, with a focus on clean, modular code.
          </p>
          <p>
            I enjoy rapid mechanic prototyping, experimenting with shaders, and fine-tuning player feedback loops—crafting smooth, responsive gameplay whether it is a fast-paced action game or an atmospheric exploration experience.
          </p>
          {onNavigate && (
            <div className="d-flex flex-wrap gap-2 mt-3">
              <button
                type="button"
                className="btn btn-theme-primary"
                onClick={() => onNavigate("Projects")}
              >
                Explore Projects
              </button>
              <button
                type="button"
                className="btn btn-theme-secondary"
                onClick={() => onNavigate("Contact")}
              >
                Get in Touch
              </button>
            </div>
          )}
        </div>

        {/* Right Top Projects showcase */}
        <div className="col-lg-6">
          <div className="mx-auto" style={{ maxWidth: "560px" }}>
            <h6 className="top-projects-label">Top Projects</h6>

            <div className={`fade-card ${visible ? "show" : ""}`}>
              <div className="card themed-card">
                <img
                  src={cards[currentCard].image}
                  className="card-img-top"
                  alt={cards[currentCard].title}
                />
                <div className="card-body">
                  <h5 className="card-title">{cards[currentCard].title}</h5>
                  <p className="card-text">{cards[currentCard].content}</p>
                  <a
                    href={cards[currentCard].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Read More
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Controls: Left Arrow | Project Number | Right Arrow */}
            <div className="home-card-controls">
              <button
                type="button"
                className="project-side-btn"
                onClick={handlePrev}
                aria-label="Previous top project"
              >
                &larr;
              </button>

              <div className="project-counter" aria-live="polite">
                <span className="current-num">{currentCard + 1}</span> / {cards.length}
              </div>

              <button
                type="button"
                className="project-side-btn"
                onClick={handleNext}
                aria-label="Next top project"
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}