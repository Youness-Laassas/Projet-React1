import React from "react";

export default function SectionTitle({ kicker, title, text, light = false }) {
  return (
    <div className={`section-title ${light ? "section-title--light" : ""}`}>
      <p className="section-title__kicker">{kicker}</p>
      <h2 className="section-title__heading">{title}</h2>
      {text && <p className="section-title__text">{text}</p>}
    </div>
  );
}
