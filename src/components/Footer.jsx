import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <a href="#top" className="brand brand--small">
          <span className="brand__mark brand__mark--small" aria-hidden="true">
            N.
          </span>
          <span className="brand__text">
            <strong>NAJM / Sprint Hub</strong>
          </span>
        </a>

        <p className="site-footer__copy">
          © {year} NAJM — Formation web G1 &amp; G2
        </p>

        <div className="site-footer__links">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}
