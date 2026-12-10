import React from "react";
import "./About.css";

export function About() {
  return (
    <section className="about-section container py-3" style={{ minHeight: "65vh" }}>
      <h2 className="section-heading mb-4">About Me</h2>

      <div className="about-panel">
        <p className="about-lead">
          Hi! I’m Maanas Menghani, a passionate and aspiring game developer with a strong foundation in Unity and C#. I love bringing ideas to life by creating engaging and immersive gameplay experiences.
        </p>
        <p>
          My interest in video games began during my school years, where titles such as Super Mario Maker inspired me to explore the creative process behind game development. That early curiosity motivated me to learn how interactive experiences are designed and built.
        </p>
        <p>
          During college, I strengthened my foundations by developing small-scale programming projects, including several Unity-based games that allowed me to apply core concepts in practice.
        </p>
        <p>
          I enjoy collaborating with creative teams to build fun, polished games and am always eager to learn new technologies and techniques. Outside of coding, I like exploring new games, experimenting with design, and researching the latest trends.
        </p>
        <p>
          I’m excited to contribute my skills and enthusiasm to innovative projects and continue growing as a developer.
        </p>
      </div>
    </section>
  );
}