import React from "react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="brand">
          <span className="brand__mark" aria-hidden="true">
            N.
          </span>
          <span className="brand__text">
            <strong>NAJM / Sprint Hub</strong>
            <small>Formation web · G1 &amp; G2</small>
          </span>
        </a>

        <nav className="site-nav" aria-label="Navigation principale">
          <a href="#programme" className="site-nav__link">
            Programme
          </a>
          <a href="#projet" className="site-nav__link">
            Projet
          </a>
          <a href="#contact" className="site-nav__link">
            Contact
          </a>
          <a href="#contact" className="btn btn--primary btn--sm">
            Rejoindre
          </a>
        </nav>
      </div>
    </header>
  );
}
