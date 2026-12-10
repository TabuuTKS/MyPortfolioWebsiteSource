import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import "./Contact.css";

export function Contact() {
  return (
    <section className="contact-section container py-3" style={{ minHeight: "65vh" }}>
      <h2 className="section-heading mb-4">Contact</h2>

      <div className="contact-card text-center">
        <p style={{ color: "var(--text-secondary)" }}>
          Feel free to reach out via email or connect with me on social media for game dev collaborations, internships, or project chats.
        </p>

        <p className="mt-4 mb-3" style={{ color: "var(--text-primary)" }}>
          <FontAwesomeIcon
            icon={faEnvelope}
            className="me-2"
            style={{ color: "var(--accent-primary)" }}
          />
          <a
            href="mailto:maanas22604@gmail.com"
            className="contact-email-link"
          >
            maanas22604@gmail.com
          </a>
        </p>

        <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
          <a
            href="https://github.com/TabuuTKS"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="GitHub"
          >
            <FontAwesomeIcon icon={faGithub} size="lg" />
          </a>
          <a
            href="https://www.linkedin.com/in/maanas-menghani-5161b02a0/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="LinkedIn"
          >
            <FontAwesomeIcon icon={faLinkedin} size="lg" />
          </a>
        </div>
      </div>
    </section>
  );
}