import React from "react";
import "./Header.css";

const NAV_ITEMS = [
  { key: "Home", label: "Home" },
  { key: "About", label: "About" },
  { key: "Skills", label: "Skills" },
  { key: "Projects", label: "Projects" },
  { key: "SideProjects", label: "Side-Projects / Clones" },
  { key: "Contact", label: "Contact" },
];

export default function Header({ activeTab, onSelect }) {
  const handleNavClick = (e, key) => {
    e.preventDefault();
    onSelect(key);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-custom fixed-top">
      <div className="container-fluid px-lg-4">
        <a
          className="navbar-brand"
          href="#home"
          onClick={(e) => handleNavClick(e, "Home")}
        >
          Tabuu TKS
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {NAV_ITEMS.map((item) => (
              <li className="nav-item" key={item.key}>
                <a
                  href={`#${item.key.toLowerCase()}`}
                  className={`nav-link ${activeTab === item.key ? "active-nav" : ""}`}
                  aria-current={activeTab === item.key ? "page" : undefined}
                  onClick={(e) => handleNavClick(e, item.key)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="d-none d-lg-block ms-3">
            <a
              href="/TabuuTKSResume.pdf"
              download
              className="btn btn-resume"
            >
              Download Resume
            </a>
          </div>

          <div className="d-lg-none w-100 mt-3">
            <a
              href="/TabuuTKSResume.pdf"
              download
              className="btn btn-resume w-100 text-center"
            >
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}