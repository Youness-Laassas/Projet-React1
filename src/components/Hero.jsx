import React from "react";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow">FORMATION WEB · 2026–2027</p>
          <h1 className="hero__title">
            Une semaine.
            <br />
            Un sprint. Un projet.
          </h1>
          <p className="hero__subtitle">
            Apprenez en construisant. Chaque semaine, un nouveau défi pour passer
            du JavaScript à une application React complète.
          </p>

          <div className="hero__actions">
            <a href="#programme" className="btn btn--primary">
              Découvrir le programme
            </a>
            <a href="#projet" className="btn btn--outline">
              Voir le projet React
            </a>
          </div>

          <p className="hero__meta">
            <span className="hero__dot" aria-hidden="true" />
            Prochain sprint : React Fundamentals · 21 décembre 2026
          </p>
        </div>

        <aside className="stats-card" aria-label="Le programme en chiffres">
          <div className="stats-card__top">
            <span className="stats-card__label">LE PROGRAMME EN CHIFFRES</span>
            <span className="stats-card__badge">G1 &amp; G2</span>
          </div>

          <div className="stats-card__grid">
            <div className="stat">
              <strong className="stat__value">7</strong>
              <span className="stat__label">sprints</span>
            </div>
            <div className="stat">
              <strong className="stat__value">5</strong>
              <span className="stat__label">jours / sprint</span>
            </div>
            <div className="stat">
              <strong className="stat__value">2</strong>
              <span className="stat__label">groupes</span>
            </div>
          </div>

          <div className="stats-card__footer">
            <span>Projet du sprint 02</span>
            <strong>Landing page React</strong>
          </div>
        </aside>
      </div>
    </section>
  );
}
