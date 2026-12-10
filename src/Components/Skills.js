import React from "react";
import "./Skills.css";

const SKILL_GROUPS = [
  {
    title: "Programming Languages",
    items: [
      "C#",
      "Python (Basics)",
      "JavaScript (Basics)",
      "C/C++ (Foundational)",
    ],
  },
  {
    title: "Game Development",
    items: [
      "Unity Engine",
      "Basic Gameplay Programming",
      "Basic Level Design",
      "Prototyping",
    ],
  },
  {
    title: "Soft Skills",
    items: [
      "Analytical Thinking (Breaking tasks into smaller pieces to execute cleanly)",
      "Willingness to Learn",
      "Creativity",
      "Collaboration",
      "Communication (Hindi / English)",
    ],
  },
  {
    title: "Tools & Collaboration",
    items: [
      "Git & GitHub (GitHub Desktop / GitKraken)",
      "Visual Studio / Visual Studio Code",
      "SDLC (Waterfall & Agile) and UML (Basic Understanding)",
    ],
  },
];

export function Skills() {
  return (
    <section className="skills-section container py-3" style={{ minHeight: "65vh" }}>
      <h2 className="section-heading mb-4">Skills</h2>

      <div className="row g-4">
        {SKILL_GROUPS.map((group) => (
          <div className="col-md-6" key={group.title}>
            <div className="skill-card">
              <h5>{group.title}</h5>
              <ul className="skill-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}