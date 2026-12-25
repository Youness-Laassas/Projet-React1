import React from "react";

export default function FeatureCard({ number, title, description }) {
  return (
    <article className="feature-card">
      <div className="feature-card__header">
        <span className="feature-card__number">{number}</span>
        <span className="feature-card__icon" aria-hidden="true">
          &lt;/&gt;
        </span>
      </div>
      <h3 className="feature-card__title">{title}</h3>
      <p className="feature-card__description">{description}</p>
    </article>
  );
}
