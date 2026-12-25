import React from "react";
import SectionTitle from "./SectionTitle";

export default function Project() {
  return (
    <section id="projet" className="section section--dark">
      <div className="container project__grid">
        <div className="project__content">
          <SectionTitle
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            text="Composez une page responsive à partir de composants réutilisables : Header, Hero, FeatureCard, CTA et Footer."
            light={true}
          />

          <ul className="project__list">
            <li>
              <span className="project__check" aria-hidden="true">✓</span>
              Vite + React
            </li>
            <li>
              <span className="project__check" aria-hidden="true">✓</span>
              JSX &amp; props
            </li>
            <li>
              <span className="project__check" aria-hidden="true">✓</span>
              CSS responsive
            </li>
            <li>
              <span className="project__check" aria-hidden="true">✓</span>
              Livraison GitHub
            </li>
          </ul>
        </div>

        <div className="code-card" aria-label="Exemple de composant App.jsx">
          <div className="code-card__bar">
            <span className="code-card__filename">APP.JSX</span>
            <span className="code-card__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <pre className="code-card__pre">
            <code>{`// Une page, des composants :)
<Header />
<main>
  <Hero />
  <Program />
  <Project />
  <CTA />
</main>
<Footer />`}</code>
          </pre>
        </div>
      </div>
    </section>
  );
}
