import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container text-center">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <span className="footer-accent">Tabuu TKS</span> · Built for interactive worlds.
        </p>
      </div>
    </footer>
  );
}